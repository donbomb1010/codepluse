import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch4AndroidCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Kotlin', 'simulated', [
    {
      id: 'and-m1-foundations',
      title: 'Module 1: Android Architecture, Gradle, Lifecycle & Core Components',
      description: 'Master Android OS architecture, Gradle build configs, AndroidManifest permissions, Activity/Fragment lifecycles, and ViewBinding vs Compose entry.',
      topics: [
        {
          id: 'and-intro-gradle-manifest',
          title: 'Android OS Stack, Gradle KTS & AndroidManifest Architecture',
          chapterTitle: 'Chapter 1: Android Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['APK/AAB DEX bytecode & ART runtime', 'build.gradle.kts minSdk vs targetSdk', 'Version catalogs (libs.versions.toml)', 'AndroidManifest components & exported rules'],
          shortSummary: 'Understand how Kotlin compiles through ART and Gradle KTS builds modular APKs/AABs declared safely inside `AndroidManifest.xml`.',
          whyImportant: 'Misconfiguring `targetSdk`, forgetting `android:exported`, or leaking secrets into `BuildConfig` causes Play Store blocks and security vulnerabilities.',
          realWorldUse: 'Every Android project build configuration, Play Store metadata, and app entry declaration.',
          explanation: [
            'Android compiles Kotlin/Java into `.dex` bytecode executed by **ART** (Ahead-of-Time + JIT profile-guided optimization). `minSdk` controls oldest supported phones while `targetSdk` opts into modern Android OS behavior changes.',
            'Every `Activity`, `Service`, `BroadcastReceiver`, and `ContentProvider` must register inside `AndroidManifest.xml`, explicitly setting `android:exported="false"` (or `"true"` strictly for public launcher/deep-link Activities).'
          ],
          howItWorks: 'Gradle KTS evaluates `libs.versions.toml`, merges library manifests cleanly, compiles Kotlin/R resources, and signs optimized `.aab` bundles.',
          syntax: `android {\n  compileSdk = 35\n  defaultConfig { minSdk = 24; targetSdk = 35 }\n}`,
          keyRules: ['Always declare `android:exported` explicitly on intent-filtered Android components.', 'Never store API private secrets inside `buildConfigField` (trivially extracted from `.apk`).'],
          commonMistakes: ['Raising `minSdk` unnecessarily locks out millions of active users.', 'Leaving exported receivers/activities open lets external malicious apps invoke internal screens directly!'],
          terminology: [
            { term: 'targetSdk vs minSdk', definition: '`minSdk` sets minimum OS allowed to install; `targetSdk` tells Android which OS security/UI rules the app was tested against.' },
            { term: 'android:exported', definition: 'Manifest security attribute gating whether external apps can launch an Activity/Service/Receiver.' }
          ],
          code: `fun checkSdkRange(minSdk: Int, targetSdk: Int): String {\n  if (minSdk > targetSdk) return "INVALID_RANGE"\n  return "ART_READY:min=$minSdk:target=$targetSdk"\n}\nfun main() {\n  println(checkSdkRange(24, 35))\n}`,
          expectedOutput: 'ART_READY:min=24:target=35',
          lineByLine: [{ line: 'if (minSdk > targetSdk)', explanation: 'Enforces valid lower/upper Android API level ordering cleanly.' }],
          exercise: {
            title: 'Manifest Exported Security Audit',
            question: 'Write Kotlin `auditComponent(isLauncher: Boolean, hasExported: Boolean): String` returning `"FAIL_MISSING_ATTR"` if `!hasExported`, `"PUBLIC_ENTRY"` if `isLauncher`, else `"INTERNAL_SAFE"`.',
            requirements: ['Enforce Android 12+ explicit `android:exported` contract cleanly'],
            starterCode: `fun auditComponent(isLauncher: Boolean, hasExported: Boolean): String {\n  return ""\n}\nfun main() { println(auditComponent(true, true)) }`,
            hint: 'Check `!hasExported` first, then `isLauncher`.',
            testCases: [{ input: '', expectedOutput: 'PUBLIC_ENTRY' }],
            solutionCode: `fun auditComponent(isLauncher: Boolean, hasExported: Boolean): String {\n  if (!hasExported) return "FAIL_MISSING_ATTR"\n  return if (isLauncher) "PUBLIC_ENTRY" else "INTERNAL_SAFE"\n}\nfun main() { println(auditComponent(true, true)) }`,
            solutionExplanation: 'Models mandatory Android 12+ manifest security attribute verification.'
          },
          mcqs: [
            { q: 'What fails at Gradle build/install time on Android 12+ when an Activity defines an `<intent-filter>` without `android:exported`?', opts: ['Slow build', 'Manifest merger fails compilation loudly (`android:exported` must be explicitly specified)!', 'Wrong dark mode', 'Skips icons'], ans: 1, exp: 'Explicit export declarations stop accidental public exposure.' },
            { q: 'Difference between `minSdk = 24` and `targetSdk = 35`?', opts: ['Identical', '`minSdk` blocks OS < 7.0 installs; `targetSdk` activates Android 15 behaviors (edge-to-edge, foreground service rules)!', '`targetSdk` raises price', '`minSdk` compiles ART only'], ans: 1, exp: 'Google Play mandates updating `targetSdk` annually.' },
            { q: 'Why does `libs.versions.toml` improve multi-module Android Gradle repos?', opts: ['Draws XML', 'Centralizes dependency versions cleanly across `app`, `feature:*`, and `core:*` Gradle modules!', 'Skips ProGuard', 'Enables Kotlin'], ans: 1, exp: 'Eliminates mismatched library versions across modules.' },
            { q: 'Why NEVER embed your Stripe secret key inside Gradle `buildConfigField("String", "KEY", "sk_...")`?', opts: ['Gradle fails', 'Anyone unzipping and decompiling `.apk` DEX bytecode recovers `BuildConfig` string constants easily!', 'Slows ART', 'Only works in Debug'], ans: 1, exp: 'Keep private API credentials on your backend server.' },
            { q: 'Modern shipping archive uploaded to Google Play Console rather than single universal `.apk`?', opts: ['`.jar`', 'Android App Bundle (`.aab`)!', '`.dmg`', '`.aar`'], ans: 1, exp: 'Play Store generates tailored device split APKs automatically.' }
          ]
        },
        {
          id: 'and-activity-lifecycle',
          title: 'Activity & Fragment Lifecycle Callbacks',
          chapterTitle: 'Chapter 1: Android Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['onCreate, onStart, onResume, onPause, onStop, onDestroy', 'Configuration changes (rotation / dark mode)', 'SavedInstanceState small bundle restore', 'Fragment viewLifecycleOwner vs Fragment lifecycle'],
          shortSummary: 'Master every Android `Activity` and `Fragment` lifecycle hook across cold starts, home backgrounding, incoming dialogs, and screen rotations cleanly.',
          whyImportant: 'Confusing `onStop` with `onDestroy` or collecting Flows on Fragment `lifecycleOwner` instead of `viewLifecycleOwner` leaks subscriptions on back-stack transitions!',
          realWorldUse: 'Camera pause/release, analytics timers, rotation recovery, and multi-screen Fragment back stacks.',
          explanation: [
            'Use symmetric pairs: acquire in `onCreate` <-> free in `onDestroy`; attach visual observers in `onStart` <-> detach in `onStop`; start camera/animations in `onResume` <-> pause in `onPause`.',
            'In `Fragment`, the Fragment instance outlives its destroyed `View` on the back stack—ALWAYS pass **`viewLifecycleOwner`** (never `this`) when collecting flows or LiveData!'
          ],
          howItWorks: 'Rotation destroys and recreates `Activity` completely cleanly unless retained via `ViewModel` / `SavedStateHandle`.',
          syntax: `viewLifecycleOwner.lifecycleScope.launch { repeatOnLifecycle(Lifecycle.State.STARTED) { uiState.collect { ... } } }`,
          keyRules: ['Pair `onStart`/`onStop` and `onResume`/`onPause` symmetrically.', 'Inside `Fragment`, ALWAYS use `viewLifecycleOwner` rather than `this` for UI observers.'],
          commonMistakes: ['Holding heavy `Activity` references in static fields or `object` singletons leaks entire window trees on every rotation!', 'Collecting Flows without `repeatOnLifecycle(STARTED)` wastes battery updating UI invisible behind another Activity!'],
          terminology: [
            { term: 'Configuration Change', definition: 'Device rotation, locale switch, or system dark-mode toggle triggering Activity recreation unless handled via ViewModel.' },
            { term: 'viewLifecycleOwner', definition: 'Lifecycle scoped tightly to the Fragment’s inflated view hierarchy rather than detached Fragment memory.' }
          ],
          code: `fun lifecycleTrace(rotate: Boolean): String {\n  val base = listOf("onCreate", "onStart", "onResume")\n  return if (!rotate) base.joinToString("->") else "onPause->onStop->onDestroy->onCreate->onResume"\n}\nfun main() {\n  println(lifecycleTrace(false))\n  println(lifecycleTrace(true))\n}`,
          expectedOutput: 'onCreate->onStart->onResume\nonPause->onStop->onDestroy->onCreate->onResume',
          lineByLine: [{ line: 'if (!rotate)', explanation: 'Models standard Activity recreation sequence during screen rotation.' }],
          exercise: {
            title: 'Lifecycle Cleanup Symmetry Checker',
            question: 'Return symmetric teardown hook (`"onDestroy"` for `"onCreate"`, `"onStop"` for `"onStart"`, `"onPause"` for `"onResume"`) in Kotlin.',
            requirements: ['Map setup callback to exact symmetric teardown hook'],
            starterCode: `fun counterHook(setup: String): String {\n  return ""\n}\nfun main() { println("\${counterHook("onCreate")}|\${counterHook("onStart")}|\${counterHook("onResume")}") }`,
            hint: 'Use `when (setup) { "onCreate" -> "onDestroy"; "onStart" -> "onStop"; else -> "onPause" }`.',
            testCases: [{ input: '', expectedOutput: 'onDestroy|onStop|onPause' }],
            solutionCode: `fun counterHook(setup: String): String = when (setup) {\n  "onCreate" -> "onDestroy"\n  "onStart" -> "onStop"\n  else -> "onPause"\n}\nfun main() { println("\${counterHook("onCreate")}|\${counterHook("onStart")}|\${counterHook("onResume")}") }`,
            solutionExplanation: 'Prevents resource and listener leaks across pause, background, and finish transitions.'
          },
          mcqs: [
            { q: 'Why does using `this` instead of `viewLifecycleOwner` inside `Fragment.onViewCreated` create duplicate collectors?', opts: ['No issue', 'Returning from back stack creates a NEW view while the old `Fragment` observer stayed attached to `this`!', 'Slows XML', 'Disables ViewModel'], ans: 1, exp: 'Fragment view lifecycle tears down on back stack; Fragment instance stays alive!' },
            { q: 'What happens to a plain `var score = 10` field on an `Activity` when the user rotates their phone to landscape?', opts: ['Auto-saved', 'Destroyed and reset to default unless persisted in `ViewModel` / `SavedStateHandle` / `onSaveInstanceState`!', 'Frozen UI', 'Doubled'], ans: 1, exp: 'Never rely on Activity fields to hold UI state across rotations.' },
            { q: 'Which lifecycle hook guarantees safe release of exclusive resources like Camera previews even during split-screen multi-window loss of focus?', opts: ['`onDestroy`', '`onPause` (or `onStop` cleanly for sensors)!', '`onCreate`', '`onRestart`'], ans: 1, exp: 'Split-screen pauses inactive apps immediately even before `onStop`.' },
            { q: 'Why wrap Flow collection inside `repeatOnLifecycle(Lifecycle.State.STARTED)`?', opts: ['Runs faster math', 'Automatically cancels upstream collection when UI backgrounds (`onStop`) and restarts smoothly on `onStart`!', 'Avoids Coroutines', 'Ignores errors'], ans: 1, exp: 'Saves battery and avoids background UI crashes.' },
            { q: 'Difference between `rememberSaveable` / `SavedStateHandle` vs `ViewModel` across OS process death?', opts: ['Both survive process kill', '`ViewModel` survives rotation (`configChange`) only; **`SavedStateHandle`** survives OS background process death cleanly!', 'Both reset', 'Only SQLite survives rotation'], ans: 1, exp: 'Always pair `ViewModel` + `SavedStateHandle` for critical form/filter inputs.' }
          ]
        },
        {
          id: 'and-mvvm-lifecycle',
          title: 'MVVM Architecture, ViewModel, StateFlow & SavedStateHandle',
          chapterTitle: 'Chapter 1: Android Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['ViewModel configuration survival', 'MutableStateFlow backing private -> StateFlow public', 'SavedStateHandle process-death survival', 'Unidirectional Data Flow (UDF)'],
          shortSummary: 'Survive screen rotations and process kills cleanly with Android Architecture Components: `ViewModel`, read-only `StateFlow`, and `SavedStateHandle`.',
          whyImportant: 'Exposing `MutableStateFlow` publicly lets Activities accidentally overwrite ViewModel state; omitting `SavedStateHandle` loses active user forms if Android kills backgrounded apps!',
          realWorldUse: 'Every modern production Android screen state holder across Views & Compose.',
          explanation: [
            'Expose immutable `val uiState: StateFlow<UiState> = _uiState.asStateFlow()` cleanly from `ViewModel`, mutating `_uiState.update { it.copy(...) }` atomically on events!',
            'Inject `SavedStateHandle` cleanly to persist small serializable UI filters/drafts across OS process kills—NEVER store `Context`, `Activity`, or `View` references inside `ViewModel`!'
          ],
          howItWorks: '`ViewModelStoreOwner` keeps `ViewModel` instances alive in memory across Activity configuration recreations and invokes `onCleared()` only when genuinely finished.',
          syntax: `private val _uiState = MutableStateFlow(UiState())\nval uiState: StateFlow<UiState> = _uiState.asStateFlow()`,
          keyRules: ['Keep `ViewModel` free of Android `View`/`Activity` references (memory leaks!).', 'Update state atomically with `_uiState.update { ... }` and persist small critical IDs in `SavedStateHandle`.'],
          commonMistakes: ['Passing `Activity` Context inside `ViewModel` constructor leaks destroyed Activity trees on every rotation!', 'Collecting `launchIn` inside `viewModelScope` without exposing `stateIn(viewModelScope, WhileSubscribed(5000), initial)` keeps upstream streams polling in background!'],
          terminology: [
            { term: 'WhileSubscribed(5000)', definition: 'SharingStarted policy canceling upstream cold Flows cleanly 5 seconds after UI stops observing (preserving rotation gap!).' },
            { term: 'Unidirectional Data Flow (UDF)', definition: 'Architecture where Events flow UP into ViewModel and immutable State flows DOWN cleanly to UI.' }
          ],
          code: `data class UiState(val count: Int = 0)\nclass TrackViewModel {\n  var state = UiState(1)\n  fun add() { state = state.copy(count = state.count + 1) }\n}\nfun main() {\n  val vm = TrackViewModel()\n  vm.add()\n  println("ViewModel count: \${vm.state.count}")\n}`,
          expectedOutput: 'ViewModel count: 2',
          lineByLine: [{ line: 'state = state.copy(count = state.count + 1)', explanation: 'Emits immutable state snapshot cleanly adhering to UDF.' }],
          exercise: {
            title: 'Immutable ViewModel State Updater',
            question: 'Write Kotlin `data class CartUi(val items: Int, val loading: Boolean)` + `setLoaded(s: CartUi, nextCount: Int)` returning `.copy(items = nextCount, loading = false)`.',
            requirements: ['Update immutable state via `.copy(...)` cleanly'],
            starterCode: `data class CartUi(val items: Int, val loading: Boolean)\nfun setLoaded(s: CartUi, nextCount: Int): CartUi = s\nfun main() { println(setLoaded(CartUi(0, true), 3)) }`,
            hint: 'Return `s.copy(items = nextCount, loading = false)`.',
            testCases: [{ input: '', expectedOutput: 'CartUi(items=3, loading=false)' }],
            solutionCode: `data class CartUi(val items: Int, val loading: Boolean)\nfun setLoaded(s: CartUi, nextCount: Int): CartUi = s.copy(items = nextCount, loading = false)\nfun main() { println(setLoaded(CartUi(0, true), 3)) }`,
            solutionExplanation: 'Prevents partial stale UI mutations inside MVVM ViewModels.'
          },
          mcqs: [
            { q: 'Why NEVER store an `Activity` or `View` reference inside an Android `ViewModel`?', opts: ['No reason', '`ViewModel` outlives rotated `Activity` instances—holding `Activity` leaks the entire destroyed Window memory!', 'Fails Gradle', 'Slower SQL'], ans: 1, exp: 'Use `Application` context only via `AndroidViewModel` or injected resource providers.' },
            { q: 'Why pass `SharingStarted.WhileSubscribed(5_000)` inside `flow.stateIn(viewModelScope, ...)`?', opts: ['Runs 5x faster', 'Cancels upstream sensors/DB flows cleanly 5s after backgrounding while staying active across ~1s rotation!', 'Deletes Room DB', 'Disables Compose'], ans: 1, exp: 'Standard Google Android ViewModel recommendation!' },
            { q: 'Difference between `_uiState.value = ...` and `_uiState.update { it.copy(...) }`?', opts: ['Identical', '`.update { ... }` runs an atomic Compare-And-Set loop preventing concurrent coroutine race overwrites!', '`.update` runs on disk', '`.value` skips collectors'], ans: 1, exp: 'Critical when multiple coroutines update state concurrently.' },
            { q: 'What survives BOTH screen rotation AND OS background process termination in an Android `ViewModel`?', opts: ['Plain `var query = ""`', '`SavedStateHandle`!', '`viewModelScope`', '`SharedFlow`'], ans: 1, exp: '`SavedStateHandle` bundles critical small keys cleanly onto OS saved state.' },
            { q: 'Why prefer Kotlin `StateFlow` over legacy `LiveData` in new pure-Kotlin Android apps?', opts: ['Shorter word', 'Supports full Flow operators (`debounce`, `combine`, `map`), guaranteed initial non-null value, & no Android framework dependency!', 'Works on iOS UIKit', 'Skips coroutines'], ans: 1, exp: 'Cleaner unit tests without `InstantTaskExecutorRule`.' }
          ]
        },
        {
          id: 'and-views-xml-recyclerview',
          title: 'Views, ViewBinding, ConstraintLayout & RecyclerView ListAdapter',
          chapterTitle: 'Chapter 1: Android Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['ViewBinding null-safe replacement for findViewById', 'ConstraintLayout flat hierarchies', 'RecyclerView ViewHolder + ListAdapter + DiffUtil', 'Fragment _binding = null in onDestroyView'],
          shortSummary: 'Build fast legacy/hybrid View screens using type-safe `ViewBinding`, flat `ConstraintLayout`s, and `ListAdapter` + `DiffUtil` without `findViewById` crashes.',
          whyImportant: 'Many enterprise Android codebases combine XML ViewBinding screens alongside Compose—and forgetting `_binding = null` in Fragment `onDestroyView` leaks detached Views!',
          realWorldUse: 'Existing banking/commerce XML View modules, `RecyclerView` feeds, and custom `ConstraintLayout` cards.',
          explanation: [
            '**ViewBinding** generates compile-checked nullable-safe view bindings per XML layout, eliminating ClassCastException and `NullPointerException` bugs from `findViewById`.',
            'Use `ListAdapter` paired with `DiffUtil.ItemCallback` instead of calling `notifyDataSetChanged()` (which redraws EVERY visible row destructively and breaks animations!).'
          ],
          howItWorks: '`DiffUtil` computes minimal item insertions/removals in O(N + D^2) and dispatches targeted row animations cleanly.',
          syntax: `class TrackAdapter : ListAdapter<Track, TrackVH>(TrackDiff) { /* submitList(newList) */ }`,
          keyRules: ['Set `_binding = null` inside `Fragment.onDestroyView()`.', 'Use `ListAdapter.submitList(newImmutableList)` with `DiffUtil`, NEVER `notifyDataSetChanged()`.'],
          commonMistakes: ['Passing the exact SAME mutated list reference into `submitList(list)` skips diffing silently (pass `.toList()` copy!).', 'Keeping Fragment `binding` alive past `onDestroyView()`.'],
          terminology: [
            { term: 'DiffUtil.ItemCallback', definition: 'Comparator splitting `areItemsTheSame(id)` from `areContentsTheSame(payload)` for smooth minimal RecyclerView updates.' },
            { term: 'ViewBinding', definition: 'Gradle-enabled compile-time binding classes giving direct typed references to XML widget IDs cleanly.' }
          ],
          code: `data class RowItem(val id: String, val name: String)\nfun diffCheck(old: RowItem, cur: RowItem): String {\n  val sameId = old.id == cur.id\n  val sameContent = old == cur\n  return "sameId=$sameId:sameContent=$sameContent"\n}\nfun main() { println(diffCheck(RowItem("1", "A"), RowItem("1", "B"))) }`,
          expectedOutput: 'sameId=true:sameContent=false',
          lineByLine: [{ line: 'old.id == cur.id', explanation: 'Models `areItemsTheSame` identity check before full content comparison.' }],
          exercise: {
            title: 'RecyclerView DiffUtil Evaluator',
            question: 'Write `diffResult(sameId: Boolean, sameData: Boolean): String` returning `"NO_OP"` if both true, `"REBIND_ITEM"` if only `sameId`, else `"REPLACE"`.',
            requirements: ['Differentiate structural vs content diffs cleanly'],
            starterCode: `fun diffResult(sameId: Boolean, sameData: Boolean): String {\n  return ""\n}\nfun main() { println("\${diffResult(true, true)}|\${diffResult(true, false)}|\${diffResult(false, false)}") }`,
            hint: 'Check `sameId && sameData` -> `NO_OP`, `sameId` -> `REBIND_ITEM`, else `REPLACE`.',
            testCases: [{ input: '', expectedOutput: 'NO_OP|REBIND_ITEM|REPLACE' }],
            solutionCode: `fun diffResult(sameId: Boolean, sameData: Boolean): String = when {\n  sameId && sameData -> "NO_OP"\n  sameId -> "REBIND_ITEM"\n  else -> "REPLACE"\n}\nfun main() { println("\${diffResult(true, true)}|\${diffResult(true, false)}|\${diffResult(false, false)}") }`,
            solutionExplanation: 'Mirrors RecyclerView `DiffUtil` animation and rebinding logic.'
          },
          mcqs: [
            { q: 'Why MUST `Fragment` clear `_binding = null` inside `onDestroyView()`?', opts: ['Saves APK space', 'Fragment instances survive on back stacks longer than their inflated Views—preventing leaked view references!', 'Fixes Dark Mode', 'Required by Room'], ans: 1, exp: 'Standard official ViewBinding Fragment lifecycle rule.' },
            { q: 'Why does `listAdapter.submitList(mutableList)` suddenly stop updating UI after you `.add()` in place?', opts: ['No adapter', '`submitList` checks `newList === oldList` reference identity first and returns early—always pass a NEW list copy!', 'Needs XML', 'Wrong thread'], ans: 1, exp: 'Keep state lists immutable (`toList()`).' },
            { q: 'Advantage of `ConstraintLayout` over 5 deeply nested `LinearLayout` weights?', opts: ['Fewer files', 'Flat single-measure/layout pass avoids exponential nested layout inflation slowdown!', 'Enables Compose', 'Skips manifest'], ans: 1, exp: 'Flat ConstraintLayouts keep 60fps view rendering healthy.' },
            { q: 'Why avoid calling `adapter.notifyDataSetChanged()` in production feeds?', opts: ['Deprecated in Java', 'Forces full re-layout of every item, destroying smooth item animations and losing scroll focus!', 'Crashes Kotlin', 'Deletes SQLite'], ans: 1, exp: '`ListAdapter` + `DiffUtil` diffs cleanly on background threads.' },
            { q: 'Which two booleans are implemented inside `DiffUtil.ItemCallback<T>`?', opts: ['`equals` & `toString`', '`areItemsTheSame` (ID check) & `areContentsTheSame` (data check)!', '`onCreate` & `onBind`', '`isEmpty` & `size`'], ans: 1, exp: 'Separates move/insert detection from payload redraws.' }
          ]
        },
        {
          id: 'and-intents-nav',
          title: 'Explicit/Implicit Intents, Deep Links & Jetpack Navigation',
          chapterTitle: 'Chapter 1: Android Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Explicit vs Implicit Intents & chooser', 'Safe ActivityResultContracts (never onActivityResult)', 'Type-safe Navigation Graph & NavBackStackEntry', 'Avoiding TransactionTooLargeException (<1MB Bundle limit!)'],
          shortSummary: 'Navigate between screens via Jetpack Navigation + type-safe route args, invoke external shares via safe Implicit Intents, and handle `ActivityResultContracts` without leaks.',
          whyImportant: 'Stuffing bitmaps or huge JSON lists into Intent Extras triggers fatal `TransactionTooLargeException` crashes (>1MB Binder IPC cap)!',
          realWorldUse: 'Multi-screen Navigation graphs, external browser/share sheets, camera pickers, and verified App Links.',
          explanation: [
            'Pass only lightweight primitive IDs (`trackId: String`) inside Intent extras or Jetpack Navigation args—Android’s Binder transaction buffer throws `TransactionTooLargeException` around ~1MB!',
            'Replace deprecated `startActivityForResult()` with lifecycle-aware `registerForActivityResult(ActivityResultContracts.TakePicturePreview()) { ... }` at class initialization.'
          ],
          howItWorks: '`NavController` maintains explicit back-stack entries, SafeArgs/Serializable route objects, and deep-link synthetic back stacks cleanly.',
          syntax: `val launcher = registerForActivityResult(ActivityResultContracts.GetContent()) { uri -> ... }`,
          keyRules: ['Pass small primitive IDs in `Intent`/`NavArgs`, NEVER big payloads or Bitmaps.', 'Register `registerForActivityResult` unconditionally during Fragment/Activity initialization (never inside click listeners!).'],
          commonMistakes: ['Calling `registerForActivityResult` inside an `onClick` handler throws `LifecycleOwner is attempting to register while current state is RESUMED`!', 'Passing large serialized models across Intents triggers `TransactionTooLargeException`.'],
          terminology: [
            { term: 'TransactionTooLargeException', definition: 'Android OS IPC crash when total `Bundle` extras exceed ~1MB Binder buffer limit.' },
            { term: 'ActivityResultContracts', definition: 'Type-safe Lifecycle-registered launcher API replacing error-prone integer request codes.' }
          ],
          code: `fun checkBundleBytes(bytes: Int): String {\n  return if (bytes > 500_000) "PASS_ID_ONLY_RISK" else "BUNDLE_OK"\n}\nfun main() {\n  println(checkBundleBytes(1024))\n  println(checkBundleBytes(950_000))\n}`,
          expectedOutput: 'BUNDLE_OK\nPASS_ID_ONLY_RISK',
          lineByLine: [{ line: 'if (bytes > 500_000)', explanation: 'Guards safely far below the 1MB Android Binder IPC limit.' }],
          exercise: {
            title: 'Intent Payload & Deep Link Guard',
            question: 'Write Kotlin `validateRoutePayload(idLen: Int, scheme: String): String` returning `"BLOCKED_SCHEME"` unless `scheme == "https"`, `"TOO_LARGE"` if `idLen > 128`, else `"ROUTE_OK"`.',
            requirements: ['Guard both untrusted Intent URI schemes and oversized arguments'],
            starterCode: `fun validateRoutePayload(idLen: Int, scheme: String): String {\n  return ""\n}\nfun main() { println(validateRoutePayload(12, "https")) }`,
            hint: 'Check `scheme != "https"` then `idLen > 128`.',
            testCases: [{ input: '', expectedOutput: 'ROUTE_OK' }],
            solutionCode: `fun validateRoutePayload(idLen: Int, scheme: String): String {\n  if (scheme != "https") return "BLOCKED_SCHEME"\n  if (idLen > 128) return "TOO_LARGE"\n  return "ROUTE_OK"\n}\nfun main() { println(validateRoutePayload(12, "https")) }`,
            solutionExplanation: 'Keeps navigation bundles tiny and external App Links verified.'
          },
          mcqs: [
            { q: 'What fatal exception crashes Android apps that serialize 2MB product lists or Bitmaps directly inside `intent.putExtra(...)`?', opts: ['`OutOfMemory` only', '`TransactionTooLargeException` (Binder IPC limit is ~1MB total across active bundles)!', '`IllegalStateException`', '`NetworkOnMainThread`'], ans: 1, exp: 'Pass a compact `id` string and load large data from Room/Repository!' },
            { q: 'Why does calling `registerForActivityResult(...)` inside a `button.setOnClickListener { ... }` crash at runtime?', opts: ['Kotlin syntax error', 'Contracts MUST register unconditionally before `STARTED` (at field init / `onCreate`)!', 'Only works in Java', 'Blocked on Android 14'], ans: 1, exp: 'LifecycleOwner checks registration timing strictly so rotated results still deliver!' },
            { q: 'Advantage of Jetpack Navigation Safe Args / `@Serializable` route classes over manual `"tracks/$id"` strings?', opts: ['Shorter APK', 'Compile-time type checking eliminates typos, missing args, and mismatched types!', 'Skips Manifest', 'Saves RAM'], ans: 1, exp: 'Type-safe Navigation 2.8+ routes work seamlessly in both Views and Compose.' },
            { q: 'How handle implicit intents like `ACTION_VIEW` safely on devices lacking an installed viewer app?', opts: ['Ignore errors', 'Verify `resolveActivity` / catch `ActivityNotFoundException` gracefully!', 'Crash cleanly', 'Restart Activity'], ans: 1, exp: 'Prevents crashes on stripped/embedded Android devices.' },
            { q: 'Recommended deep-link verification mechanism proving `https://codepulse.dev` links launch your app without Android’s disambiguation chooser?', opts: ['HTTP Redirect', 'Android App Links (`autoVerify="true"` + hosted `/.well-known/assetlinks.json`)!', 'Custom `cp://` only', 'Room DB'], ans: 1, exp: 'Links verified HTTPS domains straight to your package signature.' }
          ]
        },
        {
          id: 'and-coroutines-dispatchers',
          title: 'Kotlin Coroutines, Dispatchers, Structured Concurrency & Flow',
          chapterTitle: 'Chapter 1: Android Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Dispatchers.Main vs IO vs Default', 'viewModelScope & lifecycleScope', 'Never catch CancellationException blindly!', 'StateFlow vs SharedFlow one-shot events'],
          shortSummary: 'Execute disk/network I/O safely off `Dispatchers.Main`, apply structured concurrency cleanly, and route reactive UI streams via `StateFlow`.',
          whyImportant: 'Swallowing `CancellationException` inside generic `catch (e: Exception)` breaks structured coroutine cancellation—causing zombie work to run forever!',
          realWorldUse: 'Parallel API fetches (`async/await`), Room Flows, and debounce search pipelines.',
          explanation: [
            'Use `Dispatchers.IO` for Room/Retrofit/files, `Dispatchers.Default` for heavy JSON/CPU math/sorting, and `Dispatchers.Main` strictly for quick UI updates.',
            'ALWAYS rethrow `CancellationException` inside generic `try { ... } catch (e: Exception)` blocks (`if (e is CancellationException) throw e`) so closing screens cancels in-flight jobs properly!'
          ],
          howItWorks: 'Parent coroutine scopes track child Jobs; canceling a `viewModelScope` or leaving `STARTED` cascades `CancellationException` downward cleanly.',
          syntax: `try { fetch() } catch (e: CancellationException) { throw e } catch (e: Exception) { showError(e) }`,
          keyRules: ['NEVER catch and swallow `CancellationException` silently.', 'Keep blocking operations off `Dispatchers.Main` (`withContext(Dispatchers.IO)`).'],
          commonMistakes: ['Launching work on `GlobalScope.launch` leaks coroutines across finished screens and tests!', 'Using `SharedFlow` without `Channel`/buffer nuances for critical one-shot errors (prefer modeling events inside `UiState` cleanly!).'],
          terminology: [
            { term: 'Structured Concurrency', definition: 'Coroutine tree hierarchy ensuring child jobs cancel cleanly when their owning `CoroutineScope` closes.' },
            { term: 'Main-Safety', definition: 'Design convention where suspending repository functions internally wrap blocking I/O in `withContext(Dispatchers.IO)`.' }
          ],
          code: `fun pickDispatcher(work: String): String = when (work) {\n  "sqlite", "http" -> "Dispatchers.IO"\n  "bitmapFilter", "sortMillion" -> "Dispatchers.Default"\n  else -> "Dispatchers.Main"\n}\nfun main() {\n  println(pickDispatcher("sqlite"))\n  println(pickDispatcher("bitmapFilter"))\n}`,
          expectedOutput: 'Dispatchers.IO\nDispatchers.Default',
          lineByLine: [{ line: '"sqlite", "http" -> "Dispatchers.IO"', explanation: 'Routes blocking disk/socket work onto the I/O thread pool cleanly.' }],
          exercise: {
            title: 'Coroutine Exception Rethrow Gate',
            question: 'Write Kotlin `handleCatch(errType: String): String` returning `"RETHROW_CANCEL"` for `"CancellationException"`, else `"SHOW_UI_ERROR"`.',
            requirements: ['Preserve structured cancellation propagation cleanly'],
            starterCode: `fun handleCatch(errType: String): String = ""\nfun main() { println("\${handleCatch("CancellationException")}|\${handleCatch("IOException")}") }`,
            hint: 'Return `if (errType == "CancellationException") "RETHROW_CANCEL" else "SHOW_UI_ERROR"`.',
            testCases: [{ input: '', expectedOutput: 'RETHROW_CANCEL|SHOW_UI_ERROR' }],
            solutionCode: `fun handleCatch(errType: String): String = if (errType == "CancellationException") "RETHROW_CANCEL" else "SHOW_UI_ERROR"\nfun main() { println("\${handleCatch("CancellationException")}|\${handleCatch("IOException")}") }`,
            solutionExplanation: 'Never breaks parent coroutine scope cancellation.'
          },
          mcqs: [
            { q: 'Silent severe bug when writing `try { sync() } catch (e: Exception) { emitError() }` inside a ViewModel coroutine?', opts: ['None', 'Swallows `CancellationException`, breaking structured concurrency & potentially emitting errors on closed screens!', 'Slows ART', 'Disables IO'], ans: 1, exp: 'Rethrow `CancellationException` before handling domain errors.' },
            { q: 'Why NEVER launch network work with `GlobalScope.launch { ... }` in an Android screen?', opts: ['Too fast', 'Ignores screen/ViewModel destruction, keeping leaks and zombie tasks alive!', 'Fails Kotlin compile', 'Requires Compose'], ans: 1, exp: 'Always scope jobs to `viewModelScope`, `lifecycleScope`, or injected `applicationScope`.' },
            { q: 'Correct Kotlin dispatcher for heavy cryptographic hashing or sorting 100k objects?', opts: ['`Dispatchers.Main`', '`Dispatchers.Default` (CPU-bounded cores)!', '`Dispatchers.IO`', '`Unconfined`'], ans: 1, exp: '`IO` optimizes thread count for blocking waiting; `Default` matches CPU core count.' },
            { q: 'What operator transforms a search query `StateFlow` into live API calls while canceling obsolete slow queries automatically?', opts: ['`.collect`', '`.debounce(300).distinctUntilChanged().flatMapLatest { api.search(it) }`!', '`.zip`', '`.buffer`'], ans: 1, exp: '`flatMapLatest` automatically cancels prior obsolete network searches cleanly.' },
            { q: 'What happens if blocking `Thread.sleep(2000)` runs directly on `Dispatchers.Main`?', opts: ['No issue', 'Freezes UI completely and triggers Android ANR (Application Not Responding) crash after ~5s!', 'Runs faster', 'Auto-moves to IO'], ans: 1, exp: 'Use non-blocking `delay()` or `withContext(Dispatchers.IO)` cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'and-m2-data-network',
      title: 'Module 2: Room Persistence, Retrofit Networking, Hilt DI & Paging',
      description: 'Master Room offline databases & migrations, Retrofit + OkHttp interceptors, Hilt Dependency Injection, WorkManager sync, and DataStore preferences.',
      topics: [
        {
          id: 'and-room-persistence',
          title: 'Room Local Database (@Entity, @Dao, Flow & Migrations)',
          chapterTitle: 'Chapter 2: Data & Persistence',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['@Entity primary keys & indices', '@Dao suspend writes + Flow<List<T>> reactive reads', 'Schema migrations vs fallbackToDestructiveMigration', 'Exporting Room schemas for CI checks'],
          shortSummary: 'Store structured Android data locally with compile-checked SQL in **Room** (`@Entity`, `@Dao`, reactive `Flow`), and handle schema upgrades safely without wiping user data.',
          whyImportant: 'Leaving `.fallbackToDestructiveMigration()` in production deletes ALL users’ saved notes/expenses on the next app update!',
          realWorldUse: 'Offline feeds, cached catalogs, local expenses, and sync queues.',
          explanation: [
            'Annotate `@Dao` read queries returning `Flow<List<TrackEntity>>` so UI updates automatically whenever background sync writes rows!',
            'Configure `exportSchema = true` and define explicit `Migration(1, 2)` SQL or AutoMigration classes cleanly so users upgrade safely without losing local records.'
          ],
          howItWorks: 'Room verifies every SQL query string against schema definitions at Kotlin compile time (kapt/KSP) and dispatches table invalidations cleanly to `Flow` collectors.',
          syntax: `@Query("SELECT * FROM tracks WHERE category = :cat") fun observeByCat(cat: String): Flow<List<TrackEntity>>`,
          keyRules: ['Return `Flow<T>` from read queries and mark write queries `suspend` in `@Dao`.', 'NEVER use `fallbackToDestructiveMigration()` in production releases—write tested `Migration` objects!'],
          commonMistakes: ['Enabling `.allowMainThreadQueries()` crashes smooth scrolling frames in production!', 'Forgetting `exportSchema = true` loses versioned schema history needed for automated Room migration tests!'],
          terminology: [
            { term: 'Room DAO', definition: 'Compile-checked Data Access Object interface generating safe parameterized SQLite queries at build time.' },
            { term: 'Destructive Migration Trap', definition: 'Dropping and recreating local tables instead of migrating schema changes—wiping user data silently on upgrade.' }
          ],
          code: `data class TaskEntity(val id: Int, val title: String, val done: Boolean)\nfun migrateRow(oldTitle: String): TaskEntity = TaskEntity(1, oldTitle.trim(), false)\nfun main() {\n  println(migrateRow(" Build Room "))\n}`,
          expectedOutput: 'TaskEntity(id=1, title=Build Room, done=false)',
          lineByLine: [{ line: 'TaskEntity(1, oldTitle.trim(), false)', explanation: 'Preserves existing data safely while initializing new `done` column.' }],
          exercise: {
            title: 'Room Upgrade & Backup Guard',
            question: 'Return `"MIGRATE_SQL"` when `hasMigration && !destructive`, else `"DATA_LOSS_RISK"` in Kotlin.',
            requirements: ['Block destructive migration flags in release configs cleanly'],
            starterCode: `fun checkRoomUpgrade(hasMigration: Boolean, destructive: Boolean): String = ""\nfun main() { println("\${checkRoomUpgrade(true, false)}|\${checkRoomUpgrade(false, true)}") }`,
            hint: 'Return `if (hasMigration && !destructive) "MIGRATE_SQL" else "DATA_LOSS_RISK"`.',
            testCases: [{ input: '', expectedOutput: 'MIGRATE_SQL|DATA_LOSS_RISK' }],
            solutionCode: `fun checkRoomUpgrade(hasMigration: Boolean, destructive: Boolean): String = if (hasMigration && !destructive) "MIGRATE_SQL" else "DATA_LOSS_RISK"\nfun main() { println("\${checkRoomUpgrade(true, false)}|\${checkRoomUpgrade(false, true)}") }`,
            solutionExplanation: 'Guarantees safe schema upgrades preserving local user data.'
          },
          mcqs: [
            { q: 'Why NEVER ship `.fallbackToDestructiveMigration()` on a production notes/finance app?', opts: ['Slower build', 'Whenever DB version increments, Room drops EVERY table and deletes all user data silently!', 'Breaks KSP', 'Blocks Compose'], ans: 1, exp: 'Write explicit `Migration(1, 2)` / `@AutoMigration` specs instead!' },
            { q: 'Why return `Flow<List<TrackEntity>>` from `@Dao` instead of `List<TrackEntity>` once?', opts: ['Smaller JSON', 'Room automatically emits fresh updated lists cleanly to UI whenever any table write completes!', 'Skips SQL', 'Avoids primary keys'], ans: 1, exp: 'Reactive SSOT (Single Source of Truth) across screens.' },
            { q: 'Why enable `allowMainThreadQueries()` ONLY nowhere (never in real apps)?', opts: ['No reason', 'Synchronous disk SQLite locks `Dispatchers.Main`, dropping frames and causing ANRs!', 'Disables migrations', 'Kotlin forbids it'], ans: 1, exp: 'Mark `@Dao` mutations `suspend` so Room dispatches onto background executor threads automatically.' },
            { q: 'Annotation processor recommended by Google for modern fast Kotlin Room builds?', opts: ['Annotation reflection', '**KSP (Kotlin Symbol Processing)** instead of slow legacy `kapt`!', 'Babel', 'ProGuard'], ans: 1, exp: 'KSP compiles up to 2x faster cleanly without Java stubs.' },
            { q: 'Why wrap two interdependent inserts (`insertOrder` + `clearCart`) inside `@Transaction suspend fun checkout()`?', opts: ['Faster Wi-Fi', 'Executes atomically—if one step fails, SQLite rolls back cleanly without half-written corrupt state!', 'Avoids JSON', 'Required for Flow'], ans: 1, exp: 'Preserves relational consistency.' }
          ]
        },
        {
          id: 'and-datastore-security',
          title: 'Jetpack DataStore, Android Keystore Encryption & Offline Cache Design',
          chapterTitle: 'Chapter 2: Data & Persistence',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Preferences DataStore vs SharedPreferences', 'Proto DataStore type safety', 'EncryptedSharedPreferences / Keystore for tokens', 'Preventing ANRs on strict SharedPreferences commits'],
          shortSummary: 'Replace legacy synchronous `SharedPreferences` with asynchronous Flow-based **Jetpack DataStore** and encrypt sensitive auth tokens inside **Android Keystore**.',
          whyImportant: 'Legacy `SharedPreferences` reads files synchronously on `Dispatchers.Main` (causing ANR hiccups!) and throws uncaught `ClassCastException`s cleanly avoided by DataStore!',
          realWorldUse: 'Theme mode flags, onboarding completion, typed proto configs, and hardware-encrypted JWT tokens.',
          explanation: [
            '**DataStore** stores settings asynchronously on `Dispatchers.IO` using Kotlin `Flow`, eliminating main-thread UI stutters and offering atomic transactions via `dataStore.updateData { ... }`.',
            'Never save OAuth/refresh tokens inside unencrypted DataStore or `SharedPreferences`—encrypt sensitive keys via hardware-backed **Android Keystore** (`Crypto` / Tink AES-GCM).'
          ],
          howItWorks: 'DataStore exposes a single singleton per filename via `by preferencesDataStore(name)` guaranteeing multi-coroutine serialization safety.',
          syntax: `val darkFlow: Flow<Boolean> = context.dataStore.data.map { prefs -> prefs[DARK_KEY] ?: false }`,
          keyRules: ['Create ONE top-level `preferencesDataStore` delegate singleton cleanly (never multiple instances targeting the same file!).', 'Encrypt auth secrets via Android Keystore / Tink instead of plaintext DataStore.'],
          commonMistakes: ['Instantiating `preferencesDataStore` inside an Activity or Adapter causes "There are multiple DataStores active for the same file" crash!', 'Reading `SharedPreferences.commit()` synchronously during cold launch slows frame 1.'],
          terminology: [
            { term: 'Preferences DataStore', definition: 'Coroutine/Flow-based async key-value store replacing error-prone blocking `SharedPreferences`.' },
            { term: 'Android Keystore', definition: 'Hardware-backed TEE/StrongBox cryptographic key container protecting token encryption keys from extraction.' }
          ],
          code: `fun pickAndroidPrefTier(key: String): String = when (key) {\n  "refreshToken", "pinHash" -> "KeystoreEncrypted"\n  "offlineFeed" -> "RoomSQLite"\n  else -> "DataStoreFlow"\n}\nfun main() {\n  println(pickAndroidPrefTier("refreshToken"))\n  println(pickAndroidPrefTier("themeMode"))\n}`,
          expectedOutput: 'KeystoreEncrypted\nDataStoreFlow',
          lineByLine: [{ line: '"refreshToken", "pinHash" -> "KeystoreEncrypted"', explanation: 'Protects sensitive tokens away from plaintext preference files.' }],
          exercise: {
            title: 'DataStore Singleton & Tier Guard',
            question: 'Write `prefPolicy(instancesCount: Int, encryptedSecret: Boolean): String` returning `"SINGLETON_ERR"` if `instancesCount != 1`, `"TOKEN_EXPOSED"` if `!encryptedSecret`, else `"SAFE"`.',
            requirements: ['Verify single DataStore instance rule AND secret encryption cleanly'],
            starterCode: `fun prefPolicy(instancesCount: Int, encryptedSecret: Boolean): String = ""\nfun main() { println("\${prefPolicy(2, true)}|\${prefPolicy(1, true)}") }`,
            hint: 'Check `instancesCount != 1`, then `!encryptedSecret`.',
            testCases: [{ input: '', expectedOutput: 'SINGLETON_ERR|SAFE' }],
            solutionCode: `fun prefPolicy(instancesCount: Int, encryptedSecret: Boolean): String {\n  if (instancesCount != 1) return "SINGLETON_ERR"\n  if (!encryptedSecret) return "TOKEN_EXPOSED"\n  return "SAFE"\n}\nfun main() { println("\${prefPolicy(2, true)}|\${prefPolicy(1, true)}") }`,
            solutionExplanation: 'Prevents DataStore duplicate-instance crashes and plaintext token storage.'
          },
          mcqs: [
            { q: 'Runtime exception thrown if TWO `PreferenceDataStore` instances open the exact same `settings.preferences_pb` file?', opts: ['Silent overwrite', '`IllegalStateException: There are multiple DataStores active for the same file`—declare ONE top-level singleton!', 'Slow boot only', 'Drops dark mode'], ans: 1, exp: 'Use `val Context.dataStore by preferencesDataStore("settings")` once at top level.' },
            { q: 'Why does Google recommend **DataStore** over legacy `SharedPreferences`?', opts: ['Shorter word', 'Runs async on `Dispatchers.IO` cleanly via `Flow` with atomic error-handled updates—eliminating Main-thread ANRs!', 'Stores bitmaps', 'Skips Gradle'], ans: 1, exp: 'Zero UI-thread disk blocking.' },
            { q: 'How safely handle corrupted `IOException` reads inside `dataStore.data` cleanly?', opts: ['Crash app', 'Chain `.catch { e -> if (e is IOException) emit(emptyPreferences()) else throw e }`!', 'Ignore errors', 'Restart OS'], ans: 1, exp: 'Recovers gracefully cleanly into safe defaults.' },
            { q: 'What extra step is critical before saving a JWT refresh token in Android storage?', opts: ['Base64 only', 'Encrypt using **Android Keystore** / Google Tink AES-GCM!', 'Save in XML `strings.xml`', 'Write to public `/Download`'], ans: 1, exp: 'Unencrypted app files can be extracted via rooted backups.' },
            { q: 'When step up from Preferences DataStore to **Proto DataStore**?', opts: ['Never', 'When you want strict compiled schema typing over complex nested settings structures!', 'For 10,000 SQL rows', 'Only for widgets'], ans: 1, exp: 'Protocol Buffers verify field types at compile time.' }
          ]
        },
        {
          id: 'and-retrofit-network',
          title: 'Retrofit REST Networking, OkHttp Interceptors & WorkManager Sync',
          chapterTitle: 'Chapter 2: Data & Persistence',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Retrofit suspend endpoints & Kotlinx Serialization', 'OkHttp timeouts, Auth Interceptor & Authenticator 401 refresh', 'WorkManager guaranteed background sync constraints', 'Preventing HttpLoggingInterceptor leaks in release'],
          shortSummary: 'Build resilient API clients using **Retrofit** + **Kotlinx Serialization**, configure **OkHttp** timeouts & `Authenticator` token refresh, and queue offline background work reliably via **WorkManager**.',
          whyImportant: 'Shipping `HttpLoggingInterceptor.Level.BODY` active in Play Store Release builds dumps user passwords and auth headers straight into device `logcat`!',
          realWorldUse: 'REST backends, automatic JWT refresh retries, and guaranteed background uploads.',
          explanation: [
            'Keep `HttpLoggingInterceptor` strictly gated (`if (BuildConfig.DEBUG)`) so sensitive Authorization tokens never hit release logs, and set explicit `connectTimeout`/`readTimeout`!',
            'Use **WorkManager** (`Constraints(NetworkType.CONNECTED)`) instead of raw background Threads or `IntentService` for tasks that MUST execute reliably even after app kill or reboot.'
          ],
          howItWorks: 'OkHttp `Authenticator` intercepts 401 responses synchronously/safely to refresh tokens and retry; WorkManager persists tasks inside OS JobScheduler/AlarmManager.',
          syntax: `@GET("tracks/{slug}") suspend fun fetchTrack(@Path("slug") slug: String): TrackDto`,
          keyRules: ['Guard `HttpLoggingInterceptor` behind `BuildConfig.DEBUG` strictly.', 'Handle Retrofit `Response<T>` / HTTP status failures gracefully (`try/catch HttpException` + `IOException`).'],
          commonMistakes: ['Leaving `Level.BODY` HTTP logging enabled in Release APKs leaks Authorization bearer headers cleanly!', 'Using `GlobalScope.launch` for guaranteed file uploads instead of `WorkManager` loses jobs when users swipe app away!'],
          terminology: [
            { term: 'OkHttp Authenticator', definition: 'Interceptor hook cleanly refreshing expired 401 tokens once before replaying the original failed HTTP request.' },
            { term: 'WorkManager', definition: 'Battery-friendly Jetpack background scheduler guaranteeing deferrable constraints-aware execution across reboots.' }
          ],
          code: `fun selectWorkResult(attempts: Int, networkUp: Boolean): String {\n  if (!networkUp) return "RETRY_ON_CONSTRAINT"\n  return if (attempts <= 3) "SUCCESS" else "FAILURE"\n}\nfun main() {\n  println(selectWorkResult(1, false))\n  println(selectWorkResult(1, true))\n}`,
          expectedOutput: 'RETRY_ON_CONSTRAINT\nSUCCESS',
          lineByLine: [{ line: 'if (!networkUp) return "RETRY_ON_CONSTRAINT"', explanation: 'Models WorkManager deferring work cleanly until `NetworkType.CONNECTED` satisfies.' }],
          exercise: {
            title: 'OkHttp Production Logging & Sync Gate',
            question: 'Return `"LOG_LEAK"` if `!isDebug && bodyLogging`, `"SYNC_QUEUE"` if `!online`, else `"API_READY"` in Kotlin.',
            requirements: ['Enforce debug-only HTTP logging AND offline WorkManager routing'],
            starterCode: `fun auditNetwork(isDebug: Boolean, bodyLogging: Boolean, online: Boolean): String = ""\nfun main() { println("\${auditNetwork(false, true, true)}|\${auditNetwork(false, false, false)}") }`,
            hint: 'Check `!isDebug && bodyLogging` first.',
            testCases: [{ input: '', expectedOutput: 'LOG_LEAK|SYNC_QUEUE' }],
            solutionCode: `fun auditNetwork(isDebug: Boolean, bodyLogging: Boolean, online: Boolean): String {\n  if (!isDebug && bodyLogging) return "LOG_LEAK"\n  if (!online) return "SYNC_QUEUE"\n  return "API_READY"\n}\nfun main() { println("\${auditNetwork(false, true, true)}|\${auditNetwork(false, false, false)}") }`,
            solutionExplanation: 'Prevents release `logcat` credential exposure while preserving offline resiliency.'
          },
          mcqs: [
            { q: 'Critical security flaw when attaching `HttpLoggingInterceptor(Level.BODY)` unconditionally onto your OkHttpClient?', opts: ['Breaks HTTPS', 'Logs sensitive `Authorization` headers, cookies, & user credentials into readable Android release `logcat`!', 'Blocks JSON', 'Disables Retrofit'], ans: 1, exp: 'Attach body logging strictly when `BuildConfig.DEBUG == true`!' },
            { q: 'What happens if you use bare `Thread` or `viewModelScope` to upload an invoice when the user swipes the app closed immediately?', opts: ['Finishes always', 'OS kills the process silently—use **`WorkManager`** (`PeriodicWorkRequest` / `OneTimeWorkRequest`) for guaranteed delivery!', 'Saves to Room auto', 'Retries in Compose'], ans: 1, exp: '`WorkManager` persists queued work across app kills & phone restarts.' },
            { q: 'Why prefer **Kotlinx Serialization** (or Moshi codegen) over old reflection-heavy `Gson` in modern Kotlin?', opts: ['No reason', 'Respects Kotlin non-null defaults and skips slow runtime reflection/ProGuard breaks cleanly!', 'Smaller XML', 'Works on iOS'], ans: 1, exp: 'Gson quietly injects `null` into Kotlin `val name: String` non-null fields if backend omits JSON keys!' },
            { q: 'Difference between OkHttp `Interceptor` and OkHttp `Authenticator`?', opts: ['Identical', '`Interceptor` attaches headers before sending; `Authenticator` triggers specifically upon HTTP `401` to refresh expired tokens cleanly!', '`Authenticator` is for Room', '`Interceptor` skips TLS'], ans: 1, exp: 'Remember to bail out cleanly if `responseCount >= 2` inside `Authenticator` to avoid infinite 401 loops!' },
            { q: 'Which Retrofit HTTP status causes a `suspend fun fetch(): TrackDto` to THROW `HttpException` automatically?', opts: ['`200`', 'Non-2xx (`404`, `500`, `401`)—always catch both `IOException` (offline) & `HttpException`!', '`304` only', '`201`'], ans: 1, exp: 'Or use `Response<TrackDto>` / Kotlin `Result` wrappers cleanly.' }
          ]
        },
        {
          id: 'and-hilt-di-architecture',
          title: 'Hilt Dependency Injection, Clean Architecture & Repository Pattern',
          chapterTitle: 'Chapter 2: Data & Persistence',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['@HiltAndroidApp & @AndroidEntryPoint', '@HiltViewModel @Inject constructor', '@Singleton vs @ViewModelScoped vs @ActivityRetainedScoped', 'Domain Repository interfaces & fake test doubles'],
          shortSummary: 'Wire Repositories, Room DAOs, and Retrofit APIs into ViewModels cleanly with **Hilt DI** (`@HiltViewModel`, `@Module`, `@InstallIn`), unlocking trivial unit testing with interfaces.',
          whyImportant: 'Hardcoding `Retrofit.Builder()` inside every `ViewModel` makes unit testing slow or impossible without network access; DI decouples interfaces cleanly!',
          realWorldUse: 'Multi-module feature architecture, swappable prod/mock repositories, and testable ViewModels.',
          explanation: [
            'Annotate `Application` with `@HiltAndroidApp`, `Activity`/`Fragment` with `@AndroidEntryPoint`, and ViewModels with `@HiltViewModel class TrackVm @Inject constructor(private val repo: TrackRepository)`.',
            'Bind interfaces cleanly (`@Binds @Singleton abstract fun bindRepo(impl: OfflineFirstTrackRepo): TrackRepository`) inside `@Module @InstallIn(SingletonComponent::class)`!'
          ],
          howItWorks: 'Hilt generates compile-time Dagger dependency graphs checking scope lifetimes (`SingletonComponent` -> `ViewModelComponent`) so ViewModels never leak UI contexts.',
          syntax: `@HiltViewModel class TrackVm @Inject constructor(private val repo: TrackRepo) : ViewModel()`,
          keyRules: ['Bind heavy DB/Network clients once in `SingletonComponent`.', 'Keep `Repository` behind pure Kotlin interfaces so unit tests swap in fast deterministic fakes cleanly.'],
          commonMistakes: ['Annotating an `Activity` with `@AndroidEntryPoint` while forgetting `@HiltAndroidApp` on custom `Application` crashes immediately on launch!', 'Using `@Provides` for trivial classes when `@Binds` generates far less Dagger boilerplate!'],
          terminology: [
            { term: '@Binds vs @Provides', definition: 'Hilt `@Binds` maps an interface to its `@Inject` implementation with zero wrapper code; `@Provides` constructs third-party objects like `Retrofit`/`Room`.' },
            { term: 'SSOT (Single Source of Truth)', definition: 'Repository pattern exposing local Room `Flow` while writing fresh Retrofit data directly into Room.' }
          ],
          code: `interface TrackRepo { fun count(): Int }\nclass FakeTrackRepo : TrackRepo { override fun count() = 29 }\nclass TrackVm(private val repo: TrackRepo) { fun load() = repo.count() }\nfun main() {\n  println("Hilt injected tracks: \${TrackVm(FakeTrackRepo()).load()}")\n}`,
          expectedOutput: 'Hilt injected tracks: 29',
          lineByLine: [{ line: 'TrackVm(FakeTrackRepo()).load()', explanation: 'Shows constructor injection allowing instant zero-network unit testing.' }],
          exercise: {
            title: 'Hilt Scope Lifetime Classifier',
            question: 'Map `"RoomDatabase"` -> `"SingletonComponent"`, `"SaveDraftUseCase"` -> `"ViewModelComponent"`, `"ActivityHelper"` -> `"ActivityComponent"` in Kotlin.',
            requirements: ['Assign correct Hilt DI component scope cleanly'],
            starterCode: `fun hiltComponent(dep: String): String = ""\nfun main() { println("\${hiltComponent("RoomDatabase")}|\${hiltComponent("SaveDraftUseCase")}") }`,
            hint: 'Use `when (dep)` cleanly.',
            testCases: [{ input: '', expectedOutput: 'SingletonComponent|ViewModelComponent' }],
            solutionCode: `fun hiltComponent(dep: String): String = when (dep) {\n  "RoomDatabase" -> "SingletonComponent"\n  "SaveDraftUseCase" -> "ViewModelComponent"\n  else -> "ActivityComponent"\n}\nfun main() { println("\${hiltComponent("RoomDatabase")}|\${hiltComponent("SaveDraftUseCase")}") }`,
            solutionExplanation: 'Prevents scope mismatches and singleton leaks in Dagger/Hilt.'
          },
          mcqs: [
            { q: 'Immediate crash at launch if a `MainActivity` has `@AndroidEntryPoint` while `AndroidManifest` `Application` forgot `@HiltAndroidApp`?', opts: ['Silent fallback', '`IllegalStateException: Hilt Activity must be attached to an @HiltAndroidApp Application`!', 'Room closes', 'Compile succeeds without Activity'], ans: 1, exp: 'Register `MyApp : Application()` in both Manifest `android:name` and `@HiltAndroidApp`.' },
            { q: 'Why prefer constructor-injected interface `TrackRepository` inside `@HiltViewModel` over `RetrofitClient.instance`?', opts: ['Shorter UI', 'Lets JVM unit tests pass fast in-memory `FakeTrackRepository` without touching SQLite or HTTP!', 'Required by Compose', 'Smaller APK'], ans: 1, exp: 'Fast pure-JVM unit tests run in milliseconds.' },
            { q: 'Correct Hilt component for a single app-wide `OkHttpClient` + `AppDatabase` instance?', opts: ['`ActivityComponent`', '`SingletonComponent` (`@InstallIn(SingletonComponent::class)`)!', '`FragmentComponent`', '`ViewComponent`'], ans: 1, exp: 'Shares one thread pool & DB connection pool cleanly across the entire app.' },
            { q: 'Why prefer `@Binds` over `@Provides` when mapping `TrackRepoImpl` to interface `TrackRepository`?', opts: ['No difference', '`@Binds` is abstract and generates zero factory wrapper methods, shrinking Dagger generated bytecode!', '`@Provides` forbids interfaces', '`@Binds` skips constructor'], ans: 1, exp: 'Save `@Provides` solely for builder-created classes (`Room.databaseBuilder`, `Retrofit.Builder`).' },
            { q: 'Where does Hilt `@ViewModelScoped` dependency get cleaned up?', opts: ['Never', 'When the owning `ViewModel.onCleared()` destroys cleanly after screen exit!', 'On rotation', 'Every frame'], ans: 1, exp: 'Survives configuration rotations cleanly alongside the ViewModel.' }
          ]
        },
        {
          id: 'and-paging3-offline-sync',
          title: 'Paging 3 Infinite Feeds & Offline-First RemoteMediator Sync',
          chapterTitle: 'Chapter 2: Data & Persistence',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['PagingSource vs RemoteMediator + Room', 'cachedIn(viewModelScope) preventing re-load on rotation', 'LoadState banners (Refresh, Append, Error/Retry)', 'Stable key indexing in Paged lists'],
          shortSummary: 'Stream massive paginated REST catalogs cleanly via **Jetpack Paging 3**, keeping `Flow<PagingData<T>>` cached across rotations with `cachedIn(viewModelScope)` and offline Room caching via `RemoteMediator`.',
          whyImportant: 'Omitting `.cachedIn(viewModelScope)` restarts infinite scroll back to Page 1 cleanly on every screen rotation or tab return!',
          realWorldUse: 'Infinite news feeds, search catalogs, order histories, and social timelines.',
          explanation: [
            'Combine `RemoteMediator` + `PagingSource` from Room so Room remains the single source of truth—pages fetched over HTTP write atomically into Room while Paging streams slices lazily!',
            'Always chain **`.cachedIn(viewModelScope)`** onto `Pager(...).flow` AND handle `LoadState.Loading` / `LoadState.Error` cleanly with Retry buttons.'
          ],
          howItWorks: '`Pager` requests `loadSize` chunks automatically as the user scrolls within `prefetchDistance` items of the list boundary.',
          syntax: `val flow = Pager(PagingConfig(pageSize = 20)) { dao.pagingSource() }.flow.cachedIn(viewModelScope)`,
          keyRules: ['ALWAYS attach `.cachedIn(viewModelScope)` onto Paging flows in ViewModel.', 'Keep `PagingConfig.pageSize` balanced (`20–30`) with `enablePlaceholders = false` unless item heights are fixed.'],
          commonMistakes: ['Creating `Pager(...).flow` inside Compose `remember` or Fragment body breaks across configuration changes!', 'Using `RemoteMediator` without clearing stale rows inside `LoadType.REFRESH` SQLite transaction leaves deleted server items lingering!'],
          terminology: [
            { term: 'RemoteMediator', definition: 'Paging 3 coordinator syncing network pages into Room SQLite as the single offline-ready source of truth.' },
            { term: 'cachedIn(viewModelScope)', definition: 'Paging Flow operator retaining active loaded pages cleanly across device rotations.' }
          ],
          code: `fun handleLoadType(loadType: String): String = when (loadType) {\n  "REFRESH" -> "CLEAR_STALE_AND_INSERT_P1"\n  "APPEND" -> "FETCH_NEXT_CURSOR"\n  else -> "PREPEND_OR_SKIP"\n}\nfun main() {\n  println(handleLoadType("REFRESH"))\n  println(handleLoadType("APPEND"))\n}`,
          expectedOutput: 'CLEAR_STALE_AND_INSERT_P1\nFETCH_NEXT_CURSOR',
          lineByLine: [{ line: '"REFRESH" -> "CLEAR_STALE_AND_INSERT_P1"', explanation: 'Refreshes Room cache transactionally without leaving deleted items behind.' }],
          exercise: {
            title: 'Paging LoadState Banner Mapper',
            question: 'Write `pagingFooter(isLoading: Boolean, hasError: Boolean): String` returning `"SHOW_SPINNER"`, `"SHOW_RETRY"`, or `"IDLE"`.',
            requirements: ['Prioritize loading -> error -> idle footer cleanly'],
            starterCode: `fun pagingFooter(isLoading: Boolean, hasError: Boolean): String = ""\nfun main() { println("\${pagingFooter(false, true)}|\${pagingFooter(true, false)}") }`,
            hint: 'Use `when` cleanly.',
            testCases: [{ input: '', expectedOutput: 'SHOW_RETRY|SHOW_SPINNER' }],
            solutionCode: `fun pagingFooter(isLoading: Boolean, hasError: Boolean): String = when {\n  isLoading -> "SHOW_SPINNER"\n  hasError -> "SHOW_RETRY"\n  else -> "IDLE"\n}\nfun main() { println("\${pagingFooter(false, true)}|\${pagingFooter(true, false)}") }`,
            solutionExplanation: 'Surfaces clear infinite-scroll retry buttons on flaky mobile networks.'
          },
          mcqs: [
            { q: 'Why does rotating the screen reset a `Paging 3` list back to Page 1 if `.cachedIn(viewModelScope)` was omitted?', opts: ['Bug in Compose', 'Collecting a cold `Pager.flow` directly re-creates a brand-new `PagingSource` on rotation unless cached inside `viewModelScope`!', 'Room clears table', 'RecyclerView resets'], ans: 1, exp: '`.cachedIn(viewModelScope)` shares active paged snapshots across rotations.' },
            { q: 'What bug occurs in `RemoteMediator` when `loadType == LoadType.REFRESH` inserts page 1 WITHOUT calling `dao.clearAll()` inside `db.withTransaction`?', opts: ['Crashes app', 'Old deleted items from yesterday stay mixed into local DB alongside fresh results!', 'Stops scrolling', 'Disables Retrofit'], ans: 1, exp: 'Run `clear` + `insertAll` atomically inside one Room transaction on `REFRESH`.' },
            { q: 'Which `LoadType` fires when a user reaches near the bottom of `LazyColumn` / `RecyclerView`?', opts: ['`REFRESH`', '`APPEND`!', '`PREPEND`', '`RESET`'], ans: 1, exp: '`APPEND` fetches older/next pages past the end of loaded data.' },
            { q: 'Why add a `Retry` button wired to `pagingItems.retry()` inside `LoadState.Error`?', opts: ['Looks cool', 'Re-attempts ONLY the failed page (`APPEND` or `REFRESH`) without wiping already-loaded upper items!', 'Restarts Activity', 'Clears Room'], ans: 1, exp: 'Preserves user scroll progress cleanly after brief tunnel connectivity drops.' },
            { q: 'Why set `RemoteKeys` table inside Room rather than relying solely on `item.id` as cursor?', opts: ['Faster math', 'Cursor/page numbers frequently differ from sorted item IDs (e.g., popularity/date sorting)!', 'Required by Compose', 'Smaller strings'], ans: 1, exp: '`RemoteKeys` stores `prevKey` and `nextKey` reliably per cached row.' }
          ]
        },
        {
          id: 'and-notifications-media-sensors',
          title: 'Notifications (Channels & Android 13+), CameraX & MediaStore',
          chapterTitle: 'Chapter 2: Data & Persistence',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['NotificationChannel mandatory >= Android 8', 'POST_NOTIFICATIONS runtime prompt >= Android 13', 'PendingIntent FLAG_IMMUTABLE security', 'CameraX & Scoped Storage MediaStore (no broad storage perms)'],
          shortSummary: 'Build compliant Android notifications (`NotificationChannel`, `POST_NOTIFICATIONS`, `FLAG_IMMUTABLE` PendingIntents) and scoped CameraX/Photo Picker flows cleanly without legacy storage permissions.',
          whyImportant: 'Omitting `NotificationChannel` silently drops ALL notifications on Android 8+—and missing `FLAG_IMMUTABLE` throws crashes on Android 12+!',
          realWorldUse: 'FCM push alerts, Android Photo Picker avatar uploads, QR scanners with CameraX, and receipts.',
          explanation: [
            'Create `NotificationChannel` (idempotent on boot), check `POST_NOTIFICATIONS` runtime permission on Android 13+ (API 33+), and ALWAYS build `PendingIntent` with `PendingIntent.FLAG_IMMUTABLE` unless inline reply requires mutability.',
            'Use Android’s zero-permission **Photo Picker (`PickVisualMedia`)** for user-selected gallery photos instead of requesting invasive broad `READ_EXTERNAL_STORAGE`!'
          ],
          howItWorks: 'Scoped Storage isolates app media directories cleanly while Photo Picker grants temporary read URIs strictly for chosen items.',
          syntax: `val pi = PendingIntent.getActivity(ctx, 0, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)`,
          keyRules: ['Set `PendingIntent.FLAG_IMMUTABLE` on notification Intents cleanly.', 'Prefer Photo Picker (`PickVisualMedia`) over broad external storage permissions for Play Store compliance.'],
          commonMistakes: ['Passing `0` instead of `FLAG_IMMUTABLE` crashes on Android 12+ (`Targeting S+ requires that one of FLAG_IMMUTABLE or FLAG_MUTABLE be specified`)!', 'Requesting `READ_MEDIA_IMAGES` just to pick one profile avatar triggers Google Play Store Photo/Video permission rejection!'],
          terminology: [
            { term: 'PendingIntent.FLAG_IMMUTABLE', definition: 'Android 12+ security flag preventing receiving apps from mutating wrapped `Intent` extras inside notifications.' },
            { term: 'PickVisualMedia', definition: 'System Android Photo Picker UI granting one-photo URI access with ZERO broad gallery storage permissions.' }
          ],
          code: `fun notificationCheck(apiLevel: Int, hasChannel: Boolean, hasImmutableFlag: Boolean): String {\n  if (apiLevel >= 26 && !hasChannel) return "SILENT_DROP_NO_CHANNEL"\n  if (apiLevel >= 31 && !hasImmutableFlag) return "CRASH_MISSING_FLAG"\n  return "NOTIF_POSTED"\n}\nfun main() {\n  println(notificationCheck(34, true, true))\n  println(notificationCheck(34, true, false))\n}`,
          expectedOutput: 'NOTIF_POSTED\nCRASH_MISSING_FLAG',
          lineByLine: [{ line: 'apiLevel >= 31 && !hasImmutableFlag', explanation: 'Catches missing Android 12+ PendingIntent immutability flags cleanly.' }],
          exercise: {
            title: 'Android Storage & Permission Compliance Check',
            question: 'Write Kotlin `pickGalleryMethod(needsSingleAvatar: Boolean, api: Int): String` returning `"PickVisualMedia_NoPerm"` if `needsSingleAvatar`, else `"CheckMediaPerm"` (`api >= 33` -> `"READ_MEDIA_IMAGES"` else `"READ_EXTERNAL_STORAGE"`).',
            requirements: ['Prefer zero-permission Photo Picker for single uploads cleanly'],
            starterCode: `fun pickGalleryMethod(needsSingleAvatar: Boolean, api: Int): String = ""\nfun main() { println("\${pickGalleryMethod(true, 34)}|\${pickGalleryMethod(false, 34)}") }`,
            hint: 'Check `needsSingleAvatar`, then `api >= 33`.',
            testCases: [{ input: '', expectedOutput: 'PickVisualMedia_NoPerm|READ_MEDIA_IMAGES' }],
            solutionCode: `fun pickGalleryMethod(needsSingleAvatar: Boolean, api: Int): String {\n  if (needsSingleAvatar) return "PickVisualMedia_NoPerm"\n  return if (api >= 33) "READ_MEDIA_IMAGES" else "READ_EXTERNAL_STORAGE"\n}\nfun main() { println("\${pickGalleryMethod(true, 34)}|\${pickGalleryMethod(false, 34)}") }`,
            solutionExplanation: 'Passes strict Google Play Photo/Video declaration reviews automatically.'
          },
          mcqs: [
            { q: 'Why does Google Play Console REJECT apps requesting `READ_MEDIA_IMAGES` solely to let users change a profile picture?', opts: ['Too slow', 'Google mandates using Android’s zero-permission system **Photo Picker (`PickVisualMedia`)** for one-off/occasional media selection!', 'Kotlin bug', 'iOS rule only'], ans: 1, exp: 'Reserve `READ_MEDIA_IMAGES` strictly for full gallery/backup apps.' },
            { q: 'What happens if you create a `PendingIntent` on Android 12+ (API 31+) with `flags = PendingIntent.FLAG_UPDATE_CURRENT` ONLY?', opts: ['Works silently', 'Throws `IllegalArgumentException` unless `PendingIntent.FLAG_IMMUTABLE` (or `FLAG_MUTABLE`) is ORed in!', 'Drops icon', 'Delays alarm'], ans: 1, exp: 'Always include `FLAG_IMMUTABLE` on notification intents.' },
            { q: 'Why did notifications stop showing altogether on an Android 10 test phone after raising `targetSdk >= 26`?', opts: ['Broken sound', 'Missing `NotificationChannel` registration on `NotificationManager`!', 'Missing Room', 'Bad Gradle version'], ans: 1, exp: 'Android 8.0+ discards any notification missing a registered `channelId`.' },
            { q: 'Which runtime permission must Android 13+ (API 33+) apps request before notifications appear?', opts: ['`INTERNET`', '`Manifest.permission.POST_NOTIFICATIONS`!', '`WAKE_LOCK`', '`ACCESS_WIFI_STATE`'], ans: 1, exp: 'Prompt thoughtfully after explaining notification benefits.' },
            { q: 'Why prefer **CameraX** over old low-level `Camera2` APIs for in-app document/QR scanning?', opts: ['Needs less XML', 'Lifecycle-aware binding (`bindToLifecycle`) handles device camera quirks cleanly across thousands of phones!', 'Skips permissions', 'No Kotlin needed'], ans: 1, exp: 'Handles lifecycle pause/resume & vendor HAL bugs consistently.' }
          ]
        }
      ]
    },
    {
      id: 'and-m3-permissions-testing-perf',
      title: 'Module 3: Permissions, Testing, Security & Performance Engineering',
      description: 'Master runtime permissions, Espresso/JUnit + Turbine testing, ProGuard/R8 shrinking, Baseline Profiles, LeakCanary, and accessibility.',
      topics: [
        {
          id: 'and-permissions-testing',
          title: 'Runtime Permissions, Espresso UI & JUnit + Turbine Flow Testing',
          chapterTitle: 'Chapter 3: Quality, Testing & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['RequestMultiplePermissions & shouldShowRequestPermissionRationale', 'JUnit4/5 + MockK + kotlinx-coroutines-test', 'Testing StateFlows reliably with CashApp Turbine', 'Espresso IdlingResources & Robolectric fast UI specs'],
          shortSummary: 'Test `ViewModel` coroutine pipelines deterministically with `UnconfinedTestDispatcher` & **Turbine**, enforce strict runtime permissions safely, and eliminate flaky Espresso waits.',
          whyImportant: 'Testing `StateFlow` without `runTest` + `Dispatchers.setMain(testDispatcher)` fails with `"Module with the Main dispatcher had failed to initialize"`—and using `Thread.sleep()` in Espresso makes CI horribly flaky!',
          realWorldUse: 'Automated PR test gates, regression-free ViewModels, and reliable runtime permission UX.',
          explanation: [
            'Override `Dispatchers.setMain` in JVM unit tests using `StandardTestDispatcher` / `UnconfinedTestDispatcher`, and assert sequential `StateFlow` emissions cleanly with **Turbine** (`vm.uiState.test { assertEquals(..., awaitItem()) }`)!',
            'Check `shouldShowRequestPermissionRationale` cleanly before guiding permanently denied users into `ACTION_APPLICATION_DETAILS_SETTINGS`.'
          ],
          howItWorks: '`runTest` skips virtual coroutine `delay()` time instantly in memory while `StandardTestDispatcher` lets tests control exact coroutine execution ticks.',
          syntax: `vm.uiState.test { assertEquals(Loading, awaitItem()); assertEquals(Success, awaitItem()) }`,
          keyRules: ['Inject `TestDispatcher` / reset `Dispatchers.resetMain()` cleanly in `@After`.', 'Replace `Thread.sleep` inside Espresso tests with `IdlingResource` or deterministic fake repositories.'],
          commonMistakes: ['Putting `Thread.sleep(2000)` in Espresso UI tests slows CI and breaks randomly on loaded runners!', 'Leaving `Dispatchers.IO` hardcoded inside `ViewModel` breaks deterministic `runTest` timing (inject `DispatcherProvider`!).'],
          terminology: [
            { term: 'Turbine', definition: 'Small CashApp Kotlin testing library cleanly asserting sequential async `Flow` emissions (`awaitItem()`).' },
            { term: 'MainDispatcherRule', definition: 'JUnit test rule swapping `Dispatchers.Main` to a `TestDispatcher` before each ViewModel unit test.' }
          ],
          code: `fun testDecision(rationale: Boolean, granted: Boolean): String = when {\n  granted -> "PROCEED"\n  rationale -> "SHOW_WHY_UI"\n  else -> "PROMPT_OR_SETTINGS"\n}\nfun main() {\n  println(testDecision(true, false))\n  println(testDecision(false, true))\n}`,
          expectedOutput: 'SHOW_WHY_UI\nPROCEED',
          lineByLine: [{ line: 'rationale -> "SHOW_WHY_UI"', explanation: 'Explains permission value politely after initial user denial.' }],
          exercise: {
            title: 'Unit Test Dispatcher Injection Check',
            question: 'Return `"DETERMINISTIC"` if `!hardcodedIO && mainOverridden`, else `"FLAKY_TEST"` in Kotlin.',
            requirements: ['Verify injected dispatchers and MainDispatcherRule cleanly'],
            starterCode: `fun auditVmTest(hardcodedIO: Boolean, mainOverridden: Boolean): String = ""\nfun main() { println("\${auditVmTest(false, true)}|\${auditVmTest(true, true)}") }`,
            hint: 'Return `if (!hardcodedIO && mainOverridden) "DETERMINISTIC" else "FLAKY_TEST"`.',
            testCases: [{ input: '', expectedOutput: 'DETERMINISTIC|FLAKY_TEST' }],
            solutionCode: `fun auditVmTest(hardcodedIO: Boolean, mainOverridden: Boolean): String = if (!hardcodedIO && mainOverridden) "DETERMINISTIC" else "FLAKY_TEST"\nfun main() { println("\${auditVmTest(false, true)}|\${auditVmTest(true, true)}") }`,
            solutionExplanation: 'Makes coroutine timing predictable and fast across CI builds.'
          },
          mcqs: [
            { q: 'Immediate exception when running a `ViewModel` unit test calling `viewModelScope.launch` on pure JVM without `Dispatchers.setMain(...)`?', opts: ['`OutOfMemory`', '`IllegalStateException: Module with the Main dispatcher had failed to initialize`!', '`NullPointerException` on XML', '`NetworkOnMainThread`'], ans: 1, exp: 'Use a JUnit `MainDispatcherRule` setting a `TestDispatcher` cleanly.' },
            { q: 'Why NEVER put `Thread.sleep(3000)` inside Espresso / UI automated tests?', opts: ['Syntax bug', 'Causes non-deterministic random test flakes on busy CI runners AND bloats test runtime—use fake repos / `IdlingResource`!', 'Android forbids sleep', 'Clears SQLite'], ans: 1, exp: 'Wait strictly on deterministic state synchronization.' },
            { q: 'Why inject a `DispatcherProvider` instead of writing `withContext(Dispatchers.IO)` directly everywhere?', opts: ['Shorter word', 'Tests pass `TestDispatcher` cleanly so background `runTest` awaits work synchronously with zero race conditions!', 'Faster ART', 'Enables Hilt'], ans: 1, exp: 'Essential clean concurrency testing pattern.' },
            { q: 'Cleanest Kotlin library to verify sequential emissions (`Loading -> Error`) on `StateFlow` in unit tests?', opts: ['`SharedPreferences`', '**Turbine** (`.test { assertEquals(..., awaitItem()) }`)!', '`OkHttp`', '`ProGuard`'], ans: 1, exp: 'Cancels infinite `StateFlow` collectors cleanly at the end of `.test {}`!' },
            { q: 'What boolean helps detect when the user denied permission once and might benefit from an explanatory banner before re-asking?', opts: ['`isGranted`', '`ActivityCompat.shouldShowRequestPermissionRationale(...)`!', '`isFinishing`', '`canGoBack`'], ans: 1, exp: 'Guides respectful permission UX.' }
          ]
        },
        {
          id: 'and-r8-proguard-shrink',
          title: 'R8 Minification, ProGuard Rules & App Size Optimization',
          chapterTitle: 'Chapter 3: Quality, Testing & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['isMinifyEnabled = true & isShrinkResources = true', 'Why Gson reflection breaks silently under R8 without @Keep', 'Kotlinx Serialization R8 friendliness', 'App Size Analyzer & ABI splits'],
          shortSummary: 'Cut shipping APK/AAB download sizes dramatically using **R8 minification** (`isMinifyEnabled = true`) and **resource shrinking** while avoiding reflection DTO crashes.',
          whyImportant: 'Shipping with `isMinifyEnabled = false` balloons app size cleanly and leaves class/method names human-readable in reverse-engineered APKs—while turning R8 ON without testing breaks Gson DTOs!',
          realWorldUse: 'Play Store release optimization, obfuscation, and debugging Play Console crash mapping files.',
          explanation: [
            'Turn on BOTH `isMinifyEnabled = true` AND `isShrinkResources = true` in `release` `buildTypes` to strip unused library methods/resources and obfuscate symbol names.',
            'Because R8 strips unreferenced fields, ALWAYS verify release builds locally (`assembleRelease`), annotate DTOs or use **Kotlinx Serialization** (which generates R8-safe serializers at compile time!), and upload `mapping.txt` automatically!'
          ],
          howItWorks: 'R8 performs whole-program tree shaking, dead-code elimination, class inlining, and identifier shortening in a single compiler step.',
          syntax: `buildTypes { release { isMinifyEnabled = true; isShrinkResources = true } }`,
          keyRules: ['ALWAYS QA the actual `release` R8-minified APK before uploading to Play Store.', 'Use `@Keep` or `proguard-rules.pro` `-keep` solely on reflection-loaded DTO classes (or prefer Kotlinx Serialization).'],
          commonMistakes: ['Putting `-keep class com.app.** { *; }` disables shrinking across your whole app blindly!', 'Testing ONLY Debug builds hides Gson `NullPointerException` caused by obfuscated DTO field names (`a`, `b`)!'],
          terminology: [
            { term: 'R8 Shrinking', definition: 'Android compiler step stripping unused code, shortening names, and optimizing bytecode for release.' },
            { term: 'mapping.txt', definition: 'Obfuscation lookup table uploaded to Google Play Console so crash traces de-obfuscate cleanly.' }
          ],
          code: `fun r8Check(minifyOn: Boolean, shrinkResOn: Boolean, releaseTested: Boolean): String {\n  if (!minifyOn || !shrinkResOn) return "BLOATED_BINARY"\n  return if (releaseTested) "SHIP_SAFE" else "QA_RELEASE_REQUIRED"\n}\nfun main() {\n  println(r8Check(true, true, true))\n  println(r8Check(true, false, true))\n}`,
          expectedOutput: 'SHIP_SAFE\nBLOATED_BINARY',
          lineByLine: [{ line: 'if (!minifyOn || !shrinkResOn)', explanation: 'Enforces both R8 code and resource stripping on shipping builds.' }],
          exercise: {
            title: 'R8 ProGuard Safety Evaluator',
            question: 'Return `"SAFE_SERIALIZATION"` for `"kotlinx"`, `"ADD_KEEP_RULE"` for `"gson"`, else `"AVOID_WILDCARD_KEEP"` for `"keepAll"` in Kotlin.',
            requirements: ['Contrast safe codegen serialization vs reflection keep rules cleanly'],
            starterCode: `fun r8Advice(kind: String): String = ""\nfun main() { println("\${r8Advice("kotlinx")}|\${r8Advice("gson")}") }`,
            hint: 'Match `"kotlinx"` and `"gson"` cleanly.',
            testCases: [{ input: '', expectedOutput: 'SAFE_SERIALIZATION|ADD_KEEP_RULE' }],
            solutionCode: `fun r8Advice(kind: String): String = when (kind) {\n  "kotlinx" -> "SAFE_SERIALIZATION"\n  "gson" -> "ADD_KEEP_RULE"\n  else -> "AVOID_WILDCARD_KEEP"\n}\nfun main() { println("\${r8Advice("kotlinx")}|\${r8Advice("gson")}") }`,
            solutionExplanation: 'Prevents obfuscated network parsing failures cleanly.'
          },
          mcqs: [
            { q: 'Why does an app using `Gson` suddenly parse ALL API JSON properties as `null` ONLY in Release builds (never Debug)?', opts: ['HTTPS bug', 'R8 renamed DTO class field names (`userName` -> `a`), so reflection-based `Gson` can no longer match JSON keys unless guarded via `@SerializedName` / `@Keep`!', 'Debug caches network', 'ART disabled'], ans: 1, exp: 'Use `@SerializedName` + keep rules or switch cleanly to compile-time Kotlinx Serialization!' },
            { q: 'Why enable `isShrinkResources = true` alongside `isMinifyEnabled = true`?', opts: ['No effect', 'Strips unused drawables/layouts left behind by third-party libraries cleanly—shrinking download size!', 'Deletes Room tables', 'Enables Hilt'], ans: 1, exp: '`isShrinkResources` requires `isMinifyEnabled = true` first.' },
            { q: 'Why upload `mapping.txt` (generated per release `.aab`) to Play Console / Crashlytics?', opts: ['Fixes UI colors', 'Translates obfuscated `a.b.c()` crash frames back into readable Kotlin filenames & line numbers!', 'Required for icons', 'Faster Gradle'], ans: 1, exp: 'Automated automatically inside Play `.aab` bundles.' },
            { q: 'Bad anti-pattern in `proguard-rules.pro` when fixing one crash?', opts: ['Keep exact DTO', 'Adding `-keep class com.mycompany.** { *; }`, which defeats obfuscation & shrinking across the whole app!', 'Using `@Keep` on 1 class', 'Using `minifyEnabled`'], ans: 1, exp: 'Keep only minimal targeted classes/annotations.' },
            { q: 'True statement about `BuildConfig.DEBUG` inside `release` builds?', opts: ['Remains true', '`false`—and R8 strips dead debug-only logging blocks inside `if (BuildConfig.DEBUG)` completely out of the APK!', 'Set by server', 'Always null'], ans: 1, exp: 'Dead-code elimination keeps release binaries lean and private.' }
          ]
        },
        {
          id: 'and-baseline-profiles-perf',
          title: 'Baseline Profiles, Cold Start, ANR Prevention & LeakCanary',
          chapterTitle: 'Chapter 3: Quality, Testing & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Cold start TTID / TTFD metrics', 'Baseline Profiles eliminating initial JIT jank', 'StrictMode & LeakCanary memory leak hunting', 'ANR 5-second watchdog rules'],
          shortSummary: 'Eliminate first-launch scroll stutter with **Baseline Profiles**, stay far clear of 5-second ANR limits with **StrictMode**, and hunt Activity leaks with **LeakCanary**.',
          whyImportant: 'Android’s Play Store metrics track **Slow Cold Starts** and **ANR Rates** directly in Google Play Vitals—exceeding thresholds hurts Play Store search ranking!',
          realWorldUse: 'Fast 400ms cold startup, glitch-free first scroll, and zero OutOfMemory crashes.',
          explanation: [
            '**Baseline Profiles** (`baseline-prof.txt`) precompile critical startup and Compose/RecyclerView hot code paths ahead-of-time right at Play Store install via ART Cloud Profiles, cutting launch/scroll jank by ~30%!',
            'Enable `StrictMode` in Debug builds (`detectAll()`) to catch sneaky disk/network reads on `Dispatchers.Main` immediately, and bundle `debugImplementation(leakCanary)` to spot retained Activities automatically!'
          ],
          howItWorks: 'ART reads packaged `baseline-prof.txt` metadata during APK install to AOT-compile startup methods before the user taps the app icon once.',
          syntax: `debugImplementation("com.squareup.leakcanary:leakcanary-android:2.14")`,
          keyRules: ['Generate and ship a Baseline Profile covering startup & primary scroll flows.', 'Inspect LeakCanary & Android Vitals cold-start/ANR thresholds before major Play releases.'],
          commonMistakes: ['Initializing heavy SDKs synchronously inside `Application.onCreate()` blocks frame 1 before `MainActivity` even starts!', 'Ignoring `reportFullyDrawn()` means Play Vitals only sees blank shell TTID instead of true TTFD (Time to Full Display).'],
          terminology: [
            { term: 'Baseline Profile', definition: 'List of hot Kotlin classes/methods precompiled ahead-of-time by ART on install to banish first-run jank.' },
            { term: 'ANR (Application Not Responding)', definition: 'System dialog triggered when Android’s UI main thread remains blocked for ~5 seconds.' }
          ],
          code: `fun vitalsStatus(coldStartMs: Int, anrRatePct: Double): String {\n  if (anrRatePct > 0.47) return "PLAY_VITALS_BAD_ANR"\n  if (coldStartMs > 5000) return "SLOW_COLD_START"\n  return "VITALS_HEALTHY"\n}\nfun main() {\n  println(vitalsStatus(620, 0.08))\n  println(vitalsStatus(600, 0.65))\n}`,
          expectedOutput: 'VITALS_HEALTHY\nPLAY_VITALS_BAD_ANR',
          lineByLine: [{ line: 'anrRatePct > 0.47', explanation: 'Mirrors Google Play Vitals bad-behavior threshold monitoring ANR rates cleanly.' }],
          exercise: {
            title: 'Play Vitals & Startup Audit',
            question: 'Return `"DEFER_INITS"` if `syncSdksInApp > 0`, `"ADD_BASELINE_PROF"` if `!hasBaseline`, else `"FAST_LAUNCH"` in Kotlin.',
            requirements: ['Prioritize removing synchronous `Application.onCreate` blockers and adding Baseline Profiles'],
            starterCode: `fun startupAudit(syncSdksInApp: Int, hasBaseline: Boolean): String = ""\nfun main() { println("\${startupAudit(2, true)}|\${startupAudit(0, true)}") }`,
            hint: 'Use `when` cleanly.',
            testCases: [{ input: '', expectedOutput: 'DEFER_INITS|FAST_LAUNCH' }],
            solutionCode: `fun startupAudit(syncSdksInApp: Int, hasBaseline: Boolean): String = when {\n  syncSdksInApp > 0 -> "DEFER_INITS"\n  !hasBaseline -> "ADD_BASELINE_PROF"\n  else -> "FAST_LAUNCH"\n}\nfun main() { println("\${startupAudit(2, true)}|\${startupAudit(0, true)}") }`,
            solutionExplanation: 'Targets the two highest-leverage cold-start speedups on Android.'
          },
          mcqs: [
            { q: 'How do **Baseline Profiles** speed up cold launch and first RecyclerView/Compose scroll for Play Store users?', opts: ['Compresses PNGs', 'Instructs Android ART on install to AOT-compile startup & hot rendering paths before first open!', 'Skips ViewModel', 'Clears cache'], ans: 1, exp: 'Avoids slow JIT warm-up stutter during the crucial first session.' },
            { q: 'What triggers Google Play Console "Bad Behavior" visibility penalties in **Android Vitals**?', opts: ['Using Compose', 'Exceeding crash / **ANR rate (`>0.47%`)** / excessive wakeups thresholds!', 'Having Dark Mode', 'Using Retrofit'], ans: 1, exp: 'Monitor Android Vitals ANRs continuously per rollout.' },
            { q: 'Best debug-only Gradle dependency that detects leaked `Activity`, `Fragment`, and `View` trees automatically?', opts: ['Retrofit', '**LeakCanary** (`debugImplementation`)!', 'Glide', 'Room'], ans: 1, exp: 'Never bundle LeakCanary in `release` builds (`debugImplementation` keeps it debug-only!).' },
            { q: 'Why avoid initializing 6 third-party analytics/ad SDKs synchronously inside `Application.onCreate()`?', opts: ['Breaks Gradle', 'Every heavy classloader/disk init runs BEFORE `MainActivity` draws its first frame, bloating cold TTID!', 'Clears DataStore', 'Disables Back button'], ans: 1, exp: 'Use `App Startup` lazy initialization cleanly.' },
            { q: 'What Android debug utility throws warnings/violations the instant accidental disk or SQL reads touch `Dispatchers.Main`?', opts: ['Logcat', '**`StrictMode.ThreadPolicy`**!', 'ViewBinding', 'WorkManager'], ans: 1, exp: 'Catches main-thread I/O regressions early in dev.' }
          ]
        },
        {
          id: 'and-security-play-integrity',
          title: 'Android App Security, Network Security Config, App Check & Deep Links',
          chapterTitle: 'Chapter 3: Quality, Testing & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['network_security_config.xml cleartextTrafficPermitted="false"', 'WebView JS disabled & HTTPS allow-lists', 'Play Integrity API server verification', 'Tapjacking filterTouchesWhenObscured & FLAG_SECURE'],
          shortSummary: 'Harden production Android apps against cleartext eavesdropping (`network_security_config.xml`), WebView RCE, unexported component hijacking, and fraudulent API clients.',
          whyImportant: 'Leaving `usesCleartextTraffic="true"` or `WebView.settings.javaScriptEnabled = true` on arbitrary links leaves production apps exposed to MitM and phishing compromises!',
          realWorldUse: 'Banking apps, fintech wallets, secure auth WebViews, and verified Play Store API backends.',
          explanation: [
            'Enforce `cleartextTrafficPermitted="false"` inside `res/xml/network_security_config.xml` cleanly (allowing `http://` ONLY in debug overrides if testing `10.0.2.2` locally!).',
            'Keep `android:allowBackup="false"` (or strict `dataExtractionRules`) on sensitive financial records, set `FLAG_SECURE` on secret PIN/recovery screens, and pair server-verified **Play Integrity API** tokens against API bots!'
          ],
          howItWorks: 'System network policies enforce TLS globally across OkHttp, WebViews, and SDKs via declarative XML security configs.',
          syntax: `<base-config cleartextTrafficPermitted="false" />`,
          keyRules: ['Disable cleartext HTTP globally via `network_security_config.xml`.', 'Keep sensitive `WebView`s off untrusted URLs; prefer Chrome Custom Tabs (`CustomTabsIntent`) for external links!'],
          commonMistakes: ['Adding `android:usesCleartextTraffic="true"` globally in `AndroidManifest.xml` to bypass local dev `http://10.0.2.2` and forgetting to remove it before release!', 'Exporting internal deep-link Activities without URI host/scheme/path validation!'],
          terminology: [
            { term: 'Chrome Custom Tabs', definition: 'Secure external browser tab sharing system cookies/passwords cleanly instead of vulnerable embedded WebViews.' },
            { term: 'Play Integrity API', definition: 'Google Play attestation verdict letting your backend confirm requests originate from a genuine Play-installed binary.' }
          ],
          code: `fun webGuard(host: String, isCustomTab: Boolean): String {\n  if (host != "codepulse.dev" && !isCustomTab) return "OPEN_IN_CUSTOM_TAB_ONLY"\n  return "TRUSTED_ORIGIN"\n}\nfun main() {\n  println(webGuard("evil.example", false))\n  println(webGuard("codepulse.dev", false))\n}`,
          expectedOutput: 'OPEN_IN_CUSTOM_TAB_ONLY\nTRUSTED_ORIGIN',
          lineByLine: [{ line: 'host != "codepulse.dev" && !isCustomTab', explanation: 'Routes untrusted third-party URLs strictly into Chrome Custom Tabs safely.' }],
          exercise: {
            title: 'Android Release Security Evaluator',
            question: 'Return `"SECURE_RELEASE"` if `!cleartextAllowed && backupRestricted && verifiedLinks`, else `"HARDEN_REQUIRED"` in Kotlin.',
            requirements: ['Verify cleartext TLS block, backup exclusions, and App Link verification'],
            starterCode: `fun securityAudit(cleartextAllowed: Boolean, backupRestricted: Boolean, verifiedLinks: Boolean): String = ""\nfun main() { println("\${securityAudit(false, true, true)}|\${securityAudit(true, true, true)}") }`,
            hint: 'Return `if (!cleartextAllowed && backupRestricted && verifiedLinks) "SECURE_RELEASE" else "HARDEN_REQUIRED"`.',
            testCases: [{ input: '', expectedOutput: 'SECURE_RELEASE|HARDEN_REQUIRED' }],
            solutionCode: `fun securityAudit(cleartextAllowed: Boolean, backupRestricted: Boolean, verifiedLinks: Boolean): String = if (!cleartextAllowed && backupRestricted && verifiedLinks) "SECURE_RELEASE" else "HARDEN_REQUIRED"\nfun main() { println("\${securityAudit(false, true, true)}|\${securityAudit(true, true, true)}") }`,
            solutionExplanation: 'Enforces baseline Android OWASP MASVS security checks before release.'
          },
          mcqs: [
            { q: 'Why NEVER fix a local emulator `CLEARTEXT communication not permitted` error by setting `android:usesCleartextTraffic="true"` inside main `AndroidManifest.xml`?', opts: ['Breaks Retrofit', 'Leaves plaintext `http://` MITM security disabled for ALL release users cleanly—use `src/debug/res/xml/network_security_config.xml` instead!', 'Stops dark mode', 'Disables Gradle'], ans: 1, exp: 'Isolate `10.0.2.2` exceptions strictly to `debug` source sets!' },
            { q: 'Best practice launching external websites (Terms, OAuth, Docs) inside Android apps?', opts: ['Embedded `WebView` with JS bridge', '**Chrome Custom Tabs** (`CustomTabsIntent`) isolating untrusted pages safely away from app data!', 'External `Intent` with HTTP', 'Static HTML'], ans: 1, exp: 'Fast, secure, and respects password managers.' },
            { q: 'Window flag preventing screenshots, screen-recording apps, and recents-switcher previews on banking recovery/PIN screens?', opts: ['`FLAG_FULLSCREEN`', '`WindowManager.LayoutParams.FLAG_SECURE`!', '`FLAG_KEEP_SCREEN_ON`', '`FLAG_IMMUTABLE`'], ans: 1, exp: 'Blacks out screen captures cleanly on sensitive screens.' },
            { q: 'Why prefer server-verified **Play Integrity** tokens over trusting local `isRooted()` checks inside Kotlin?', opts: ['Shorter JSON', 'Attacker-modified APKs easily patch local `if (isRooted)` checks, whereas Play Integrity hardware attestations are signed by Google & verified on YOUR backend!', 'Faster UI', 'Skips Keystore'], ans: 1, exp: 'Critical backend attestation check for high-value actions.' },
            { q: 'Manifest backup nuance for apps storing local sensitive SQLite databases on Android 12+?', opts: ['Ignored automatically', 'Configure explicit `android:dataExtractionRules` & `fullBackupContent` excluding local secret files!', 'Uses ProGuard', 'Requires Compose'], ans: 1, exp: 'Prevents unencrypted tokens from syncing into cloud backups.' }
          ]
        },
        {
          id: 'and-a11y-talkback-adaptive',
          title: 'Android Accessibility (TalkBack), Edge-to-Edge & Adaptive Foldables',
          chapterTitle: 'Chapter 3: Quality, Testing & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['contentDescription for informative icons vs null for decorative', 'Minimum 48×48dp touch targets', 'Android 15 Edge-to-Edge WindowInsets handling', 'WindowSizeClass for Tablets & Foldables'],
          shortSummary: 'Deliver inclusive Android apps supporting TalkBack screen readers, 48×48dp tap targets, Android 15 edge-to-edge system bars, and foldable `WindowSizeClass` panes.',
          whyImportant: 'Android 15 enforces edge-to-edge UI by default when targeting `targetSdk = 35`—unhandled apps see buttons overlap behind system navigation bars!',
          realWorldUse: 'Play Store accessibility audits, Pixel Fold / Galaxy Z Fold split panes, and edge-to-edge UI.',
          explanation: [
            'On `targetSdk = 35`, call `enableEdgeToEdge()` and consume `WindowInsetsCompat.Type.systemBars()` / `ime()` cleanly rather than assuming fixed status bar pixel heights.',
            'Give informative `ImageButton`s clear `contentDescription`, mark purely decorative images `importantForAccessibility="no"` (`null`), keep touch targets `>= 48dp`, and adapt layouts via `WindowSizeClass` (`Compact`, `Medium`, `Expanded`)!'
          ],
          howItWorks: 'TalkBack traverses semantic AccessibilityNodeInfo trees while `WindowInsets` notifies layouts of transparent status/nav/IME rects cleanly.',
          syntax: `enableEdgeToEdge()\nViewCompat.setOnApplyWindowInsetsListener(root) { v, insets -> ... }`,
          keyRules: ['Keep touch targets `>= 48dp` across icon buttons and switches.', 'Test Android 15 edge-to-edge bottom navigation & keyboard `ime()` insets explicitly cleanly.'],
          commonMistakes: ['Putting redundant `"Delete button"` inside `contentDescription` (TalkBack appends `"button"` automatically—just write `"Delete"`!).', 'Supporting phones only (`Compact`) and stretching giant single-column forms edge-to-edge across 12-inch tablets!'],
          terminology: [
            { term: 'Edge-to-Edge', definition: 'Android 15 default rendering app canvases behind translucent status and gesture bars via dynamic `WindowInsets`.' },
            { term: 'WindowSizeClass', definition: 'Jetpack breakpoint API categorizing screens cleanly into `Compact`, `Medium`, and `Expanded` width/height tiers.' }
          ],
          code: `fun adaptivePane(widthDp: Int): String = when {\n  widthDp >= 840 -> "TWO_PANE_LIST_DETAIL"\n  widthDp >= 600 -> "NAV_RAIL_GRID"\n  else -> "SINGLE_COLUMN_BOTTOM_NAV"\n}\nfun main() {\n  println(adaptivePane(390))\n  println(adaptivePane(900))\n}`,
          expectedOutput: 'SINGLE_COLUMN_BOTTOM_NAV\nTWO_PANE_LIST_DETAIL',
          lineByLine: [{ line: 'widthDp >= 840 -> "TWO_PANE_LIST_DETAIL"', explanation: 'Applies `Expanded` Material 3 adaptive split layout cleanly on tablets/foldables.' }],
          exercise: {
            title: 'Android WindowSizeClass & Target Guard',
            question: 'Return `"FAIL_TOUCH_DP"` if `touchDp < 48`, `"TABLET_SPLIT"` if `widthDp >= 840`, else `"PHONE_COMPACT"` in Kotlin.',
            requirements: ['Enforce Android 48dp minimum touch target AND responsive layout class'],
            starterCode: `fun auditA11yLayout(touchDp: Int, widthDp: Int): String = ""\nfun main() { println("\${auditA11yLayout(40, 390)}|\${auditA11yLayout(48, 860)}") }`,
            hint: 'Check `touchDp < 48`, then `widthDp >= 840`.',
            testCases: [{ input: '', expectedOutput: 'FAIL_TOUCH_DP|TABLET_SPLIT' }],
            solutionCode: `fun auditA11yLayout(touchDp: Int, widthDp: Int): String = when {\n  touchDp < 48 -> "FAIL_TOUCH_DP"\n  widthDp >= 840 -> "TABLET_SPLIT"\n  else -> "PHONE_COMPACT"\n}\nfun main() { println("\${auditA11yLayout(40, 390)}|\${auditA11yLayout(48, 860)}") }`,
            solutionExplanation: 'Verifies Material accessibility touch dimensions and responsive breakpoint switching.'
          },
          mcqs: [
            { q: 'Why does a `targetSdk = 35` (Android 15) app suddenly draw its top Toolbar behind the clock and bottom button under the gesture pill?', opts: ['Emulator bug', 'Android 15 enforces Edge-to-Edge by default—apply `WindowInsets` / `Modifier.systemBarsPadding()` cleanly!', 'ProGuard broke XML', 'Needs `LiveData`'], ans: 1, exp: 'Consume system bar and IME insets cleanly instead of fixed top margins.' },
            { q: 'Correct `contentDescription` string on a trash icon `<ImageButton>` for TalkBack?', opts: ['`"Delete button icon image"`', '`"Delete"` (TalkBack automatically appends `"button"` from widget semantics)!', '`""` always', '`@string/app_name`'], ans: 1, exp: 'Keep descriptions concise without repeating element role words.' },
            { q: 'Minimum recommended Android Material touch target size on clickable icons/rows?', opts: ['`24×24dp`', '`48×48dp`!', '`16×16dp`', '`100×100dp`'], ans: 1, exp: 'Flagged automatically by Accessibility Scanner when smaller.' },
            { q: 'Width breakpoint classifying an Android foldable/tablet as `Expanded` in Material 3 `WindowSizeClass`?', opts: ['`>= 320dp`', '`>= 840dp` (whereas `600dp` starts `Medium` for navigation rails)!', '`>= 160dp`', '`>= 2000dp`'], ans: 1, exp: 'Switch from bottom navigation bars to `NavigationRail` / two-pane lists cleanly.' },
            { q: 'How set a decorative divider image so TalkBack skips announcing useless filenames?', opts: ['Set `contentDescription = "divider"`', 'Set `contentDescription = null` (or `importantForAccessibility="no"`)!', 'Delete image', 'Disable accessibility globally'], ans: 1, exp: '`null` hides purely decorative elements politely from screen readers.' }
          ]
        }
      ]
    },
    {
      id: 'and-m4-modular-work-release',
      title: 'Module 4: Modularization, Widgets, Biometrics & Play Store Release',
      description: 'Scale multi-module Gradle Android architectures, BiometricPrompt hardware crypto, Background Services & Widgets, and ship Play Store staged rollouts.',
      topics: [
        {
          id: 'and-gradle-modularization',
          title: 'Multi-Module Gradle Architecture & Convention Plugins',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: [':app, :feature:*, :core:data, :core:ui boundaries', 'Avoiding :feature <-> :feature circular dependencies', 'Gradle Build-Logic Convention Plugins', 'Faster parallel incremental builds'],
          shortSummary: 'Scale large Android apps past 50+ screens with clean feature-sliced Gradle modules, Gradle Convention Plugins (`build-logic`), and acyclic `:core` dependencies.',
          whyImportant: 'One giant monolithic `:app` module forces recompiling everything on minor UI tweaks; horizontal cross-feature imports re-create the same monolith trap!',
          realWorldUse: 'Large multi-squad Android apps (Now in Android reference architecture).',
          explanation: [
            'Let `:app` depend on all `:feature:*` modules cleanly, let `:feature:*` depend ONLY downward onto shared `:core:ui`, `:core:domain`, `:core:data`—and NEVER let `:feature:cart` depend directly on `:feature:profile`!',
            'Use Gradle **Convention Plugins** inside `build-logic/` so adding Kotlin, Hilt, Compose, and test configs takes one clean plugin line per module instead of copy-pasting 60-line `build.gradle.kts` files!'
          ],
          howItWorks: 'Decoupled Gradle modules unlock parallel task execution and remote build cache hits whenever only one feature edits.',
          syntax: `// Now in Android Pattern: :app -> :feature:tracks -> (:core:domain, :core:ui, :core:data)`,
          keyRules: ['Keep `:feature:*` modules decoupled (navigate via deep-link/contract routes in `:app`).', 'Share identical Gradle plugin boilerplate cleanly via `build-logic` Convention Plugins.'],
          commonMistakes: ['Allowing `:feature:home` to import `:feature:auth` creates tangled dependency cycles destroying build caching!', 'Using `:core:common` as a dumping ground of 40 unrelated SDKs slows every downstream feature build!'],
          terminology: [
            { term: 'Convention Plugin', definition: 'Custom local Gradle plugin (`build-logic`) applying shared Android/Compose/Hilt settings consistently across modules.' },
            { term: 'Feature Module', definition: 'Cohesive vertical UI+ViewModel module isolated cleanly from sibling features.' }
          ],
          code: `fun checkDepEdge(fromMod: String, toMod: String): String {\n  if (fromMod.startsWith(":feature:") && toMod.startsWith(":feature:")) return "FORBIDDEN_CROSS_FEATURE"\n  if (fromMod.startsWith(":core:") && toMod.startsWith(":feature:")) return "FORBIDDEN_UPWARD_DEP"\n  return "ALLOWED"\n}\nfun main() {\n  println(checkDepEdge(":feature:cart", ":core:ui"))\n  println(checkDepEdge(":feature:cart", ":feature:auth"))\n}`,
          expectedOutput: 'ALLOWED\nFORBIDDEN_CROSS_FEATURE',
          lineByLine: [{ line: 'fromMod.startsWith(":feature:") && toMod.startsWith(":feature:")', explanation: 'Enforces clean acyclic feature isolation across Gradle modules.' }],
          exercise: {
            title: 'Gradle Module Boundary Validator',
            question: 'Write `moduleDepRule(from: String, to: String): String` returning `"OK"` for `":app" -> ":feature:*"` or `":feature:*" -> ":core:*"`, else `"CYCLE_ERR"`.',
            requirements: ['Enforce strictly downward Gradle module dependency graph'],
            starterCode: `fun moduleDepRule(from: String, to: String): String = ""\nfun main() { println("\${moduleDepRule(":app", ":feature:tracks")}|\${moduleDepRule(":core:db", ":feature:tracks")}") }`,
            hint: 'Permit `from == ":app"` or `(from.startsWith(":feature:") && to.startsWith(":core:"))`.',
            testCases: [{ input: '', expectedOutput: 'OK|CYCLE_ERR' }],
            solutionCode: `fun moduleDepRule(from: String, to: String): String {\n  if (from == ":app" && to.startsWith(":feature:")) return "OK"\n  if (from.startsWith(":feature:") && to.startsWith(":core:")) return "OK"\n  return "CYCLE_ERR"\n}\nfun main() { println("\${moduleDepRule(":app", ":feature:tracks")}|\${moduleDepRule(":core:db", ":feature:tracks")}") }`,
            solutionExplanation: 'Keeps core layers free of UI feature dependencies.'
          },
          mcqs: [
            { q: 'Why MUST `:feature:catalog` NOT depend directly on `:feature:checkout` in multi-module Android?', opts: ['Kotlin limit', 'Creates tight coupling and blocks Gradle parallel module compilation—route across `:app` / Navigation contracts instead!', 'Room rejects it', 'Slows UI rendering'], ans: 1, exp: 'Feature modules depend strictly downward onto `:core:*` modules.' },
            { q: 'What problem do Gradle **Convention Plugins** (`build-logic`) eliminate in 25-module Android repos?', opts: ['No effect', 'Removes copy-pasted `compileSdk`, Compose, Hilt, and JUnit configs across 25 `build.gradle.kts` files!', 'Deletes R8', 'Disables ART'], ans: 1, exp: 'One plugin ID like `id("codepulse.android.feature")` configures modules consistently.' },
            { q: 'Difference between `api(...)` and `implementation(...)` inside `:core:network` `build.gradle.kts`?', opts: ['Identical', '`implementation` hides internal Retrofit/OkHttp types cleanly so editing `:core:network` does NOT recompile every feature!', '`api` prevents R8', '`implementation` skips runtime'], ans: 1, exp: 'Prefer `implementation` everywhere unless exposing a public contract type deliberately.' },
            { q: 'Why keep `:core:model` pure Kotlin (`java-library` / `kotlin("jvm")`) without Android framework imports?', opts: ['Better font', 'Compiles super fast cleanly without Android Manifest/Resource merging!', 'Required for Room', 'Needed for XML'], ans: 1, exp: 'Plain JVM modules build in sub-seconds.' },
            { q: 'Where should Android Navigation graph wiring between Feature A and Feature B live?', opts: ['Inside Feature A', 'Inside `:app` (connecting exported feature routes cleanly)!', 'Inside Room DAO', 'Inside `strings.xml`'], ans: 1, exp: 'Keeps features unaware of concrete sibling screens.' }
          ]
        },
        {
          id: 'and-biometric-background-widgets',
          title: 'BiometricPrompt, Foreground Service Rules (Android 14+) & App Widgets',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['BiometricPrompt + CryptoObject hardware security', 'Android 14+ mandatory foregroundServiceType', 'Glance Jetpack Compose Home Screen Widgets', 'Avoiding background start restrictions'],
          shortSummary: 'Integrate Keystore-backed `BiometricPrompt`, comply with Android 14+ strict Foreground Service types, and build lightweight Home Screen widgets via **Jetpack Glance**.',
          whyImportant: 'Launching a Foreground Service on Android 14+ without declaring its exact `foregroundServiceType` (e.g. `dataSync` or `mediaPlayback`) and matching permission throws an instant crash!',
          realWorldUse: 'Banking biometric transfers, podcast players, fitness trackers, and home-screen streak widgets.',
          explanation: [
            'Pass a Keystore `BiometricPrompt.CryptoObject` into `BiometricPrompt.authenticate(...)` for true cryptographic assurance rather than relying solely on simple UI callbacks—and check `BiometricManager.canAuthenticate(...)` first!',
            'Starting with Android 14 (API 34), every Foreground Service MUST declare explicit `android:foregroundServiceType` in Manifest plus runtime permission, and cannot launch silently from background restrictions—use WorkManager when user-visibility isn’t immediate.'
          ],
          howItWorks: 'Glance translates simplified Compose-like components cleanly into OS `RemoteViews` trees running safely in the Android Launcher process.',
          syntax: `<service android:name=".SyncService" android:foregroundServiceType="dataSync" android:exported="false" />`,
          keyRules: ['Check `BiometricManager.canAuthenticate(BIOMETRIC_STRONG or DEVICE_CREDENTIAL)` before showing prompts.', 'Declare exact `foregroundServiceType` on every Foreground Service targeting Android 14+.'],
          commonMistakes: ['Calling `startForegroundService()` from background on Android 12+ throws `ForegroundServiceStartNotAllowedException`!', 'Using standard `Column` from `androidx.compose.foundation` inside a Glance Home Widget instead of `androidx.glance.layout.Column`!'],
          terminology: [
            { term: 'CryptoObject', definition: 'Hardware Keystore cipher unlocked solely after OS biometric verification succeeds, protecting financial ops against Frida hook bypasses.' },
            { term: 'Jetpack Glance', definition: 'Compose-style DSL rendering Android Home Screen App Widgets into OS `RemoteViews` cleanly.' }
          ],
          code: `fun checkServiceSpec(targetSdk: Int, hasTypeAttr: Boolean, fromBackground: Boolean): String {\n  if (fromBackground && targetSdk >= 31) return "BLOCKED_USE_WORKMANAGER"\n  if (targetSdk >= 34 && !hasTypeAttr) return "CRASH_MISSING_FGS_TYPE"\n  return "FGS_COMPLIANT"\n}\nfun main() {\n  println(checkServiceSpec(35, true, false))\n  println(checkServiceSpec(35, false, false))\n}`,
          expectedOutput: 'FGS_COMPLIANT\nCRASH_MISSING_FGS_TYPE',
          lineByLine: [{ line: 'targetSdk >= 34 && !hasTypeAttr', explanation: 'Catches missing Android 14+ foreground service type attribute cleanly.' }],
          exercise: {
            title: 'Biometric Capability Fallback Handler',
            question: 'Write Kotlin `bioFlow(status: String): String` mapping `"BIOMETRIC_SUCCESS"` -> `"PROMPT_BIO"`, `"BIOMETRIC_ERROR_NONE_ENROLLED"` -> `"OFFER_ENROLL_OR_PIN"`, else `"PIN_FALLBACK"`.',
            requirements: ['Handle missing biometrics gracefully without crashing'],
            starterCode: `fun bioFlow(status: String): String = ""\nfun main() { println("\${bioFlow("BIOMETRIC_SUCCESS")}|\${bioFlow("BIOMETRIC_ERROR_NONE_ENROLLED")}") }`,
            hint: 'Use `when (status)` cleanly.',
            testCases: [{ input: '', expectedOutput: 'PROMPT_BIO|OFFER_ENROLL_OR_PIN' }],
            solutionCode: `fun bioFlow(status: String): String = when (status) {\n  "BIOMETRIC_SUCCESS" -> "PROMPT_BIO"\n  "BIOMETRIC_ERROR_NONE_ENROLLED" -> "OFFER_ENROLL_OR_PIN"\n  else -> "PIN_FALLBACK"\n}\nfun main() { println("\${bioFlow("BIOMETRIC_SUCCESS")}|\${bioFlow("BIOMETRIC_ERROR_NONE_ENROLLED")}") }`,
            solutionExplanation: 'Handles phones without fingerprint/face sensors or un-enrolled users smoothly.'
          },
          mcqs: [
            { q: 'Why does calling `startForeground()` on Android 14+ (`targetSdk >= 34`) crash immediately if the Manifest omitted `android:foregroundServiceType`?', opts: ['No icon', 'Android 14 strictly mandates declaring exact service types (`mediaPlayback`, `location`, `dataSync`) + permissions!', 'Needs Compose', 'ProGuard error'], ans: 1, exp: 'And Play Console reviews require justifying each Foreground Service type!' },
            { q: 'Why wrap sensitive bank-transfer confirmations using `BiometricPrompt.CryptoObject` rather than simple boolean `onAuthenticationSucceeded`?', opts: ['Faster UI', 'Hardware TEE unlocks cryptographic Cipher keys ONLY on real sensor match—stopping runtime hook spoofing!', 'Works offline only', 'Skips Manifest'], ans: 1, exp: 'Prevents Frida/Xposed tampering on rooted phones.' },
            { q: 'Official modern Jetpack API for building Android Home Screen Widgets using declarative Kotlin syntax?', opts: ['RecyclerView', '**Jetpack Glance** (`GlanceAppWidget`)!', 'DataStore', 'WorkManager'], ans: 1, exp: 'Compiles declarative Glance components into Launcher `RemoteViews`.' },
            { q: 'What exception crashes apps calling `startForegroundService()` silently while in background on Android 12+?', opts: ['`ANR`', '`ForegroundServiceStartNotAllowedException`—schedule deferrable sync with `WorkManager` (`setExpedited`) instead!', '`NullPointerException`', '`SecurityException`'], ans: 1, exp: 'Use WorkManager expedited jobs cleanly for background alerts/sync.' },
            { q: 'Check required BEFORE showing `BiometricPrompt` cleanly to avoid dead UI buttons?', opts: ['`BiometricManager.from(ctx).canAuthenticate(...)`!', '`PackageManager.getVersion`', '`StrictMode`', '`Room.inTransaction`'], ans: 0, exp: 'Always inspect hardware & enrollment status first.' }
          ]
        },
        {
          id: 'and-play-release-rollout',
          title: 'Keystore Signing, Staged Play Rollouts, Crashlytics & Play Data Safety',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Play App Signing + separate upload keystore', 'Internal -> Closed -> Staged Production tracks (5% -> 100%)', 'In-App Updates API (Immediate vs Flexible)', 'Data Safety declarations & Account Deletion policy'],
          shortSummary: 'Execute zero-drama Android Play Store deployments with Play App Signing, staged 5%→100% production rollouts, In-App Updates, and Data Safety compliance.',
          whyImportant: 'Releasing straight to 100% of users on day 1 turns one small crash into 50,000 uninstalls—staged rollouts let you halt bad builds at 5% cleanly!',
          realWorldUse: 'Google Play Console shipping pipelines, Crashlytics release monitoring, and update prompts.',
          explanation: [
            'Always opt into **Play App Signing** (keeping your local upload key safe in CI secrets), ship first to **Internal Testing** -> **Closed Testing**, and step Production up gradually (`5% -> 20% -> 50% -> 100%`) watching Crashlytics & Android Vitals cleanly!',
            'Use Play Core **In-App Updates** (`IMMEDIATE` for critical security fixes, `FLEXIBLE` background downloads for minor updates) and align your Play Data Safety disclosure form accurately with every analytics SDK included.'
          ],
          howItWorks: 'Google Play distributes signed split APKs from your `.aab` gradually by staged percentage while In-App Updates notifies active users right inside the app.',
          syntax: `// Gradle versionCode must strictly increase on EVERY Play Console .aab upload!`,
          keyRules: ['Increment `versionCode` strictly monotonically on every single Play Store upload.', 'Start Production rollouts at 5%–10% while monitoring Crashlytics crash-free users (`>99.5%`).'],
          commonMistakes: ['Uploading an `.aab` reusing a previous `versionCode` gets rejected immediately by Google Play Console!', 'Forgetting to list analytics/crash SDKs inside Google Play Data Safety form causes compliance takedown warnings!'],
          terminology: [
            { term: 'Staged Rollout', definition: 'Releasing an app update initially to a small percentage of users (e.g. 5%) so Play Console can halt before affecting 100%.' },
            { term: 'versionCode', definition: 'Strict positive integer identifying Android build sequence monotonically for Google Play upgrades.' }
          ],
          code: `fun evaluateRollout(prevCode: Int, nextCode: Int, crashFreePct: Double): String {\n  if (nextCode <= prevCode) return "REJECT_VERSION_CODE"\n  if (crashFreePct < 99.5) return "HALT_ROLLOUT_HOTFIX"\n  return "EXPAND_TO_100"\n}\nfun main() {\n  println(evaluateRollout(42, 43, 99.85))\n  println(evaluateRollout(42, 42, 99.9))\n}`,
          expectedOutput: 'EXPAND_TO_100\nREJECT_VERSION_CODE',
          lineByLine: [{ line: 'nextCode <= prevCode', explanation: 'Enforces monotonically increasing `versionCode` per Play upload.' }],
          exercise: {
            title: 'Staged Play Rollout Decision Engine',
            question: 'Write Kotlin `nextRolloutPct(currentPct: Int, crashFreePct: Double): Int` returning `0` (halt) if `crashFreePct < 99.0`, `25` from `5`, `100` from `25`, else `currentPct`.',
            requirements: ['Halt below 99.0% crash-free threshold cleanly'],
            starterCode: `fun nextRolloutPct(currentPct: Int, crashFreePct: Double): Int = 0\nfun main() { println("\${nextRolloutPct(5, 99.7)}|\${nextRolloutPct(5, 98.2)}") }`,
            hint: 'Check `crashFreePct < 99.0` first, then `when (currentPct)`.',
            testCases: [{ input: '', expectedOutput: '25|0' }],
            solutionCode: `fun nextRolloutPct(currentPct: Int, crashFreePct: Double): Int {\n  if (crashFreePct < 99.0) return 0\n  return when (currentPct) { 5 -> 25; 25 -> 100; else -> currentPct }\n}\nfun main() { println("\${nextRolloutPct(5, 99.7)}|\${nextRolloutPct(5, 98.2)}") }`,
            solutionExplanation: 'Automates Play Store staged rollout progression and emergency halt criteria.'
          },
          mcqs: [
            { q: 'Why release new Android updates initially as a **5% Staged Rollout** rather than 100% immediately?', opts: ['Smaller binary', 'Lets you monitor Crashlytics/Vitals and HALT a bad bug cleanly before 95% of users are impacted!', 'Required by Hilt', 'Skips Data Safety'], ans: 1, exp: 'Saves app ratings and customer support volume during unforeseen OEM bugs.' },
            { q: 'What MUST change in `build.gradle.kts` on every new upload accepted by Google Play Console?', opts: ['`applicationId`', 'Strictly higher positive integer `versionCode` (while `versionName` displays `"2.1.0"` to users)!', '`minSdk`', '`compileSdk`'], ans: 1, exp: 'Duplicate `versionCode` uploads are rejected outright.' },
            { q: 'Difference between Play In-App Updates `AppUpdateType.IMMEDIATE` vs `FLEXIBLE`?', opts: ['Identical', '`IMMEDIATE` blocks usage until security update finishes; `FLEXIBLE` downloads silently in background then prompts restart!', '`FLEXIBLE` only cleans Room', '`IMMEDIATE` skips Play Store'], ans: 1, exp: 'Use `IMMEDIATE` only for breaking API migrations or security patches.' },
            { q: 'Why disclose third-party Firebase Analytics / Sentry SDK collection honestly inside Play Console **Data Safety**?', opts: ['Speeds Gradle', 'Google automates policy scans verifying binary SDK behavior against your Data Safety form—mismatches freeze updates!', 'Hides permissions', 'Enables R8'], ans: 1, exp: 'Accurate disclosures avoid store compliance blocks.' },
            { q: 'Play Store developer safety protection if you accidentally delete your local `upload.jks` key?', opts: ['Nothing works', '**Play App Signing** keeps Google’s master signing key separate so Play Support can reset your upload key cleanly!', 'Reinstall SDK', 'Change bundle ID'], ans: 1, exp: 'Never ship without Play App Signing enabled.' }
          ]
        },
        {
          id: 'and-broadcast-receivers-ipc',
          title: 'BroadcastReceivers (RECEIVER_NOT_EXPORTED), Services & App Startup',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Dynamic registerReceiver flags >= Android 14', 'Local vs system system-protected broadcasts', 'Jetpack App Startup Initializer DAG', 'Bound Services vs WorkManager'],
          shortSummary: 'Register Android `BroadcastReceiver`s cleanly on Android 14+ using mandatory `RECEIVER_NOT_EXPORTED` flags and organize lazy cold-boot SDKs with **Jetpack App Startup**.',
          whyImportant: 'Calling `context.registerReceiver(...)` on Android 14+ (`targetSdk >= 34`) without `RECEIVER_EXPORTED`/`RECEIVER_NOT_EXPORTED` throws an immediate SecurityException crash!',
          realWorldUse: 'Battery/charging observers, download completion alerts, and clean lazy SDK boot.',
          explanation: [
            'Since Android 14, dynamic `ContextCompat.registerReceiver(ctx, rx, filter, ContextCompat.RECEIVER_NOT_EXPORTED)` explicitly locks internal receivers from external app spoofing.',
            'Replace multiple heavyweight `ContentProvider` auto-initializers inside third-party SDKs with consolidated **Jetpack App Startup** `Initializer<T>` dependencies.'
          ],
          howItWorks: 'App Startup runs a topological dependency graph cleanly once using ONE lightweight ContentProvider instead of dozens.',
          syntax: `ContextCompat.registerReceiver(ctx, rx, filter, ContextCompat.RECEIVER_NOT_EXPORTED)`,
          keyRules: ['Always pass `RECEIVER_NOT_EXPORTED` for internal app broadcasts on Android 13+/14+.', 'Unregister receivers symmetrically inside `onStop()` / `DisposableEffect`.'],
          commonMistakes: ['Omitting receiver export flags on `targetSdk = 34+` crashes immediately on registration!', 'Sending sensitive auth intents via un-scoped implicit `sendBroadcast()`.'],
          terminology: [
            { term: 'RECEIVER_NOT_EXPORTED', definition: 'Runtime flag blocking external apps on the phone from injecting forged intents into your registered `BroadcastReceiver`.' },
            { term: 'App Startup', definition: 'Jetpack library unifying library boot logic under a single fast ContentProvider.' }
          ],
          code: `fun checkRxFlag(api: Int, hasExportFlag: Boolean): String {\n  if (api >= 34 && !hasExportFlag) return "SECURITY_EXCEPTION"\n  return "RECEIVER_OK"\n}\nfun main() { println(checkRxFlag(35, true)) }`,
          expectedOutput: 'RECEIVER_OK',
          lineByLine: [{ line: 'api >= 34 && !hasExportFlag', explanation: 'Guards mandatory Android 14+ dynamic receiver export declaration.' }],
          exercise: {
            title: 'Dynamic Receiver Registration Auditor',
            question: 'Return `"CRASH_NO_FLAG"` if `api >= 34 && !flagSet`, else `"OK_REGISTERED"` in Kotlin.',
            requirements: ['Enforce Android 14+ runtime BroadcastReceiver safety cleanly'],
            starterCode: `fun auditRx(api: Int, flagSet: Boolean): String = ""\nfun main() { println("\${auditRx(34, false)}|\${auditRx(34, true)}") }`,
            hint: 'Return `if (api >= 34 && !flagSet) "CRASH_NO_FLAG" else "OK_REGISTERED"`.',
            testCases: [{ input: '', expectedOutput: 'CRASH_NO_FLAG|OK_REGISTERED' }],
            solutionCode: `fun auditRx(api: Int, flagSet: Boolean): String = if (api >= 34 && !flagSet) "CRASH_NO_FLAG" else "OK_REGISTERED"\nfun main() { println("\${auditRx(34, false)}|\${auditRx(34, true)}") }`,
            solutionExplanation: 'Prevents `SecurityException` on Android 14/15 dynamic broadcast listeners.'
          },
          mcqs: [
            { q: 'Runtime crash on Android 14+ when calling `registerReceiver(rx, intentFilter)` WITHOUT `RECEIVER_EXPORTED` / `RECEIVER_NOT_EXPORTED`?', opts: ['Silent drop', '`SecurityException` thrown immediately on registration!', 'Warning only', 'Room closes'], ans: 1, exp: 'Use `ContextCompat.registerReceiver(..., ContextCompat.RECEIVER_NOT_EXPORTED)` cleanly.' },
            { q: 'Which Jetpack library prevents 12 separate ContentProviders from slowing Android cold launch?', opts: ['WorkManager', '**App Startup** (`Initializer<T>`)!', 'Hilt', 'DataStore'], ans: 1, exp: 'Shares one topological ContentProvider across initializers.' },
            { q: 'Safest way to trigger UI state refreshes inside the same app process instead of `LocalBroadcastManager` (deprecated)?', opts: ['Global implicit broadcast', 'Shared Kotlin `Flow` / `ViewModel` / Repository stream!', '`PendingIntent`', '`File` polling'], ans: 1, exp: '`LocalBroadcastManager` is deprecated cleanly in favor of reactive Flows.' },
            { q: 'How cleanly unregister an Activity-scoped `BroadcastReceiver`?', opts: ['Never unregister', 'Match `onStart()`/`onStop()` (or `onCreate()`/`onDestroy()`) symmetrically!', 'Call inside `Room`', 'Reboot app'], ans: 1, exp: 'Prevents `IntentReceiverLeaked` exceptions.' },
            { q: 'Difference between `RECEIVER_EXPORTED` vs `RECEIVER_NOT_EXPORTED`?', opts: ['Same behavior', '`NOT_EXPORTED` accepts ONLY same-app & OS system broadcasts—blocking spoofing from untrusted third-party apps!', '`EXPORTED` blocks Android system', '`NOT_EXPORTED` requires Play Store permission'], ans: 1, exp: 'Keep internal receivers `RECEIVER_NOT_EXPORTED` by default.' }
          ]
        },
        {
          id: 'and-localization-fonts-themes',
          title: 'App Localization (`strings.xml`, Plurals, Per-App Language) & Fonts',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['strings.xml resources & quantity plurals', 'Android 13+ Per-App Language Preferences', 'Downloadable & bundled XML font families', 'Material DayNight & splash screen API'],
          shortSummary: 'Localize cleanly across global markets using `strings.xml` + quantity `plurals`, Android 13+ **Per-App Language** selectors, and Core `SplashScreen` theming.',
          whyImportant: 'Hardcoding English strings (`"1 Modules"`) breaks translations and looks amateurish—Android `plurals` + `AppCompatDelegate.setApplicationLocales()` solve both cleanly!',
          realWorldUse: 'Multi-language global apps, pluralized badge counters, and branded Android 12+ splash icons.',
          explanation: [
            'Keep EVERY visible user string in `res/values/strings.xml` using `<plurals name="modules">` (`one`, `other`, `few`, `many`) so counts like `"1 Module"` vs `"5 Modules"` localize accurately across languages.',
            'Enable `localeConfig` in `AndroidManifest.xml` so users pick language natively in System Settings or in-app via `AppCompatDelegate.setApplicationLocales(LocaleListCompat.forLanguageTags("es"))`!'
          ],
          howItWorks: '`Resources` automatically resolves device/app locale fallbacks, RTL `values-ldrtl`, and density buckets cleanly.',
          syntax: `AppCompatDelegate.setApplicationLocales(LocaleListCompat.forLanguageTags("hi"))`,
          keyRules: ['Never string-concatenate English plural logic (`count + " topics"`)—use `<plurals>`.', 'Use `androidx.core:core-splashscreen` `installSplashScreen()` for consistent Android 12+ launches.'],
          commonMistakes: ['Calling `installSplashScreen()` AFTER `super.onCreate()` or forgetting `setKeepOnScreenCondition`!', 'Using custom fixed English numbers or left/right layouts breaking RTL scripts.'],
          terminology: [
            { term: 'Per-App Language', definition: 'Android 13+ native system & API control allowing users to set a different language per app cleanly.' },
            { term: 'Core SplashScreen API', definition: 'Backwards-compatible Jetpack wrapper customizing Android 12+ system animated icon splash screens cleanly.' }
          ],
          code: `fun pluralModules(n: Int): String = if (n == 1) "1 Module" else "$n Modules"\nfun main() {\n  println(pluralModules(1))\n  println(pluralModules(5))\n}`,
          expectedOutput: '1 Module\n5 Modules',
          lineByLine: [{ line: 'if (n == 1) "1 Module" else "$n Modules"', explanation: 'Demonstrates singular/plural formatting handled declaratively by `<plurals>` XML.' }],
          exercise: {
            title: 'Pluralized Resource & Splash Hook Order',
            question: 'Return `"INSTALL_BEFORE_SUPER"` if `!calledBeforeSuper`, `"1 Topic"`/`"3 Topics"` otherwise? Simpler: write Kotlin `splashAndTopicLabel(beforeSuper: Boolean, n: Int): String` returning `"ERR_ORDER"` if `!beforeSuper`, else `"1 Topic"` (`n==1`) or `"$n Topics"`.',
            requirements: ['Check SplashScreen ordering AND singular/plural formatting'],
            starterCode: `fun splashAndTopicLabel(beforeSuper: Boolean, n: Int): String = ""\nfun main() { println("\${splashAndTopicLabel(true, 1)}|\${splashAndTopicLabel(true, 3)}") }`,
            hint: 'Check `!beforeSuper` first, then `n == 1`.',
            testCases: [{ input: '', expectedOutput: '1 Topic|3 Topics' }],
            solutionCode: `fun splashAndTopicLabel(beforeSuper: Boolean, n: Int): String {\n  if (!beforeSuper) return "ERR_ORDER"\n  return if (n == 1) "1 Topic" else "$n Topics"\n}\nfun main() { println("\${splashAndTopicLabel(true, 1)}|\${splashAndTopicLabel(true, 3)}") }`,
            solutionExplanation: 'Combines proper splash timing and accurate plural formatting.'
          },
          mcqs: [
            { q: 'Why use XML `<plurals>` (`getQuantityString`) rather than `"${n} Modules"` in Kotlin?', opts: ['Smaller binary', 'Russian, Arabic, and Polish have 3–6 complex plural forms beyond simple `1` vs `other`!', 'Faster Gradle', 'Required by Room'], ans: 1, exp: 'Let Android resource resolution select exact language plural rules!' },
            { q: 'API allowing a multilingual app to switch languages dynamically cleanly on Android 13+ AND backported to older phones?', opts: ['`Thread.setLocale`', '`AppCompatDelegate.setApplicationLocales(...)` paired with `android:localeConfig`!', 'Recreating strings JSON', 'Static `Locale.setDefault`'], ans: 1, exp: 'OS persists the user’s per-app locale automatically!' },
            { q: 'Required call ordering inside `MainActivity.onCreate` for Jetpack `installSplashScreen()`?', opts: ['After `setContent`', 'Before `super.onCreate(savedInstanceState)`!', 'In `onDestroy`', 'Inside `ViewModel`'], ans: 1, exp: 'Ensures splash theme transitions cleanly into `postSplashScreenTheme`.' },
            { q: 'Why NEVER embed hardcoded user-facing error English text inside shared `:core:data` modules without localization keys?', opts: ['Slow network', 'UI cannot easily translate server/domain error codes into the user’s active `strings.xml` language!', 'Breaks R8', 'Disables Hilt'], ans: 1, exp: 'Emit typed error enums (`NetworkError.Offline`), map to `@StringRes` in UI.' },
            { q: 'How keep the Android 12+ Splash Screen displayed briefly until initial user auth token check finishes cleanly?', opts: ['`Thread.sleep(500)`', '`splashScreen.setKeepOnScreenCondition { uiState.value is Loading }`!', '`Timer`', '`AlertDialog`'], ans: 1, exp: 'Zero login flash on cold boot!' }
          ]
        },
        {
          id: 'and-firebase-fcm-analytics',
          title: 'Firebase Cloud Messaging (FCM), Crashlytics Keys & Privacy-Safe Analytics',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['FirebaseMessagingService onMessageReceived & onNewToken', 'Foreground vs Data-only push payload differences', 'Crashlytics custom non-fatal keys & user anonymity', 'Never log PII/emails to Analytics events'],
          shortSummary: 'Deliver reliable Android push notifications via `FirebaseMessagingService`, enrich Crashlytics reports with non-PII diagnostic breadcrumbs, and log clean privacy-safe analytics.',
          whyImportant: 'Putting user emails or JWTs inside Firebase Analytics event parameters violates GDPR and Google Play privacy rules cleanly!',
          realWorldUse: 'Push notifications, crash triage breadcrumbs, and product funnel tracking.',
          explanation: [
            'Understand FCM payload behavior: **notification** messages show automatically in system tray when backgrounded (bypassing `onMessageReceived`), whereas **data-only** messages invoke `onMessageReceived` in both foreground & background!',
            'Inside Crashlytics, attach anonymous internal `userId` (`setUserId`) + current track/screen custom keys (`setCustomKey("trackId", id)`) and `recordException(e)` for critical caught non-fatal errors—NEVER log PII (emails/names/tokens)!'
          ],
          howItWorks: '`FirebaseMessagingService` receives Google Play Services cloud wakeups reliably over a single shared system TCP connection.',
          syntax: `FirebaseCrashlytics.getInstance().setCustomKey("activeTrack", trackId)`,
          keyRules: ['Keep Crashlytics & Analytics strictly free of emails, passwords, tokens, and PII.', 'Use `onNewToken` + login sync to bind current FCM device tokens cleanly (and delete token on Logout!).'],
          commonMistakes: ['Assuming `onMessageReceived` runs when the app is killed for `notification:`-only payloads (system handles tray display until user taps Launcher Intent!).', 'Logging full HTTP request headers/emails into Crashlytics custom keys!'],
          terminology: [
            { term: 'FCM Data Message', definition: 'Custom key-value push payload delivered directly to `onMessageReceived` even while app is backgrounded.' },
            { term: 'Crashlytics Breadcrumbs', definition: 'Privacy-safe custom logs and keys clarifying exact user state right before an unexpected crash.' }
          ],
          code: `fun fcmDeliveryRoute(hasNotificationBlock: Boolean, isAppForeground: Boolean): String {\n  if (hasNotificationBlock && !isAppForeground) return "SYSTEM_TRAY_AUTO"\n  return "ON_MESSAGE_RECEIVED_SERVICE"\n}\nfun main() {\n  println(fcmDeliveryRoute(true, false))\n  println(fcmDeliveryRoute(false, false))\n}`,
          expectedOutput: 'SYSTEM_TRAY_AUTO\nON_MESSAGE_RECEIVED_SERVICE',
          lineByLine: [{ line: 'hasNotificationBlock && !isAppForeground', explanation: 'Clarifies exact Android FCM routing difference across Notification vs Data payloads.' }],
          exercise: {
            title: 'Privacy-Safe Crashlytics Breadcrumb Audit',
            question: 'Write Kotlin `sanitizeCrashKey(key: String, valStr: String): String` returning `"PII_BLOCKED"` if key contains `"email"`, `"token"`, or `"password"`, else `"$key=$valStr"`.',
            requirements: ['Block sensitive PII fields from entering third-party crash logs'],
            starterCode: `fun sanitizeCrashKey(key: String, valStr: String): String = ""\nfun main() { println("\${sanitizeCrashKey("email", "a@b.c")}|\${sanitizeCrashKey("trackId", "dsa")}") }`,
            hint: 'Lowercase `key` and check for `"email"`, `"token"`, `"password"`.',
            testCases: [{ input: '', expectedOutput: 'PII_BLOCKED|trackId=dsa' }],
            solutionCode: `fun sanitizeCrashKey(key: String, valStr: String): String {\n  val k = key.lowercase()\n  if ("email" in k || "token" in k || "password" in k) return "PII_BLOCKED"\n  return "$key=$valStr"\n}\nfun main() { println("\${sanitizeCrashKey("email", "a@b.c")}|\${sanitizeCrashKey("trackId", "dsa")}") }`,
            solutionExplanation: 'Prevents accidental GDPR/Play privacy breaches in telemetry.'
          },
          mcqs: [
            { q: 'Why did custom `FirebaseMessagingService.onMessageReceived` NEVER fire when the app was backgrounded after receiving a standard `notification: { title, body }` push?', opts: ['FCM broken', 'FCM handles `notification:` payloads automatically via system notification tray when backgrounded—send `data:`-only payloads if custom client processing is required!', 'Needs `Room`', 'Battery saver only'], ans: 1, exp: 'Data payloads trigger `onMessageReceived` in both states.' },
            { q: 'Privacy compliance violation inside Crashlytics `setCustomKey` or Firebase Analytics?', opts: ['Logging `screenName`', 'Logging `email`, `phoneNumber`, or `bearerToken` strings!', 'Logging `trackSlug`', 'Logging boolean `isDarkMode`'], ans: 1, exp: 'Never send raw PII or secrets into telemetry.' },
            { q: 'What MUST happen inside `FirebaseMessagingService.onNewToken(token)` AND right after user Login?', opts: ['Save only in RAM', 'Send `{ token, platform: "android" }` cleanly to your backend so push targets stay current after token rotations!', 'Clear Room DB', 'Restart App'], ans: 1, exp: 'Tokens rotate periodically on reinstalls or OS refreshes.' },
            { q: 'Why call `FirebaseMessaging.getInstance().deleteToken()` (and inform backend) on Logout?', opts: ['Faster boot', 'Stops User B on the same phone from receiving User A’s private notifications!', 'Reduces APK size', 'Saves CSS'], ans: 1, exp: 'Essential multi-user privacy hygiene.' },
            { q: 'How capture critical non-fatal caught exceptions cleanly (like malformed backend schema mismatches) into Crashlytics?', opts: ['Swallow silently', '`FirebaseCrashlytics.getInstance().recordException(e)`!', '`finish()`', '`System.exit(1)`'], ans: 1, exp: 'Surfaces silent production degradation proactively.' }
          ]
        },
        {
          id: 'and-play-billing-reviews',
          title: 'Google Play Billing Subscriptions, In-App Reviews & Verification',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Play BillingClient v7 queryProductDetails & launchBillingFlow', 'Mandatory server-side purchase token verification + acknowledgePurchase', '3-day auto-refund penalty if purchases aren’t acknowledged!', 'In-App ReviewManager quota-friendly timing'],
          shortSummary: 'Monetize Android apps cleanly with Google Play Billing v7, **server-side** receipt verification & mandatory purchase acknowledgment (preventing 3-day auto-refunds!), and polite `ReviewManager` prompts.',
          whyImportant: 'Un-acknowledged Google Play purchases are **automatically refunded to the user cleanly after 3 days**—and trusting client-only purchase booleans invites trivial receipt spoofing!',
          realWorldUse: 'Pro subscriptions, in-app unlocks, and organic 5-star Play Store rating prompts.',
          explanation: [
            'Flow: query products via `BillingClient`, launch Play purchase sheet, send the `purchaseToken` cleanly to **YOUR backend** using Google Play Developer API (`purchases.subscriptionsv2.get`), then `acknowledgePurchase`!',
            'Also inspect `billingClient.queryPurchasesAsync` cleanly inside `onResume()` to catch pending/delayed convenience-store or parental-approval purchases!'
          ],
          howItWorks: 'Google Play requires confirming receipt acknowledgment within 3 days AND handles subscription renewals/grace periods via Real-Time Developer Notifications (RTDN) webhooks.',
          syntax: `// Purchase Lifecycle: Client Buy -> Backend Verify Token -> Acknowledge (< 3 days) -> Grant Entitlement`,
          keyRules: ['ALWAYS verify purchase tokens server-side and call `acknowledgePurchase` within 3 days.', 'Call `queryPurchasesAsync` on `onResume` to recover delayed/pending offline payments.'],
          commonMistakes: ['Forgetting `acknowledgePurchase` causes Play Store to refund every subscription purchase automatically 72 hours later!', 'Triggering `ReviewManager.launchReviewFlow` immediately on first launch day—Google rate-limits quota silently and annoys new users!'],
          terminology: [
            { term: 'acknowledgePurchase', definition: 'Mandatory confirmation call to Play Billing within 3 days preventing automatic purchase cancellation/refund.' },
            { term: 'RTDN Webhook', definition: 'Google Cloud Pub/Sub notification alerting your backend immediately on renewals, cancellations, and grace periods.' }
          ],
          code: `fun processPurchase(serverVerified: Boolean, acknowledged: Boolean): String {\n  if (!serverVerified) return "REJECT_UNVERIFIED_TOKEN"\n  return if (acknowledged) "ENTITLEMENT_ACTIVE" else "MUST_ACKNOWLEDGE_BEFORE_72H"\n}\nfun main() {\n  println(processPurchase(true, true))\n  println(processPurchase(true, false))\n}`,
          expectedOutput: 'ENTITLEMENT_ACTIVE\nMUST_ACKNOWLEDGE_BEFORE_72H',
          lineByLine: [{ line: '!acknowledged -> "MUST_ACKNOWLEDGE_BEFORE_72H"', explanation: 'Highlights Play Store’s strict 3-day acknowledgment requirement.' }],
          exercise: {
            title: 'Play Billing Entitlement Gate',
            question: 'Return `"GRANT_PRO"` only if `state == "PURCHASED" && acknowledged && serverVerified`, else `"PENDING_OR_LOCKED"` in Kotlin.',
            requirements: ['Verify purchased state, acknowledgment, AND backend receipt check cleanly'],
            starterCode: `fun entitlementCheck(state: String, acknowledged: Boolean, serverVerified: Boolean): String = ""\nfun main() { println("\${entitlementCheck("PURCHASED", true, true)}|\${entitlementCheck("PENDING", false, false)}") }`,
            hint: 'Check all 3 conditions cleanly.',
            testCases: [{ input: '', expectedOutput: 'GRANT_PRO|PENDING_OR_LOCKED' }],
            solutionCode: `fun entitlementCheck(state: String, acknowledged: Boolean, serverVerified: Boolean): String = if (state == "PURCHASED" && acknowledged && serverVerified) "GRANT_PRO" else "PENDING_OR_LOCKED"\nfun main() { println("\${entitlementCheck("PURCHASED", true, true)}|\${entitlementCheck("PENDING", false, false)}") }`,
            solutionExplanation: 'Prevents premature access grants on pending or spoofed purchases.'
          },
          mcqs: [
            { q: 'What happens automatically after 3 days if your app grants Pro access after Google Play payment WITHOUT calling `acknowledgePurchase()` (or `consumeAsync`)?', opts: ['Nothing', 'Google Play automatically **cancels and refunds** the user’s payment!', 'Upgrades tier', 'Locks Play Console'], ans: 1, exp: 'Mandatory Play Billing requirement across one-time & subscription purchases.' },
            { q: 'Why send Play `purchaseToken` cleanly to your backend server instead of trusting local `PurchaseState.PURCHASED` in Kotlin alone?', opts: ['Faster UI', 'Rooted patch tools can spoof client Play responses—your backend verifies directly with Google Play Developer API!', 'Saves APK space', 'Fixes Dark Mode'], ans: 1, exp: 'Server verification + RTDN webhooks keep entitlements fraud-resistant.' },
            { q: 'Why query `queryPurchasesAsync` during `onResume` / startup?', opts: ['Resets ads', 'Recovers **Pending** cash/carrier purchases that completed outside the app while user waited!', 'Deletes Room DB', 'Checks Wi-Fi'], ans: 1, exp: 'Never grant entitlements for `PurchaseState.PENDING` until payment clears!' },
            { q: 'Why avoid building custom `"Do you enjoy this app? Yes / No"` buttons before calling Play `ReviewManager`?', opts: ['No reason', 'Google Play Policy prohibits review gating—prompt `ReviewManager.launchReviewFlow` naturally after positive milestones (e.g. completing 5 lessons)!', 'Kotlin error', 'Breaks Compose'], ans: 1, exp: 'Play API handles quota throttling transparently.' },
            { q: 'Backend webhook system updating your Postgres `subscriptions` table automatically when a user cancels or renews via Play Store Settings?', opts: ['Polling every minute', 'Google Play **Real-Time Developer Notifications (RTDN)** via Cloud Pub/Sub!', 'WebSockets from phone', 'LocalBroadcast'], ans: 1, exp: 'Keeps cross-platform entitlements (Web + Mobile) synced cleanly!' }
          ]
        },
        {
          id: 'and-diagnostics-adb-profiling',
          title: 'ADB Tooling, Memory/CPU Profilers & Crash Triage Diagnostics',
          chapterTitle: 'Chapter 4: Scale, Hardware & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['adb shell am kill process-death testing!', 'Android Studio Memory Heap Dump & Retained Size', 'System Trace / Perfetto frame bottleneck inspection', 'StrictMode & ANR traces.txt reading'],
          shortSummary: 'Simulate real OS process death on demand with `adb shell am kill`, hunt hidden heap retentions in Android Studio Memory Profiler, and inspect slow frames cleanly in Perfetto.',
          whyImportant: 'Never assume rotation testing catches process death bugs—killing your backgrounded process with `adb shell am kill` proves `SavedStateHandle` & Room actually restore cleanly!',
          realWorldUse: 'Debugging flaky process-death crashes, OutOfMemory dumps, and ANR stack traces.',
          explanation: [
            'To test OS process death reliably on an emulator: background the app (`Home`), run `adb shell am kill com.codepulse.app`, then tap the app icon from Recents—if it crashes on `null` static globals, switch those fields cleanly into `SavedStateHandle` / Room!',
            'Inspect retained object counts cleanly in **Android Studio Memory Profiler** (`Capture heap dump`) or Perfetto UI timelines to verify whether slow frames come from main-thread I/O, GPU shader upload, or GC churn.'
          ],
          howItWorks: '`am kill` terminates only backgrounded processes identically to OS low-memory killer (LMK) while keeping navigation `SavedState` intact for relaunch!',
          syntax: `adb shell am kill com.codepulse.app   # Background first, kill via ADB, resume via Recents!`,
          keyRules: ['Verify critical multi-step checkout/form flows via real `adb shell am kill` process-death testing.', 'Fix `Main` thread lockups shown in ANR `traces.txt` / StrictMode before shipping.'],
          commonMistakes: ['Holding singleton `UserSession.currentUser` strictly in RAM without `SavedStateHandle`/Room crashes immediately with NullPointerException when the user returns from taking a phone call or camera photo!', 'Running CPU traces on Debuggable APKs (use `profileable android:shell="true"` release/benchmark builds!).'],
          terminology: [
            { term: 'am kill Process-Death Test', definition: 'ADB command replicating Android’s low-memory killer on a backgrounded app so Recents relaunch restores saved bundles cleanly.' },
            { term: 'Profileable Manifest Flag', definition: 'Lightweight `<profileable android:shell="true"/>` flag enabling release-speed CPU/Memory profiling without debuggable overhead.' }
          ],
          code: `fun triageProfilerHint(symptom: String): String = when (symptom) {\n  "nullAfterCameraReturn" -> "ADB_AM_KILL_SAVEDSTATE"\n  "oomBitmapGrowth" -> "MEMORY_HEAP_DUMP"\n  else -> "PERFETTO_MAIN_THREAD_TRACE"\n}\nfun main() {\n  println(triageProfilerHint("nullAfterCameraReturn"))\n  println(triageProfilerHint("oomBitmapGrowth"))\n}`,
          expectedOutput: 'ADB_AM_KILL_SAVEDSTATE\nMEMORY_HEAP_DUMP',
          lineByLine: [{ line: '"nullAfterCameraReturn" -> "ADB_AM_KILL_SAVEDSTATE"', explanation: 'Classic symptom when OS kills app while camera runs; fix cleanly with `SavedStateHandle`/Room.' }],
          exercise: {
            title: 'Process-Death vs Memory Triage Resolver',
            question: 'Return `"MEMORY_PROFILER"` if `retainedActivities > 0`, `"SAVEDSTATE_FIX"` if `crashesOnRecentsResume`, else `"PERFETTO_CPU"` in Kotlin.',
            requirements: ['Route diagnostic symptom cleanly to the right Android inspection step'],
            starterCode: `fun diagnosticStep(retained: Int, crashesOnResume: Boolean): String = ""\nfun main() { println("\${diagnosticStep(2, false)}|\${diagnosticStep(0, true)}") }`,
            hint: 'Check `retained > 0`, then `crashesOnResume`.',
            testCases: [{ input: '', expectedOutput: 'MEMORY_PROFILER|SAVEDSTATE_FIX' }],
            solutionCode: `fun diagnosticStep(retained: Int, crashesOnResume: Boolean): String = when {\n  retained > 0 -> "MEMORY_PROFILER"\n  crashesOnResume -> "SAVEDSTATE_FIX"\n  else -> "PERFETTO_CPU"\n}\nfun main() { println("\${diagnosticStep(2, false)}|\${diagnosticStep(0, true)}") }`,
            solutionExplanation: 'Pinpoints Activity leaks and missing process-death persistence quickly.'
          },
          mcqs: [
            { q: 'Exact ADB command sequence faithfully reproducing Android’s background Low-Memory Process Kill during QA testing?', opts: ['Force stop from Settings (wipes history)', 'Press **Home** to background app -> run `adb shell am kill <pkg>` -> relaunch from **Recents**!', 'Reboot emulator', 'Toggle Dark Mode'], ans: 1, exp: 'Force-stop clears Recents bundles; `am kill` simulates real OS process death!' },
            { q: 'Why do `static` / Kotlin `object` mutable singletons (`SessionCache.user`) frequently cause mysterious NullPointerExceptions right after users return from taking a photo?', opts: ['Camera wipes SQLite', 'OS killed the backgrounded app process cleanly during Camera use; on resume only `SavedStateHandle`/Room survives!', 'Bug in Compose', 'Gradle error'], ans: 1, exp: 'Never store required screen state solely inside mutable in-memory Kotlin `object` singletons!' },
            { q: 'Manifest element letting Android Studio / Perfetto profile true release frame speeds WITHOUT enabling slow `android:debuggable="true"`?', opts: ['`<debug-only>`', '`<profileable android:shell="true" />` inside `<application>`!', '`<uses-library>`', '`<exported>`'], ans: 1, exp: 'Required cleanly for accurate Macrobenchmark and Perfetto traces.' },
            { q: 'When capturing a **Heap Dump** in Memory Profiler after pressing Back 10 times from `DetailActivity`, what proves a leak exists?', opts: ['Higher CPU', 'Still seeing multiple live/retained `DetailActivity` instances referencing Bitmaps/Views!', 'Zero Room rows', 'Dark icons'], ans: 1, exp: 'Should have 0 live `DetailActivity` instances after GC once popped.' },
            { q: 'First thread to inspect inside a Google Play ANR `traces.txt` report?', opts: ['`Binder_1`', 'The **`main`** thread stack trace at the top showing what blocked >5s!', '`OkHttp`', '`RoomExecutor`'], ans: 0 + 1, exp: 'Inspect `main` thread locks, synchronous IPC, or disk reads immediately.' }
          ]
        }
      ]
    },
    {
      id: 'and-m5-projects-interview',
      title: 'Module 5: Projects & Senior Android Interview Prep',
      description: 'Master senior Android engineering interviews plus Beginner, Intermediate, and Capstone native Android Kotlin applications.',
      topics: [
        {
          id: 'and-interview-prep',
          title: 'Top Android Interview Questions (Lifecycle, Coroutines, Room, R8, ANR)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Rotation vs Process Death survival', 'Fragment viewLifecycleOwner trap', 'CancellationException propagation', 'Room SSOT + WorkManager guarantees'],
          shortSummary: 'Synthesize battle-tested Android engineering mastery across lifecycles, coroutine cancellation, Room migrations, R8 serialization traps, and Play Vitals.',
          whyImportant: 'Android interviews zero in on real production traps (`SavedStateHandle`, `viewLifecycleOwner`, `CancellationException`, `TransactionTooLargeException`, `R8` Gson nulls).',
          realWorldUse: 'Senior Android Engineer interviews and mobile architecture reviews.',
          explanation: [
            'Distinguish `ViewModel` rotation survival vs `SavedStateHandle` process-death survival, justify `repeatOnLifecycle(STARTED)` + `WhileSubscribed(5000)`, and defend Room + RemoteMediator offline SSOT cleanly.',
            'Explain why `isMinifyEnabled` breaks reflection JSON parsers without keep rules, and how Baseline Profiles cut launch stutter.'
          ],
          howItWorks: 'Connects lifecycle awareness, coroutine structured concurrency, and persistent storage cleanly end-to-end.',
          syntax: `// Android Pillars: Lifecycle/SavedStateHandle + Main-Safe Coroutines + Room SSOT + R8 Tested + Baseline Profile`,
          keyRules: ['Keep `ViewModel` completely free of `Context`/`View` references.', 'Test `minifyEnabled` Release builds with R8 before releasing.'],
          commonMistakes: ['Saying "`ViewModel` survives OS process death" cleanly (only `SavedStateHandle` / Room / DataStore survives process termination!).'],
          terminology: [
            { term: 'Process Death', definition: 'Android OS terminating backgrounded app processes to reclaim RAM—restored via `SavedStateHandle`, NOT in-memory `ViewModel` fields.' },
            { term: 'Main-Thread ANR', definition: 'Freezing `Dispatchers.Main` >=5 seconds via blocking SQL/file/network calls.' }
          ],
          code: `fun androidInterviewPick(q: String): String = when (q) {\n  "processDeath" -> "SavedStateHandle"\n  "fragmentFlow" -> "viewLifecycleOwner"\n  "guaranteedSync" -> "WorkManager"\n  else -> "Coroutine Main-Safe + Room SSOT"\n}\nfun main() {\n  println(androidInterviewPick("processDeath"))\n  println(androidInterviewPick("fragmentFlow"))\n}`,
          expectedOutput: 'SavedStateHandle\nviewLifecycleOwner',
          lineByLine: [{ line: '"processDeath" -> "SavedStateHandle"', explanation: 'Exact mechanism surviving OS background process termination.' }],
          exercise: {
            title: 'Android Failure Root-Cause Mapper',
            question: 'Return `"R8_KEEP_OR_KOTLINX"` for `"gsonNullRelease"`, `"SIZE_OVER_1MB"` for `"transactionTooLarge"`, `"RETHROW_CANCEL"` for `"zombieJob"` in Kotlin.',
            requirements: ['Diagnose top 3 production Android crashes accurately'],
            starterCode: `fun diagnoseAndroid(symptom: String): String = ""\nfun main() { println("\${diagnoseAndroid("gsonNullRelease")}|\${diagnoseAndroid("transactionTooLarge")}") }`,
            hint: 'Match each symptom cleanly using `when`.',
            testCases: [{ input: '', expectedOutput: 'R8_KEEP_OR_KOTLINX|SIZE_OVER_1MB' }],
            solutionCode: `fun diagnoseAndroid(symptom: String): String = when (symptom) {\n  "gsonNullRelease" -> "R8_KEEP_OR_KOTLINX"\n  "transactionTooLarge" -> "SIZE_OVER_1MB"\n  else -> "RETHROW_CANCEL"\n}\nfun main() { println("\${diagnoseAndroid("gsonNullRelease")}|\${diagnoseAndroid("transactionTooLarge")}") }`,
            solutionExplanation: 'Pinpoints R8 reflection obfuscation, Binder limits, and coroutine cancellation traps.'
          },
          mcqs: [
            { q: 'True statement comparing `ViewModel` vs `SavedStateHandle` when Android kills a backgrounded app for RAM?', opts: ['`ViewModel` survives', '`ViewModel` RAM state is WIPED on process death—ONLY `SavedStateHandle` (and Room/DataStore) restores cleanly!', 'Both wipe', 'Activity fields restore automatically'], ans: 1, exp: 'Never rely solely on in-memory ViewModel variables for long drafts.' },
            { q: 'Immediate fix if `Fragment` leaks Views or fires duplicate callbacks after popping back from detail screens?', opts: ['Use `GlobalScope`', 'Collect Flows strictly on `viewLifecycleOwner` + null out `_binding` in `onDestroyView`!', 'Call `finish()`', 'Turn off `minSdk`'], ans: 1, exp: 'Matches Fragment view lifetime cleanly.' },
            { q: 'Why pass ONLY a `trackId: String` instead of a 2MB `TrackDetails` parcelable inside `Intent.putExtra`?', opts: ['Cleaner URL only', 'Avoids fatal `TransactionTooLargeException` across Android’s ~1MB Binder IPC limit!', 'Required by Kotlin', 'Skips Hilt'], ans: 1, exp: 'Load large payloads cleanly from Room / Repository.' },
            { q: 'Which background scheduler persists sync work reliably across app swipe-kill AND phone reboot?', opts: ['`Thread`', '**WorkManager**!', '`GlobalScope`', '`SharedFlow`'], ans: 1, exp: 'Backstopped by OS JobScheduler cleanly.' },
            { q: 'Why verify R8 `isMinifyEnabled = true` BEFORE shipping Play Store builds?', opts: ['Adds colors', 'Catches obfuscated JSON/DTO reflection crashes (`Gson` nulls) and confirms `mapping.txt` generates!', 'Disables ART', 'Replaces `versionCode`'], ans: 1, exp: 'Essential Release QA step.' }
          ]
        },
        {
          id: 'and-project-beginner',
          title: 'Project 1 (Beginner): SavedStateHandle + ViewModel Study Notes Ledger',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['ViewModel + StateFlow<NotesUiState>', 'SavedStateHandle filter persistence', 'Immutable data class .copy()', 'JVM Unit Test verification'],
          shortSummary: 'Build Project 1: a rotation-proof Android Notes Ledger backed by `ViewModel`, read-only `StateFlow`, and `SavedStateHandle` query persistence.',
          whyImportant: 'Demonstrates core Android MVVM state holding surviving screen rotations and background process kills seamlessly.',
          realWorldUse: 'Filterable catalogs, note apps, and form wizards.',
          explanation: ['Store filter query cleanly in `SavedStateHandle`, combine with items inside `ViewModel` `StateFlow`, and keep `UiState` immutable via `.copy()`.'],
          howItWorks: 'Single Source state class projects filtered items cleanly on query updates without mutating original lists.',
          syntax: `val filtered = notes.filter { it.contains(query, ignoreCase = true) }`,
          keyRules: ['Expose immutable `StateFlow` only (`asStateFlow()`).', 'Persist active filter string inside `SavedStateHandle`.'],
          commonMistakes: ['Holding mutable `ArrayList` directly inside `UiState` without copying breaks Compose/DiffUtil comparisons.'],
          terminology: [{ term: 'NotesUiState', definition: 'Immutable data snapshot grouping loaded list, search query, and count cleanly.' }],
          code: `fun filterNotes(notes: List<String>, q: String): List<String> =\n  notes.filter { it.lowercase().contains(q.trim().lowercase()) }\nfun main() {\n  println(filterNotes(listOf("Room DB", "Hilt DI", "Room Migration"), "room"))\n}`,
          expectedOutput: '[Room DB, Room Migration]',
          lineByLine: [{ line: 'notes.filter { ... }', explanation: 'Produces fresh immutable matching note list cleanly.' }],
          exercise: {
            title: 'Case-Insensitive Query Counter',
            question: 'Return count of matching notes in Kotlin (`["Kotlin", "Compose", "Kotlin Flow"]`, `"kotlin"` -> `2`).',
            requirements: ['Filter cleanly ignoring case cleanly'],
            starterCode: `fun countMatch(items: List<String>, q: String): Int = 0\nfun main() { println(countMatch(listOf("Kotlin", "Compose", "Kotlin Flow"), "kotlin")) }`,
            hint: 'Return `items.count { it.lowercase().contains(q.lowercase()) }`.',
            testCases: [{ input: '', expectedOutput: '2' }],
            solutionCode: `fun countMatch(items: List<String>, q: String): Int = items.count { it.lowercase().contains(q.lowercase()) }\nfun main() { println(countMatch(listOf("Kotlin", "Compose", "Kotlin Flow"), "kotlin")) }`,
            solutionExplanation: 'Matches filtered ViewModel note count safely without mutation.'
          },
          mcqs: [
            { q: 'Why back `val uiState` with private `_uiState = MutableStateFlow(...)` in Android ViewModels?', opts: ['Faster build', 'Enforces Unidirectional Data Flow so UI screens can only observe, never mutate state directly!', 'Saves XML', 'Avoids Hilt'], ans: 1, exp: 'All mutations pass through explicit ViewModel methods.' },
            { q: 'Benefit of storing the search `query` key inside `SavedStateHandle`?', opts: ['Adds colors', 'Query text survives BOTH device rotation AND OS background process termination!', 'Syncs to Play Store', 'Encrypts Room'], ans: 1, exp: 'Zero user typing loss on background switching.' },
            { q: 'Why allocate a new `List` inside `.copy(...)` rather than passing a mutated `MutableList` in `StateFlow`?', opts: ['Shorter word', '`StateFlow` deduplicates by `.equals()`, so reusing mutated list identity drops emissions!', 'Blocks ART', 'Android forbids `MutableList`'], ans: 1, exp: 'Immutable lists guarantee reliable UI collection emissions.' },
            { q: 'Lifecycle-safe API collecting `uiState` inside a `Fragment`?', opts: ['`this.lifecycleScope` directly', '`viewLifecycleOwner.lifecycleScope` + `repeatOnLifecycle(Lifecycle.State.STARTED)`!', '`GlobalScope`', '`runBlocking`'], ans: 1, exp: 'Stops updates cleanly when Fragment backgrounds.' },
            { q: 'Pure JVM rule making `NotesViewModelTest` execute in <20ms?', opts: ['Start emulator', 'Swap `Dispatchers.Main` cleanly with `TestDispatcher` & inject fake repository!', 'Call `Thread.sleep`', 'Skip assertions'], ans: 1, exp: 'Fast deterministic unit verification.' }
          ]
        },
        {
          id: 'and-project-intermediate',
          title: 'Project 2 (Intermediate): Offline-First Room + Retrofit Sync Repository',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Room SSOT Flow + Retrofit remote refresh', 'Coroutine Dispatchers.IO + CancellationException safety', 'Hilt interface binding', 'WorkManager retry on connectivity return'],
          shortSummary: 'Build Project 2: an Offline-First Catalog Engine reading live Room `Flow`s immediately, refreshing via Retrofit in `Dispatchers.IO`, and queuing failed writes in `WorkManager`.',
          whyImportant: 'Unifies Room persistence, Retrofit networking, Hilt DI interfaces, and structured coroutine safety into production Android repository design.',
          realWorldUse: 'Real-world e-commerce catalogs, LMS study syncs, and field-service offline apps.',
          explanation: ['UI collects strictly from Room `Flow`; network sync writes fresh DTOs into Room inside `withTransaction` while handling offline `IOException` safely via WorkManager.'],
          howItWorks: 'Room notifies `Flow` collectors immediately on boot and seamlessly updates UI once network rows upsert cleanly.',
          syntax: `override fun observeCatalog(): Flow<List<Track>> = dao.observeAll().map { ... }`,
          keyRules: ['Keep Room as the Single Source of Truth read by ViewModels.', 'Rethrow `CancellationException` inside repository refresh catch blocks.'],
          commonMistakes: ['Returning separate transient lists from Retrofit directly to UI without caching in Room leaves offline launches empty!'],
          terminology: [{ term: 'Offline-First Repository', definition: 'Pattern unifying Room local persistence and remote Retrofit sync behind one clean interface.' }],
          code: `fun syncDecision(online: Boolean, localCount: Int): String {\n  if (!online && localCount > 0) return "SERVE_ROOM_CACHE"\n  if (!online) return "SHOW_OFFLINE_EMPTY_QUEUE_WORK"\n  return "SERVE_ROOM_AND_UPSERT_RETROFIT"\n}\nfun main() {\n  println(syncDecision(false, 29))\n  println(syncDecision(true, 29))\n}`,
          expectedOutput: 'SERVE_ROOM_CACHE\nSERVE_ROOM_AND_UPSERT_RETROFIT',
          lineByLine: [{ line: 'if (!online && localCount > 0)', explanation: 'Renders cached Room records instantly without spinning network loaders.' }],
          exercise: {
            title: 'SSOT Sync Transaction Outcome',
            question: 'Write Kotlin `upsertResult(httpOk: Boolean, rethrowCancel: Boolean): String` returning `"RETHROW"` if `rethrowCancel`, `"UPDATED_ROOM"` if `httpOk`, else `"KEPT_CACHED_RETRY"`.',
            requirements: ['Handle cancellation propagation before offline fallback cleanly'],
            starterCode: `fun upsertResult(httpOk: Boolean, rethrowCancel: Boolean): String = ""\nfun main() { println("\${upsertResult(false, true)}|\${upsertResult(true, false)}|\${upsertResult(false, false)}") }`,
            hint: 'Check `rethrowCancel`, then `httpOk`.',
            testCases: [{ input: '', expectedOutput: 'RETHROW|UPDATED_ROOM|KEPT_CACHED_RETRY' }],
            solutionCode: `fun upsertResult(httpOk: Boolean, rethrowCancel: Boolean): String = when {\n  rethrowCancel -> "RETHROW"\n  httpOk -> "UPDATED_ROOM"\n  else -> "KEPT_CACHED_RETRY"\n}\nfun main() { println("\${upsertResult(false, true)}|\${upsertResult(true, false)}|\${upsertResult(false, false)}") }`,
            solutionExplanation: 'Preserves cached Room state on offline blips while respecting coroutine cancellation.'
          },
          mcqs: [
            { q: 'Why should UI ViewModels collect `Flow`s ONLY from **Room DAO**, even after adding Retrofit?', opts: ['Simpler XML', 'Enforces Single Source of Truth so offline boots, background WorkManager syncs, and user mutations update UI seamlessly!', 'Skips Gradle', 'Faster HTTP'], ans: 1, exp: 'UI doesn’t care whether rows came from cache or network.' },
            { q: 'What MUST happen inside `repo.sync()` if `remoteApi.getTracks()` throws `CancellationException`?', opts: ['Show Toast', 'Rethrow immediately so parent `viewModelScope` cancels cleanly!', 'Delete Room', 'Log to Sentry'], ans: 1, exp: 'Preserve structured concurrency everywhere.' },
            { q: 'How ensure Room `deleteRemovedTracks()` + `upsertAll(fresh)` NEVER leaves an empty UI screen mid-sync?', opts: ['Run sequentially', 'Wrap both inside `database.withTransaction { ... }` so Room emits one atomic post-commit update!', 'Add `Thread.sleep`', 'Clear DataStore'], ans: 1, exp: 'Atomic SQLite transactions prevent visual flicker.' },
            { q: 'When user adds a bookmark while offline in a tunnel, what schedules guaranteed sync once LTE returns?', opts: ['`GlobalScope.launch`', '`WorkManager` constrained with `NetworkType.CONNECTED`!', '`RecyclerView`', '`LiveData`'], ans: 1, exp: 'Survives app swipe-kill and reboot cleanly.' },
            { q: 'Why bind `OfflineFirstRepo` via Hilt `@Binds` behind `TrackRepository` interface?', opts: ['Adds colors', 'Unlocks fast fake repositories in ViewModel unit tests & swappable builds!', 'Disables R8', 'Needed by `Activity`'], ans: 1, exp: 'Clean Dependency Inversion Principle.' }
          ]
        },
        {
          id: 'and-project-capstone',
          title: 'Project 3 (Capstone): Production Modular Android App (Hilt + Edge-to-Edge + Release)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Acyclic :app -> :feature:* -> :core:* layout', 'Keystore tokens + network_security_config + Chrome Custom Tabs', 'Baseline Profile + R8 release checks', 'Android 15 Edge-to-Edge + Staged 5% Rollout'],
          shortSummary: 'Synthesize Project 3 (Capstone): end-to-end production Android application blueprint combining clean Gradle modules, Keystore/TLS hardening, Baseline Profiles, Edge-to-Edge UI, and Play Store staged release checks.',
          whyImportant: 'Prepares engineers directly for real Play Store shipping pipelines, strict Android Vitals KPIs, and security compliance.',
          realWorldUse: 'Enterprise and consumer Android apps scaled across multi-person teams.',
          explanation: ['Enforce downward Gradle module dependencies, test R8 release + Baseline Profiles on physical devices, and roll out cleanly via Play Console staged percentages.'],
          howItWorks: 'Every architectural, security, and performance layer reinforces fast startup, offline continuity, and zero leaked secrets.',
          syntax: `// Production Capstone Gate: Acyclic Modules + Keystore + Cleartext=false + Edge-to-Edge + R8 + BaselineProfile`,
          keyRules: ['Verify `cleartextTrafficPermitted="false"`, `isMinifyEnabled = true`, and `BaselineProfile` prior to release.', 'Roll out gradually (`5% -> 25% -> 100%`) while tracking Play Vitals ANR/crash thresholds.'],
          commonMistakes: ['Shipping un-tested Debug-only configs (`usesCleartextTraffic=true`, `minifyEnabled=false`) straight into Play Production!'],
          terminology: [{ term: 'Production Release Gate', definition: 'Automated & QA checklist verifying security, R8 shrinking, Baseline Profiles, and Play compliance before staged rollout.' }],
          code: `fun androidCapstoneGate(noCleartext: Boolean, r8Ok: Boolean, baselineProf: Boolean, edgeToEdge: Boolean): String {\n  return if (noCleartext && r8Ok && baselineProf && edgeToEdge) "PLAY_PRODUCTION_GO" else "FIX_RELEASE_GATES"\n}\nfun main() {\n  println(androidCapstoneGate(true, true, true, true))\n  println(androidCapstoneGate(true, false, true, true))\n}`,
          expectedOutput: 'PLAY_PRODUCTION_GO\nFIX_RELEASE_GATES',
          lineByLine: [{ line: 'noCleartext && r8Ok && baselineProf && edgeToEdge', explanation: 'Enforces all 4 critical Play Store production pillars together.' }],
          exercise: {
            title: 'Complete Android Release Pipeline Gate',
            question: 'Return `"SHIP_PLAY"` if `noCrossFeatureDeps && keystoreTokens && r8Tested && versionIncremented`, else `"BLOCK_SHIP"` in Kotlin.',
            requirements: ['Verify modularization, token security, R8 verification, and Play version code cleanly'],
            starterCode: `fun shipCheck(a: Boolean, b: Boolean, c: Boolean, d: Boolean): String = ""\nfun main() { println("\${shipCheck(true, true, true, true)}|\${shipCheck(true, false, true, true)}") }`,
            hint: 'Return `"SHIP_PLAY"` only when all 4 booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'SHIP_PLAY|BLOCK_SHIP' }],
            solutionCode: `fun shipCheck(a: Boolean, b: Boolean, c: Boolean, d: Boolean): String = if (a && b && c && d) "SHIP_PLAY" else "BLOCK_SHIP"\nfun main() { println("\${shipCheck(true, true, true, true)}|\${shipCheck(true, false, true, true)}") }`,
            solutionExplanation: 'Prevents shipping architectural, security, or versioning regressions.'
          },
          mcqs: [
            { q: 'Which 3 artifacts together harden Play Store runtime startup, APK size, and crash triage on Android?', opts: ['Gson + LeakCanary + StrictMode', '**Baseline Profiles + `isMinifyEnabled=true` R8 shrinking + uploaded `mapping.txt`**!', '`minSdk 35` + `GlobalScope`', 'XML only'], ans: 1, exp: 'Fast ART install performance, lean binary size, and readable crash stack traces.' },
            { q: 'Why combine `enableEdgeToEdge()` with adaptive `WindowSizeClass` on Android 15 apps?', opts: ['Shorter manifest', 'Handles system bar/IME insets cleanly on modern phones AND scales gracefully onto foldables/tablets!', 'Skips permissions', 'Disables ViewModel'], ans: 1, exp: 'Full modern Play Store large-screen + Android 15 quality compliance.' },
            { q: 'Safest approach to open external Partner OAuth or Privacy URLs from an Android app?', opts: ['Unrestricted WebView', '**Chrome Custom Tabs** (`CustomTabsIntent`) paired with `https://` validation!', 'Global HTTP', 'SMS intent'], ans: 1, exp: 'Keeps cookies & credentials isolated safely in system Chrome.' },
            { q: 'How should secrets (API keys/refresh tokens) vs preferences (dark mode) be stored locally?', opts: ['Both in `SharedPreferences`', 'Auth tokens encrypted via **Android Keystore / Tink**; settings in **Jetpack DataStore**!', 'Both in `BuildConfig`', 'Both in `Intent`'], ans: 1, exp: 'Never mix plaintext preference files with cryptographic credentials.' },
            { q: 'When Play Console crash-free metrics hold steady at `99.8%` on a 5% staged rollout, what’s the disciplined next move?', opts: ['Halt immediately', 'Step rollout incrementally (`20% -> 50% -> 100%`) while monitoring ANRs and cold TTID!', 'Rollback to v1', 'Delete Room'], ans: 1, exp: 'Controlled staged rollouts protect user trust cleanly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'android-proj-1',
      title: 'Rotation-Proof Notes Ledger (ViewModel + StateFlow + SavedStateHandle)',
      difficulty: 'Beginner',
      overview: 'Build a rotation- and process-death-safe Notes filter screen powered by `ViewModel`, read-only `StateFlow`, immutable `.copy()` snapshots, and `SavedStateHandle`.',
      objectives: ['Separate UI from state inside `ViewModel`', 'Preserve search query across OS process kills cleanly'],
      requiredConcepts: ['ViewModel', 'StateFlow', 'SavedStateHandle', 'repeatOnLifecycle'],
      steps: ['Bind `query` cleanly in `SavedStateHandle`.', 'Expose combined `StateFlow<NotesUiState>` with `WhileSubscribed(5000)`.', 'Write a JVM `MainDispatcherRule` unit test verifying filter emissions.'],
      sourceCode: `fun countMatches(items: List<String>, q: String): Int = items.count { it.contains(q, ignoreCase = true) }\nfun main() { println("Matches: \${countMatches(listOf("Android", "Compose", "Android Room"), "android")}") }`,
      expectedResult: 'Matches: 2',
      explanation: 'Demonstrates clean Unidirectional Data Flow surviving configuration changes safely.',
      extensions: ['Support Room sorting by timestamp.', 'Collect emissions in tests with Turbine.'],
      languageLabel: 'Kotlin'
    },
    {
      id: 'android-proj-2',
      title: 'Offline-First Catalog Sync (Room SSOT + Retrofit + Hilt + WorkManager)',
      difficulty: 'Intermediate',
      overview: 'Architect a Single Source of Truth catalog streaming local Room `Flow`s immediately, refreshing via Retrofit in `Dispatchers.IO`, and queuing offline sync via `WorkManager`.',
      objectives: ['Use Room as exclusive UI SSOT', 'Rethrow `CancellationException` properly', 'Bind repository interfaces in Hilt'],
      requiredConcepts: ['Room @Dao Flow', 'Retrofit', 'Hilt @Binds', 'WorkManager'],
      steps: ['Model Room `@Entity` and `@Dao` returning `Flow`.', 'Run atomic `clear + insert` inside `withTransaction` upon Retrofit success.', 'Schedule constrained `WorkManager` retry when offline.'],
      sourceCode: `fun syncState(online: Boolean, cached: Int): String = if (!online && cached > 0) "CACHE_READY" else if (online) "SYNCED" else "QUEUED"\nfun main() { println(syncState(false, 10)) }`,
      expectedResult: 'CACHE_READY',
      explanation: 'Guarantees zero-spinner offline launches with automatic background consistency.',
      extensions: ['Upgrade pagination to `Paging 3` `RemoteMediator`.', 'Add `MockWebServer` integration specs.'],
      languageLabel: 'Kotlin'
    },
    {
      id: 'android-proj-3',
      title: 'Production Modular Android Console (Edge-to-Edge + Keystore + R8)',
      difficulty: 'Advanced',
      overview: 'Ship a feature-modularized Android application adhering to strict `:app -> :feature -> :core` dependency graphs, `network_security_config`, Baseline Profiles, and Play Store staged rollouts.',
      objectives: ['Eliminate cross-feature module coupling', 'Harden TLS & Keystore secret storage', 'Verify R8 shrinking & Baseline Profile launch speed'],
      requiredConcepts: ['Gradle Modules', 'R8 Minification', 'Baseline Profiles', 'Edge-to-Edge', 'Play Staged Rollouts'],
      steps: ['Wire Gradle `build-logic` convention plugins across `:feature:*` and `:core:*`.', 'Enforce `cleartextTrafficPermitted="false"` + `enableEdgeToEdge()`.', 'Verify `isMinifyEnabled = true` `.aab` on staged 5% Play rollout.'],
      sourceCode: `fun releaseReady(r8: Boolean, noCleartext: Boolean, rolloutOk: Boolean): String = if (r8 && noCleartext && rolloutOk) "PLAY_GO" else "HOLD"\nfun main() { println(releaseReady(true, true, true)) }`,
      expectedResult: 'PLAY_GO',
      explanation: 'Complete enterprise Android architecture meeting Play Vitals and OWASP standards.',
      extensions: ['Integrate Play Integrity server check.', 'Add LeakCanary & StrictMode debug verification.'],
      languageLabel: 'Kotlin'
    }
  ]
};
