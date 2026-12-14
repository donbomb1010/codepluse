import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch4JetpackComposeCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Kotlin', 'simulated', [
    {
      id: 'jc-m1-foundations',
      title: 'Module 1: Compose Mental Model, State Hoisting & Core Modifiers',
      description: 'Master @Composable functions, recomposition, remember/rememberSaveable, State Hoisting, Text/Image/Buttons, and strict Modifier chain ordering.',
      topics: [
        {
          id: 'jc-mental-model-recomposition',
          title: 'Declarative UI, @Composable Functions & Smart Recomposition',
          chapterTitle: 'Chapter 1: Compose Core & State',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['UI = f(state) declarative shift from XML', 'Positional memoization & skippable composables', 'Positional parameters vs trailing content slot', 'Purity: no side effects directly in composable body'],
          shortSummary: 'Think declaratively in Jetpack Compose: `@Composable` functions emit UI from state snapshots, skipping unchanged subtrees automatically during smart recomposition.',
          whyImportant: 'Writing side effects directly in composable bodies or treating composables like imperative objects returning views causes flickering states and runaway recomposition loops.',
          realWorldUse: 'Every Jetpack Compose screen, card, dialog, and Material 3 widget.',
          explanation: [
            'Composables do NOT return a `View` instance—they emit tree slot entries driven by `State<T>` reads, running possibly in parallel, frequently, and in arbitrary order!',
            'Because `@Composable` functions can run many times/sec during animations, keep them **fast, idempotent, and free of un-guarded network/DB calls**!'
          ],
          howItWorks: 'The Compose compiler injects `$composer` & `$changed` bitmasks comparing stable parameters to skip re-executing subtrees whose inputs didn’t change.',
          syntax: `@Composable fun GreetingCard(name: String, modifier: Modifier = Modifier) { Text("Hi $name", modifier = modifier) }`,
          keyRules: ['Accept optional `modifier: Modifier = Modifier` as first optional parameter on reusable composables.', 'Never execute network fetches or mutate shared non-Compose globals directly inside composable scope.'],
          commonMistakes: ['Mutating a plain `var counter = 0` inside a composable resets to `0` on every single recomposition!', 'Triggering HTTP loads directly inside composable body fires duplicate requests every animation frame!'],
          terminology: [
            { term: 'Recomposition', definition: 'Re-invoking strictly the composables whose read `State<T>` inputs changed since the last frame.' },
            { term: 'Slot Table', definition: 'Gap-buffer data structure storing Compose UI nodes and `remember` values cleanly in positional execution order.' }
          ],
          code: `fun shouldRecompose(prevText: String, nextText: String): String {\n  return if (prevText == nextText) "SKIP_UNCHANGED" else "RECOMPOSE_TEXT"\n}\nfun main() {\n  println(shouldRecompose("Hello", "Hello"))\n  println(shouldRecompose("Hello", "Compose"))\n}`,
          expectedOutput: 'SKIP_UNCHANGED\nRECOMPOSE_TEXT',
          lineByLine: [{ line: 'prevText == nextText', explanation: 'Models Compose smart skipping when stable inputs remain equal.' }],
          exercise: {
            title: 'Compose Purity & Param Audit',
            question: 'Return `"OK_COMPOSABLE"` if `hasModifierParam && isSideEffectFree`, else `"FIX_COMPOSABLE"` in Kotlin.',
            requirements: ['Verify reusable composable API hygiene and purity cleanly'],
            starterCode: `fun auditComposable(hasModifierParam: Boolean, isSideEffectFree: Boolean): String = ""\nfun main() { println("\${auditComposable(true, true)}|\${auditComposable(true, false)}") }`,
            hint: 'Return `if (hasModifierParam && isSideEffectFree) "OK_COMPOSABLE" else "FIX_COMPOSABLE"`.',
            testCases: [{ input: '', expectedOutput: 'OK_COMPOSABLE|FIX_COMPOSABLE' }],
            solutionCode: `fun auditComposable(hasModifierParam: Boolean, isSideEffectFree: Boolean): String = if (hasModifierParam && isSideEffectFree) "OK_COMPOSABLE" else "FIX_COMPOSABLE"\nfun main() { println("\${auditComposable(true, true)}|\${auditComposable(true, false)}") }`,
            solutionExplanation: 'Maintains skippable, side-effect-free Compose components.'
          },
          mcqs: [
            { q: 'Why MUST reusable custom composables accept `modifier: Modifier = Modifier` as the first optional parameter?', opts: ['Kotlin syntax rule', 'Follows Material conventions so parents can cleanly control padding, clickability, and sizing without wrapping boxes!', 'Disables XML', 'Required for Hilt'], ans: 1, exp: 'Apply parent `modifier` ONLY to the single outermost root layout inside your composable.' },
            { q: 'What happens if you increment `var count = 0` directly inside a composable without `remember { mutableStateOf(0) }`?', opts: ['Updates smoothly', 'Neither triggers recomposition NOR survives the next recomposition—resetting back to `0`!', 'Crashes ART', 'Saves to Disk'], ans: 1, exp: 'Always track UI state via `mutableStateOf` + `remember` or hoisted ViewModels!' },
            { q: 'What optimization lets Compose skip re-running a whole child `@Composable` tree during parent ticks?', opts: ['`findViewById`', 'Smart Recomposition comparing unchanged **stable** parameter values via `$changed` bitmasks!', 'ProGuard', 'Manual `diff`'], ans: 1, exp: 'Keep parameters immutable/stable cleanly.' },
            { q: 'Why NEVER rely on two composables inside `Column` always executing strictly sequentially on every frame?', opts: ['Kotlin bug', 'Compose skips unchanged siblings & may run composables concurrently/out-of-order—keep composables side-effect free!', 'Android forbids loops', 'Breaks RTL'], ans: 1, exp: 'Put side effects explicitly in `LaunchedEffect` or event callbacks.' },
            { q: 'Signature of the content slot parameter allowing callers to pass nested composables cleanly inside your custom card?', opts: ['`content: View`', '`content: @Composable () -> Unit` (typically the LAST parameter for trailing lambda syntax)!', '`children: Array<Any>`', '`layoutId: Int`'], ans: 1, exp: 'Follows Kotlin trailing-lambda Slot API design (`Card { Text("...") }`).' }
          ]
        },
        {
          id: 'jc-state-hoisting',
          title: '@Composable, remember, rememberSaveable & State Hoisting',
          chapterTitle: 'Chapter 1: Compose Core & State',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['remember vs rememberSaveable across rotation', 'Stateless UI + Stateful Container split', 'State Hoisting: (value, onValueChange)', 'collectAsStateWithLifecycle in Compose screens'],
          shortSummary: 'Master Compose state correctly: survive screen rotations with `rememberSaveable`, hoist state with `(value, onValueChange)`, and collect `ViewModel` flows safely via `collectAsStateWithLifecycle()`.',
          whyImportant: 'Using plain `remember` loses user selections on rotation, while using `.collectAsState()` keeps collecting upstream flows even when the app is backgrounded!',
          realWorldUse: 'Reusable checkboxes, search inputs, filter bars, and ViewModel-driven Compose screens.',
          explanation: [
            '**State Hoisting** lifts mutable state up cleanly into the caller, turning child composables stateless & trivial to `#Preview` and unit-test (`value: T`, `onValueChange: (T) -> Unit`).',
            'Use `rememberSaveable` for UI state that must survive screen rotation/process death, and **`collectAsStateWithLifecycle()`** (never raw `collectAsState()` on Android!) for `ViewModel` `StateFlow`s.'
          ],
          howItWorks: '`rememberSaveable` writes primitive/Parcelable values into Android’s `SavedStateRegistry` automatically during configuration changes.',
          syntax: `val state by viewModel.uiState.collectAsStateWithLifecycle()\nSearchBar(query = query, onQueryChange = { query = it })`,
          keyRules: ['Hoist state ONLY as high as the lowest common ancestor reading/mutating it.', 'Use `collectAsStateWithLifecycle()` rather than plain `collectAsState()` on Android Screens.'],
          commonMistakes: ['Calling raw `remember { mutableStateOf("") }` on a checkout coupon input wipes user typing when the phone rotates—use `rememberSaveable` or `ViewModel`!', 'Passing a `MutableState<String>` directly into child UI components tightly couples implementation instead of `(value, onValueChange)`.'],
          terminology: [
            { term: 'State Hoisting', definition: 'Replacing internal mutable state with `(value: T, onValueChange: (T) -> Unit)` parameters for reusable, single-source-of-truth composables.' },
            { term: 'collectAsStateWithLifecycle', definition: 'Lifecycle-aware Compose extension canceling upstream `StateFlow` collection cleanly when UI backgrounds.' }
          ],
          code: `fun hoistStep(cur: String, input: String): String = input.trim()\nfun main() {\n  var state = ""\n  state = hoistStep(state, " Compose ")\n  println("Hoisted value: $state")\n}`,
          expectedOutput: 'Hoisted value: Compose',
          lineByLine: [{ line: 'state = hoistStep(state, " Compose ")', explanation: 'Models single source of truth living in parent while child emits change events up.' }],
          exercise: {
            title: 'Hoisted Toggle & Storage Picker',
            question: 'Return `"collectAsStateWithLifecycle"` for `"vmFlow"`, `"rememberSaveable"` for `"uiDraft"`, `"remember"` for `"animHelper"` in Kotlin.',
            requirements: ['Pick the exact right Compose state retention API per use case cleanly'],
            starterCode: `fun composeStateApi(kind: String): String = ""\nfun main() { println("\${composeStateApi("vmFlow")}|\${composeStateApi("uiDraft")}") }`,
            hint: 'Match `"vmFlow"` and `"uiDraft"` cleanly via `when`.',
            testCases: [{ input: '', expectedOutput: 'collectAsStateWithLifecycle|rememberSaveable' }],
            solutionCode: `fun composeStateApi(kind: String): String = when (kind) {\n  "vmFlow" -> "collectAsStateWithLifecycle"\n  "uiDraft" -> "rememberSaveable"\n  else -> "remember"\n}\nfun main() { println("\${composeStateApi("vmFlow")}|\${composeStateApi("uiDraft")}") }`,
            solutionExplanation: 'Eliminates rotation state wipes and background battery drain cleanly.'
          },
          mcqs: [
            { q: 'Why does a search query stored in `remember { mutableStateOf("") }` disappear when the user rotates their phone?', opts: ['Compose bug', '`remember` keeps state strictly across recompositions, NOT Activity rotation—use `rememberSaveable` or `ViewModel`!', 'Missing Modifier', 'Cleared by Dark Mode'], ans: 1, exp: '`rememberSaveable` saves bundles across rotations and process kills.' },
            { q: 'Why prefer `viewModel.uiState.collectAsStateWithLifecycle()` over `collectAsState()` on Android?', opts: ['Faster math', 'Stops collecting upstream location/DB flows cleanly when user minimizes the app!', 'Works without Gradle', 'Avoids `remember`'], ans: 1, exp: 'Saves battery and avoids background UI races.' },
            { q: 'Core signature of **State Hoisting** in reusable Compose UI controls?', opts: ['Pass `MutableState<T>` directly', 'Pass `(value: T, onValueChange: (T) -> Unit)` parameters cleanly!', 'Use global var', 'Pass `ViewModel` into every tiny Button'], ans: 1, exp: 'Makes leaf buttons & inputs 100% reusable and easy to `#Preview`.' },
            { q: 'What happens if you pass a full `ViewModel` instance inside leaf `PriceTag(vm: CartViewModel)`?', opts: ['No issue', 'Couples `PriceTag` strictly to `CartViewModel`, breaking `#Preview` and reuse—pass only `(price: String)`!', 'Faster recomposition', 'Required by Material 3'], ans: 1, exp: 'Only screen-level route composables should accept `ViewModel`s!' },
            { q: 'How cleanly serialize a custom Kotlin `FilterState` inside `rememberSaveable`?', opts: ['JSON always', 'Implement `@Parcelize Parcelable` (or pass a `Saver` / `listSaver`)!', 'Pass `Context`', 'Cannot serialize'], ans: 1, exp: '`Parcelable` or custom `Saver` integrates natively with `rememberSaveable`.' }
          ]
        },
        {
          id: 'jc-layouts-modifiers',
          title: 'Row, Column, Box & Modifier Chain Ordering',
          chapterTitle: 'Chapter 1: Compose Core & State',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Modifier order matters! padding -> clickable vs clickable -> padding', 'Column, Row (weight) & Box alignment', 'Spacer & horizontal/vertical Arrangement', 'fillMaxWidth vs wrapContentSize'],
          shortSummary: 'Compose responsive layouts with `Row`, `Column`, `Box`, and `.weight()`, mastering why **Modifier chain order** changes click targets, borders, and clip shapes dramatically.',
          whyImportant: 'In Compose, `Modifier.padding(16).clickable {}` creates a DEAD non-clickable 16dp margin, whereas `Modifier.clickable {}.padding(16)` expands the ripple & touch zone across all 16dp!',
          realWorldUse: 'Cards, buttons, overlays (`Box`), equal-width bottom bars, and interactive rows.',
          explanation: [
            '**Modifier order applies sequentially from outside-in** (`background -> clip -> padding` paints differently from `padding -> clip -> background`!).',
            'Put `.clip(RoundedCornerShape(16.dp))` BEFORE `.background(...)` or `.clickable(...)` so Material ripple feedback respects rounded card corners cleanly instead of flashing ugly square corners!'
          ],
          howItWorks: 'Each Modifier wraps the preceding Layout/Draw modifier node in an onion layer around the core element.',
          syntax: `Box(modifier = Modifier.clip(RoundedCornerShape(16.dp)).clickable(onClick = tap).background(cardColor).padding(16.dp))`,
          keyRules: ['Place `.clickable` BEFORE `.padding` when outer padding should still belong to the tap ripple.', 'Put `.clip(shape)` BEFORE `.background` & `.clickable` so corners and ripples stay crisp!'],
          commonMistakes: ['Writing `.padding(16.dp).background(Color.Blue)` puts transparent whitespace outside instead of inner card padding!', 'Setting `Modifier.weight(1f)` inside a `Box` (fails compilation—`weight` lives strictly inside `RowScope`/`ColumnScope`!).'],
          terminology: [
            { term: 'Scope-Safe Modifiers', definition: 'Layout modifiers like `.weight(1f)` and `.align(Alignment.BottomEnd)` restricted at compile time strictly to matching parents (`RowScope`/`BoxScope`).' },
            { term: 'Outer-to-Inner Modifier Chain', definition: 'Execution rule where earlier modifiers wrap outer bounds before inner padding or drawing runs.' }
          ],
          code: `fun checkModifierOrder(steps: List<String>): String {\n  val clickIdx = steps.indexOf("clickable")\n  val padIdx = steps.indexOf("padding")\n  return if (clickIdx in 0 until padIdx) "FULL_RIPPLE_HIT" else "DEAD_MARGIN_OUTSIDE"\n}\nfun main() {\n  println(checkModifierOrder(listOf("clip", "clickable", "padding")))\n  println(checkModifierOrder(listOf("padding", "clickable")))\n}`,
          expectedOutput: 'FULL_RIPPLE_HIT\nDEAD_MARGIN_OUTSIDE',
          lineByLine: [{ line: 'clickIdx in 0 until padIdx', explanation: 'Verifies `.clickable` wraps outside `.padding` so ripples cover padding cleanly.' }],
          exercise: {
            title: 'Compose Card Modifier Order Validator',
            question: 'Return `"CRISP_ROUNDED_CARD"` if `clip` comes before `background` AND `clickable` comes before `padding`, else `"ORDER_BUG"` in Kotlin.',
            requirements: ['Enforce Compose onion modifier sequence cleanly'],
            starterCode: `fun modOrderOk(clipBeforeBg: Boolean, clickBeforePad: Boolean): String = ""\nfun main() { println("\${modOrderOk(true, true)}|\${modOrderOk(false, true)}") }`,
            hint: 'Return `"CRISP_ROUNDED_CARD"` if both true.',
            testCases: [{ input: '', expectedOutput: 'CRISP_ROUNDED_CARD|ORDER_BUG' }],
            solutionCode: `fun modOrderOk(clipBeforeBg: Boolean, clickBeforePad: Boolean): String = if (clipBeforeBg && clickBeforePad) "CRISP_ROUNDED_CARD" else "ORDER_BUG"\nfun main() { println("\${modOrderOk(true, true)}|\${modOrderOk(false, true)}") }`,
            solutionExplanation: 'Prevents square corner ripples and shrunk tap margins cleanly.'
          },
          mcqs: [
            { q: 'Visual & UX difference between `Modifier.padding(16.dp).clickable {}` vs `Modifier.clickable {}.padding(16.dp)`?', opts: ['Identical', 'First makes the 16dp outer zone a dead unclickable margin; second makes the entire padded card clickable with full ripple!', 'Second hides padding', 'First fails compile'], ans: 1, exp: 'Place `.clickable` BEFORE inner `.padding()` for full card hits.' },
            { q: 'Why does ripple feedback flash square rectangles outside rounded corners unless `.clip(RoundedCornerShape(16.dp))` sits BEFORE `.clickable()`?', opts: ['Compose bug', 'Modifiers wrap outside-in—`.clickable` AFTER `.clip` inherits the rounded clip bounds!', 'Needs `Box` only', 'Slows GPU'], ans: 1, exp: 'Or pass `Surface(shape = ..., onClick = ...)` cleanly!' },
            { q: 'Which Compose container allows overlapping layers (`CircleAvatar` + top-right Notification dot)?', opts: ['`Column`', '`Box` with `Modifier.align(Alignment.TopEnd)`!', '`Row`', '`Spacer`'], ans: 1, exp: '`Box` is Compose’s equivalent of Flutter `Stack` / FrameLayout.' },
            { q: 'How make two sibling buttons inside a `Row` share exact 50/50 horizontal width?', opts: ['`fillMaxWidth(0.5f)` only', '`Modifier.weight(1f)` on each inside `RowScope`!', '`Spacer()`', '`wrapContentWidth()`'], ans: 1, exp: 'Distributes remaining space cleanly minus gaps.' },
            { q: 'Why does `Modifier.align(Alignment.CenterHorizontally)` fail to compile directly inside a `Box`?', opts: ['Wrong import', 'Compose enforces `RowScope`/`ColumnScope`/`BoxScope` type safety (`Box` uses 2D `Alignment`, e.g. `Alignment.Center`)!', 'Deprecated in M3', 'Needs `remember`'], ans: 1, exp: 'Compile-time scope receivers catch layout mistakes before running!' }
          ]
        },
        {
          id: 'jc-text-buttons-images',
          title: 'Material 3 Text, Images (Coil AsyncImage), Icons & Buttons',
          chapterTitle: 'Chapter 1: Compose Core & State',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Material 3 Typography tokens & TextOverflow.Ellipsis', 'AsyncImage (Coil) contentScale & placeholder/error', 'Button, FilledTonalButton, OutlinedButton & IconButton', 'AnnotatedString clickable spans'],
          shortSummary: 'Style accessible Material 3 `Text`, rounded `Coil` `AsyncImage` thumbnails (`ContentScale.Crop`), and tiered emphasis buttons cleanly without hardcoding styles.',
          whyImportant: 'Using `LocalTextStyle` & `MaterialTheme.typography` keeps dark mode + OS font scaling harmonious, while omitting `contentScale = ContentScale.Crop` squishes photos!',
          realWorldUse: 'Product thumbnails, profile avatars, primary CTAs, and interactive Terms links.',
          explanation: [
            'Use `MaterialTheme.typography.titleMedium` + `maxLines = 1, overflow = TextOverflow.Ellipsis` on compact cards instead of hardcoded `fontSize = 18.sp` everywhere.',
            'Load network media via **Coil** `AsyncImage` specifying `contentScale = ContentScale.Crop` and concise `contentDescription` (or `null` when decorative).'
          ],
          howItWorks: '`ProvideTextStyle` cascades typography tokens cleanly down Material buttons and list rows automatically via `CompositionLocal`s.',
          syntax: `AsyncImage(model = url, contentDescription = null, contentScale = ContentScale.Crop, modifier = Modifier.size(56.dp).clip(CircleShape))`,
          keyRules: ['Bind text colors/styles via `MaterialTheme` semantic tokens cleanly.', 'Always provide explicit `contentDescription` on standalone `IconButton` icons!'],
          commonMistakes: ['Calling `Text("...", color = Color.Black)` manually breaks Dark Theme readability immediately!', 'Omitting `contentScale = ContentScale.Crop` on `AsyncImage` distorts or letterboxes thumbnails!'],
          terminology: [
            { term: 'CompositionLocal', definition: 'Implicit scoped value provider (`MaterialTheme.colorScheme`, `LocalContext`) readable cleanly anywhere in a subtree.' },
            { term: 'ContentScale.Crop', definition: 'Compose equivalent of `BoxFit.cover` scaling image proportionally to fill bounds cleanly.' }
          ],
          code: `fun pickButtonTier(priority: String): String = when (priority) {\n  "primary" -> "Button"\n  "medium" -> "FilledTonalButton"\n  else -> "OutlinedButton"\n}\nfun main() {\n  println(pickButtonTier("primary"))\n  println(pickButtonTier("medium"))\n}`,
          expectedOutput: 'Button\nFilledTonalButton',
          lineByLine: [{ line: '"medium" -> "FilledTonalButton"', explanation: 'Applies Material 3 medium-emphasis button hierarchy cleanly.' }],
          exercise: {
            title: 'Compose Media & Theme Audit',
            question: 'Return `"THEME_OK"` if `usesThemeTokens && cropScale && hasIconDesc`, else `"UI_POLISH_NEEDED"` in Kotlin.',
            requirements: ['Check theme token contrast, image aspect scaling, and icon accessibility'],
            starterCode: `fun uiPolishCheck(usesThemeTokens: Boolean, cropScale: Boolean, hasIconDesc: Boolean): String = ""\nfun main() { println("\${uiPolishCheck(true, true, true)}|\${uiPolishCheck(false, true, true)}") }`,
            hint: 'Return `"THEME_OK"` only when all 3 are true.',
            testCases: [{ input: '', expectedOutput: 'THEME_OK|UI_POLISH_NEEDED' }],
            solutionCode: `fun uiPolishCheck(usesThemeTokens: Boolean, cropScale: Boolean, hasIconDesc: Boolean): String = if (usesThemeTokens && cropScale && hasIconDesc) "THEME_OK" else "UI_POLISH_NEEDED"\nfun main() { println("\${uiPolishCheck(true, true, true)}|\${uiPolishCheck(false, true, true)}") }`,
            solutionExplanation: 'Guarantees dark-mode readability, un-stretched images, and TalkBack parity.'
          },
          mcqs: [
            { q: 'Why does `Text("Title", color = Color.Black)` break dark mode readability when wrapped inside `MaterialTheme`?', opts: ['Fails compile', 'Hardcoded `Color.Black` ignores dark surfaces—use `MaterialTheme.colorScheme.onSurface` (or omit `color` inside `Surface`)!', 'Clears `remember`', 'Breaks fonts'], ans: 1, exp: '`Surface` automatically sets matching `LocalContentColor`!' },
            { q: 'Recommended Material 3 container when building custom cards so child `<Text>` & `<Icon>` automatically inherit proper high-contrast text color?', opts: ['`Box`', '`Surface(color = ..., shape = ...)`!', '`Row`', '`Spacer`'], ans: 1, exp: '`Surface` handles background color, shape clipping, tonal elevation, AND content color!' },
            { q: 'Which `ContentScale` prevents portrait photos inside a square `AsyncImage` from shrinking with blank side gaps?', opts: ['`ContentScale.Inside`', '`ContentScale.Crop` (paired with `.clip(...)`)!', '`ContentScale.None`', '`ContentScale.FillBounds`'], ans: 1, exp: 'Preserves aspect ratio cleanly without distortion.' },
            { q: 'Required accessibility attribute on `<IconButton(onClick = ...) { Icon(..., contentDescription = ???) }>`?', opts: ['Set `null` always', 'Descriptive action string like `"Bookmark track"` so TalkBack explains what tapping does!', 'Filename string', 'Empty string `""`'], ans: 1, exp: 'Informative controls must have concise `contentDescription`s.' },
            { q: 'Compose string builder allowing embedded clickable links ("Privacy Policy") inside one smooth paragraph?', opts: ['`StringBuilder`', '`LinkAnnotation` + `buildAnnotatedString`!', 'Multiple `Row`s', 'XML `Html.fromHtml`'], ans: 1, exp: 'Modern Compose 1.7+ `LinkAnnotation` also exposes URLs to screen readers cleanly!' }
          ]
        },
        {
          id: 'jc-scaffolds-navigation-bars',
          title: 'Scaffold, TopAppBar, Bottom NavigationBar & Modal Sheets',
          chapterTitle: 'Chapter 1: Compose Core & State',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Consuming innerPadding cleanly!', 'TopAppBar scrollBehavior (Pinned vs EnterAlways)', 'Material 3 NavigationBar vs NavigationRail', 'ModalBottomSheet & SnackbarHostState'],
          shortSummary: 'Build full-screen Material 3 Compose shells using `Scaffold`, always applying `innerPadding` onto content, plus `TopAppBar`, `NavigationBar`, `ModalBottomSheet`, and `SnackbarHost`.',
          whyImportant: 'Compose enforces passing `innerPadding` cleanly inside `Scaffold { innerPadding -> ... }`—ignoring it triggers Lint errors and cuts bottom list rows behind navigation bars!',
          realWorldUse: 'App shells, filter sheets, Snackbar undo notifications, and adaptive tablet navigation.',
          explanation: [
            'Pass `Modifier.padding(innerPadding)` onto your `Scaffold` body (or `contentPadding = innerPadding` directly onto `LazyColumn` so items scroll cleanly right behind translucent bars without clipping!).',
            'Use `remember { SnackbarHostState() }` + `scope.launch { snackbarHostState.showSnackbar(...) }` inside event callbacks safely cleanly.'
          ],
          howItWorks: '`Scaffold` computes exact `PaddingValues` across top bar, bottom bar, FAB, and system `WindowInsets` automatically.',
          syntax: `Scaffold(topBar = { TopAppBar(...) }) { innerPadding -> LazyColumn(contentPadding = innerPadding) { ... } }`,
          keyRules: ['Pass `innerPadding` from `Scaffold` into `LazyColumn(contentPadding = ...)` or `Modifier.padding(innerPadding)`.', 'Avoid nesting multiple `Scaffold`s deeply without consuming insets carefully.'],
          commonMistakes: ['Ignoring `innerPadding` covers your bottom list item permanently behind the `NavigationBar`!', 'Writing `Modifier.padding(innerPadding)` on `LazyColumn` instead of `contentPadding = innerPadding` cuts items off visibly at a sharp box line above translucent bars!'],
          terminology: [
            { term: 'contentPadding = innerPadding', definition: 'LazyColumn parameter keeping items visible behind translucent bottom bars while padding the bottom-most item above them.' },
            { term: 'SnackbarHostState', definition: 'Thread-safe queue controller showing Material snackbars sequentially cleanly from coroutines.' }
          ],
          code: `fun checkScaffoldPadding(usedOnLazyContentPadding: Boolean, ignoredPadding: Boolean): String = when {\n  ignoredPadding -> "BOTTOM_ROW_HIDDEN"\n  usedOnLazyContentPadding -> "EDGE_TO_EDGE_SMOOTH"\n  else -> "BOX_CLIPPED_SAFE"\n}\nfun main() {\n  println(checkScaffoldPadding(true, false))\n  println(checkScaffoldPadding(false, true))\n}`,
          expectedOutput: 'EDGE_TO_EDGE_SMOOTH\nBOTTOM_ROW_HIDDEN',
          lineByLine: [{ line: 'usedOnLazyContentPadding -> "EDGE_TO_EDGE_SMOOTH"', explanation: 'Passing `innerPadding` into `contentPadding` enables sleek edge-to-edge translucent scrolling.' }],
          exercise: {
            title: 'Scaffold & Adaptive Navigation Selector',
            question: 'Return `"NavigationRail"` when `widthDp >= 600` else `"NavigationBar"` in Kotlin.',
            requirements: ['Adapt Material 3 Compose chrome smoothly for phones vs tablets'],
            starterCode: `fun navChrome(widthDp: Int): String = ""\nfun main() { println("\${navChrome(390)}|\${navChrome(720)}") }`,
            hint: 'Return `if (widthDp >= 600) "NavigationRail" else "NavigationBar"`.',
            testCases: [{ input: '', expectedOutput: 'NavigationBar|NavigationRail' }],
            solutionCode: `fun navChrome(widthDp: Int): String = if (widthDp >= 600) "NavigationRail" else "NavigationBar"\nfun main() { println("\${navChrome(390)}|\${navChrome(720)}") }`,
            solutionExplanation: 'Follows Material 3 adaptive screen guidelines cleanly.'
          },
          mcqs: [
            { q: 'Why pass `Scaffold`’s `innerPadding` into `LazyColumn(contentPadding = innerPadding)` rather than `Modifier.padding(innerPadding)`?', opts: ['Shorter word', 'Lets scrolled rows pass smoothly behind translucent top/bottom bars while STILL scrolling the last row cleanly above the bar!', 'Saves RAM', 'Required by Hilt'], ans: 1, exp: 'Sleek Material 3 edge-to-edge scrolling UX.' },
            { q: 'What triggers Android Studio’s "UnusedMaterial3ScaffoldPaddingParameter" compiler/lint error?', opts: ['Missing `remember`', 'Ignoring the `innerPadding` parameter inside `Scaffold { ... }`!', 'Wrong theme', 'Nested Row'], ans: 1, exp: 'Always consume `innerPadding` cleanly in child layouts.' },
            { q: 'Modern Material 3 replacement for old Compose 1.2 `ModalBottomSheetLayout` wrapper?', opts: ['`AlertDialog`', '`ModalBottomSheet(onDismissRequest = ..., sheetState = ...)` conditionally rendered directly cleanly!', '`Drawer`', '`Column`'], ans: 1, exp: 'Much cleaner state lifecycle without permanently wrapping root screens!' },
            { q: 'Safe way to launch `"Item archived"` `Snackbar` when the user taps Delete?', opts: ['Directly in `@Composable` body', '`scope.launch { snackbarHostState.showSnackbar("Item archived") }` inside `onClick`!', '`runBlocking`', '`LaunchedEffect(true)`'], ans: 1, exp: 'Keep user-triggered feedback inside event coroutines.' },
            { q: 'Correct M3 top bar setting collapsing smoothly while scrolling up and snapping back immediately on scroll down?', opts: ['`pinnedScrollBehavior`', '`TopAppBarDefaults.enterAlwaysScrollBehavior()` paired with `Modifier.nestedScroll(...)`!', '`exitUntilCollapsed`', 'Fixed `Box`'], ans: 1, exp: 'Wire `scrollBehavior.nestedScrollConnection` onto parent `Scaffold` cleanly.' }
          ]
        },
        {
          id: 'jc-stability-immutability',
          title: 'Compose Stability, @Immutable/@Stable & Strong Skipping Mode',
          chapterTitle: 'Chapter 1: Compose Core & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Stable vs Unstable parameter types (List / var)', 'Strong Skipping Mode in Kotlin 2.0+', '@Immutable / kotlinx.collections.immutable', 'Deferring State reads cleanly via lambdas { offset() }'],
          shortSummary: 'Eliminate redundant recompositions cleanly by passing immutable models, understanding Kotlin 2.0 Strong Skipping, and deferring rapid animation/scroll reads into layout/draw lambdas.',
          whyImportant: 'Reading a rapidly scrolling `scrollState.value` at the top of a `@Composable` forces full recomposition 120 times/sec—passing `{ scrollState.value }` into `Modifier.offset { ... }` skips recomposition completely!',
          realWorldUse: 'Silky 120fps parallax headers, fast typing forms, and heavy real-time dashboards.',
          explanation: [
            'Before Kotlin 2.0 Strong Skipping, standard `kotlin.collections.List` or modules without Compose compiler looked **unstable**, blocking recomposition skipping; `@Immutable` or `ImmutableList` fixes stability explicitly across pure Kotlin modules too.',
            'Even better: **defer state reads** as late as possible! Passing `Modifier.graphicsLayer { alpha = animAlpha.value }` executes ONLY the Draw phase on every animation tick—zero Composition phase cost!'
          ],
          howItWorks: 'Compose executes 3 distinct phases per frame: **Composition -> Layout -> Draw**. Reading `State` strictly inside `.offset { }` skips Composition; reading inside `.graphicsLayer { }` skips BOTH Composition and Layout!',
          syntax: `Modifier.graphicsLayer { translationY = offsetState.value } // Draw phase ONLY!`,
          keyRules: ['Defer rapid animation/scroll `State` reads cleanly into `Modifier.offset { }` or `Modifier.graphicsLayer { }`.', 'Keep UI state classes immutable (`val`, read-only lists) without `var` fields.'],
          commonMistakes: ['Passing `alpha: Float` as a primitive argument down through 5 composable layers during a 60fps animation forces 5 layers to recompose every single frame (pass `alphaProvider: () -> Float` instead!).', 'Putting mutable `var` properties inside UI state models.'],
          terminology: [
            { term: 'Three Compose Phases', definition: 'Pipeline running Composition (what UI) -> Layout (where/size) -> Draw (pixels); skipping early phases cuts CPU dramatically.' },
            { term: 'Deferred Lambda Read', definition: 'Passing `() -> Float` or reading `State.value` inside `graphicsLayer { }` so animation ticks bypass Recomposition.' }
          ],
          code: `fun composePhaseCost(readPhase: String): String = when (readPhase) {\n  "drawLambda" -> "DRAW_ONLY_FASTEST"\n  "layoutLambda" -> "LAYOUT_AND_DRAW"\n  else -> "ALL_3_PHASES_RECOMPOSITION"\n}\nfun main() {\n  println(composePhaseCost("drawLambda"))\n  println(composePhaseCost("composition"))\n}`,
          expectedOutput: 'DRAW_ONLY_FASTEST\nALL_3_PHASES_RECOMPOSITION',
          lineByLine: [{ line: '"drawLambda" -> "DRAW_ONLY_FASTEST"', explanation: 'Models `Modifier.graphicsLayer { ... }` skipping Composition and Layout entirely.' }],
          exercise: {
            title: 'Animation Phase Cost Optimizer',
            question: 'Return `"GRAPHICS_LAYER_LAMBDA"` for `"fadeOrSlide"`, `"OFFSET_LAMBDA"` for `"scrollOffset"`, else `"STATE_PARAM"` in Kotlin.',
            requirements: ['Pick the cheapest Compose phase wrapper per animation type'],
            starterCode: `fun bestPhaseApi(animKind: String): String = ""\nfun main() { println("\${bestPhaseApi("fadeOrSlide")}|\${bestPhaseApi("scrollOffset")}") }`,
            hint: 'Map cleanly via `when`.',
            testCases: [{ input: '', expectedOutput: 'GRAPHICS_LAYER_LAMBDA|OFFSET_LAMBDA' }],
            solutionCode: `fun bestPhaseApi(animKind: String): String = when (animKind) {\n  "fadeOrSlide" -> "GRAPHICS_LAYER_LAMBDA"\n  "scrollOffset" -> "OFFSET_LAMBDA"\n  else -> "STATE_PARAM"\n}\nfun main() { println("\${bestPhaseApi("fadeOrSlide")}|\${bestPhaseApi("scrollOffset")}") }`,
            solutionExplanation: 'Prevents unnecessary 120Hz frame recompositions during scrolls and transitions.'
          },
          mcqs: [
            { q: 'Why does `Modifier.graphicsLayer { alpha = animAlpha.value }` outperform `Modifier.alpha(animAlpha.value)` during animations?', opts: ['Same performance', '`graphicsLayer { ... }` defers reading `animAlpha.value` strictly to the **Draw** phase, skipping Composition & Layout completely!', 'Uses less RAM only', 'Disables GPU'], ans: 1, exp: 'Golden rule of Compose 120fps performance!' },
            { q: 'If a heavy card takes a scrolling `offset: Float`, how avoid recomposing the entire parent card on every scroll pixel?', opts: ['Add `remember`', 'Pass lambda `offsetProvider: () -> Int` read inside `Modifier.offset { IntOffset(0, offsetProvider()) }`!', 'Use `Column`', 'Switch to XML'], ans: 1, exp: 'Delays state read cleanly into the Layout phase.' },
            { q: 'Three Compose phases executed per frame in exact sequence?', opts: ['Draw -> Layout -> Compose', '**Composition -> Layout -> Draw**!', 'Layout -> Draw -> State', 'Measure -> Bind -> Paint'], ans: 1, exp: 'Skipping Composition + Layout saves massive CPU during smooth motion.' },
            { q: 'What changed in Compose Compiler 2.0 **Strong Skipping Mode**?', opts: ['Removed `remember`', 'Allows composables with unstable parameters (like standard `List`) to STILL skip using instance equality (`===`) & auto-remembers lambdas!', 'Disabled `StateFlow`', 'XML only'], ans: 1, exp: 'Dramatically simplifies performance without boilerplate `@Immutable` annotations everywhere.' },
            { q: 'Why mark pure immutable value data classes shared from `:core:model` (which lacks Compose dependencies) as immutable or keep `val` only?', opts: ['Smaller JSON', 'Ensures cross-module callers never mutate shared UI snapshots unexpectedly and improves compiler reasoning!', 'Required for Gradle', 'Faster SQLite'], ans: 1, exp: 'Immutable UI state works cleanly with equality checks everywhere.' }
          ]
        }
      ]
    },
    {
      id: 'jc-m2-lists-effects-theming',
      title: 'Module 2: Lazy Lists, Side Effects, Material 3 Theming & Forms',
      description: 'Master LazyColumn/LazyVerticalGrid key stability, LaunchedEffect/DisposableEffect/derivedStateOf, Material 3 Dynamic Color & #Preview, and TextFields.',
      topics: [
        {
          id: 'jc-lazy-lists',
          title: 'LazyColumn, LazyVerticalGrid, Sticky Headers & Key Stability',
          chapterTitle: 'Chapter 2: Lazy Lists & Grids',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['LazyColumn items(list, key = { it.id })', 'contentType for mixed-row ViewType pooling', 'LazyVerticalGrid(GridCells.Adaptive)', 'Never nest identical-axis LazyColumn inside scrollable Column'],
          shortSummary: 'Stream thousands of items effortlessly in **LazyColumn** and **LazyVerticalGrid** using stable `key = { it.id }`, `contentType`, and adaptive column spans.',
          whyImportant: 'Omitting `key = { it.id }` shifts row state/animations wrongly when items prepend or delete—and nesting `LazyColumn` inside vertical `verticalScroll` crashes immediately at runtime!',
          realWorldUse: 'Social feeds, responsive tablet grids (`GridCells.Adaptive`), sticky date sections, and carousels.',
          explanation: [
            'Pass `items(tracks, key = { it.id }, contentType = { it.type })` so Compose preserves row `remember` state across reorders AND reuses matching composition slots across heterogeneous feed cards!',
            'NEVER place a `LazyColumn` inside a vertically scrolling `Column(Modifier.verticalScroll(...))`—put headers and footers as `item { ... }` blocks inside ONE `LazyColumn`!'
          ],
          howItWorks: 'SubcomposeLayout measures and composes strictly items visible in the viewport plus prefetch cache items.',
          syntax: `LazyColumn {\n  item(key = "hdr") { Header() }\n  items(rows, key = { it.id }, contentType = { "row" }) { RowCard(it) }\n}`,
          keyRules: ['Always pass stable unique `key = { it.id }` and `contentType` on `items(...)`.', 'Keep outer page headers inside `LazyColumn { item { ... } }` rather than nesting vertical scrollables.'],
          commonMistakes: ['Nesting `LazyColumn` directly inside vertical `Modifier.verticalScroll` throws `Vertically scrollable component was measured with an infinity maximum height constraints`!', 'Returning duplicate keys crashes immediately with `IllegalArgumentException: Key "x" was already used`!'],
          terminology: [
            { term: 'contentType', definition: 'Optional LazyList key helping Compose reuse slot compositions cleanly between similar row templates.' },
            { term: 'GridCells.Adaptive', definition: 'Responsive `LazyVerticalGrid` column strategy packing as many `minSize` cards as fit across phones/tablets cleanly.' }
          ],
          code: `fun computeGridCols(widthDp: Int, minCellDp: Int): Int = maxOf(1, widthDp / minCellDp)\nfun main() {\n  println("phone=\${computeGridCols(390, 180)} tablet=\${computeGridCols(900, 180)}")\n}`,
          expectedOutput: 'phone=2 tablet=5',
          lineByLine: [{ line: 'maxOf(1, widthDp / minCellDp)', explanation: 'Mirrors `GridCells.Adaptive(180.dp)` auto-calculating responsive grid columns cleanly.' }],
          exercise: {
            title: 'LazyList Key Uniqueness Validator',
            question: 'Write Kotlin `validateKeys(ids: List<String>): String` returning `"DUPLICATE_KEY_CRASH"` if any key repeats, else `"KEYS_VALID"` (`["a","b","a"]`).',
            requirements: ['Verify unique stable item keys before `LazyColumn.items`'],
            starterCode: `fun validateKeys(ids: List<String>): String = ""\nfun main() { println("\${validateKeys(listOf("a", "b"))}|\${validateKeys(listOf("a", "b", "a"))}") }`,
            hint: 'Compare `ids.toSet().size == ids.size`.',
            testCases: [{ input: '', expectedOutput: 'KEYS_VALID|DUPLICATE_KEY_CRASH' }],
            solutionCode: `fun validateKeys(ids: List<String>): String = if (ids.toSet().size == ids.size) "KEYS_VALID" else "DUPLICATE_KEY_CRASH"\nfun main() { println("\${validateKeys(listOf("a", "b"))}|\${validateKeys(listOf("a", "b", "a"))}") }`,
            solutionExplanation: 'Prevents LazyColumn duplicate-key crash in dynamic feeds.'
          },
          mcqs: [
            { q: 'Crash thrown immediately if `items(rows, key = { it.category })` encounters two items in the same `LazyColumn` sharing `"Web"`?', opts: ['Silent merge', '`IllegalArgumentException: Key "Web" was already used`—keys MUST be unique across the whole `LazyColumn`!', 'Skips second row', 'Freezes UI'], ans: 1, exp: 'Use unique item IDs (`key = { it.id }`) or composite keys (`"hdr-$id"`).' },
            { q: 'What crashes immediately when placing a `LazyColumn` inside `Column(Modifier.verticalScroll(rememberScrollState()))`?', opts: ['No error', '`IllegalStateException: Vertically scrollable component was measured with infinity height`—use `item {}` blocks inside ONE `LazyColumn`!', 'Slow FPS', 'Clears ViewModel'], ans: 1, exp: 'Single `LazyColumn` cleanly composes headers + grids + lists together.' },
            { q: 'Why pass `contentType = { it.rowType }` on heterogeneous feeds containing Banners, Headers, & TrackCards?', opts: ['Required by Hilt', 'Compose reuses compatible UI slot compositions only within matching types instead of discarding & rebuilding everything!', 'Changes scroll speed', 'Adds dividers'], ans: 1, exp: 'Noticeable boost on mixed-type social/learning feeds.' },
            { q: 'Responsive `LazyVerticalGrid` helper adapting from 2 columns on phones to 4+ columns on tablets seamlessly?', opts: ['`GridCells.Fixed(2)`', '`GridCells.Adaptive(minSize = 180.dp)`!', '`Row`', '`FlowColumn`'], ans: 1, exp: 'Automatically adjusts column counts cleanly.' },
            { q: 'Why NEVER use item `index` as `key` when users can swipe-delete or prepend rows?', opts: ['Index unsupported', 'Shifting indexes swaps row animations and nested `remember` state onto adjacent items!', 'Slow ART', 'Fails R8'], ans: 1, exp: 'Stable database `.id` keys keep identity intact.' }
          ]
        },
        {
          id: 'jc-side-effects',
          title: 'Side Effects: LaunchedEffect, DisposableEffect, SideEffect & derivedStateOf',
          chapterTitle: 'Chapter 2: Lazy Lists & Grids',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['LaunchedEffect(key) coroutine scoping', 'rememberCoroutineScope() in click events', 'rememberUpdatedState preventing stale lambdas', 'derivedStateOf for high-frequency scroll/threshold reads'],
          shortSummary: 'Run coroutines safely on state entry with `LaunchedEffect`, clean up listeners with `DisposableEffect`, protect callbacks via `rememberUpdatedState`, and slash scroll recompositions using `derivedStateOf`.',
          whyImportant: 'Calling `remember { derivedStateOf { listState.firstVisibleItemIndex > 0 } }` cuts 120Hz scroll recompositions cleanly down to ONCE when crossing row 1!',
          realWorldUse: '"Scroll to top" FAB buttons, Snackbar triggers, timer cleanup, and analytics listeners.',
          explanation: [
            'Use `LaunchedEffect(key)` for declarative effects tied to screen composition (`key` change cancels & restarts coroutine cleanly!), and **`rememberCoroutineScope()`** exclusively inside imperative click handlers (`onClick`)!',
            'Wrap rapidly ticking states (`LazyListState.firstVisibleItemIndex`) inside `remember { derivedStateOf { ... } }` ONLY when the derived output changes far less often than the inputs!'
          ],
          howItWorks: '`derivedStateOf` buffers intermediate rapid state mutations and invalidates readers strictly when its computed boolean/result changes value.',
          syntax: `val showTopBtn by remember { derivedStateOf { listState.firstVisibleItemIndex > 2 } }`,
          keyRules: ['Use `LaunchedEffect(key)` for composition-driven coroutines; use `rememberCoroutineScope()` for UI button clicks.', 'Pair `DisposableEffect(key) { ... onDispose { cleanup() } }` for every listener/broadcast cleanup.'],
          commonMistakes: ['Writing `LaunchedEffect(Unit) { ... onTimeout() }` capturing an outdated `onTimeout` callback—wrap `val currentOnTimeout by rememberUpdatedState(onTimeout)`!', 'Wrapping cheap `remember(a, b) { a + b }` in `derivedStateOf` needlessly (use plain `remember(key)` when input rate equals output rate!).'],
          terminology: [
            { term: 'derivedStateOf', definition: 'Compose memoized snapshot state suppressing recompositions unless the *output* flips across high-frequency input ticks.' },
            { term: 'rememberUpdatedState', definition: 'Ref-like Compose holder keeping the latest lambda reachable inside long-lived `LaunchedEffect(Unit)` without restarting it.' }
          ],
          code: `fun scrollFabVisible(firstIndex: Int): Boolean = firstIndex > 2\nfun main() {\n  val events = listOf(0, 1, 2, 3, 4, 5).map(::scrollFabVisible).distinct()\n  println("UI recompositions across 6 scroll rows: \${events.size}")\n}`,
          expectedOutput: 'UI recompositions across 6 scroll rows: 2',
          lineByLine: [{ line: '.distinct()', explanation: 'Shows why `derivedStateOf` reduces 6 scroll events to strictly 2 UI recompositions (`false` -> `true`).' }],
          exercise: {
            title: 'Compose Side Effect Selector',
            question: 'Return `"LaunchedEffect"` for `"autoToast"`, `"rememberCoroutineScope"` for `"buttonScroll"`, `"DisposableEffect"` for `"sensorListener"` in Kotlin.',
            requirements: ['Choose exact idiomatic Compose side-effect primitive per scenario'],
            starterCode: `fun pickEffect(scenario: String): String = ""\nfun main() { println("\${pickEffect("autoToast")}|\${pickEffect("buttonScroll")}|\${pickEffect("sensorListener")}") }`,
            hint: 'Use `when (scenario)` cleanly.',
            testCases: [{ input: '', expectedOutput: 'LaunchedEffect|rememberCoroutineScope|DisposableEffect' }],
            solutionCode: `fun pickEffect(scenario: String): String = when (scenario) {\n  "autoToast" -> "LaunchedEffect"\n  "buttonScroll" -> "rememberCoroutineScope"\n  else -> "DisposableEffect"\n}\nfun main() { println("\${pickEffect("autoToast")}|\${pickEffect("buttonScroll")}|\${pickEffect("sensorListener")}") }`,
            solutionExplanation: 'Prevents leaked listeners and illegal coroutine invocations inside click events.'
          },
          mcqs: [
            { q: 'Why does `"Scroll to Top"` button reading `listState.firstVisibleItemIndex > 0` directly recompose your parent screen 60 times/sec during scrolling?', opts: ['Android bug', 'Pixel-by-pixel scroll changes trigger Composition—wrap inside `remember { derivedStateOf { listState.firstVisibleItemIndex > 0 } }`!', 'Missing `LazyColumn` key', 'Wrong `Alignment`'], ans: 1, exp: '`derivedStateOf` triggers ONLY when boolean flips `false <-> true`!' },
            { q: 'Why can you NOT call `LaunchedEffect` directly inside `Button(onClick = { ... })`?', opts: ['Slow FPS', '`LaunchedEffect` is a `@Composable`, not usable inside non-composable `onClick` lambdas—use `rememberCoroutineScope().launch { ... }`!', 'Crashes Room', 'Disables Dark Mode'], ans: 1, exp: 'Coroutines from user clicks belong to `rememberCoroutineScope()`.' },
            { q: 'What bug happens if a 3-second splash `LaunchedEffect(Unit) { delay(3000); onDone() }` runs while parent updates `onDone`?', opts: ['Cancels timer', '`onDone` points to the stale initial lambda unless wrapped with `val currentOnDone by rememberUpdatedState(onDone)`!', 'Double fires', 'Memory leak'], ans: 1, exp: '`rememberUpdatedState` keeps long-lived effects fresh without restarting timers!' },
            { q: 'Side-effect API required whenever attaching/detaching an Android `BroadcastReceiver` or `LifecycleEventObserver`?', opts: ['`SideEffect`', '`DisposableEffect(key) { ... onDispose { remove() } }`!', '`derivedStateOf`', '`produceState`'], ans: 1, exp: 'Guarantees `onDispose` cleanup when leaving composition or changing `key`.' },
            { q: 'When should `remember(firstName, lastName)` be used instead of `derivedStateOf`?', opts: ['Never', 'When inputs change at the EXACT same rate as derived string output (e.g. combining 2 form fields)!', 'Always for scroll', 'Inside `init` only'], ans: 1, exp: 'Reserve `derivedStateOf` for high-frequency inputs (`scroll`, `offset`, `drag`).' }
          ]
        },
        {
          id: 'jc-material3-themes',
          title: 'MaterialTheme, ColorScheme, Dynamic Color & MultiPreview',
          chapterTitle: 'Chapter 2: Lazy Lists & Grids',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['LightColorScheme vs DarkColorScheme', 'Android 12+ dynamicLightColorScheme(context)', 'Custom MaterialTheme typography & shapes', '@Preview Light/Dark/FontScale multipreviews'],
          shortSummary: 'Build cohesive Light, Dark, and Android 12+ Wallpaper **Dynamic Color** themes using Material 3 `ColorScheme`, and verify edge states fast via `@Preview` multi-annotations.',
          whyImportant: 'Android Studio `@Preview` renders multi-theme, tablet, and 200% font-scale screens in ~1 second cleanly without booting heavy emulators!',
          realWorldUse: 'Design system theming, Android Material You wallpapers, and visual CI/Preview coverage.',
          explanation: [
            'Define crisp `LightColorScheme` and `DarkColorScheme`, and enable `dynamicLightColorScheme`/`dynamicDarkColorScheme` only when `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` AND desired by brand.',
            'Annotate reusable UI components with `@PreviewLightDark` + `@PreviewFontScale` wrapping them cleanly inside `MyAppTheme { ... }`!'
          ],
          howItWorks: '`MaterialTheme` publishes `colorScheme`, `typography`, and `shapes` downwards via `CompositionLocalProvider` cleanly.',
          syntax: `@PreviewLightDark @Composable fun TrackCardPreview() = CodePulseTheme { TrackCard(...) }`,
          keyRules: ['Gate `dynamicColor` behind `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` cleanly.', 'Always wrap `@Preview` composables inside your app `Theme` so dark/light previews actually match runtime!'],
          commonMistakes: ['Calling `dynamicLightColorScheme()` without SDK `>= 31` check crashes Android 10/11 phones!', 'Testing `@Preview` without your app theme inherits ugly default purple fallback styles!'],
          terminology: [
            { term: 'Material You (Dynamic Color)', definition: 'Android 12+ wallpaper-extracted `ColorScheme` generating tonal palettes harmonized with user wallpapers.' },
            { term: '@PreviewLightDark', definition: 'Built-in Compose multipreview annotation rendering both Light and Dark themes side-by-side automatically.' }
          ],
          code: `fun pickScheme(sdk: Int, dynamicEnabled: Boolean, darkTheme: Boolean): String = when {\n  dynamicEnabled && sdk >= 31 -> if (darkTheme) "dynamicDark" else "dynamicLight"\n  darkTheme -> "brandDark"\n  else -> "brandLight"\n}\nfun main() {\n  println(pickScheme(34, true, false))\n  println(pickScheme(29, true, true))\n}`,
          expectedOutput: 'dynamicLight\nbrandDark',
          lineByLine: [{ line: 'dynamicEnabled && sdk >= 31', explanation: 'Falls back cleanly to brand ColorScheme on Android < 12.' }],
          exercise: {
            title: 'Android Dynamic Theme Selector',
            question: 'Write `themeModeLabel(api: Int, allowDynamic: Boolean, isDark: Boolean): String` matching `"DYN_DARK"`, `"DYN_LIGHT"`, `"STATIC_DARK"`, `"STATIC_LIGHT"`.',
            requirements: ['Guard dynamic scheme on `api >= 31` cleanly'],
            starterCode: `fun themeModeLabel(api: Int, allowDynamic: Boolean, isDark: Boolean): String = ""\nfun main() { println("\${themeModeLabel(33, true, true)}|\${themeModeLabel(28, true, false)}") }`,
            hint: 'Branch cleanly on `(allowDynamic && api >= 31)` + `isDark`.',
            testCases: [{ input: '', expectedOutput: 'DYN_DARK|STATIC_LIGHT' }],
            solutionCode: `fun themeModeLabel(api: Int, allowDynamic: Boolean, isDark: Boolean): String {\n  val dyn = allowDynamic && api >= 31\n  return (if (dyn) "DYN_" else "STATIC_") + (if (isDark) "DARK" else "LIGHT")\n}\nfun main() { println("\${themeModeLabel(33, true, true)}|\${themeModeLabel(28, true, false)}") }`,
            solutionExplanation: 'Safe Material You fallback across older Android OS releases.'
          },
          mcqs: [
            { q: 'Why MUST `dynamicLightColorScheme(context)` be guarded behind `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` (API 31)?', opts: ['No reason', 'Dynamic system wallpaper extraction exists ONLY on Android 12+—calling earlier crashes!', 'Slows XML', 'Disables previews'], ans: 1, exp: 'Fall back smoothly to your brand `ColorScheme` on Android 7–11.' },
            { q: 'Best built-in annotation checking BOTH Light and Dark themes cleanly in Android Studio `@Preview`?', opts: ['`@Preview` twice', '`@PreviewLightDark` (paired with `@PreviewFontScale`)!', '`@Composable`', '`@Stable`'], ans: 1, exp: 'Catches hardcoded contrast and font-clip bugs immediately during editing!' },
            { q: 'Why wrap `@Preview` composables inside `CodePulseTheme { ... }`?', opts: ['Required to compile', 'Without your Theme wrapper, `@Preview` renders fallback default M3 colors rather than your actual brand tokens!', 'Enables network', 'Speeds R8'], ans: 1, exp: 'Verifies true app colors and typography.' },
            { q: 'Which Material 3 role pairs automatically for readable text placed ON TOP OF `colorScheme.primaryContainer`?', opts: ['`colorScheme.onPrimary`', '`colorScheme.onPrimaryContainer`!', '`colorScheme.surface`', '`Color.Black`'], ans: 1, exp: 'Every Material 3 container token pairs cleanly with its `on*` foreground color.' },
            { q: 'How cleanly preview a composable that reads `ViewModel` state without touching Hilt/Room in Android Studio?', opts: ['Mock SQLite', 'Keep the UI composable **stateless** (hoisted state params) so `@Preview` simply passes sample data!', 'Run Espresso', 'Remove ViewModel'], ans: 1, exp: 'State Hoisting unlocks instant zero-dependency `@Preview` rendering!' }
          ]
        },
        {
          id: 'jc-forms-inputs-focus',
          title: 'TextField State (TextFieldState), Validation & FocusRequester',
          chapterTitle: 'Chapter 2: Lazy Lists & Grids',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['OutlinedTextField & modern TextFieldState', 'isError, supportingText & visualTransformation', 'KeyboardOptions imeAction (Next/Done)', 'FocusManager clearFocus & FocusRequester chaining'],
          shortSummary: 'Build accessible Material 3 Compose forms with modern `TextFieldState` / `OutlinedTextField`, clear `supportingText` inline errors, IME `Next`/`Done` actions, and focus management.',
          whyImportant: 'Classic `TextField(value, onValueChange)` suffers cursor-jumping glitches during async formatting—modern **Compose `TextFieldState`** eliminates async text-state races!',
          realWorldUse: 'Login/signup inputs, OTP verification, currency formatting, and search bars.',
          explanation: [
            'Use Material 3 `OutlinedTextField` with explicit `isError = error != null`, descriptive `supportingText`, `KeyboardOptions(keyboardType = Email, imeAction = Next)`, and `LocalFocusManager.current.clearFocus()` cleanly on submit!',
            'Notice Compose 1.7+ introduces state-backed `BasicTextField(state = rememberTextFieldState())` & `SecureTextField` avoiding stale async cursor jump bugs!'
          ],
          howItWorks: '`TextFieldState` applies synchronous input transformations and keyboard editing buffers atomically before frame commit.',
          syntax: `OutlinedTextField(value = email, onValueChange = onEmail, isError = err != null, supportingText = { err?.let { Text(it) } })`,
          keyRules: ['Always supply helpful `supportingText` + `label` rather than `placeholder` alone.', 'Never modify user string length asynchronously inside `onValueChange` without preserving cursor `TextFieldValue`—or use modern `TextFieldState`!'],
          commonMistakes: ['Dropping cursor back to position 0 when uppercasing/formatting inside `value: String` `onValueChange`!', 'Leaving `placeholder` as the only field descriptor—it vanishes the moment users start typing!'],
          terminology: [
            { term: 'TextFieldState', definition: 'Modern Compose synchronous text buffer model replacing async `value/onValueChange` cursor jump races.' },
            { term: 'supportingText', definition: 'Material 3 field slot displaying hints normally and accessible error explanations when `isError = true`.' }
          ],
          code: `fun validateComposePass(pass: String): String {\n  if (pass.length < 8) return "ERROR:Min 8 chars"\n  return "VALID"\n}\nfun main() {\n  println(validateComposePass("123"))\n  println(validateComposePass("secure99"))\n}`,
          expectedOutput: 'ERROR:Min 8 chars\nVALID',
          lineByLine: [{ line: 'pass.length < 8', explanation: 'Drives `isError` and `supportingText` deterministically.' }],
          exercise: {
            title: 'IME Keyboard Action & Error State Builder',
            question: 'Write Kotlin `fieldStatus(isLastField: Boolean, hasErr: Boolean): String` returning `"ImeDone:ERR"` / `"ImeNext:OK"` cleanly.',
            requirements: ['Pick exact `ImeAction` and error flag cleanly'],
            starterCode: `fun fieldStatus(isLastField: Boolean, hasErr: Boolean): String = ""\nfun main() { println("\${fieldStatus(true, true)}|\${fieldStatus(false, false)}") }`,
            hint: 'Concatenate `(if (isLastField) "ImeDone:" else "ImeNext:") + (if (hasErr) "ERR" else "OK")`.',
            testCases: [{ input: '', expectedOutput: 'ImeDone:ERR|ImeNext:OK' }],
            solutionCode: `fun fieldStatus(isLastField: Boolean, hasErr: Boolean): String = (if (isLastField) "ImeDone:" else "ImeNext:") + (if (hasErr) "ERR" else "OK")\nfun main() { println("\${fieldStatus(true, true)}|\${fieldStatus(false, false)}") }`,
            solutionExplanation: 'Configures intuitive mobile keyboard stepping and validation feedback.'
          },
          mcqs: [
            { q: 'Why does formatting text inside classic `OutlinedTextField(value = str, onValueChange = { str = it.uppercase() })` make the cursor jump randomly on rapid typing?', opts: ['Bug in keyboard', 'Async Compose recomposition race with platform IME—modern **`TextFieldState`** + `inputTransformation` fixes it cleanly!', 'Needs `Box`', 'Wrong `imeAction`'], ans: 1, exp: '`TextFieldState` synchronizes IME & Compose state atomically.' },
            { q: 'Material 3 dedicated secure Compose password field built cleanly on `TextFieldState`?', opts: ['`SecretBox`', '`SecureTextField` (or `PasswordVisualTransformation` on classic `OutlinedTextField`)!', '`HiddenInput`', '`MaskField`'], ans: 1, exp: 'Masks characters and disables unsafe copy cutouts automatically.' },
            { q: 'How dismiss the soft keyboard programmatically when tapping Submit on the last field?', opts: ['`finish()`', '`LocalSoftwareKeyboardController.current?.hide()` + `LocalFocusManager.current.clearFocus()`!', '`Modifier.imePadding()`', '`Drawer.close()`'], ans: 1, exp: 'Clears cursor blink and drops keyboard smoothly.' },
            { q: 'Modifier keeping bottom submit buttons visible above soft keyboards cleanly on edge-to-edge screens?', opts: ['`Modifier.fillMaxHeight()`', '`Modifier.imePadding()`!', '`Modifier.clickable()`', '`Modifier.weight(1f)`'], ans: 1, exp: 'Adjusts bottom padding dynamically with keyboard height.' },
            { q: 'Why render `label = { Text("Email") }` instead of relying solely on `placeholder`?', opts: ['Better contrast', 'Floating `label` stays readable above the box even while the user is typing!', 'Shorter code', 'Required by Room'], ans: 1, exp: 'Users never lose context mid-form.' }
          ]
        },
        {
          id: 'jc-custom-canvas-animations',
          title: 'Compose Animations (animate*AsState, AnimatedContent) & Custom Canvas',
          chapterTitle: 'Chapter 2: Lazy Lists & Grids',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['animateColorAsState / animateFloatAsState', 'AnimatedVisibility & AnimatedContent smooth swaps', 'Custom DrawScope Canvas (circular progress rings)', 'Respecting Reduce Motion animations cleanly'],
          shortSummary: 'Deliver crisp declarative micro-interactions using `animate*AsState`, `AnimatedVisibility`, `AnimatedContent`, and custom GPU-accelerated `Canvas` graphics.',
          whyImportant: 'Compose turns complex crossfades, sliding tabs, and custom gauge charts into 5-line declarative APIs running smoothly in the Draw phase!',
          realWorldUse: 'Progress rings, expandable cards, skeleton shimmers, and tab indicator slides.',
          explanation: [
            'Use `animateColorAsState` / `animateDpAsState` for single value transitions, `AnimatedVisibility` for enter/exit slides, and `AnimatedContent` for animated transitions across loading/empty/data states.',
            'Remember: read animated `.value` inside `Modifier.graphicsLayer { ... }` or `Canvas { ... }` rather than passing straight into heavy subtree composables!'
          ],
          howItWorks: '`Animatable` ticks via Compose `MonotonicFrameClock` vsync callbacks and invalidates Draw scopes cleanly.',
          syntax: `val sweep by animateFloatAsState(targetValue = progress * 360f, label = "ring")\nCanvas(Modifier.size(64.dp)) { drawArc(color, -90f, sweep, useCenter = false, ...) }`,
          keyRules: ['Pass meaningful `label = "..."` strings to `animate*AsState` for Android Studio Animation Preview debugging.', 'Read animated `State` inside `Canvas` / `graphicsLayer` scopes whenever possible.'],
          commonMistakes: ['Passing `AnimatedVisibility` inside a `Row`/`Column` without caring about sibling jumps vs `AnimatedContent` state keys.', 'Creating `Animatable` inside `build` without `remember { Animatable(...) }`.'],
          terminology: [
            { term: 'MonotonicFrameClock', definition: 'Compose frame clock synchronizing animations strictly to screen refresh ticks (`60Hz`–`120Hz`).' },
            { term: 'AnimatedContent', definition: 'Container crossfading/sliding cleanly between outgoing and incoming composables whenever a `targetState` key changes.' }
          ],
          code: `fun progressSweepDeg(pct: Int): Float = (pct.coerceIn(0, 100) / 100f) * 360f\nfun main() {\n  println(progressSweepDeg(75))\n  println(progressSweepDeg(120))\n}`,
          expectedOutput: '270.0\n360.0',
          lineByLine: [{ line: 'pct.coerceIn(0, 100)', explanation: 'Clamps progress safely cleanly before computing Canvas arc sweep angle.' }],
          exercise: {
            title: 'Canvas Arc Angle & Animation Picker',
            question: 'Return clamped sweep angle integer `pct * 360 / 100` (clamped `[0, 100]`) for `75` -> `270` in Kotlin.',
            requirements: ['Clamp percentage `[0, 100]` and scale cleanly to `[0, 360]` degrees'],
            starterCode: `fun arcDeg(pct: Int): Int = 0\nfun main() { println("\${arcDeg(75)}|\${arcDeg(150)}") }`,
            hint: 'Compute `pct.coerceIn(0, 100) * 360 / 100`.',
            testCases: [{ input: '', expectedOutput: '270|360' }],
            solutionCode: `fun arcDeg(pct: Int): Int = pct.coerceIn(0, 100) * 360 / 100\nfun main() { println("\${arcDeg(75)}|\${arcDeg(150)}") }`,
            solutionExplanation: 'Feeds accurate clamped target degrees into `animateFloatAsState` Canvas rings.'
          },
          mcqs: [
            { q: 'Why supply `label = "cardWidth"` onto `animateDpAsState(..., label = "cardWidth")`?', opts: ['Required for APK', 'Displays clear human-readable curves inside Android Studio **Animation Preview** timeline inspector!', 'Disables hardware accel', 'Skips layout'], ans: 1, exp: 'Compose linters encourage descriptive labels for tooling inspection.' },
            { q: 'Best container to smoothly crossfade + slide between `LoadingSpinner` and `TrackFeed` when `uiState` switches?', opts: ['Plain `if/else`', '`AnimatedContent(targetState = stateKey)`!', '`Box`', '`LazyColumn`'], ans: 1, exp: 'Animates both outgoing exit and incoming enter seamlessly.' },
            { q: 'Which phase does `Canvas(Modifier.size(80.dp)) { drawCircle(...) }` run in?', opts: ['Composition every tick', 'Strictly the **Draw phase**—super lightweight even for animating charts!', 'SQLite thread', 'Gradle build'], ans: 1, exp: 'Fast custom vector/chart rendering.' },
            { q: 'How cleanly build a shared-element card hero expansion between list card and detail screen in Compose 1.7+?', opts: ['`Activity` intent', '`SharedTransitionLayout` + `Modifier.sharedElement(...)`!', '`Row`', '`Dialog`'], ans: 1, exp: 'Native Compose shared-element hero transitions work seamlessly inside Navigation!' },
            { q: 'Why wrap manual imperative `animateTo(...)` tickers inside `remember { Animatable(0f) }`?', opts: ['Faster disk', 'Preserves the continuous spring/tween controller safely across recompositions!', 'Disables vsync', 'Needed for `Text`'], ans: 1, exp: '`Animatable` decouples physics continuity from recomposition cycles.' }
          ]
        },
        {
          id: 'jc-navigation-testing',
          title: 'Compose Navigation, Deep Links & Semantics Testing (ComposeTestRule)',
          chapterTitle: 'Chapter 2: Lazy Lists & Grids',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['NavHost + @Serializable typed routes', 'Shared ViewModel scoping per navGraph', 'createComposeRule / onNodeWithContentDescription', 'Modifier.semantics & mergeDescendants'],
          shortSummary: 'Wire type-safe `@Serializable` routes cleanly in `NavHost`, scope ViewModels per flow graph, and verify Compose screens deterministically with `ComposeTestRule` semantics.',
          whyImportant: 'Passing raw interpolated strings (`"detail/$id"`) causes runtime crashes on special characters or missing args—and testing composables via semantics audits TalkBack accessibility automatically!',
          realWorldUse: 'Multi-screen Compose navigation flows, checkout graph ViewModels, and fast Robolectric/Compose UI specs.',
          explanation: [
            'Navigation Compose 2.8+ lets you define `@Serializable data class TopicRoute(val slug: String)` and call `navController.navigate(TopicRoute("compose"))` with compile-checked arguments!',
            'Inside `createComposeRule()`, query nodes via user-visible text or `Modifier.testTag("submit_btn")` (`onNodeWithText`, `onNodeWithTag`, `performClick()`, `assertIsDisplayed()`), using `mergeDescendants = true` cleanly on cards so TalkBack reads whole rows as one unit!'
          ],
          howItWorks: '`ComposeTestRule` attaches directly to Compose’s Semantics Tree and synchronizes test clock assertions cleanly after pending recompositions drain.',
          syntax: `composable<TopicRoute> { backStackEntry -> val route: TopicRoute = backStackEntry.toRoute(); ... }`,
          keyRules: ['Use `@Serializable` typed Navigation Compose routes cleanly instead of manual URL templates.', 'Apply `Modifier.semantics(mergeDescendants = true)` on composite list cards for crisp screen-reader UX.'],
          commonMistakes: ['Passing non-primitive callback lambdas or full heavy objects inside Nav routes cleanly breaks state save/restore!', 'Using `testTag` ONLY everywhere without verifying real `onNodeWithText` / `contentDescription` overlooks missing TalkBack labels!'],
          terminology: [
            { term: 'Type-Safe Nav Route', definition: 'Kotlin `@Serializable` object/class checked at compile time instead of fragile string routes.' },
            { term: 'Semantics Tree', definition: 'Parallel Compose node tree powering both TalkBack accessibility services AND `ComposeTestRule` UI assertions.' }
          ],
          code: `fun routeToPath(slug: String): String = "/tracks/" + slug.trim().lowercase()\nfun main() {\n  println(routeToPath("Jetpack-Compose"))\n}`,
          expectedOutput: '/tracks/jetpack-compose',
          lineByLine: [{ line: 'slug.trim().lowercase()', explanation: 'Normalizes canonical route argument cleanly.' }],
          exercise: {
            title: 'Compose Semantics & Nav Node Checker',
            question: 'Return `"NODE_FOUND_A11Y"` if `hasContentDesc || hasVisibleText`, else `"TEST_TAG_FALLBACK"` if `hasTestTag`, else `"UNREACHABLE"` in Kotlin.',
            requirements: ['Prioritize user-visible semantics over testTag-only lookups cleanly'],
            starterCode: `fun findSemantics(hasContentDesc: Boolean, hasVisibleText: Boolean, hasTestTag: Boolean): String = ""\nfun main() { println("\${findSemantics(true, false, false)}|\${findSemantics(false, false, true)}") }`,
            hint: 'Check `hasContentDesc || hasVisibleText` first.',
            testCases: [{ input: '', expectedOutput: 'NODE_FOUND_A11Y|TEST_TAG_FALLBACK' }],
            solutionCode: `fun findSemantics(hasContentDesc: Boolean, hasVisibleText: Boolean, hasTestTag: Boolean): String = when {\n  hasContentDesc || hasVisibleText -> "NODE_FOUND_A11Y"\n  hasTestTag -> "TEST_TAG_FALLBACK"\n  else -> "UNREACHABLE"\n}\nfun main() { println("\${findSemantics(true, false, false)}|\${findSemantics(false, false, true)}") }`,
            solutionExplanation: 'Aligns UI testing directly with real accessibility nodes.'
          },
          mcqs: [
            { q: 'Modifier attaching explicit identifiers for ambiguous icon controls in Compose UI tests?', opts: ['`android:id`', '`Modifier.testTag("submit_btn")` (queried via `onNodeWithTag("submit_btn")`)!', '`key()`', '`tag=""`'], ans: 1, exp: 'Use `onNodeWithText`/`onNodeWithContentDescription` first, `testTag` for dynamic counters.' },
            { q: 'Advantage of Navigation Compose 2.8+ `@Serializable` route classes over `"track/{id}"` strings?', opts: ['Faster APK', 'Compile-time argument verification and type-safe extraction via `.toRoute()` without URL-encoding bugs!', 'Skips ViewModel', 'Disables Back'], ans: 1, exp: 'Eliminates runtime missing-arg crashes completely.' },
            { q: 'Why set `clickable(onClick = ...)` or `Modifier.semantics(mergeDescendants = true)` on a multi-text `TrackCard`?', opts: ['Shorter code', 'TalkBack reads the entire card’s title + badge cleanly as one single focusable announcement rather than 4 tiny swipes!', 'Saves RAM', 'Adds shadows'], ans: 1, exp: '`Clickable` merges child semantics automatically!' },
            { q: 'How share a temporary multi-step Checkout `ViewModel` ONLY across `Cart -> Shipping -> Pay` screens cleanly?', opts: ['Global singleton', 'Scope `hiltViewModel(parentNavBackStackEntry)` onto the nested `navigation<CheckoutGraph>` entry!', 'Static var', 'DataStore only'], ans: 1, exp: 'Cleans up automatically the instant the user exits Checkout.' },
            { q: 'What happens automatically between `performClick()` and `assertIsDisplayed()` inside `ComposeTestRule`?', opts: ['Requires `Thread.sleep`', 'Compose test clock advances & waits deterministically for idle recomposition!', 'Restarts Activity', 'Skips layout'], ans: 1, exp: 'Zero flaky sleeps needed!' }
          ]
        }
      ]
    },
    {
      id: 'jc-m3-advanced-ui',
      title: 'Module 3: Custom Layouts, Gestures, Adaptive Screens & Paging',
      description: 'Master Paging 3 LazyPagingItems, Custom Layout/SubcomposeLayout, PointerInput & PullToRefresh, WindowInsets, Adaptive Scaffolds, and Interop.',
      topics: [
        {
          id: 'jc-custom-layouts-intrinsics',
          title: 'Custom Layout{}, SubcomposeLayout & Intrinsic Measurements',
          chapterTitle: 'Chapter 3: Advanced Compose UI',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Single-pass constraint rule in Compose', 'Layout { measurables, constraints -> layout(w, h) { ... } }', 'Modifier.width(IntrinsicSize.Max) equal-width columns', 'Why avoid SubcomposeLayout unless dynamic child sizing requires it'],
          shortSummary: 'Build custom multi-child layouts in Compose using `Layout { ... }`, equalize column widths in one pass with `IntrinsicSize`, and respect Compose’s strict single-measure contract.',
          whyImportant: 'Measuring a `Measurable` twice throws an immediate fatal crash (`measure() called twice on the same Measurable`)—understanding single-pass measurement & Intrinsics unlocks custom layout mastery cleanly!',
          realWorldUse: 'FlowChips, staggered masonry grids, equal-width dropdown rows, and custom timeline charts.',
          explanation: [
            'Inside `Layout`, call `.measure(constraints)` ONCE per `Measurable`, compute `width`/`height`, and invoke `layout(w, h) { placeables.forEach { it.placeRelative(x, y) } }` (`placeRelative` mirrors RTL automatically!).',
            'When a `Column` needs every item to match the widest sibling without measuring twice manually, use `Modifier.width(IntrinsicSize.Max)` cleanly!'
          ],
          howItWorks: 'Every Compose layout finishes geometry in O(N) single top-down pass—measuring once guarantees linear tree performance.',
          syntax: `Layout(content = content) { measurables, constraints -> val p = measurables.map { it.measure(constraints) }; layout(w, h) { p.forEach { it.placeRelative(0, 0) } } }`,
          keyRules: ['Call `measurable.measure(...)` at most ONCE per child inside `Layout`.', 'Use `placeRelative` instead of `place` inside `layout()` for automatic RTL mirroring!'],
          commonMistakes: ['Calling `measurable.measure(...)` a second time crashes (`measure() may not be called multiple times on the same Measurable`)!', 'Ignoring `constraints.minWidth` / `minHeight` breaks parent tight layout expectations!'],
          terminology: [
            { term: 'placeRelative', definition: 'Compose placement helper mirroring horizontal X coordinates automatically under RTL locales.' },
            { term: 'IntrinsicSize.Max', definition: 'Lightweight pre-query determining tight minimum container bounds matching widest child cleanly.' }
          ],
          code: `fun flowWrapRows(widths: List<Int>, maxW: Int): Int {\n  var rows = 1; var x = 0\n  for (w in widths) {\n    if (x + w > maxW) { rows++; x = w } else { x += w }\n  }\n  return rows\n}\nfun main() { println("FlowRow lines: \${flowWrapRows(listOf(120, 140, 110, 90), 280)}") }`,
          expectedOutput: 'FlowRow lines: 2',
          lineByLine: [{ line: 'if (x + w > maxW) { rows++; x = w }', explanation: 'Models custom Compose `FlowRow` wrapping lines cleanly across constraints.' }],
          exercise: {
            title: 'Single-Pass Measure Rule Check',
            question: 'Return `"MEASURE_CRASH"` if `measureCount > 1`, `"RTL_UNSAFE"` if `!usesPlaceRelative`, else `"LAYOUT_VALID"` in Kotlin.',
            requirements: ['Enforce single-pass `.measure` contract and RTL placement cleanly'],
            starterCode: `fun checkCustomLayout(measureCount: Int, usesPlaceRelative: Boolean): String = ""\nfun main() { println("\${checkCustomLayout(2, true)}|\${checkCustomLayout(1, true)}") }`,
            hint: 'Check `measureCount > 1`, then `!usesPlaceRelative`.',
            testCases: [{ input: '', expectedOutput: 'MEASURE_CRASH|LAYOUT_VALID' }],
            solutionCode: `fun checkCustomLayout(measureCount: Int, usesPlaceRelative: Boolean): String = when {\n  measureCount > 1 -> "MEASURE_CRASH"\n  !usesPlaceRelative -> "RTL_UNSAFE"\n  else -> "LAYOUT_VALID"\n}\nfun main() { println("\${checkCustomLayout(2, true)}|\${checkCustomLayout(1, true)}") }`,
            solutionExplanation: 'Prevents fatal double-measure exceptions and supports RTL cleanly.'
          },
          mcqs: [
            { q: 'Fatal exception thrown if a custom Compose `Layout` calls `measurable.measure(c)` TWICE on the same child?', opts: ['No issue', '`IllegalStateException`—Compose enforces linear single-pass measurement!', 'Doubles size', 'Slows R8'], ans: 1, exp: 'Use `IntrinsicSize` queries (`minIntrinsicWidth`) instead of measuring twice!' },
            { q: 'Built-in Compose 1.5+ standard composable wrapping variable-width filter chips into clean lines without writing custom `Layout`?', opts: ['`Column`', '`FlowRow` & `FlowColumn`!', '`LazyRow`', '`Box`'], ans: 1, exp: 'Built cleanly right into Foundation!' },
            { q: 'Why call `placeable.placeRelative(x, y)` inside `Layout` instead of `placeable.place(x, y)`?', opts: ['Faster GPU', 'Flips horizontal `x` automatically on Arabic/Hebrew RTL layouts!', 'Supports animations', 'Avoids `remember`'], ans: 1, exp: 'Nearly zero effort for full RTL layout correctness.' },
            { q: 'How make all dividers inside a `Column` match the exact width of its widest menu label without fixed `dp`?', opts: ['`fillMaxWidth`', 'Put `Modifier.width(IntrinsicSize.Max)` on the `Column` and `fillMaxWidth()` on each child!', '`Spacer`', '`BoxWithConstraints`'], ans: 1, exp: 'Clean 1-line intrinsic layout sizing!' },
            { q: 'Why reserve `SubcomposeLayout` (`BoxWithConstraints`, `LazyColumn`) ONLY for cases where composition literally depends on parent pixel size?', opts: ['Breaks tests', '`SubcomposeLayout` skips independent composition optimizations and has higher overhead than `Layout` / `IntrinsicSize`!', 'XML only', 'Needs `GlobalScope`'], ans: 1, exp: 'Prefer `Modifier.onSizeChanged` or `Layout` first when possible.' }
          ]
        },
        {
          id: 'jc-gestures-pull-refresh',
          title: 'Gestures (pointerInput, Draggable, Swipe-to-Dismiss) & PullToRefreshBox',
          chapterTitle: 'Chapter 3: Advanced Compose UI',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['combinedClickable (tap + longPress)', 'pointerInput & detectDragGestures', 'Material 3 SwipeToDismissBox & PullToRefreshBox', 'Keying pointerInput on item IDs cleanly'],
          shortSummary: 'Build native touch gestures using `combinedClickable`, `SwipeToDismissBox`, `PullToRefreshBox`, and `pointerInput(key)` cleanly without stale closure bugs.',
          whyImportant: 'Writing `Modifier.pointerInput(Unit) { ... itemId ... }` inside a `LazyColumn` captures a stale `itemId` across item reuses—always key `pointerInput(item.id)` cleanly!',
          realWorldUse: 'Pull-to-refresh feeds, swipe-to-archive notifications, long-press context menus, and sliders.',
          explanation: [
            'Material 3 provides ready-made `PullToRefreshBox(isRefreshing = ..., onRefresh = ...)` and `SwipeToDismissBox` handling spring settle physics and semantics automatically.',
            'For custom gestures (`detectTapGestures`, `detectDragGestures`), ALWAYS pass changing IDs (`pointerInput(item.id)`) so recycled Lazy items never act on stale closures!'
          ],
          howItWorks: '`pointerInput` suspends waiting on pointer events (`Down`, `Move`, `Up`, `Cancel`) asynchronously within gesture scopes.',
          syntax: `PullToRefreshBox(isRefreshing = state.refreshing, onRefresh = vm::refresh) { LazyColumn(...) }`,
          keyRules: ['Pass changing item IDs (`pointerInput(item.id)`) into pointer modifiers inside lists.', 'Prefer built-in `SwipeToDismissBox` & `combinedClickable` over reinventing raw touch handlers.'],
          commonMistakes: ['Passing `pointerInput(Unit)` referencing mutable `onSwipe` callbacks causes stale closures when rows change!', 'Consuming horizontal pointer drags blindly inside `HorizontalPager` without checking drag axis cancels pager swipes!'],
          terminology: [
            { term: 'PullToRefreshBox', definition: 'Material 3 Expressive container coordinating native pull indicator tension & `onRefresh` triggers.' },
            { term: 'combinedClickable', definition: 'Foundation modifier supporting single click, double-click, and long-press cleanly with semantics.' }
          ],
          code: `fun swipeAction(dx: Float, threshold: Float): String = when {\n  dx <= -threshold -> "ARCHIVE_LEFT"\n  dx >= threshold -> "PIN_RIGHT"\n  else -> "SNAP_BACK"\n}\nfun main() {\n  println(swipeAction(-140f, 100f))\n  println(swipeAction(-40f, 100f))\n}`,
          expectedOutput: 'ARCHIVE_LEFT\nSNAP_BACK',
          lineByLine: [{ line: 'dx <= -threshold -> "ARCHIVE_LEFT"', explanation: 'Commits dismiss threshold cleanly or snaps card smoothly back to rest.' }],
          exercise: {
            title: 'Gesture Closure Key Check',
            question: 'Return `"STALE_CLOSURE_RISK"` if `usesLazyList && keyIsUnit`, else `"SAFE_POINTER_KEY"` in Kotlin.',
            requirements: ['Guard `pointerInput` keys inside recycled lazy lists cleanly'],
            starterCode: `fun auditPointerKey(usesLazyList: Boolean, keyIsUnit: Boolean): String = ""\nfun main() { println("\${auditPointerKey(true, true)}|\${auditPointerKey(true, false)}") }`,
            hint: 'Check `usesLazyList && keyIsUnit`.',
            testCases: [{ input: '', expectedOutput: 'STALE_CLOSURE_RISK|SAFE_POINTER_KEY' }],
            solutionCode: `fun auditPointerKey(usesLazyList: Boolean, keyIsUnit: Boolean): String = if (usesLazyList && keyIsUnit) "STALE_CLOSURE_RISK" else "SAFE_POINTER_KEY"\nfun main() { println("\${auditPointerKey(true, true)}|\${auditPointerKey(true, false)}") }`,
            solutionExplanation: 'Prevents swipes from deleting wrong list rows after LazyColumn reorders.'
          },
          mcqs: [
            { q: 'Subtle bug when writing `Modifier.pointerInput(Unit) { detectTapGestures(onTap = { open(item.id) }) }` inside a `LazyColumn` row?', opts: ['No issue', 'When rows update or recycle with keys/params, `Unit` never restarts `pointerInput`, so `item.id` stays **stale**—pass `pointerInput(item.id)`!', 'Crashes Dark Mode', 'Skips Ripple'], ans: 1, exp: 'Key `pointerInput` cleanly with the ID/updated state (`rememberUpdatedState`).' },
            { q: 'Standard Material 3 composable adding pull-to-refresh cleanly around `LazyColumn`?', opts: ['`SwipeRefresh`', '`PullToRefreshBox(isRefreshing = ..., onRefresh = ...)`!', '`AnimatedVisibility`', '`Scaffold`'], ans: 1, exp: 'Built natively into Material 3 `material3.pulltorefresh`.' },
            { q: 'Modifier adding accessible single tap + long-press actions onto a message bubble?', opts: ['`clickable`', '`combinedClickable(onClick = ..., onLongClick = ...)`!', '`focusable`', '`draggable`'], ans: 1, exp: 'Exposes both tap and long-press labels cleanly to TalkBack.' },
            { q: 'What happens if `SwipeToDismissBox` `confirmValueChange` returns `true` for delete without removing the item from state?', opts: ['Deletes item automatically', 'Row stays invisible off-screen while still occupying list data—always remove item inside `LaunchedEffect`/callback!', 'Loops animation', 'Crashes Room'], ans: 1, exp: 'UI reflects state—remove row from backing state upon confirm!' },
            { q: 'How allow TalkBack users who cannot swipe physically to trigger a `SwipeToDismissBox` delete action?', opts: ['Disable TalkBack', 'Add explicit `Modifier.semantics { customActions = listOf(CustomAccessibilityAction("Delete") { ... }) }` (or trailing icon button)!', 'Increase threshold', 'Add `Spacer`'], ans: 1, exp: 'Accessible custom actions appear right in TalkBack’s Actions menu!' }
          ]
        },
        {
          id: 'jc-adaptive-foldables',
          title: 'Adaptive UI (`NavigationSuiteScaffold`), List-Detail & Edge-to-Edge Insets',
          chapterTitle: 'Chapter 3: Advanced Compose UI',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['NavigationSuiteScaffold auto BottomBar/Rail/Drawer', 'ListDetailPaneScaffold phone vs tablet split', 'WindowInsets.safeDrawing vs imePadding', 'currentWindowAdaptiveInfo()'],
          shortSummary: 'Build single-codebase Compose UIs scaling effortlessly from narrow phones to foldables and tablets via Material 3 Adaptive (`NavigationSuiteScaffold`, `ListDetailPaneScaffold`) & safe `WindowInsets`.',
          whyImportant: 'Android 15 edge-to-edge plus foldables/tablets make responsive Compose Adaptive scaffolds essential for Play Store tablet quality badges.',
          realWorldUse: 'Tablet split inbox/track viewers, adaptive nav bars/rails, and edge-to-edge full-bleed heroes.',
          explanation: [
            '`NavigationSuiteScaffold` inspects `currentWindowAdaptiveInfo()` and automatically renders `NavigationBar` on phones, `NavigationRail` on medium tablets, and `NavigationDrawer` cleanly on wide desktops!',
            '`ListDetailPaneScaffold` displays ONLY List -> Detail on phones while showing BOTH side-by-side simultaneously on foldables/tablets!'
          ],
          howItWorks: 'Adaptive scaffolds track reactive `WindowSizeClass` + hinge folding posture bounds automatically.',
          syntax: `NavigationSuiteScaffold(navigationSuiteItems = { ... }) { ListDetailPaneScaffold(...) }`,
          keyRules: ['Consume `WindowInsets.safeDrawing` / `systemBarsPadding` cleanly without double-padding inside `Scaffold`.', 'Use `ListDetailPaneScaffold` cleanly for catalog/inbox split views on large screens.'],
          commonMistakes: ['Applying `Modifier.systemBarsPadding()` BOTH on `Scaffold` AND on its child screen adds double empty gaps top & bottom!', 'Hardcoding `LocalConfiguration.current.screenWidthDp` directly inside child widgets instead of `currentWindowAdaptiveInfo()`.'],
          terminology: [
            { term: 'NavigationSuiteScaffold', definition: 'Material 3 adaptive shell switching between bottom bar, rail, and drawer automatically by window size.' },
            { term: 'ListDetailPaneScaffold', definition: 'Canonical adaptive Compose two-pane scaffold managing phone navigation and tablet split view together.' }
          ],
          code: `fun pickSuiteChrome(widthDp: Int): String = when {\n  widthDp >= 1200 -> "PERMANENT_DRAWER"\n  widthDp >= 600 -> "NAV_RAIL"\n  else -> "BOTTOM_BAR"\n}\nfun main() {\n  println(pickSuiteChrome(400))\n  println(pickSuiteChrome(800))\n}`,
          expectedOutput: 'BOTTOM_BAR\nNAV_RAIL',
          lineByLine: [{ line: 'widthDp >= 600 -> "NAV_RAIL"', explanation: 'Models Material 3 Adaptive switching chrome cleanly at 600dp.' }],
          exercise: {
            title: 'Two-Pane Split Policy Helper',
            question: 'Return `"TWO_PANE"` when `widthDp >= 840` or `hasTabletopHinge`, else `"SINGLE_PANE"` in Kotlin.',
            requirements: ['Handle wide tablets AND foldable postures cleanly'],
            starterCode: `fun paneMode(widthDp: Int, hasTabletopHinge: Boolean): String = ""\nfun main() { println("\${paneMode(400, false)}|\${paneMode(860, false)}") }`,
            hint: 'Return `if (widthDp >= 840 || hasTabletopHinge) "TWO_PANE" else "SINGLE_PANE"`.',
            testCases: [{ input: '', expectedOutput: 'SINGLE_PANE|TWO_PANE' }],
            solutionCode: `fun paneMode(widthDp: Int, hasTabletopHinge: Boolean): String = if (widthDp >= 840 || hasTabletopHinge) "TWO_PANE" else "SINGLE_PANE"\nfun main() { println("\${paneMode(400, false)}|\${paneMode(860, false)}") }`,
            solutionExplanation: 'Unifies phone stacked flows and foldable/tablet multi-pane screens.'
          },
          mcqs: [
            { q: 'Material 3 Adaptive scaffold automatically swapping BottomBar -> NavigationRail -> Drawer across phones, foldables, and tablets?', opts: ['`ConstraintLayout`', '`NavigationSuiteScaffold`!', '`BoxWithConstraints`', '`ModalDrawer`'], ans: 1, exp: 'Zero manual boilerplate breakpoints!' },
            { q: 'What happens if BOTH outer `Scaffold` (`contentWindowInsets`) AND inner child `Column` apply `Modifier.navigationBarsPadding()`?', opts: ['Ignored', 'Adds **double** bottom padding whitespace above the system bar!', 'Fixes iOS', 'Clears Keyboard'], ans: 1, exp: 'Consume insets ONCE cleanly via `Modifier.consumeWindowInsets(innerPadding)`!' },
            { q: 'Adaptive Material 3 pane managing master-detail phone back behavior AND side-by-side tablet splits cleanly?', opts: ['`Row`', '`ListDetailPaneScaffold` (`rememberListDetailPaneScaffoldNavigator`)!', '`LazyRow`', '`Pager`'], ans: 1, exp: 'Canonical two-pane Compose component.' },
            { q: 'Why read `currentWindowAdaptiveInfo()` instead of hardcoding `if (isTabletDeviceBoolean)` at boot?', opts: ['Faster math', 'Adapts dynamically to split-screen multi-window resizing, Chromebooks, & unfolding Galaxy/Pixel Folds live!', 'Skips Gradle', 'Needed for Room'], ans: 1, exp: 'Modern apps resize continuously!' },
            { q: 'What inset handles display cutouts (camera holes / rounded corners) cleanly in landscape mode?', opts: ['`ime()`', '`WindowInsets.displayCutout` / `safeDrawing`!', '`captionBar()`', '`statusBars()`'], ans: 1, exp: '`safeDrawing` includes cutouts, system bars, and IME safely!' }
          ]
        },
        {
          id: 'jc-paging-async-resources',
          title: 'Compose Paging 3 (`collectAsLazyPagingItems`), Snackbars & Loading Skeletons',
          chapterTitle: 'Chapter 3: Advanced Compose UI',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['collectAsLazyPagingItems()', 'pagingItems.itemKey { it.id } + itemContentType', 'loadState.refresh / loadState.append handling', 'Animated shimmer placeholders vs circular spinners'],
          shortSummary: 'Integrate Paging 3 cleanly into `LazyColumn` via `collectAsLazyPagingItems()`, preserve scroll position with `itemKey`, and render crisp Retry & Shimmer footers.',
          whyImportant: 'Calling `collectAsLazyPagingItems()` inside a child tab without hoisting the `Pager` in `ViewModel` (`cachedIn`) restarts pages on every tab switch!',
          realWorldUse: 'Infinite scrollable search feeds, offline Room-cached paging, and skeleton loaders.',
          explanation: [
            'Inside `LazyColumn`, iterate `items(count = lazyItems.itemCount, key = lazyItems.itemKey { it.id }, contentType = lazyItems.itemContentType { "row" })`, safely handling nullable placeholders (`val item = lazyItems[index] ?: return@items SkeletonCard()`).',
            'Inspect `lazyItems.loadState.refresh` and `.append` cleanly to show inline loading spinners or Error+Retry buttons without blocking loaded items!'
          ],
          howItWorks: '`LazyPagingItems` accesses index snapshots cleanly triggering Paging append prefetch automatically upon reaching `prefetchDistance`.',
          syntax: `items(count = paging.itemCount, key = paging.itemKey { it.id }) { idx -> paging[idx]?.let { TrackRow(it) } }`,
          keyRules: ['Keep `Pager.flow.cachedIn(viewModelScope)` inside `ViewModel`.', 'Use `paging.itemKey { it.id }` rather than raw integer index keys.'],
          commonMistakes: ['Putting `when (lazyItems.loadState.refresh)` OUTSIDE `LazyColumn` hides previously cached rows completely during pull-to-refresh!', 'Not calling `.retry()` cleanly when `loadState.append is LoadState.Error`.'],
          terminology: [
            { term: 'itemKey', definition: 'Paging-Compose helper producing safe stable keys across unloaded placeholders and loaded rows.' },
            { term: 'LoadState.Error', definition: 'Paging state carrying exception details cleanly into inline Retry buttons without losing loaded scroll items.' }
          ],
          code: `fun renderPagingSlot(isNullItem: Boolean, refreshErr: Boolean): String = when {\n  refreshErr -> "ERROR_CARD_WITH_RETRY"\n  isNullItem -> "SHIMMER_PLACEHOLDER"\n  else -> "RENDER_TRACK_ROW"\n}\nfun main() {\n  println(renderPagingSlot(false, false))\n  println(renderPagingSlot(true, false))\n}`,
          expectedOutput: 'RENDER_TRACK_ROW\nSHIMMER_PLACEHOLDER',
          lineByLine: [{ line: 'isNullItem -> "SHIMMER_PLACEHOLDER"', explanation: 'Models nullable slot rendering crisp shimmer card cleanly while placeholders resolve.' }],
          exercise: {
            title: 'Paging Append Footer Evaluator',
            question: 'Return `"RETRY_BTN"` if `appendErr`, `"FOOTER_SPINNER"` if `appendLoading`, else `"END_OF_LIST"` if `endReached`, else `"IDLE"` in Kotlin.',
            requirements: ['Handle all 4 Paging 3 bottom footer states cleanly'],
            starterCode: `fun pagingBottomUi(appendErr: Boolean, appendLoading: Boolean, endReached: Boolean): String = ""\nfun main() { println("\${pagingBottomUi(true, false, false)}|\${pagingBottomUi(false, false, true)}") }`,
            hint: 'Match conditions in priority order cleanly.',
            testCases: [{ input: '', expectedOutput: 'RETRY_BTN|END_OF_LIST' }],
            solutionCode: `fun pagingBottomUi(appendErr: Boolean, appendLoading: Boolean, endReached: Boolean): String = when {\n  appendErr -> "RETRY_BTN"\n  appendLoading -> "FOOTER_SPINNER"\n  endReached -> "END_OF_LIST"\n  else -> "IDLE"\n}\nfun main() { println("\${pagingBottomUi(true, false, false)}|\${pagingBottomUi(false, false, true)}") }`,
            solutionExplanation: 'Surfaces retry actions cleanly without blank or stuck bottom rows.'
          },
          mcqs: [
            { q: 'Why pass `key = pagingItems.itemKey { it.id }` instead of defaulting to index keys in `LazyColumn`?', opts: ['Shorter word', 'Keeps row animations, `remember`, and scroll offset anchored to real IDs across prepends/refreshes!', 'Needed by R8', 'Disables shimmer'], ans: 1, exp: '`itemKey` handles placeholder slots safely too.' },
            { q: 'What happens if `pagingItems.collectAsLazyPagingItems()` reads a `Pager.flow` missing `.cachedIn(viewModelScope)` when navigating Back?', opts: ['No issue', 'Restarts pagination cleanly from Page 1 on every single screen revisit/rotation!', 'Crashes Room', 'Freezes Compose'], ans: 1, exp: 'Cache paged flows cleanly inside `ViewModel`!' },
            { q: 'Correct way to keep existing cached tracks visible on screen during user Pull-to-Refresh?', opts: ['Replace screen with full spinner', 'Show `PullToRefreshBox(isRefreshing = refresh is LoadState.Loading)` OVER the `LazyColumn`!', 'Clear list first', 'Hide `TopAppBar`'], ans: 1, exp: 'Never erase warm cached data while refreshing!' },
            { q: 'Why handle `val item = pagingItems[i]` being `null` cleanly inside `items(...)`?', opts: ['Compose bug', 'When `enablePlaceholders = true`, un-loaded boundary indexes emit `null` briefly so you can render crisp Shimmer placeholders!', 'Broken JSON', 'Offline crash'], ans: 1, exp: 'Render fixed-height placeholder shimmers cleanly to eliminate scroll jumps.' },
            { q: 'Method on `LazyPagingItems` re-triggering ONLY the failed page request upon network recovery?', opts: ['`refresh()`', '`retry()`!', '`reset()`', '`dispose()`'], ans: 1, exp: '`retry()` skips wiping pages 1..N already scrolled cleanly.' }
          ]
        },
        {
          id: 'jc-xml-compose-interop',
          title: 'View <-> Compose Interop (`ComposeView`, `AndroidView`) & Migration',
          chapterTitle: 'Chapter 3: Advanced Compose UI',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['ComposeView inside XML Fragments + ViewCompositionStrategy', 'AndroidView hosting MapView/WebView/Video inside Compose', 'Disposal safety in RecyclerView ComposeViews', 'Incremental screen-by-screen migration strategy'],
          shortSummary: 'Bridge existing XML/View SDKs (`MapView`, `PlayerView`) cleanly inside Compose via `AndroidView`, and embed `ComposeView` safely inside legacy Fragments/RecyclerViews without memory leaks.',
          whyImportant: 'Forgetting `setViewCompositionStrategy(DisposeOnViewTreeLifecycleDestroyed)` on `ComposeView` inside Fragments detaches compositions late and leaks destroyed Fragment Views!',
          realWorldUse: 'Gradual enterprise XML -> Compose migrations, Google Maps, ExoPlayer `PlayerView`, and Ads SDKs.',
          explanation: [
            'Inside a `Fragment` hosting `ComposeView`, ALWAYS set `setViewCompositionStrategy(ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed)` so composition disposes cleanly alongside `onDestroyView()`!',
            'Inside Compose hosting an Android SDK view (`AndroidView(factory = { ... }, update = { ... }, onRelease = { ... })`), keep `factory` pure creation and put reactive updates cleanly in `update` + cleanup in `onRelease`.'
          ],
          howItWorks: '`ViewCompositionStrategy` aligns Compose’s underlying Composition lifetime with Fragment/RecyclerView attachment lifecycles.',
          syntax: `composeView.setViewCompositionStrategy(ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed)`,
          keyRules: ['Set `DisposeOnViewTreeLifecycleDestroyed` cleanly on `ComposeView` inside Fragments.', 'Put state-driven property updates inside `AndroidView(update = { view -> ... })`, NEVER recreating heavy Views!'],
          commonMistakes: ['Updating `AndroidView` state inside `factory` only runs ONCE (never updates on recomposition!).', 'Leaving default `DisposeOnDetachedFromWindow` on Fragment `ComposeView` loses `remember` state or leaks across nav swaps!'],
          terminology: [
            { term: 'ViewCompositionStrategy', definition: 'Policy dictating when a `ComposeView` disposes its Composition (`DisposeOnViewTreeLifecycleDestroyed` for Fragments).' },
            { term: 'AndroidView', definition: 'Compose host embedding imperative Android `View` widgets (`MapView`, `PlayerView`) cleanly with `factory`/`update`/`onRelease`.' }
          ],
          code: `fun pickInteropWrapper(direction: String): String = when (direction) {\n  "viewInCompose" -> "AndroidView(factory, update, onRelease)"\n  "composeInFragment" -> "ComposeView + DisposeOnViewTreeLifecycleDestroyed"\n  else -> "Pure Compose"\n}\nfun main() {\n  println(pickInteropWrapper("viewInCompose"))\n  println(pickInteropWrapper("composeInFragment"))\n}`,
          expectedOutput: 'AndroidView(factory, update, onRelease)\nComposeView + DisposeOnViewTreeLifecycleDestroyed',
          lineByLine: [{ line: 'DisposeOnViewTreeLifecycleDestroyed', explanation: 'Destroys Fragment Compose composition strictly in sync with `onDestroyView()`.' }],
          exercise: {
            title: 'Compose Interop Lifecycle Guard',
            question: 'Return `"UPDATE_CALLBACK"` if binding Compose state into `AndroidView`, `"FACTORY_ONCE"` if constructing the View, `"ON_RELEASE"` for cleanup in Kotlin.',
            requirements: ['Assign exact `AndroidView` lambda responsibilities cleanly'],
            starterCode: `fun androidViewSlot(task: String): String = ""\nfun main() { println("\${androidViewSlot("construct")}|\${androidViewSlot("syncState")}|\${androidViewSlot("cleanup")}") }`,
            hint: 'Map `"construct"`, `"syncState"`, `"cleanup"` cleanly.',
            testCases: [{ input: '', expectedOutput: 'FACTORY_ONCE|UPDATE_CALLBACK|ON_RELEASE' }],
            solutionCode: `fun androidViewSlot(task: String): String = when (task) {\n  "construct" -> "FACTORY_ONCE"\n  "syncState" -> "UPDATE_CALLBACK"\n  else -> "ON_RELEASE"\n}\nfun main() { println("\${androidViewSlot("construct")}|\${androidViewSlot("syncState")}|\${androidViewSlot("cleanup")}") }`,
            solutionExplanation: 'Separates one-time View allocation from reactive Compose updates and teardown.'
          },
          mcqs: [
            { q: 'Recommended `ViewCompositionStrategy` when embedding `ComposeView` inside an Android `Fragment`?', opts: ['Default always', '`ViewCompositionStrategy.DisposeOnViewTreeLifecycleDestroyed`!', '`DisposeNever`', '`LiveDataStrategy`'], ans: 1, exp: 'Disposes cleanly alongside `Fragment.onDestroyView()` rather than waiting on window detach.' },
            { q: 'Why does changing a `TextView.text` inside `AndroidView(factory = { ... })` NOT update UI when Compose `state` changes later?', opts: ['Bug', '`factory` runs ONCE to create the `View`; put reactive `State` reads inside `update = { view -> view.text = text }`!', 'XML incompatible', 'Needs Hilt'], ans: 1, exp: '`update` subscribes cleanly to Compose state changes!' },
            { q: 'Parameter added in Compose to tear down listeners/resources on `AndroidView` removal (e.g. inside `LazyColumn`)?', opts: ['`onDestroy`', '`onRelease = { view -> ... }` (and `onReset` for view pooling)!', '`onDispose`', '`finalize`'], ans: 1, exp: 'Prevents MapView/Video leaks during fast scrolling.' },
            { q: 'Practical incremental migration path moving a 40-screen XML View app to Jetpack Compose?', opts: ['Rewrite 100% in 1 PR', 'Embed `ComposeView` inside new features/cards + `Mdc3ThemeAdapter`, then move `NavHost` later!', 'Delete Activities', 'Only migrate buttons'], ans: 1, exp: 'Zero-risk continuous shipping alongside Compose adoption.' },
            { q: 'Remember inside an XML `RecyclerView` ViewHolder holding a `ComposeView` — what strategy prevents expensive re-disposal during fast scrolling?', opts: ['`DisposeOnDetachedFromWindowOrReleasedFromPool`!', '`DisposeOnDestroy`', '`GlobalScope`', 'None needed'], ans: 0, exp: 'Wait for `RecyclerView` ViewPool release before tearing down composition slots.' }
          ]
        },
        {
          id: 'jc-strong-skipping-lint-perf',
          title: 'Debugging Recompositions, Layout Inspector & Kotlin 2.0 Compose Compiler',
          chapterTitle: 'Chapter 3: Advanced Compose UI',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Layout Inspector Recomposition Counts', 'Compose Compiler Metrics & Reports', 'Kotlin 2.0+ compose-compiler Gradle plugin', 'Eliminating unnecessary BoxWithConstraints'],
          shortSummary: 'Inspect live recomposition/skip counts inside Android Studio Layout Inspector, enable the unified Kotlin 2.0 Compose Compiler plugin, and audit hot paths cleanly.',
          whyImportant: 'Guessing performance visually misses silent 60fps background recompositions—Layout Inspector’s live recomposition counter exposes hot widgets in seconds!',
          realWorldUse: 'Performance triage, Compose 2.0 build upgrades, and smooth low-end device scroll QA.',
          explanation: [
            'Open **Android Studio -> Layout Inspector -> Show Recomposition Counts** while scrolling or typing to spot composables flickering bright orange/red (meaning high recompositions and low skips!).',
            'Upgrade smoothly to Kotlin 2.0+ built-in `org.jetbrains.kotlin.plugin.compose` plugin (matching Kotlin version directly with zero mismatched compiler version errors!) and enable **Compose Compiler Reports** selectively in release checks.'
          ],
          howItWorks: 'Layout Inspector attaches JVMTI/runtime hooks showing exact skip vs recompose tallies per composable node.',
          syntax: `plugins { alias(libs.plugins.kotlin.compose) } // Unified with Kotlin 2.0+!`,
          keyRules: ['Verify high-churn screens with Layout Inspector Recomposition Counts + R8 Release APKs.', 'Use unified `kotlin-compose` plugin matching your Kotlin version cleanly.'],
          commonMistakes: ['Evaluating Compose scroll performance on un-shrunk `debug` builds (always inspect `release` / `benchmark` with R8 + Baseline Profiles!).', 'Adding `Log.d()` everywhere instead of Layout Inspector counters (logs themselves slow frames!).'],
          terminology: [
            { term: 'Recomposition Counts', definition: 'Layout Inspector columns showing total executions vs skipped frames live per UI node.' },
            { term: 'Compose Compiler Reports', definition: 'Compiler output listing every `@Composable` function’s skippability, restartability, and unstable params.' }
          ],
          code: `fun triageRecompose(recomposed: Int, skipped: Int, isTypingOrAnim: Boolean): String {\n  if (recomposed > 50 && skipped == 0 && isTypingOrAnim) return "CHECK_LAMBDA_READ_OR_STABILITY"\n  return "COMPOSE_HEALTHY"\n}\nfun main() {\n  println(triageRecompose(85, 0, true))\n  println(triageRecompose(3, 60, true))\n}`,
          expectedOutput: 'CHECK_LAMBDA_READ_OR_STABILITY\nCOMPOSE_HEALTHY',
          lineByLine: [{ line: 'recomposed > 50 && skipped == 0', explanation: 'Identifies runaway un-skipped recompositions spotted in Layout Inspector.' }],
          exercise: {
            title: 'Compose Release Benchmark Gate',
            question: 'Return `"RETEST_IN_RELEASE"` if `isDebug`, `"FIX_SKIPPABLE"` if `hotUnstable > 0`, else `"COMPOSE_FAST"` in Kotlin.',
            requirements: ['Enforce Release benchmarking before diagnosing Compose frame times'],
            starterCode: `fun perfVerdict(isDebug: Boolean, hotUnstable: Int): String = ""\nfun main() { println("\${perfVerdict(true, 0)}|\${perfVerdict(false, 0)}") }`,
            hint: 'Check `isDebug`, then `hotUnstable > 0`.',
            testCases: [{ input: '', expectedOutput: 'RETEST_IN_RELEASE|COMPOSE_FAST' }],
            solutionCode: `fun perfVerdict(isDebug: Boolean, hotUnstable: Int): String = when {\n  isDebug -> "RETEST_IN_RELEASE"\n  hotUnstable > 0 -> "FIX_SKIPPABLE"\n  else -> "COMPOSE_FAST"\n}\nfun main() { println("\${perfVerdict(true, 0)}|\${perfVerdict(false, 0)}") }`,
            solutionExplanation: 'Avoids false-positive slow warnings on unoptimized Debug Compose runs.'
          },
          mcqs: [
            { q: 'Best built-in Android Studio tool to spot whether typing in 1 input unnecessarily recomposes 12 unrelated header items?', opts: ['Gradle Sync', '**Layout Inspector** (`Show Recomposition Counts`)!', 'APK Analyzer', 'Manifest Merger'], ans: 1, exp: 'Visually highlights recomposing vs skipped nodes cleanly live.' },
            { q: 'Why does Compose scroll lag slightly in Debug mode yet fly smoothly in Release APK on the exact same phone?', opts: ['Random luck', 'Debug turns off R8 optimizations, runs live assertions, & lacks Baseline Profiles!', 'Dark mode slower', 'Different API'], ans: 1, exp: 'Measure smoothness strictly on R8 `release`/`benchmark` builds.' },
            { q: 'Advantage of Kotlin 2.0+ `org.jetbrains.kotlin.plugin.compose` plugin over old `kotlinCompilerExtensionVersion`?', opts: ['XML only', 'Compiler version tracks Kotlin version 1:1 automatically and enables Strong Skipping Mode by default!', 'Removes `Modifier`', 'Skips Gradle'], ans: 1, exp: 'Zero Kotlin-Compose compatibility matrix headaches.' },
            { q: 'If Layout Inspector shows a parent `Card` recomposing 60x/sec during a progress bar animation, cleanest fix?', opts: ['Delete animation', 'Pass `() -> Float` lambda read inside `Canvas` / `Modifier.graphicsLayer { }` on the progress bar leaf!', 'Wrap in `Box`', 'Use `GlobalScope`'], ans: 1, exp: 'Isolates fast animation ticks cleanly into Draw phase.' },
            { q: 'Why replace `BoxWithConstraints` when you merely need parent width inside a custom drawing or modifier?', opts: ['No reason', '`BoxWithConstraints` uses `SubcomposeLayout` (deferring child composition)—prefer `Modifier.onSizeChanged` or `Layout` when possible!', 'Fails on API 35', 'Blocks `Text`'], ans: 1, exp: 'Keep `BoxWithConstraints` strictly for truly distinct composition branches by size.' }
          ]
        }
      ]
    },
    {
      id: 'jc-m4-architecture-a11y',
      title: 'Module 4: Production Compose Architecture, A11y & Expressive M3',
      description: 'Master UDF Compose Screen + Route separation, PullToRefresh/Snackbars/Dialogs, TalkBack Semantics, Predictive Back, and Visual Regression Tests.',
      topics: [
        {
          id: 'jc-screen-route-pattern',
          title: 'Route vs Stateless Screen Pattern, UiEvent & One-Time Navigation',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Stateful TrackRoute(viewModel) + Stateless TrackScreen(uiState, onAction)', 'Viewing UI state as the single truth (avoid Channel event drops!)', 'Consumed-event state reduction vs SharedFlow traps', '100% Previewable screens'],
          shortSummary: 'Separate `@Composable TrackRoute(viewModel)` cleanly from stateless `TrackScreen(uiState, onIntent)` and model navigation/error triggers safely inside `UiState` without dropped events.',
          whyImportant: 'Firing a one-shot `SharedFlow` event right during a 100ms screen rotation can DROP the snackbar or navigation completely—reducing consumed flags inside `UiState` never drops!',
          realWorldUse: 'Clean Google Now-in-Android screen templates, login redirects, and checkout flows.',
          explanation: [
            'Split every Compose screen cleanly into two composables: **Route** (`hiltViewModel()`, `collectAsStateWithLifecycle()`, `NavController` calls) and **Screen** (pure `uiState`, `onAction: (UiIntent) -> Unit`, trivially `#Preview`-able!).',
            'Store one-time notifications inside `UiState` (`val userMessage: String? = null`) and clear them explicitly via `onMessageShown()` inside `LaunchedEffect`—zero `SharedFlow` buffer loss!'
          ],
          howItWorks: 'Event-reduction keeps UI strictly reactive to `StateFlow` without side-channel race conditions across lifecycle pauses.',
          syntax: `@Composable fun LoginRoute(vm: LoginVm = hiltViewModel(), onSuccess: () -> Unit) { val s by vm.uiState.collectAsStateWithLifecycle(); LoginScreen(s, vm::onEvent) }`,
          keyRules: ['Keep `ViewModel` ONLY inside `*Route` composables—NEVER inside `*Screen` or leaf components.', 'Model transient snackbar/dialog triggers cleanly inside `UiState` with explicit consume callbacks.'],
          commonMistakes: ['Passing `hiltViewModel()` directly inside `LoginScreen` makes `@Preview` fail and couples UI tests to Hilt!', 'Using `MutableSharedFlow(replay = 0)` for errors loses messages emitted while the screen pauses momentarily!'],
          terminology: [
            { term: 'Route vs Screen Split', definition: 'Separating DI/ViewModel wiring (`*Route`) cleanly from pure stateless rendering (`*Screen`) for easy previews & tests.' },
            { term: 'State-Reduced Event', definition: 'Storing transient UI notices as nullable fields in `UiState` cleared explicitly once displayed.' }
          ],
          code: `data class FormUi(val saved: Boolean, val msg: String?)\nfun consumeMsg(s: FormUi): FormUi = s.copy(msg = null)\nfun main() {\n  val s1 = FormUi(true, "Track Bookmarked!")\n  val s2 = consumeMsg(s1)\n  println("before=\${s1.msg} after=\${s2.msg}")\n}`,
          expectedOutput: 'before=Track Bookmarked! after=null',
          lineByLine: [{ line: 's.copy(msg = null)', explanation: 'Clears message atomically once `Snackbar` finishes displaying.' }],
          exercise: {
            title: 'Screen Architecture Hygiene Audit',
            question: 'Return `"VALID_UDF"` if `screenHasNoVm && previewWorks && eventsInUiState`, else `"REFACTOR_ROUTE"` in Kotlin.',
            requirements: ['Verify stateless screen separation and reliable event modeling'],
            starterCode: `fun auditScreenSplit(screenHasNoVm: Boolean, previewWorks: Boolean, eventsInUiState: Boolean): String = ""\nfun main() { println("\${auditScreenSplit(true, true, true)}|\${auditScreenSplit(false, true, true)}") }`,
            hint: 'Check all 3 flags cleanly.',
            testCases: [{ input: '', expectedOutput: 'VALID_UDF|REFACTOR_ROUTE' }],
            solutionCode: `fun auditScreenSplit(screenHasNoVm: Boolean, previewWorks: Boolean, eventsInUiState: Boolean): String = if (screenHasNoVm && previewWorks && eventsInUiState) "VALID_UDF" else "REFACTOR_ROUTE"\nfun main() { println("\${auditScreenSplit(true, true, true)}|\${auditScreenSplit(false, true, true)}") }`,
            solutionExplanation: 'Guarantees fast previews, isolated UI tests, and zero dropped UI alerts.'
          },
          mcqs: [
            { q: 'Why does `@Composable fun ProfileScreen(vm: ProfileViewModel = hiltViewModel())` break `@Preview` rendering in Android Studio?', opts: ['Too slow', '`@Preview` cannot construct Hilt/Android ViewModels—split into `ProfileRoute(vm)` + stateless `ProfileScreen(uiState)`!', 'Missing `Modifier`', 'Needs XML'], ans: 1, exp: 'Stateless Screens preview cleanly in under 1 second!' },
            { q: 'Subtle reliability trap with `MutableSharedFlow<UiEvent>(replay = 0)` for snackbars/navigation events?', opts: ['Memory leak', 'If emitted right during `onStop`/rotation before `LaunchedEffect` resumes, the event is **silently dropped**!', 'Double fires', 'Breaks R8'], ans: 1, exp: 'State-reduced nullable events inside `UiState` wait reliably until UI is active!' },
            { q: 'Where should `navController.navigate(...)` live cleanly in Compose Navigation?', opts: ['Directly inside `ViewModel`', 'Passed as clean callback lambdas `(slug: String) -> Unit` out of `*Route` into `NavHost`!', 'Inside `Text`', 'Inside `Room`'], ans: 1, exp: 'Keeps both `ViewModel` and `Screen` decoupled from `NavController`.' },
            { q: 'Why pass ONE sealed `onAction: (TrackAction) -> Unit` (or method reference `vm::onAction`) rather than 14 separate click lambdas?', opts: ['No reason', 'Keeps parameter lists crisp, readable, and automatically stable across recompositions!', 'Disables TalkBack', 'Needed for `Box`'], ans: 1, exp: 'Method references + sealed UI Intent classes keep medium/large screens clean.' },
            { q: 'Best practice for triggering `"Saved!"` Snackbars reliably from `UiState`?', opts: ['Call inside `@Composable` body directly', 'Use `LaunchedEffect(uiState.msg)` -> `if (msg != null) { snackbarHost.showSnackbar(msg); onMsgShown() }`!', 'Use `GlobalScope`', 'Use `Toast` in `ViewModel`'], ans: 1, exp: 'Executes cleanly in coroutine scope and clears atomically afterward.' }
          ]
        },
        {
          id: 'jc-predictive-back-dialogs',
          title: 'Predictive Back (`BackHandler`), Modals & AlertDialog Workflows',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['BackHandler(enabled = hasUnsavedChanges)', 'Android 14+ PredictiveBackHandler animation', 'AlertDialog & BasicAlertDialog', 'Preventing orphaned BackHandlers'],
          shortSummary: 'Intercept unsaved form exits cleanly with `BackHandler(enabled = isDirty)` and Android 14+ `PredictiveBackHandler`, preserving native predictive OS swipe-back animations whenever enabled=false.',
          whyImportant: 'Unconditionally setting `BackHandler(enabled = true)` disables Android’s smooth native Predictive Back OS shrink animation—set `enabled` STRICTLY when needed!',
          realWorldUse: 'Unsaved draft confirmation dialogs, in-app search bar dismissal, and checkout steps.',
          explanation: [
            'Keep `BackHandler(enabled = isDirty)` dynamic so when a form has NO unsaved edits, Android automatically renders smooth system **Predictive Back** window previews!',
            'Inside Compose `AlertDialog(onDismissRequest = close, confirmButton = ..., dismissButton = ...)`, ALWAYS wire `onDismissRequest` so tapping outside or pressing Back resets dialog state cleanly.'
          ],
          howItWorks: '`LocalOnBackPressedDispatcherOwner` disables predictive system animations cleanly whenever any active `BackHandler` has `enabled = true` above in focus.',
          syntax: `BackHandler(enabled = hasUnsavedDraft) { showDiscardDialog = true }`,
          keyRules: ['Bind `BackHandler(enabled = ...)` strictly to a real boolean guard—never hardcoded `true` without need.', 'Always implement `onDismissRequest` cleanly inside `AlertDialog` and `ModalBottomSheet`.'],
          commonMistakes: ['Setting `BackHandler(enabled = true) { ... }` permanently breaks Android 14+ system Predictive Back gestures even on clean read-only screens!', 'Forgetting `if (showDialog)` conditional mounting leaves `BackHandler` blocking system navigation!'],
          terminology: [
            { term: 'Predictive Back', definition: 'Android 14+ visual swipe preview peeking back to the home screen or previous route cleanly.' },
            { term: 'BackHandler(enabled)', definition: 'Compose lifecycle-scoped back-press interceptor active ONLY when `enabled == true`.' }
          ],
          code: `fun onBackPress(hasUnsavedDraft: Boolean): String {\n  return if (hasUnsavedDraft) "SHOW_DISCARD_DIALOG" else "ALLOW_PREDICTIVE_SYSTEM_BACK"\n}\nfun main() {\n  println(onBackPress(true))\n  println(onBackPress(false))\n}`,
          expectedOutput: 'SHOW_DISCARD_DIALOG\nALLOW_PREDICTIVE_SYSTEM_BACK',
          lineByLine: [{ line: 'if (hasUnsavedDraft)', explanation: 'Enables custom intercept ONLY while unsaved edits exist.' }],
          exercise: {
            title: 'Predictive Back Policy Helper',
            question: 'Return `"SYSTEM_BACK"` when `!isDirty && !searchOpen`, else `"INTERCEPT_COMPOSE"` in Kotlin.',
            requirements: ['Leave Android system Predictive Back enabled whenever neither draft nor modal is active'],
            starterCode: `fun backMode(isDirty: Boolean, searchOpen: Boolean): String = ""\nfun main() { println("\${backMode(false, false)}|\${backMode(true, false)}") }`,
            hint: 'Return `if (!isDirty && !searchOpen) "SYSTEM_BACK" else "INTERCEPT_COMPOSE"`.',
            testCases: [{ input: '', expectedOutput: 'SYSTEM_BACK|INTERCEPT_COMPOSE' }],
            solutionCode: `fun backMode(isDirty: Boolean, searchOpen: Boolean): String = if (!isDirty && !searchOpen) "SYSTEM_BACK" else "INTERCEPT_COMPOSE"\nfun main() { println("\${backMode(false, false)}|\${backMode(true, false)}") }`,
            solutionExplanation: 'Maintains native Predictive Back animations seamlessly.'
          },
          mcqs: [
            { q: 'Why pass a strict boolean `BackHandler(enabled = hasUnsavedEdits)` instead of `BackHandler(enabled = true)` + `if` inside?', opts: ['Shorter word', 'Having `enabled = true` disables Android 14+ **Predictive Back** swipe-to-home animation completely!', 'Faster Room', 'Fixes Dark Mode'], ans: 1, exp: 'Keep `enabled = false` whenever no intercept is required!' },
            { q: 'What happens if an `AlertDialog`’s `onDismissRequest` lambda is left completely empty `{}`?', opts: ['Closes normally', 'Tapping outside backdrop or pressing Android Back does nothing, trapping users until they hit a button!', 'Crashes Kotlin', 'Submits form'], ans: 1, exp: 'Unless explicitly non-dismissible security check, wire `onDismissRequest = close`.' },
            { q: 'Modern Compose coroutine hook tracking smooth 0.0→1.0 finger drag progress during Android 14+ Predictive Back swipes?', opts: ['`BackHandler`', '`PredictiveBackHandler` collecting `progress: Flow<BackEventCompat>`!', '`LaunchedEffect`', '`SwipeToDismissBox`'], ans: 1, exp: 'Drives live spring scale/translate previews matching finger swipe cleanly.' },
            { q: 'Why put `if (showConfirmDialog) { AlertDialog(...) }` in declarative state rather than imperative `.show()` calls?', opts: ['No reason', 'Automatically survives Activity rotation when `showConfirmDialog` sits in `ViewModel` or `rememberSaveable`!', 'Saves APK space', 'Android 15 requirement'], ans: 1, exp: 'UI stays 100% reactive to single-source boolean state.' },
            { q: 'Inside `ModalBottomSheet`, how trigger animated close smoothly before setting `showSheet = false`?', opts: ['Set `false` immediately', '`scope.launch { sheetState.hide() }.invokeOnCompletion { if (!sheetState.isVisible) showSheet = false }`!', 'Call `finish()`', 'Use `GlobalScope`'], ans: 1, exp: 'Prevents abrupt visual disappearances without slide-down animation.' }
          ]
        },
        {
          id: 'jc-semantics-accessibility-deep',
          title: 'Compose Semantics, TalkBack Ordering, Headings & Screen-Reader Parity',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Modifier.semantics { heading() } & liveRegion', 'minimumInteractiveComponentSize() 48dp floor', 'Role.Switch / Role.Checkbox & toggleable()', 'clearAndSetSemantics for clean custom gauges'],
          shortSummary: 'Engineer top-tier TalkBack experiences cleanly using Compose Semantics (`heading()`, `liveRegion`, `toggleable`, `clearAndSetSemantics`) and automatic 48dp touch floors.',
          whyImportant: 'Visual custom toggle switches lacking `Role.Switch` + `toggleable()` confuse blind users—and Material `minimumInteractiveComponentSize()` expands small icons to 48dp automatically!',
          realWorldUse: 'Accessible forms, custom progress widgets, error live announcements, and settings switches.',
          explanation: [
            'Mark section headers with `Modifier.semantics { heading() }`, inline alerts with `liveRegion = LiveRegionMode.Polite`, and custom toggle rows via `Modifier.toggleable(value = on, role = Role.Switch, onValueChange = toggle)`!',
            'Material interactive widgets (`IconButton`, `Checkbox`, `Switch`) automatically reserve at least `48×48dp` touch bounds around smaller icons via `LocalMinimumInteractiveComponentSize`!'
          ],
          howItWorks: 'Compose compiles `.semantics` blocks directly into Android OS `AccessibilityNodeInfo` nodes without modifying visual layout.',
          syntax: `Text("Security Settings", modifier = Modifier.semantics { heading() })`,
          keyRules: ['Use `Modifier.toggleable` / `selectable` / `clickable` with explicit `Role` cleanly on custom interactive boxes.', 'Never set `minimumInteractiveComponentSize` below 48dp on primary mobile controls.'],
          commonMistakes: ['Putting `clickable` on BOTH outer `Row` AND inner `Checkbox` forces TalkBack users to tap twice on the same setting!', 'Building an animated progress ring displaying `"75%"` visually without combining `clearAndSetSemantics { contentDescription = "75 percent complete" }`!'],
          terminology: [
            { term: 'heading() Semantics', definition: 'Tag letting TalkBack users jump rapidly across page sections via heading navigation.' },
            { term: 'clearAndSetSemantics', definition: 'Replaces noisy fragmented child texts inside custom widgets with ONE concise screen-reader announcement.' }
          ],
          code: `fun composeRowRole(kind: String): String = when (kind) {\n  "toggle" -> "Modifier.toggleable(role = Role.Switch)"\n  "tab" -> "Modifier.selectable(role = Role.Tab)"\n  else -> "Modifier.clickable(role = Role.Button)"\n}\nfun main() {\n  println(composeRowRole("toggle"))\n  println(composeRowRole("tab"))\n}`,
          expectedOutput: 'Modifier.toggleable(role = Role.Switch)\nModifier.selectable(role = Role.Tab)',
          lineByLine: [{ line: 'Modifier.toggleable(role = Role.Switch)', explanation: 'Merges entire settings row into one crisp TalkBack switch control.' }],
          exercise: {
            title: 'Compose Accessibility Semantics Audit',
            question: 'Return `"DOUBLE_FOCUS_BUG"` if `outerRowClickable && innerSwitchClickable`, else `"SINGLE_UNIFIED_TOGGLE"` in Kotlin.',
            requirements: ['Catch redundant inner/outer interactive semantic focus traps cleanly'],
            starterCode: `fun auditToggleA11y(outerRowClickable: Boolean, innerSwitchClickable: Boolean): String = ""\nfun main() { println("\${auditToggleA11y(true, true)}|\${auditToggleA11y(true, false)}") }`,
            hint: 'Return `"DOUBLE_FOCUS_BUG"` when both true.',
            testCases: [{ input: '', expectedOutput: 'DOUBLE_FOCUS_BUG|SINGLE_UNIFIED_TOGGLE' }],
            solutionCode: `fun auditToggleA11y(outerRowClickable: Boolean, innerSwitchClickable: Boolean): String = if (outerRowClickable && innerSwitchClickable) "DOUBLE_FOCUS_BUG" else "SINGLE_UNIFIED_TOGGLE"\nfun main() { println("\${auditToggleA11y(true, true)}|\${auditToggleA11y(true, false)}") }`,
            solutionExplanation: 'Prevents TalkBack from stepping over the same control twice.'
          },
          mcqs: [
            { q: 'Why pass `onCheckedChange = null` onto `<Switch checked={on} onCheckedChange={null}>` when the entire outer `Row` already uses `Modifier.toggleable(...)`?', opts: ['Disables animation', 'Merges text + Switch cleanly into ONE 48dp row tap target instead of forcing TalkBack users through 2 focus stops!', 'Smaller APK', 'Hides label'], ans: 1, exp: 'Official Material Accessibility settings-row guideline!' },
            { q: 'Compose semantic property announcing dynamically appearing form error alerts automatically to TalkBack without shifting focus?', opts: ['`heading()`', '`liveRegion = LiveRegionMode.Polite`!', '`testTag()`', '`password()`'], ans: 1, exp: 'Speaks inline status/error banners gently when UI updates.' },
            { q: 'What does Material `IconButton` automatically enforce around a 24dp icon cleanly?', opts: ['Shadow', 'Minimum 48×48dp touch hit area via `minimumInteractiveComponentSize()`!', '16dp border', 'Dark tint'], ans: 1, exp: 'Prevents tiny missed taps effortlessly.' },
            { q: 'Modifier replacing 5 tiny split child labels (`"75"`, `"%"`, `"complete"`) inside a custom dashboard badge with one crisp spoken sentence?', opts: ['`semantics(mergeDescendants = false)`', '`clearAndSetSemantics { contentDescription = "75 percent complete" }`!', '`alpha(0f)`', '`clipToBounds()`'], ans: 1, exp: 'Creates crisp concise screen-reader output.' },
            { q: 'Why tag screen section titles with `Modifier.semantics { heading() }`?', opts: ['Makes text bold', 'Allows TalkBack users to jump directly between sections cleanly via swipe gestures!', 'Translates text', 'Fixes Room'], ans: 1, exp: 'Vital structural navigation on content-rich mobile screens.' }
          ]
        },
        {
          id: 'jc-screenshot-roborazzi-ci',
          title: 'Compose UI Testing, Roborazzi/Paparazzi Visual Regression & Benchmarking',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Robolectric + ComposeTestRule fast JVM UI specs', 'Screenshot regression (Roborazzi / Paparazzi) without emulators', 'Testing Dark Theme + FontScale + RTL visuals', 'Macrobenchmark FrameTimingMetric'],
          shortSummary: 'Catch subtle visual spacing/contrast/dark-mode regressions cleanly in seconds on JVM CI with **Roborazzi**/**Paparazzi** screenshot tests and **Macrobenchmark** scroll metrics.',
          whyImportant: 'Android emulators take minutes to spin up on CI—JVM screenshot testing catches clipped 200% font-scale buttons and dark-mode contrast breaks in milliseconds!',
          realWorldUse: 'Design system PR gates, multi-device visual snapshot verification, and scroll jank CI alerts.',
          explanation: [
            '**Paparazzi** and **Roborazzi** capture pixel-accurate PNG screenshots of `@Composable` trees directly on headless JVM CI runners in seconds across Light/Dark/RTL/FontScale permutations!',
            'Pair fast Compose semantics assertions (`onNodeWithRole` / `onNodeWithText`) with **Jetpack Macrobenchmark** (`FrameTimingMetric`) on real hardware/emulators to verify P95 scroll frame durations stay safely under `16.6ms` (`8.3ms` at 120Hz)!'
          ],
          howItWorks: 'Roborazzi/Robolectric renders real Skia frames headlessly via Compose’s Android rendering pipeline cleanly without Android VM boot overhead.',
          syntax: `onNodeWithText("Sign In").assertIsEnabled().performClick()`,
          keyRules: ['Verify critical UI screens across Light, Dark, and `fontScale = 1.5f` snapshots cleanly.', 'Measure `Macrobenchmark` scroll/startup timings strictly under `CompilationMode.Partial()` (Baseline Profile enabled!).'],
          commonMistakes: ['Running Macrobenchmark in `CompilationMode.None()` without warmup measures un-optimized cold interpreter rather than Play Store production!', 'Committing huge volatile timestamped data inside screenshot tests causes constant flaky diffs!'],
          terminology: [
            { term: 'Screenshot Testing', definition: 'Fast JVM visual diffing comparing rendered `@Composable` pixels across themes and screen widths in CI.' },
            { term: 'P95 Frame Duration', definition: 'Macrobenchmark percentile ensuring 95% of scroll frames finish well under device refresh budget without jank.' }
          ],
          code: `fun checkMacroP95(p95Ms: Double, budgetMs: Double): String {\n  return if (p95Ms <= budgetMs) "JANK_FREE_PASS" else "INVESTIGATE_OVERDRAW_OR_UNSTABLE"\n}\nfun main() {\n  println(checkMacroP95(7.4, 16.6))\n  println(checkMacroP95(22.1, 16.6))\n}`,
          expectedOutput: 'JANK_FREE_PASS\nINVESTIGATE_OVERDRAW_OR_UNSTABLE',
          lineByLine: [{ line: 'p95Ms <= budgetMs', explanation: 'Verifies 95th-percentile Compose scroll frames clear 60Hz 16.6ms budget cleanly.' }],
          exercise: {
            title: 'CI Visual & Benchmark Matrix Check',
            question: 'Return `"CI_GREEN"` if `hasDarkSnap && hasFontScaleSnap && p95Under16`, else `"EXPAND_QA"` in Kotlin.',
            requirements: ['Verify dark theme snapshot, large font snapshot, and P95 frame budget cleanly'],
            starterCode: `fun composeQaGate(hasDarkSnap: Boolean, hasFontScaleSnap: Boolean, p95Under16: Boolean): String = ""\nfun main() { println("\${composeQaGate(true, true, true)}|\${composeQaGate(true, false, true)}") }`,
            hint: 'Require all 3 flags cleanly.',
            testCases: [{ input: '', expectedOutput: 'CI_GREEN|EXPAND_QA' }],
            solutionCode: `fun composeQaGate(hasDarkSnap: Boolean, hasFontScaleSnap: Boolean, p95Under16: Boolean): String = if (hasDarkSnap && hasFontScaleSnap && p95Under16) "CI_GREEN" else "EXPAND_QA"\nfun main() { println("\${composeQaGate(true, true, true)}|\${composeQaGate(true, false, true)}") }`,
            solutionExplanation: 'Prevents clipped large-text layouts and scroll regressions before shipping.'
          },
          mcqs: [
            { q: 'Key advantage of JVM Compose screenshot tools (**Paparazzi** / **Roborazzi**) over traditional Android Instrumentation UI tests?', opts: ['Replaces Kotlin', 'Captures pixel diffs across Light/Dark/FontScale/RTL directly on JVM CI in seconds without booting emulators!', 'Disables ViewModel', 'Uses WebViews'], ans: 1, exp: 'Massively speeds up visual PR quality checks.' },
            { q: 'Why freeze dynamic clocks (`now = "2026-01-01"`) inside screenshot & Compose UI tests?', opts: ['Saves battery', 'Prevents failing visual pixel diffs on every CI run just because clock minutes changed!', 'Speeds R8', 'Required by Hilt'], ans: 1, exp: 'Deterministic test inputs produce zero false snapshot noise.' },
            { q: 'Metric in **Jetpack Macrobenchmark** measuring real 60/120Hz `LazyColumn` scroll smoothness on Android?', opts: ['`ApkSizeMetric`', '`FrameTimingMetric` (`frameDurationCpuMs` P50/P90/P95/P99)!', '`MemoryHeapCount`', '`GradleBuildMs`'], ans: 1, exp: 'Pinpoints exact frame drops during scrolling.' },
            { q: 'Which `ComposeTestRule` helper verifies clicking a Toggle button actually transitions disabled/selected semantics?', opts: ['`assertIsSelected()` / `assertIsOff()` / `assertIsNotEnabled()`!', '`Log.d()`', '`Text.length`', '`remember`'], ans: 0, exp: 'Asserts both UI behavior AND TalkBack state together!' },
            { q: 'Why add `fontScale = 1.5f` snapshot cases for key mobile screens?', opts: ['Darker borders', 'Immediately catches buttons truncating text (`"Cont..."`) or overflowing containers when accessibility users raise OS text size!', 'Smaller images', 'Required by Room'], ans: 1, exp: 'Guards inclusive typography cleanly.' }
          ]
        },
        {
          id: 'jc-menus-dialogs-tooltips',
          title: 'DropdownMenu, Rich Tooltips, DatePickers & SearchBar Material 3',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['ExposedDropdownMenuBox anchor modifiers', 'Material 3 SearchBar & docked mode', 'DatePickerDialog / TimePicker', 'PlainTooltip & RichTooltip accessibility'],
          shortSummary: 'Implement polished Material 3 interactive inputs including `ExposedDropdownMenuBox`, full-screen/docked `SearchBar`, `DatePickerDialog`, and `TooltipBox` cleanly.',
          whyImportant: 'Forgetting `.menuAnchor(MenuAnchorType.PrimaryNotEditable)` on `ExposedDropdownMenuBox` breaks keyboard dropdown positioning and focus traversal!',
          realWorldUse: 'Filter dropdowns, booking date pickers, command/track search bars, and icon tooltips.',
          explanation: [
            'Wrap Material 3 dropdown selects inside `ExposedDropdownMenuBox`, tagging the read-only `TextField` cleanly with `Modifier.menuAnchor(MenuAnchorType.PrimaryNotEditable)` so tapping expands menus cleanly and TalkBack announces `"Dropdown list"`!',
            'Use official `DatePickerDialog` paired with `rememberDatePickerState()` and wrap icon buttons needing helpful descriptions inside `TooltipBox(positionProvider = TooltipDefaults.rememberPlainTooltipPositionProvider(), tooltip = { PlainTooltip { ... } }, ...)`!'
          ],
          howItWorks: 'Material 3 popup anchors measure viewport boundaries automatically, flipping menus upward cleanly when near screen bottom.',
          syntax: `TextField(readOnly = true, ..., modifier = Modifier.menuAnchor(MenuAnchorType.PrimaryNotEditable))`,
          keyRules: ['Bind `.menuAnchor(MenuAnchorType.*)` onto text fields inside `ExposedDropdownMenuBox`.', 'Dismiss `DropdownMenu` cleanly inside BOTH `onDismissRequest` and item `onClick`.'],
          commonMistakes: ['Omitting `readOnly = true` on select-only `ExposedDropdownMenuBox` pops up an unwanted typing keyboard!', 'Using raw `Popup` without focus/Back handling breaks keyboard ESC / Android Back dismissal!'],
          terminology: [
            { term: 'menuAnchor', definition: 'Modifier linking a trigger input’s bounds and focus semantics cleanly to its Material 3 `ExposedDropdownMenu` popup.' },
            { term: 'PlainTooltip', definition: 'Lightweight floating label activated on long-press (touch) or hover (mouse/stylus) explaining compact icons.' }
          ],
          code: `fun dropdownState(expanded: Boolean, selected: String): String {\n  return if (expanded) "MENU_OPEN:$selected" else "SELECTED:$selected"\n}\nfun main() {\n  println(dropdownState(false, "Kotlin"))\n  println(dropdownState(true, "Kotlin"))\n}`,
          expectedOutput: 'SELECTED:Kotlin\nMENU_OPEN:Kotlin',
          lineByLine: [{ line: 'if (expanded)', explanation: 'Tracks declarative boolean menu state cleanly outside popup internals.' }],
          exercise: {
            title: 'Select Dropdown Accessibility Guard',
            question: 'Return `"M3_DROPDOWN_VALID"` if `readOnly && hasMenuAnchor`, else `"KEYBOARD_OR_FOCUS_BUG"` in Kotlin.',
            requirements: ['Verify `readOnly = true` and `menuAnchor` on non-editable select dropdowns'],
            starterCode: `fun checkDropdown(readOnly: Boolean, hasMenuAnchor: Boolean): String = ""\nfun main() { println("\${checkDropdown(true, true)}|\${checkDropdown(false, true)}") }`,
            hint: 'Return `if (readOnly && hasMenuAnchor) "M3_DROPDOWN_VALID" else "KEYBOARD_OR_FOCUS_BUG"`.',
            testCases: [{ input: '', expectedOutput: 'M3_DROPDOWN_VALID|KEYBOARD_OR_FOCUS_BUG' }],
            solutionCode: `fun checkDropdown(readOnly: Boolean, hasMenuAnchor: Boolean): String = if (readOnly && hasMenuAnchor) "M3_DROPDOWN_VALID" else "KEYBOARD_OR_FOCUS_BUG"\nfun main() { println("\${checkDropdown(true, true)}|\${checkDropdown(false, true)}") }`,
            solutionExplanation: 'Prevents unwanted soft-keyboard popups on select pickers.'
          },
          mcqs: [
            { q: 'Modifier required on the input inside `ExposedDropdownMenuBox` so the menu attaches & opens cleanly in Material 3?', opts: ['`Modifier.fillMaxWidth`', '`Modifier.menuAnchor(MenuAnchorType.PrimaryNotEditable)`!', '`Modifier.clickable`', '`Modifier.zIndex(1f)`'], ans: 1, exp: 'Handles both layout coordinates and TalkBack semantics.' },
            { q: 'Why pass `readOnly = true` onto a fixed-list country selector `TextField` inside `ExposedDropdownMenuBox`?', opts: ['Disabled look', 'Allows tapping to open the dropdown WITHOUT popping up an unwanted soft typing keyboard!', 'Skips validation', 'Smaller text'], ans: 1, exp: 'Reserve `PrimaryEditable` strictly for filter-as-you-type comboboxes.' },
            { q: 'How cleanly prevent stale selection bugs when tapping an item in `DropdownMenuItem`?', opts: ['Leave `expanded` open', 'Update selected value AND set `expanded = false` right inside `onClick`!', 'Wait for `LaunchedEffect`', 'Call `BackHandler`'], ans: 1, exp: 'Declarative boolean state closes popup immediately.' },
            { q: 'Accessible Material 3 wrapper displaying brief long-press helper text above an icon button?', opts: ['`Toast`', '`TooltipBox` with `PlainTooltip`!', '`Snackbar`', '`Box`'], ans: 1, exp: 'Supports hover, keyboard focus, and mobile long press cleanly.' },
            { q: 'Clean way to retrieve user-selected timestamp UTC millis from Material 3 `DatePickerDialog`?', opts: ['`text.toInt()`', '`datePickerState.selectedDateMillis`!', '`System.currentTimeMillis()`', '`LazyListState`'], ans: 1, exp: 'Returns nullable `Long?` UTC midnight milliseconds cleanly.' }
          ]
        },
        {
          id: 'jc-pager-tabs-carousel',
          title: 'HorizontalPager, TabRow & Expressive Carousels',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['rememberPagerState(pageCount = { ... })', 'Syncing TabRow indicator with animateScrollToPage', 'beyondViewportPageCount & key = { ... }', 'HorizontalMultiBrowseCarousel Material 3'],
          shortSummary: 'Build silky swipeable onboarding flows, synced `TabRow` + `HorizontalPager` pages, and modern Material 3 `HorizontalMultiBrowseCarousel` galleries smoothly.',
          whyImportant: 'Omitting `key = { index -> items[index].id }` on `HorizontalPager` or driving page changes synchronously without `rememberCoroutineScope` causes visual jank and skipped animations!',
          realWorldUse: 'Onboarding walkthroughs, multi-tab course pages, and swipeable photo galleries.',
          explanation: [
            'Bind `val pagerState = rememberPagerState(pageCount = { tabs.size })`; clicking a `Tab` triggers `scope.launch { pagerState.animateScrollToPage(i) }`, while swiping updates `pagerState.currentPage` automatically with zero manual state duplication!',
            'Keep `beyondViewportPageCount = 0` or `1` (avoid pre-composing 10 offscreen tabs eagerly!) and read `pagerState.currentPageOffsetFraction` strictly inside Draw/Layout lambdas for smooth tab indicator slides!'
          ],
          howItWorks: '`HorizontalPager` shares Foundation’s lazy Subcompose/LazyLayout engine, composing only active + adjacent pages safely.',
          syntax: `val pagerState = rememberPagerState(pageCount = { tabs.size })\nTabRow(selectedTabIndex = pagerState.currentPage) { ... }\nHorizontalPager(state = pagerState) { page -> ... }`,
          keyRules: ['Derive active `TabRow` index straight from `pagerState.currentPage` instead of duplicating a second `selectedTab` int.', 'Animate tab switches inside `rememberCoroutineScope().launch { pagerState.animateScrollToPage(idx) }`.'],
          commonMistakes: ['Storing a separate `var activeTab by remember { mutableIntStateOf(0) }` alongside `pagerState.currentPage` creates loops and out-of-sync tab indicators!', 'Setting `beyondViewportPageCount = 10` mounts heavy screens prematurely!'],
          terminology: [
            { term: 'rememberPagerState', definition: 'Compose Pager controller tracking current page, target page, and continuous drag offset cleanly.' },
            { term: 'beyondViewportPageCount', definition: 'Number of offscreen sibling pages composed ahead to smooth fast swipes without excessive RAM cost.' }
          ],
          code: `fun pagerWindow(current: Int, total: Int, beyond: Int): IntRange {\n  val start = maxOf(0, current - beyond)\n  val end = minOf(total - 1, current + beyond)\n  return start..end\n}\nfun main() { println("Active composed range: \${pagerWindow(2, 6, 1)}") }`,
          expectedOutput: 'Active composed range: 1..3',
          lineByLine: [{ line: 'maxOf(0, current - beyond)..minOf(total - 1, current + beyond)', explanation: 'Shows exact active + buffered page window composed lazily by `HorizontalPager`.' }],
          exercise: {
            title: 'Synced Tab & Pager State Guard',
            question: 'Write Kotlin `clampPage(target: Int, totalPages: Int): Int` returning `-1` if `totalPages <= 0`, else clamping `target` cleanly into `0 until totalPages`.',
            requirements: ['Clamp target page bounds cleanly before `animateScrollToPage`'],
            starterCode: `fun clampPage(target: Int, totalPages: Int): Int = 0\nfun main() { println("\${clampPage(7, 4)}|\${clampPage(-1, 4)}|\${clampPage(0, 0)}") }`,
            hint: 'Check `totalPages <= 0`, then `target.coerceIn(0, totalPages - 1)`.',
            testCases: [{ input: '', expectedOutput: '3|0|-1' }],
            solutionCode: `fun clampPage(target: Int, totalPages: Int): Int = if (totalPages <= 0) -1 else target.coerceIn(0, totalPages - 1)\nfun main() { println("\${clampPage(7, 4)}|\${clampPage(-1, 4)}|\${clampPage(0, 0)}") }`,
            solutionExplanation: 'Prevents index out-of-bounds bugs when dynamic tab counts shrink.'
          },
          mcqs: [
            { q: 'Why derive `selectedTabIndex = pagerState.currentPage` instead of syncing a second `mutableIntStateOf` with `LaunchedEffect`?', opts: ['No reason', 'Single source of truth avoids laggy 1-frame flickers and feedback loops while users drag between pages!', 'Required by Hilt', 'Disables swipes'], ans: 1, exp: 'Let `pagerState` own active page truth directly.' },
            { q: 'Why use `animateScrollToPage(idx)` inside `rememberCoroutineScope().launch { ... }` on Tab click?', opts: ['Clears cache', 'Animates smooth horizontal slide asynchronously cleanly without mutating composition mid-draw!', 'Skips recomposition', 'Faster SQLite'], ans: 1, exp: '`animateScrollToPage` is a suspending function.' },
            { q: 'Warning sign when passing `beyondViewportPageCount = 8` on a 9-tab screen full of charts/videos?', opts: ['Faster load', 'Forces eager composition + ViewModels/data fetching on all 9 tabs at startup!', 'Hides tabs', 'Disables Material 3'], ans: 1, exp: 'Keep `beyondViewportPageCount` small (`0` or `1`).' },
            { q: 'Official Compose Material 3 scrolling card gallery shrinking side peeks smoothly?', opts: ['`LinearLayout`', '`HorizontalMultiBrowseCarousel`!', '`Box`', '`Grid`'], ans: 1, exp: 'Material 3 Expressive adaptive carousel.' },
            { q: 'How slide a custom `Tab` indicator smoothly mid-finger-drag without recomposing every tab label?', opts: ['Pass `currentPage` int', 'Read `pagerState.currentPageOffsetFraction` cleanly inside a Layout/Draw modifier (`Modifier.layout` / `offset { }`)!', 'Use `GlobalScope`', 'Use `XML`'], ans: 1, exp: 'Phase-deferred reads keep 120fps tab dragging effortless.' }
          ]
        },
        {
          id: 'jc-focus-keyboard-traversal',
          title: 'Keyboard & Focus Traversal (`FocusRequester`, D-Pad, Hardware Keys)',
          chapterTitle: 'Chapter 4: Production Compose Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['FocusRequester & Modifier.focusRequester', 'focusProperties { next = ... } custom tab order', 'LocalFocusManager & focusGroup()', 'Supporting Bluetooth keyboards, Foldables & Android TV/ChromeOS'],
          shortSummary: 'Engineer crisp physical keyboard Tab/arrow navigation across large screens, Android TV, and accessibility switch devices using `FocusRequester`, `focusProperties`, and `focusGroup()`.',
          whyImportant: 'Hardcoding `FocusRequester.requestFocus()` unconditionally during recomposition crashes if called before layout placement (`FocusRequester is not initialized`), whereas scoping inside `LaunchedEffect` + `focusGroup()` gives clean desktop/tablet navigation!',
          realWorldUse: 'Tablet/ChromeOS keyboard shortcuts, search auto-focus dialogs, and accessibility switch users.',
          explanation: [
            'To auto-focus a Search input safely when a modal opens, create `val requester = remember { FocusRequester() }`, attach `Modifier.focusRequester(requester)`, and invoke `requester.requestFocus()` strictly inside `LaunchedEffect(Unit)`!',
            'Group logical cards or button toolbars with `Modifier.focusGroup()` and customize non-linear jumps via `Modifier.focusProperties { next = submitFocus }` cleanly.'
          ],
          howItWorks: 'Compose’s Focus System builds a 2D directional focus tree querying spatial proximity (`Down/Right/Next`) unless overridden cleanly via `focusProperties`.',
          syntax: `LaunchedEffect(Unit) { searchFocus.requestFocus() }\nOutlinedTextField(..., modifier = Modifier.focusRequester(searchFocus))`,
          keyRules: ['Call `focusRequester.requestFocus()` cleanly inside `LaunchedEffect` or event callbacks—NEVER straight in `@Composable` body.', 'Ensure keyboard-focusable custom controls show visible focus indicators cleanly.'],
          commonMistakes: ['Calling `requester.requestFocus()` inside composable body before `Modifier.focusRequester(requester)` is attached throws `IllegalStateException: FocusRequester is not initialized`!', 'Using custom `clickable` without visual `indication` hides focus halos completely on keyboard/TV!'],
          terminology: [
            { term: 'FocusRequester', definition: 'Handle attached via `Modifier.focusRequester` permitting imperative focus requests inside callbacks/effects.' },
            { term: 'focusGroup()', definition: 'Modifier clustering related child focus targets together before leaving to sibling panels cleanly.' }
          ],
          code: `fun focusCallTiming(place: String): String = when (place) {\n  "LaunchedEffect", "onClick" -> "SAFE_INITIALIZED"\n  else -> "CRASH_NOT_INITIALIZED"\n}\nfun main() {\n  println(focusCallTiming("LaunchedEffect"))\n  println(focusCallTiming("composableBody"))\n}`,
          expectedOutput: 'SAFE_INITIALIZED\nCRASH_NOT_INITIALIZED',
          lineByLine: [{ line: '"LaunchedEffect", "onClick" -> "SAFE_INITIALIZED"', explanation: 'Guarantees `Modifier.focusRequester` finished attaching to Node tree first.' }],
          exercise: {
            title: 'Keyboard Traversal & Indication Auditor',
            question: 'Return `"FOCUS_READY"` if `safeEffectCall && visibleFocusHalo`, else `"A11Y_FOCUS_BUG"` in Kotlin.',
            requirements: ['Verify post-attach `requestFocus` timing AND visible focus indicator'],
            starterCode: `fun focusAudit(safeEffectCall: Boolean, visibleFocusHalo: Boolean): String = ""\nfun main() { println("\${focusAudit(true, true)}|\${focusAudit(false, true)}") }`,
            hint: 'Return `if (safeEffectCall && visibleFocusHalo) "FOCUS_READY" else "A11Y_FOCUS_BUG"`.',
            testCases: [{ input: '', expectedOutput: 'FOCUS_READY|A11Y_FOCUS_BUG' }],
            solutionCode: `fun focusAudit(safeEffectCall: Boolean, visibleFocusHalo: Boolean): String = if (safeEffectCall && visibleFocusHalo) "FOCUS_READY" else "A11Y_FOCUS_BUG"\nfun main() { println("\${focusAudit(true, true)}|\${focusAudit(false, true)}") }`,
            solutionExplanation: 'Prevents initialization crashes and invisible focus navigation.'
          },
          mcqs: [
            { q: 'Immediate crash when calling `focusRequester.requestFocus()` directly inside a `@Composable` function body?', opts: ['No issue', '`IllegalStateException: FocusRequester is not initialized`—call it cleanly inside `LaunchedEffect(Unit)` or `onClick`!', 'Keyboard closes', 'Slow FPS'], ans: 1, exp: '`LaunchedEffect` fires AFTER layout/modifier attachment finishes cleanly!' },
            { q: 'Why keep an active visual `indication` (or custom border via `onFocusChanged`) on `Modifier.clickable`?', opts: ['Brighter dark mode', 'Hardware keyboard, ChromeOS, & Android TV users literally cannot tell which button has focus without a visible focus highlight!', 'Smaller binary', 'Needed for Room'], ans: 1, exp: 'Never disable focus visual cues (`indication = null`) without adding an explicit focus border!' },
            { q: 'Clean way to step focus from Email input to Password input when tapping the keyboard `Next` button?', opts: ['Recompose twice', '`KeyboardActions(onNext = { focusManager.moveFocus(FocusDirection.Down) })` (or explicit `passFocus.requestFocus()`)!', '`DisposableEffect`', '`Spacer`'], ans: 1, exp: '`LocalFocusManager` handles standard directional moves effortlessly.' },
            { q: 'Modifier grouping a related side-toolbar cleanly so Tab navigates across groups logically on wide tablets?', opts: ['`Modifier.focusGroup()`!', '`Modifier.fillMaxSize()`', '`Modifier.weight(1f)`', '`Modifier.testTag`'], ans: 0, exp: 'Organizes complex split-pane keyboard focus traversal.' },
            { q: 'Modifier handling hardware key shortcuts (`Ctrl+K`, `Escape`) inside desktop/tablet Compose screens?', opts: ['`onClick`', '`Modifier.onPreviewKeyEvent { ... }` / `Modifier.onKeyEvent`!', '`pointerInput`', '`imePadding`'], ans: 1, exp: 'Inspects `KeyEvent` type (`KeyDown`) and key cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'jc-m5-projects-interview',
      title: 'Module 5: Projects & Senior Jetpack Compose Interview Prep',
      description: 'Synthesize senior Jetpack Compose technical interviews plus Beginner, Intermediate, and Capstone real-world Compose projects.',
      topics: [
        {
          id: 'jc-interview-prep',
          title: 'Top Jetpack Compose Interview Questions (Phases, Keys, Side Effects, State)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Composition vs Layout vs Draw phase skipping', 'Modifier order traps (padding/clip/clickable)', 'remember vs rememberSaveable vs derivedStateOf', 'LaunchedEffect vs rememberUpdatedState vs DisposableEffect'],
          shortSummary: 'Synthesize complete Jetpack Compose architecture & performance mastery cleanly across the 3 phases, Modifier order, key stability, Side Effects, and Route/Screen separation.',
          whyImportant: 'Compose technical interviews inspect deep mental models—knowing WHY `graphicsLayer { }` skips Composition & Layout or WHY `derivedStateOf` tames scroll recompositions wins senior roles.',
          realWorldUse: 'Senior Android / Compose interviews and UI performance code reviews.',
          explanation: [
            'Be ready to trace all 3 Compose frame phases (`Composition -> Layout -> Draw`), draw Modifier onion wrapping (`clip -> clickable -> padding`), justify `Route` vs stateless `Screen` separation, and explain `rememberSaveable` + `collectAsStateWithLifecycle`.',
            'Spot anti-patterns immediately: missing `LazyColumn` `.key`, un-deferred float animation reads, `ViewModel` inside reusable leaf composables, and unconditional `BackHandler(true)`!'
          ],
          howItWorks: 'Unifying immutable UDF state with phase-deferred reads yields crisp 120fps Compose apps with tiny clean code.',
          syntax: `// Compose Pillars: Hoisted State + Phase-Deferred Lambdas + Keyed LazyLists + Typed Nav + A11y Semantics`,
          keyRules: ['Keep leaf composables stateless, previewable, and side-effect free.', 'Measure Compose performance strictly on R8 release/benchmark builds with Baseline Profiles.'],
          commonMistakes: ['Explaining `derivedStateOf` as identical to `remember(a, b)` (use `derivedStateOf` ONLY when inputs mutate faster than derived boolean/threshold output!).'],
          terminology: [
            { term: 'Smart Recomposition', definition: 'Skipping unchanged composable subtrees during Composition via stable input comparison.' },
            { term: 'Slot Identity Key', definition: 'Unique `.key` passed to `items()` / `key(...)` anchoring `remember` & animations to item identity.' }
          ],
          code: `fun composeInterviewMap(q: String): String = when (q) {\n  "scrollButton" -> "derivedStateOf"\n  "fadeAnim" -> "graphicsLayer { alpha = anim.value }"\n  "cleanup" -> "DisposableEffect"\n  else -> "Route + Stateless Screen"\n}\nfun main() {\n  println(composeInterviewMap("scrollButton"))\n  println(composeInterviewMap("fadeAnim"))\n}`,
          expectedOutput: 'derivedStateOf\ngraphicsLayer { alpha = anim.value }',
          lineByLine: [{ line: '"scrollButton" -> "derivedStateOf"', explanation: 'Suppresses frame-by-frame recompositions cleanly while scrolling.' }],
          exercise: {
            title: 'Compose Anti-Pattern Resolver',
            question: 'Return `"ADD_KEY_AND_CLIP"` if given `"staleSwipe"`, `"MOVE_TO_ROUTE"` for `"vmInLeaf"`, `"USE_DERIVED_STATE"` for `"scrollSpam"` in Kotlin.',
            requirements: ['Map real Compose failure modes straight to idiomatic fixes'],
            starterCode: `fun fixCompose(issue: String): String = ""\nfun main() { println("\${fixCompose("staleSwipe")}|\${fixCompose("vmInLeaf")}|\${fixCompose("scrollSpam")}") }`,
            hint: 'Use `when (issue)` cleanly.',
            testCases: [{ input: '', expectedOutput: 'ADD_KEY_AND_CLIP|MOVE_TO_ROUTE|USE_DERIVED_STATE' }],
            solutionCode: `fun fixCompose(issue: String): String = when (issue) {\n  "staleSwipe" -> "ADD_KEY_AND_CLIP"\n  "vmInLeaf" -> "MOVE_TO_ROUTE"\n  else -> "USE_DERIVED_STATE"\n}\nfun main() { println("\${fixCompose("staleSwipe")}|\${fixCompose("vmInLeaf")}|\${fixCompose("scrollSpam")}") }`,
            solutionExplanation: 'Targets top Compose correctness, testability, and performance traps.'
          },
          mcqs: [
            { q: 'Why pass `Modifier.graphicsLayer { alpha = anim.value }` rather than `Modifier.alpha(anim.value)` on fading screens?', opts: ['Better colors', 'Reads `anim.value` ONLY during the **Draw phase**, skipping Composition and Layout cleanly!', 'Removes GPU', 'Enables TalkBack'], ans: 1, exp: 'Saves 2 full Compose phases every vsync frame.' },
            { q: 'When choose `remember { derivedStateOf { ... } }` over `remember(a, b) { ... }`?', opts: ['Always identical', 'When source inputs (`listState.firstVisibleItemIndex`) mutate far more rapidly than the derived output boolean!', 'When calling HTTP', 'Inside `init` only'], ans: 1, exp: 'Thresholds (`> 0`, `>= 100`) are the textbook `derivedStateOf` fit.' },
            { q: 'Immediate bug in `Modifier.padding(12.dp).background(Color.Red).clickable { }`?', opts: ['Compile error', 'The outer 12dp area is transparent AND ignores taps—put `.clickable` & `.background` BEFORE inner `.padding`!', 'Crashes API 35', 'Hides text'], ans: 1, exp: 'Modifiers apply outer-to-inner sequentially!' },
            { q: 'Why wrap leaf screen components cleanly in stateless parameters `(state, onAction)` separate from `*Route(vm)`?', opts: ['Fewer lines', 'Enables 1-second `@PreviewLightDark`, reusable screens, and pure deterministic UI tests without Hilt!', 'Required by Room', 'Avoids `Text`'], ans: 1, exp: 'Standard Google Now-in-Android UI convention.' },
            { q: 'Which Compose lifecycle side effect ensures a `BroadcastReceiver` unregisters reliably when navigating away?', opts: ['`LaunchedEffect`', '`DisposableEffect(ctx) { onDispose { unregister() } }`!', '`SideEffect`', '`produceState`'], ans: 1, exp: 'Mandatory paired setup/teardown hook.' }
          ]
        },
        {
          id: 'jc-project-beginner',
          title: 'Project 1 (Beginner): Material 3 Filterable Chip + Task Counter Screen',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Hoisted FilterChip row (FlowRow)', 'Keyed LazyColumn task checklist', 'rememberSaveable filter persistence', 'Full @PreviewLightDark stateless rendering'],
          shortSummary: 'Build Project 1: a clean Material 3 Compose Task Counter & `FlowRow` Filter screen using State Hoisting, `rememberSaveable`, and `LazyColumn` stable keys.',
          whyImportant: 'Pulls Module 1 & 2 essentials (`Stateless UI`, `Modifier order`, `FlowRow`, `LazyColumn(key)`) together into one previewable screen.',
          realWorldUse: 'Course track filters, todo checklists, and mobile catalog bars.',
          explanation: ['Keep task screen pure & hoisted, bind filter chip state via `rememberSaveable`, and key rows uniquely inside `LazyColumn`.'],
          howItWorks: 'Hoisted selection filter derives matching tasks cleanly without duplicating counts.',
          syntax: `FlowRow { filters.forEach { FilterChip(selected = it == active, onClick = { onFilter(it) }, ...) } }`,
          keyRules: ['Keep task rows uniquely keyed (`key = { it.id }`).', 'Verify dark/light rendering cleanly with `@PreviewLightDark`.'],
          commonMistakes: ['Putting `remember` inside each checkbox item without hoisting causes filter switches to wipe checkmarks unless keyed or hoisted cleanly!'],
          terminology: [{ term: 'FilterChip FlowRow', definition: 'Wrapping row of Material 3 selectable filter pills adjusting cleanly across narrow screens.' }],
          code: `data class Task(val id: Int, val tag: String, val done: Boolean)\nfun remainingCount(tasks: List<Task>, tag: String): Int {\n  return tasks.count { (tag == "All" || it.tag == tag) && !it.done }\n}\nfun main() {\n  val list = listOf(Task(1, "UI", true), Task(2, "UI", false), Task(3, "Data", false))\n  println("Remaining UI: \${remainingCount(list, "UI")}")\n}`,
          expectedOutput: 'Remaining UI: 1',
          lineByLine: [{ line: 'tasks.count { ... && !it.done }', explanation: 'Computes remaining derived counts accurately without separate counter variables.' }],
          exercise: {
            title: 'Hoisted Filter & Toggle Helper',
            question: 'Return toggled `done` count after flipping task `id = 2` inside `[Task(1, false), Task(2, false)]` -> `1` done in Kotlin.',
            requirements: ['Update item immutably via `.map { if (it.id == id) it.copy(done = !it.done) else it }`'],
            starterCode: `data class Todo(val id: Int, val done: Boolean)\nfun toggleTodoCount(list: List<Todo>, id: Int): Int = 0\nfun main() { println(toggleTodoCount(listOf(Todo(1, false), Todo(2, false)), 2)) }`,
            hint: 'Map list immutably then return `.count { it.done }`.',
            testCases: [{ input: '', expectedOutput: '1' }],
            solutionCode: `data class Todo(val id: Int, val done: Boolean)\nfun toggleTodoCount(list: List<Todo>, id: Int): Int {\n  val next = list.map { if (it.id == id) it.copy(done = !it.done) else it }\n  return next.count { it.done }\n}\nfun main() { println(toggleTodoCount(listOf(Todo(1, false), Todo(2, false)), 2)) }`,
            solutionExplanation: 'Preserves immutability cleanly so LazyColumn smart recomposition triggers reliably.'
          },
          mcqs: [
            { q: 'Why prefer Material 3 `FlowRow` for category filter chips over fixed horizontal `Row`?', opts: ['Darker background', '`FlowRow` automatically wraps chips onto line 2 instead of clipping horizontally on narrow 360dp phones!', 'Faster Gradle', 'Supports `weight`'], ans: 1, exp: 'Responsive across compact and tablet displays effortlessly.' },
            { q: 'Why derive `remainingCount = tasks.count { !it.done }` rather than keeping an extra `mutableIntStateOf`?', opts: ['Shorter UI', 'Toggling/deleting any task never leaves `remainingCount` stale!', 'Required by Navigation', 'Saves Kotlin imports'], ans: 1, exp: 'Single Source of Truth prevents counter drift.' },
            { q: 'Modifier placement so tapping anywhere on a task `Row` highlights nicely with rounded corners?', opts: ['`.padding().clickable()`', '`.clip(RoundedCornerShape(12.dp)).clickable(onClick = ...).padding(12.dp)`!', '`.background().clip()`', '`.align()`'], ans: 1, exp: 'Clip before clickable; clickable before inner padding!' },
            { q: 'How ensure FilterChip active pill selection survives rotating the device to landscape?', opts: ['Plain `remember`', 'Store `activeFilter` inside `rememberSaveable` (or `ViewModel`)!', '`Modifier.testTag`', '`LocalContext`'], ans: 1, exp: '`rememberSaveable` restores selection seamlessly.' },
            { q: 'Why pass `key = { it.id }` inside `LazyColumn` displaying toggleable tasks?', opts: ['Faster math', 'Keeps row focus, TalkBack cursor, and transition states locked to the right task when filtered or deleted!', 'Clears cache', 'Removes Padding'], ans: 1, exp: 'Never leave dynamic mutable lists un-keyed.' }
          ]
        },
        {
          id: 'jc-project-intermediate',
          title: 'Project 2 (Intermediate): Adaptive Pull-to-Refresh Feed & Typed NavHost',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['NavigationSuiteScaffold + ListDetailPaneScaffold', 'PullToRefreshBox + LazyColumn with itemKey', 'Typed @Serializable TrackDetailRoute', 'derivedStateOf Scroll-to-Top FAB'],
          shortSummary: 'Build Project 2: an Adaptive Master-Detail Course Viewer using `ListDetailPaneScaffold`, `PullToRefreshBox`, `@Serializable` Compose Navigation, and a `derivedStateOf` Scroll-to-Top FAB.',
          whyImportant: 'Showcases modern Compose Mastery across adaptive tablet panes, phase-clean scroll optimization, and type-safe route transitions.',
          realWorldUse: 'Tablet + phone split catalogs, adaptive docs readers, and infinite feeds.',
          explanation: ['Connect `Route(vm)` cleanly to `NavHost`, guard high-frequency scroll FAB visibility via `derivedStateOf`, and keep cached rows visible underneath `PullToRefreshBox`.'],
          howItWorks: 'ListDetailPaneScaffold routes cleanly on compact screens while expanding side-by-side on wide screens automatically.',
          syntax: `PullToRefreshBox(isRefreshing = s.refreshing, onRefresh = onRefresh) { ... }`,
          keyRules: ['Guard scroll-based FAB visibility with `derivedStateOf`.', 'Keep cached list rows visible during pull-to-refresh instead of wiping screens with blank spinners.'],
          commonMistakes: ['Replacing warm list UI completely with a centered spinner during `isRefreshing` flashes blank screens needlessly.'],
          terminology: [{ term: 'Scroll-to-Top Gate', definition: 'Derived boolean flipping ONLY at threshold scroll index rather than triggering 60Hz recompositions.' }],
          code: `fun feedBannerState(cachedRows: Int, refreshing: Boolean, err: String?): String = when {\n  err != null && cachedRows == 0 -> "FULL_ERROR_RETRY"\n  refreshing && cachedRows > 0 -> "KEEP_LIST_SHOW_PULL_INDICATOR"\n  cachedRows > 0 -> "SHOW_LIST"\n  else -> "SHOW_SHIMMER"\n}\nfun main() {\n  println(feedBannerState(14, true, null))\n  println(feedBannerState(0, false, "timeout"))\n}`,
          expectedOutput: 'KEEP_LIST_SHOW_PULL_INDICATOR\nFULL_ERROR_RETRY',
          lineByLine: [{ line: 'refreshing && cachedRows > 0', explanation: 'Preserves warm data cleanly under PullToRefresh indicator instead of blanking UI.' }],
          exercise: {
            title: 'Adaptive Feed Chrome & FAB Threshold',
            question: 'Return `"RAIL:FAB_SHOW"` if `widthDp >= 600` and `firstIdx > 2` (combine `"BAR"`/`"RAIL"` with `"FAB_HIDE"`/`"FAB_SHOW"`) in Kotlin.',
            requirements: ['Verify adaptive navigation chrome AND `derivedStateOf` FAB threshold'],
            starterCode: `fun feedShell(widthDp: Int, firstIdx: Int): String = ""\nfun main() { println("\${feedShell(720, 4)}|\${feedShell(390, 1)}") }`,
            hint: 'Concatenate `(if (widthDp >= 600) "RAIL:" else "BAR:") + (if (firstIdx > 2) "FAB_SHOW" else "FAB_HIDE")`.',
            testCases: [{ input: '', expectedOutput: 'RAIL:FAB_SHOW|BAR:FAB_HIDE' }],
            solutionCode: `fun feedShell(widthDp: Int, firstIdx: Int): String = (if (widthDp >= 600) "RAIL:" else "BAR:") + (if (firstIdx > 2) "FAB_SHOW" else "FAB_HIDE")\nfun main() { println("\${feedShell(720, 4)}|\${feedShell(390, 1)}") }`,
            solutionExplanation: 'Combines Material 3 adaptive rails cleanly with scroll-optimized FAB thresholds.'
          },
          mcqs: [
            { q: 'Why wrap Scroll-to-Top FAB display condition inside `remember { derivedStateOf { state.firstVisibleItemIndex > 2 } }`?', opts: ['Faster SQLite', 'Re-composes the screen strictly when crossing index 2 rather than on every scroll frame!', 'Required for `NavHost`', 'Adds ripple'], ans: 1, exp: 'Dramatically reduces unnecessary scroll recompositions.' },
            { q: 'Best UX inside `PullToRefreshBox` while fresh API rows load over existing 20 cached rows?', opts: ['Hide all rows cleanly', 'Keep the 20 cached rows visible underneath the pull indicator!', 'Pop Navigation', 'Clear ViewModel'], ans: 1, exp: 'Smoother experience and less visual flash.' },
            { q: 'Material 3 adaptive component displaying BOTH list & detail simultaneously on 900dp tablets while keeping 1-pane back stacks on 390dp phones?', opts: ['`BoxWithConstraints`', '`ListDetailPaneScaffold`!', '`Column`', '`ModalDrawer`'], ans: 1, exp: 'Canonical tablet/foldable Compose layout.' },
            { q: 'How type-safely navigate from List item click into Detail in Navigation Compose 2.8+?', opts: ['`"detail/$id?flag=$b"` strings', '`navController.navigate(DetailRoute(id = item.id))` using `@Serializable` class!', '`Intent` extras', 'Global var'], ans: 1, exp: 'Compile-checked type-safe arguments cleanly.' },
            { q: 'Why pass `contentPadding = innerPadding` directly onto `LazyColumn` inside `Scaffold`?', opts: ['Shorter code', 'Items scroll cleanly smoothly beneath translucent top/bottom system bars while bottom item stops safely clear!', 'Saves RAM', 'Disables Predictive Back'], ans: 1, exp: 'Clean modern Material edge-to-edge scrolling.' }
          ]
        },
        {
          id: 'jc-project-capstone',
          title: 'Project 3 (Capstone): Production Compose Design System & Full App Shell',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Stateless *Screen + State-Reduced Events + *Route(vm)', 'Dynamic Color + @PreviewLightDark + 48dp Semantics parity', 'Phase-deferred Canvas/graphicsLayer motion + BackHandler(isDirty)', 'Roborazzi Snapshot + ComposeTestRule + Macrobenchmark P95'],
          shortSummary: 'Synthesize Project 3 (Capstone): a complete enterprise Jetpack Compose UI architecture unifying Route/Screen separation, Dynamic Material 3 theming, Predictive Back, Semantics A11y, phase-deferred Draw animations, and automated Visual + FrameTiming QA.',
          whyImportant: 'Demonstrates full production Jetpack Compose mastery ready for Google Play large-screen & high-craft bars.',
          realWorldUse: 'Real production Android UI architecture reviewed across large engineering teams.',
          explanation: ['Combine stateless pure Screens, phase-deferred GPU Draw animations, strict Semantics accessibility, Predictive Back safety, and multi-variant snapshot/benchmark QA cleanly.'],
          howItWorks: 'Stateless Screens drive both live `ViewModel` production apps AND instant zero-VM `@Preview`/`Roborazzi` verification suites identically.',
          syntax: `// Capstone Compose Blueprint: Stateless Screen + Phase-Clean Motion + Adaptive A11y + Snapshot & Benchmark CI`,
          keyRules: ['Isolate `hiltViewModel()` & `NavController` strictly in `*Route`; test `*Screen` directly across Light/Dark/FontScale!', 'Verify Predictive Back (`BackHandler(enabled = isDirty)`), TalkBack `Role`s, and Release Macrobenchmark P95 metrics.'],
          commonMistakes: ['Coupling UI screens to Hilt/Room or skipping Release Macrobenchmark / Screenshot checks before Play deployment.'],
          terminology: [{ term: 'Compose Production Blueprint', definition: 'Full architecture harmonizing UDF testability, 120fps phase discipline, Adaptive layouts, and visual CI verification.' }],
          code: `fun composeCapstoneCheck(statelessScreen: Boolean, predictiveBackOk: Boolean, a11yOk: Boolean, snapshotAndBenchOk: Boolean): String {\n  return if (statelessScreen && predictiveBackOk && a11yOk && snapshotAndBenchOk) "COMPOSE_PROD_APPROVED" else "NEEDS_REVIEW"\n}\nfun main() {\n  println(composeCapstoneCheck(true, true, true, true))\n}`,
          expectedOutput: 'COMPOSE_PROD_APPROVED',
          lineByLine: [{ line: 'statelessScreen && predictiveBackOk && a11yOk && snapshotAndBenchOk', explanation: 'Checks every core production Compose pillar cleanly.' }],
          exercise: {
            title: 'Production Compose Readiness Score',
            question: 'Return `"RELEASE_UI_OK"` only if `usesCollectWithLifecycle && usesKeyedLazy && usesInnerPadding && usesDeferredGraphics`, else `"FIX_UI_GATES"` in Kotlin.',
            requirements: ['Verify lifecycle collection, lazy keys, scaffold edge-to-edge padding, and draw-phase animations'],
            starterCode: `fun uiReleaseGate(a: Boolean, b: Boolean, c: Boolean, d: Boolean): String = ""\nfun main() { println("\${uiReleaseGate(true, true, true, true)}|\${uiReleaseGate(true, false, true, true)}") }`,
            hint: 'Return `"RELEASE_UI_OK"` when all 4 booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'RELEASE_UI_OK|FIX_UI_GATES' }],
            solutionCode: `fun uiReleaseGate(a: Boolean, b: Boolean, c: Boolean, d: Boolean): String = if (a && b && c && d) "RELEASE_UI_OK" else "FIX_UI_GATES"\nfun main() { println("\${uiReleaseGate(true, true, true, true)}|\${uiReleaseGate(true, false, true, true)}") }`,
            solutionExplanation: 'Enforces production lifecycle, list, layout, and frame-phase discipline.'
          },
          mcqs: [
            { q: 'Why does separating `*Route(hiltViewModel())` from pure stateless `*Screen(uiState, onIntent)` unlock faster CI & design craft?', opts: ['Reduces font size', 'Enables 1-second `@PreviewLightDark`, JVM Roborazzi pixel diffs across Light/Dark/FontScale, AND clean `ComposeTestRule` UI tests without Hilt!', 'Skips R8', 'Disables ViewModel'], ans: 1, exp: 'Every screen stays 100% deterministic and visually verifiable.' },
            { q: 'Which pair together keeps smooth 120Hz scrolling AND fading rings off the Composition thread?', opts: ['`BoxWithConstraints` + `GlobalScope`', 'Keyed `LazyColumn` + `derivedStateOf` / `Modifier.graphicsLayer { ... }`!', '`remember` + `Thread.sleep`', 'Unbounded `Column`'], ans: 1, exp: 'Defers rapid state ticks strictly into Layout/Draw phases cleanly.' },
            { q: 'Required accessibility setup on a custom Settings Toggle row containing Text + Switch?', opts: ['Clickables on BOTH', '`Modifier.toggleable(role = Role.Switch, ...)` on outer `Row` + `onCheckedChange = null` on inner `Switch`!', 'Set `contentDescription = ""`', 'Remove `label`'], ans: 1, exp: 'Gives TalkBack one crisp 48dp+ toggle target.' },
            { q: 'Why keep `BackHandler(enabled = hasUnsavedChanges)` conditional rather than unconditionally `true`?', opts: ['Smaller binary', 'Unconditional `true` suppresses Android 14+ native **Predictive Back** window preview animations!', 'Avoids Compose Compiler', 'Required for Material 2'], ans: 1, exp: 'Preserves system swipe-back fluidity cleanly.' },
            { q: 'Correct build configuration for checking `FrameTimingMetric` in Jetpack Macrobenchmark?', opts: ['Debug APK', 'R8 Release/Benchmark build with `CompilationMode.Partial()` (Baseline Profile active)!', 'Instrumentation off', 'Print logs enabled'], ans: 1, exp: 'Matches real Play Store ART optimization.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'jetpack-compose-proj-1',
      title: 'Hoisted Material 3 Checklist & FlowRow Filter Chips',
      difficulty: 'Beginner',
      overview: 'Build a previewable Material 3 task checklist with wrapping `FlowRow` filter pills, `rememberSaveable` selection retention, and keyed `LazyColumn` rows.',
      objectives: ['Apply clean State Hoisting `(state, onAction)`', 'Maintain proper Modifier onion order (`clip -> clickable -> padding`)'],
      requiredConcepts: ['State Hoisting', 'FlowRow', 'LazyColumn(key)', 'rememberSaveable', '@PreviewLightDark'],
      steps: ['Split stateful wrapper from stateless screen.', 'Render `FilterChip` pills inside `FlowRow`.', 'Key rows cleanly by `.id` and verify Light/Dark `@Preview`.'],
      sourceCode: `fun countTodo(list: List<Boolean>): Int = list.count { !it }\nfun main() { println("Pending: \${countTodo(listOf(true, false, false))}") }`,
      expectedResult: 'Pending: 2',
      explanation: 'Stateless hoisted UI derives progress accurately without stale counters.',
      extensions: ['Persist items cleanly via Room Flow.', 'Add Compose UI tests with `createComposeRule()`.'],
      languageLabel: 'Kotlin'
    },
    {
      id: 'jetpack-compose-proj-2',
      title: 'Adaptive Master-Detail Feed (`PullToRefresh` + Typed Nav + `derivedStateOf`)',
      difficulty: 'Intermediate',
      overview: 'Create an adaptive course catalog adapting automatically between phone stack and tablet split view via `ListDetailPaneScaffold`, `@Serializable` Nav routes, and `derivedStateOf` scroll FAB.',
      objectives: ['Keep warm list rows visible inside `PullToRefreshBox`', 'Tame scroll recompositions via `derivedStateOf`'],
      requiredConcepts: ['ListDetailPaneScaffold', 'PullToRefreshBox', '@Serializable NavHost', 'derivedStateOf'],
      steps: ['Wire `@Serializable` routes cleanly inside `NavHost`.', 'Render `PullToRefreshBox` preserving cached items.', 'Gate Scroll-to-Top FAB via `derivedStateOf { firstVisibleItemIndex > 2 }`.'],
      sourceCode: `fun showFab(idx: Int): Boolean = idx > 2\nfun main() { println("FAB visible at idx 4: \${showFab(4)}") }`,
      expectedResult: 'FAB visible at idx 4: true',
      explanation: 'Eliminates scroll frame spam while keeping tablet split UI seamless.',
      extensions: ['Stream remote pages cleanly with Paging 3 `collectAsLazyPagingItems()`.', 'Add `SharedTransitionLayout` hero cards.'],
      languageLabel: 'Kotlin'
    },
    {
      id: 'jetpack-compose-proj-3',
      title: 'Production Compose Blueprint (Route/Screen + Draw Motion + Snapshot CI)',
      difficulty: 'Advanced',
      overview: 'Deliver a complete Material 3 Expressive screen suite pairing `*Route`/`*Screen` separation, Draw-phase `graphicsLayer` animations, TalkBack `Role` semantics, Predictive Back, and snapshot QA.',
      objectives: ['Guarantee 0 dropped UI events via `UiState` reduction', 'Verify Light/Dark/FontScale snapshots & P95 frame timings'],
      requiredConcepts: ['Route vs Screen', 'graphicsLayer { }', 'Role Semantics', 'Predictive Back', 'Roborazzi / Macrobenchmark'],
      steps: ['Defer continuous animation reads into `graphicsLayer { }` / `Canvas`.', 'Merge custom toggle rows via `Modifier.toggleable(role = Role.Switch)`.', 'Validate Light/Dark/FontScale visual snapshots and Baseline-Profiled Macrobenchmarks.'],
      sourceCode: `fun prodVerdict(stateless: Boolean, a11y: Boolean, p95Ok: Boolean): String = if (stateless && a11y && p95Ok) "PROD_READY" else "FIX"\nfun main() { println(prodVerdict(true, true, true)) }`,
      expectedResult: 'PROD_READY',
      explanation: 'Production Jetpack Compose standard combining craft, accessibility, and 120fps speed.',
      extensions: ['Integrate Android 12+ `dynamicLightColorScheme` with brand fallback.', 'Automate Macrobenchmark regression checks on CI.'],
      languageLabel: 'Kotlin'
    }
  ]
};
