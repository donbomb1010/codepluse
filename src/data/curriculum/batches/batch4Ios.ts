import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch4IosCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Swift', 'simulated', [
    {
      id: 'ios-m1-foundations',
      title: 'Module 1: iOS Platform Architecture, Lifecycle & Swift Concurrency',
      description: 'Understand Xcode project anatomy, Info.plist privacy keys, SceneDelegate/App Lifecycle, ARC memory safety, and Swift Structured Concurrency on iOS.',
      topics: [
        {
          id: 'ios-xcode-architecture-plist',
          title: 'iOS Ecosystem, Xcode Targets, Info.plist Privacy & Bundle Identifiers',
          chapterTitle: 'Chapter 1: iOS Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Xcode targets, schemes & SPM packages', 'Info.plist mandatory usage descriptions', 'Reverse-DNS Bundle IDs & App Sandbox', 'Debug vs Release compilation flags'],
          shortSummary: 'Navigate Xcode project structure, manage Swift Package Manager (SPM) dependencies cleanly, and configure `Info.plist` privacy usage descriptions without App Store crashes.',
          whyImportant: 'Calling iOS camera, photo library, or location APIs without an exact `NSCameraUsageDescription` string in `Info.plist` causes OS `SIGABRT` crashes instantly!',
          realWorldUse: 'Every production iPhone/iPad Xcode project setup and Apple Developer portal configuration.',
          explanation: [
            'Each iOS app runs inside a strict **OS App Sandbox** preventing unauthorized access to other apps’ containers, while **Swift Package Manager (SPM)** resolves versioned dependencies cleanly via `Package.resolved`.',
            'Always explain WHY to users inside `Info.plist` privacy strings (Apple rejects vague placeholders like `"Need camera"` cleanly during App Review!).'
          ],
          howItWorks: 'iOS dyld and Gatekeeper verify Bundle IDs, entitlements, and provisioning profiles strictly before launching Mach-O ARM64 executables.',
          syntax: `// Info.plist: NSCameraUsageDescription -> "Scan QR codes and capture track profile avatars."`,
          keyRules: ['Keep every iOS device permission accompanied by a clear specific `Info.plist` usage description.', 'Use separate Dev/Staging/Prod Bundle IDs (`com.codepulse.app.dev` vs `com.codepulse.app`) so builds install side-by-side cleanly!'],
          commonMistakes: ['Committing Xcode `*.xcodeproj/xcuserdata` noisy user files or secret keys into `Info.plist`!', 'Leaving generic `"Camera access required"` rationale triggers Apple App Review 5.1.1 rejection!'],
          terminology: [
            { term: 'App Sandbox', definition: 'iOS security boundary isolating each app’s Documents, Caches, and Keychain slices from other apps.' },
            { term: 'Swift Package Manager (SPM)', definition: 'First-party Xcode dependency tool linking Swift/C targets cleanly without Ruby CocoaPods.' }
          ],
          code: `func checkPlistPrivacy(usesCamera: Bool, hasUsageDesc: Bool, bundleId: String) -> String {\n  if usesCamera && !hasUsageDesc { return "CRASH_SIGABRT_MISSING_PLIST" }\n  return "IOS_SANDBOX_OK:\\(bundleId)"\n}\nprint(checkPlistPrivacy(usesCamera: true, hasUsageDesc: true, bundleId: "com.codepulse.app"))`,
          expectedOutput: 'IOS_SANDBOX_OK:com.codepulse.app',
          lineByLine: [{ line: 'usesCamera && !hasUsageDesc', explanation: 'Prevents instant iOS privacy termination when requesting hardware permissions.' }],
          exercise: {
            title: 'Bundle Variant & Plist Guard',
            question: 'Write Swift `bundleForEnv(_ env: String) -> String` returning `"com.codepulse.app"` for `"prod"` else `"com.codepulse.app.\\(env)"`.',
            requirements: ['Isolate Dev/Staging bundle IDs cleanly from Production'],
            starterCode: `func bundleForEnv(_ env: String) -> String {\n  return ""\n}\nprint(bundleForEnv("prod"), bundleForEnv("dev"))`,
            hint: 'Check `env == "prod"`.',
            testCases: [{ input: '', expectedOutput: 'com.codepulse.app com.codepulse.app.dev' }],
            solutionCode: `func bundleForEnv(_ env: String) -> String {\n  return env == "prod" ? "com.codepulse.app" : "com.codepulse.app.\\(env)"\n}\nprint(bundleForEnv("prod"), bundleForEnv("dev"))`,
            solutionExplanation: 'Keeps development Keychain and Push state completely separate from live App Store builds.'
          },
          mcqs: [
            { q: 'Immediate iOS behavior when an app calls `AVCaptureDevice.requestAccess` while `Info.plist` lacks `NSCameraUsageDescription`?', opts: ['Shows blank prompt', 'OS terminates app immediately (`SIGABRT` privacy violation)!', 'Returns `false` quietly', 'Works in Simulator only'], ans: 1, exp: 'Include descriptive specific strings for Camera, Photos, Location, and Microphone.' },
            { q: 'Apple’s official native dependency manager integrated directly inside Xcode without third-party Ruby scripts?', opts: ['Gradle', '**Swift Package Manager (SPM)**!', 'npm', 'Maven'], ans: 1, exp: 'Locks versions deterministically in `Package.resolved`.' },
            { q: 'Why assign distinct Bundle Identifiers for Dev (`com.app.dev`) and Prod (`com.app`) builds?', opts: ['Darker icon', 'Lets QA keep TestFlight/App Store and local Xcode Dev installed side-by-side with separate Keychains!', 'Required by UIKit', 'Skips code signing'], ans: 1, exp: 'Also prevents overwriting production local databases during testing.' },
            { q: 'Why does App Review Guideline 5.1.1 reject `"We need photo access"` inside `NSPhotoLibraryUsageDescription`?', opts: ['Too short', 'Users must know the SPECIFIC feature benefit (e.g. `"Upload a profile avatar picture"`)!', 'Wrong casing', 'Missing emoji'], ans: 1, exp: 'Clear concrete purpose strings speed up Apple approval.' },
            { q: 'Where should non-permanent downloadable caches go inside the iOS FileManager sandbox so backups don’t bloat iCloud?', opts: ['`Documents/`', '`Library/Caches/` (or `.cachesDirectory` — excluded from iCloud backups cleanly)!', '`Bundle.main`', '`tmp` only for secrets'], ans: 1, exp: 'Apple rejects apps storing large re-downloadable caches inside iCloud-backed `Documents/`.' }
          ]
        },
        {
          id: 'ios-app-lifecycle',
          title: 'App & SceneDelegate Lifecycle, ScenePhase & Safe Areas',
          chapterTitle: 'Chapter 1: iOS Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['AppDelegate vs SceneDelegate multi-window iPad scenes', 'SwiftUI ScenePhase (active, inactive, background)', 'Safe Area Insets & Dynamic Island / Home Indicator', 'Background task expiration hygiene'],
          shortSummary: 'Coordinate multi-window `SceneDelegate` / `ScenePhase` transitions across active, inactive, and background states while respecting Safe Areas across iPhone notches and iPad stages.',
          whyImportant: 'Running un-bounded sockets or animations when `ScenePhase == .background` triggers iOS `0x8badf00d` background termination crashes and drains battery!',
          realWorldUse: 'Blurring banking previews in Recents (`inactive`), flushing logs on background, and iPad split windows.',
          explanation: [
            'Modern iOS supports multi-window iPad apps via `UIScene` / `SceneDelegate` (and SwiftUI `scenePhase`: `.active` -> `.inactive` -> `.background`).',
            'When entering `.inactive` (incoming call, App Switcher), pause games/sensitive banking overlays; when entering `.background`, flush lightweight telemetry via `beginBackgroundTask` + release heavy buffers cleanly.'
          ],
          howItWorks: 'UIKit dispatches scene transitions asynchronously per window instance, notifying foreground focus, interruption, and suspension windows.',
          syntax: `.onChange(of: scenePhase) { _, phase in if phase == .background { saveDrafts() } }`,
          keyRules: ['Respect `safeAreaLayoutGuide` / SwiftUI Safe Areas around Dynamic Island & bottom gesture bars.', 'End every `UIApplication.shared.beginBackgroundTask` handle cleanly before iOS kills the process!'],
          commonMistakes: ['Putting scene-specific window code inside `AppDelegate.didFinishLaunching` breaks iPad multi-window support!', 'Forgetting `endBackgroundTask` triggers fatal `0x8badf00d` ("ate bad food") watchdog kills!'],
          terminology: [
            { term: '0x8badf00d', definition: 'iOS watchdog crash hex ("ate bad food") triggered when main thread or background task fails to complete within OS timeout.' },
            { term: 'ScenePhase.inactive', definition: 'Transitional visible state triggered by notification center pull-down, FaceID prompt, or App Switcher.' }
          ],
          code: `func sceneAction(_ phase: String) -> String {\n  switch phase {\n  case "active": return "RESUME_UI_AND_SOCKETS"\n  case "inactive": return "BLUR_SENSITIVE_PREVIEW"\n  default: return "FLUSH_AND_PAUSE"\n  }\n}\nprint(sceneAction("inactive"))\nprint(sceneAction("background"))`,
          expectedOutput: 'BLUR_SENSITIVE_PREVIEW\nFLUSH_AND_PAUSE',
          lineByLine: [{ line: 'case "inactive":', explanation: 'Hides sensitive balances cleanly while visible in the iOS App Switcher.' }],
          exercise: {
            title: 'iOS ScenePhase Handler',
            question: 'Write Swift `onSceneChange(_ phase: String) -> String` returning `"PLAY"` for `"active"`, `"PAUSE"` for `"inactive"`, `"SAVE"` for `"background"`.',
            requirements: ['Map all 3 standard iOS `ScenePhase` states cleanly'],
            starterCode: `func onSceneChange(_ phase: String) -> String {\n  return ""\n}\nprint(onSceneChange("active"), onSceneChange("inactive"), onSceneChange("background"))`,
            hint: 'Use a `switch phase` cleanly.',
            testCases: [{ input: '', expectedOutput: 'PLAY PAUSE SAVE' }],
            solutionCode: `func onSceneChange(_ phase: String) -> String {\n  switch phase {\n  case "active": return "PLAY"\n  case "inactive": return "PAUSE"\n  default: return "SAVE"\n  }\n}\nprint(onSceneChange("active"), onSceneChange("inactive"), onSceneChange("background"))`,
            solutionExplanation: 'Aligns state flushing and interruption pauses cleanly with iOS scene states.'
          },
          mcqs: [
            { q: 'What causes the infamous iOS crash code `0x8badf00d` ("ate bad food")?', opts: ['No Wi-Fi', 'Blocking the Main Thread / launch / `beginBackgroundTask` beyond iOS’s strict watchdog timeout!', 'Missing PNG', 'Invalid JSON'], ans: 1, exp: 'Never synchronously wait on network/disk inside `didFinishLaunching` or background handlers.' },
            { q: 'Why differentiate `.inactive` from `.background` in iOS lifecycles?', opts: ['No difference', 'Control Center pull-down & incoming FaceID dialogs enter `.inactive` (still visible!)—use `.inactive` to blur banking numbers cleanly!', '`.background` stays focused', '`.inactive` quits app'], ans: 1, exp: 'Great security + UX polish in iOS Recents previews.' },
            { q: 'UIKit layout anchor ensuring labels & buttons stay safely below Dynamic Island and above the home swipe indicator?', opts: ['`view.bounds`', '`view.safeAreaLayoutGuide`!', '`UIScreen.main.bounds`', '`CGRect.zero`'], ans: 1, exp: 'Adapts across iPhone SE, Dynamic Island, and iPad split views seamlessly.' },
            { q: 'Why did iOS 13 split `AppDelegate` into `AppDelegate` + `SceneDelegate`?', opts: ['Shorter Swift', 'Supports multiple simultaneous UI windows cleanly on iPadOS!', 'Replaces ARC', 'Drops CoreData'], ans: 1, exp: 'Process-level setup lives in `AppDelegate`; window UI lives per `UIScene`.' },
            { q: 'Required cleanup call after invoking `let id = UIApplication.shared.beginBackgroundTask { ... }`?', opts: ['None', '`UIApplication.shared.endBackgroundTask(id)` right when async save completes (and inside expiration closure)!', 'Call `exit(0)`', 'Delete `Keychain`'], ans: 1, exp: 'Failure to call `endBackgroundTask` gets the app killed by Watchdog.' }
          ]
        },
        {
          id: 'ios-arc-memory-weak-self',
          title: 'ARC Memory Management, Retain Cycles (`[weak self]`) & Actors',
          chapterTitle: 'Chapter 1: iOS Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Automatic Reference Counting (ARC) deterministic deinit', 'Strong vs weak vs unowned references', 'Escaping closure & delegate retain cycles', 'MainActor UI thread isolation'],
          shortSummary: 'Eliminate invisible iOS ViewController & ViewModel retain cycles cleanly using `[weak self]`, `weak var delegate`, and compiler-checked `@MainActor` isolation.',
          whyImportant: 'Unlike tracing garbage collectors, Swift **ARC** leaks memory permanently whenever two objects (like a `ViewController` and a stored escaping closure) hold strong references to each other!',
          realWorldUse: 'Delegate protocols, network completion callbacks, timers, and Swift Concurrency actors.',
          explanation: [
            'Mark delegates `weak var delegate: SomeDelegate?` (requiring `AnyObject` class constraint) and capture `[weak self]` inside escaping closures owned by `self` (like `Timer` or stored async callbacks).',
            'Use **`@MainActor`** on UI-bound ViewModels/presenters (Swift 6 strict concurrency enforces main-thread UI mutations at **compile time** rather than crashing at runtime!).'
          ],
          howItWorks: 'ARC compiles deterministic `retain` / `release` calls calling `deinit` immediately the instant strong reference count hits `0`.',
          syntax: `weak var delegate: CheckoutDelegate?\nonDone = { [weak self] in guard let self else { return }; self.refresh() }`,
          keyRules: ['Mark delegate references `weak` and avoid strong reference cycles in stored closures via `[weak self]`.', 'Annotate UI-driving ViewModels with `@MainActor` instead of manual `DispatchQueue.main.async` scattering.'],
          commonMistakes: ['Using `[unowned self]` inside async network callbacks that might finish AFTER user closed the screen causes instant crashes (`Attempted to read an unowned reference`)!', 'Using `NotificationCenter` observers or `Timer.scheduledTimer` storing strong `self` without invalidation leaks ViewControllers forever!'],
          terminology: [
            { term: 'Retain Cycle', definition: 'Closed loop of strong references keeping ARC reference counts >= 1 permanently so `deinit` never fires.' },
            { term: '@MainActor', definition: 'Swift concurrency global actor guaranteeing annotated class methods/properties update strictly on the iOS main UI thread.' }
          ],
          code: `func captureChoice(asyncOutlivesOwner: Bool) -> String {\n  return asyncOutlivesOwner ? "[weak self]" : "no_cycle_or_unowned"\n}\nprint(captureChoice(asyncOutlivesOwner: true))\nprint(captureChoice(asyncOutlivesOwner: false))`,
          expectedOutput: '[weak self]\nno_cycle_or_unowned',
          lineByLine: [{ line: 'asyncOutlivesOwner ? "[weak self]"', explanation: 'Safely becomes `nil` instead of crashing if the user already popped the screen.' }],
          exercise: {
            title: 'ARC Leak & Actor Audit',
            question: 'Return `"RETAIN_CYCLE_LEAK"` if `hasStrongDelegate || escapingCapturesStrongSelf`, else `"ARC_CLEAN"` in Swift.',
            requirements: ['Catch both classic iOS strong delegate and escaping closure leaks cleanly'],
            starterCode: `func arcCheck(hasStrongDelegate: Bool, escapingCapturesStrongSelf: Bool) -> String {\n  return ""\n}\nprint(arcCheck(hasStrongDelegate: true, escapingCapturesStrongSelf: false), arcCheck(hasStrongDelegate: false, escapingCapturesStrongSelf: false))`,
            hint: 'Return `"RETAIN_CYCLE_LEAK"` if either boolean is true.',
            testCases: [{ input: '', expectedOutput: 'RETAIN_CYCLE_LEAK ARC_CLEAN' }],
            solutionCode: `func arcCheck(hasStrongDelegate: Bool, escapingCapturesStrongSelf: Bool) -> String {\n  return (hasStrongDelegate || escapingCapturesStrongSelf) ? "RETAIN_CYCLE_LEAK" : "ARC_CLEAN"\n}\nprint(arcCheck(hasStrongDelegate: true, escapingCapturesStrongSelf: false), arcCheck(hasStrongDelegate: false, escapingCapturesStrongSelf: false))`,
            solutionExplanation: 'Guarantees `deinit` runs promptly when screens dismiss.'
          },
          mcqs: [
            { q: 'Why prefer `[weak self]` instead of `[unowned self]` inside an async API callback updating UI?', opts: ['Shorter word', 'If user navigates back before the API finishes, `[weak self]` safely skips (`nil`) whereas `[unowned self]` **crashes immediately**!', 'Faster ARC', 'Blocks SwiftUI'], ans: 1, exp: 'Reserve `unowned` strictly for proven same-or-longer lifetime invariants.' },
            { q: 'Why declare protocol delegates as `weak var delegate: MyDelegate?` (and require `: AnyObject`)?', opts: ['No reason', 'Prevents the child view/controller from strongly retaining its parent `ViewController` in an immortal retain cycle!', 'Supports `struct` delegates', 'Faster network'], ans: 1, exp: 'Standard iOS delegation rule (`protocol MyDelegate: AnyObject`).' },
            { q: 'How verify in ~5 seconds inside Xcode that dismissing `DetailViewController` didn’t leak memory?', opts: ['Add `print("deinit")` inside `deinit {}` and inspect Xcode **Memory Graph Debugger**!', 'Clear DerivedData', 'Restart Simulator', 'Switch Dark Mode'], ans: 0, exp: 'If `deinit` doesn’t print on pop, inspect Memory Graph cycles immediately!' },
            { q: 'Why replace scattered `DispatchQueue.main.async { self.title = ... }` calls with `@MainActor` on ViewModels?', opts: ['Larger binary', 'Swift compiler enforces main-thread UI safety statically at compile time instead of crashing at runtime!', 'Disables `async/await`', 'Required by UIKit only'], ans: 1, exp: 'Zero Main Thread Checker crashes cleanly in Swift 6.' },
            { q: 'Notice in `Task { await load() }` created inside a `Button` action—why does `self` NOT usually permanently leak after completion?', opts: ['Tasks run synchronously', 'Short-lived `Task` releases captured references as soon as `load()` finishes or cancels cleanly (unlike long-lived timers/stored closures)!', 'Tasks ignore ARC', 'No `self` allowed'], ans: 1, exp: 'Still cancel long-running `Task` handles cleanly in `deinit` / `.task`!' }
          ]
        },
        {
          id: 'ios-codable-networking',
          title: 'URLSession async/await, Codable & Resilient API Clients',
          chapterTitle: 'Chapter 1: iOS Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['URLSession.shared.data(from:) async/await', 'Codable + CodingKeys camelCase conversion', 'Validating HTTPURLResponse.statusCode (200..299)', 'Cancellation & timeoutIntervalForRequest'],
          shortSummary: 'Build rock-solid iOS REST clients cleanly with `URLSession` async/await, explicit `HTTPURLResponse` status checks, `JSONDecoder` `.convertFromSnakeCase`, and typed `Codable` DTOs.',
          whyImportant: '`URLSession.data(from:)` does NOT throw on HTTP 404 or 500 responses—failing to inspect `(response as? HTTPURLResponse)?.statusCode` tries decoding HTML error pages as JSON!',
          realWorldUse: 'Every REST networking layer feeding UIKit and SwiftUI screens cleanly.',
          explanation: [
            'Check `guard let http = res as? HTTPURLResponse, (200..<300).contains(http.statusCode)` BEFORE calling `JSONDecoder().decode(...)`, and prefer immutable `struct DTO: Decodable, Sendable`!',
            'Use `decoder.keyDecodingStrategy = .convertFromSnakeCase` (or explicit `CodingKeys`) rather than matching backend snake_case property names (`user_id`) straight onto Swift structs.'
          ],
          howItWorks: '`URLSession` executes socket I/O off the main thread asynchronously and checks HTTP headers/status before `JSONDecoder` maps UTF-8 bytes into value structs.',
          syntax: `let (data, res) = try await URLSession.shared.data(for: req)\nguard let http = res as? HTTPURLResponse, (200..<300).contains(http.statusCode) else { throw ApiError.http }`,
          keyRules: ['Verify `HTTPURLResponse.statusCode` is `200..<300` BEFORE calling `JSONDecoder.decode`.', 'Attach `Sendable` onto DTO structs and set strict `timeoutInterval` limits on `URLRequest`.'],
          commonMistakes: ['Attempting to parse JSON cleanly without checking `statusCode` turns server 502 HTML errors into confusing JSON parsing bugs!', 'Mutating `DateFormatter()` across concurrent background decoding tasks instead of `JSONDecoder.dateDecodingStrategy = .iso8601`.'],
          terminology: [
            { term: 'HTTPURLResponse Gate', definition: 'Mandatory cast inspecting HTTP `statusCode` because `URLSession` only throws automatically on transport/DNS errors, not 4xx/5xx.' },
            { term: 'CodingKeys', definition: 'Swift enum mapping JSON snake_case payload keys cleanly onto idiomatic camelCase Swift struct properties.' }
          ],
          code: `func evaluateHttpStatus(_ code: Int) -> String {\n  if (200..<300).contains(code) { return "DECODE_JSON" }\n  if code == 401 { return "REFRESH_TOKEN" }\n  return "THROW_HTTP_\\(code)"\n}\nprint(evaluateHttpStatus(200))\nprint(evaluateHttpStatus(503))`,
          expectedOutput: 'DECODE_JSON\nTHROW_HTTP_503',
          lineByLine: [{ line: '(200..<300).contains(code)', explanation: 'Guards JSON decoding strictly behind 2xx HTTP responses.' }],
          exercise: {
            title: 'Swift URLSession Status & Cancel Router',
            question: 'Write Swift `apiOutcome(isCancel: Bool, status: Int) -> String` returning `"CANCELLED"` if `isCancel`, `"OK"` if `200..<300`, else `"ERR_\\(status)"`.',
            requirements: ['Handle `URLError.cancelled` gracefully before checking status cleanly'],
            starterCode: `func apiOutcome(isCancel: Bool, status: Int) -> String {\n  return ""\n}\nprint(apiOutcome(isCancel: true, status: 0), apiOutcome(isCancel: false, status: 404))`,
            hint: 'Check `isCancel`, then `(200..<300).contains(status)`.',
            testCases: [{ input: '', expectedOutput: 'CANCELLED ERR_404' }],
            solutionCode: `func apiOutcome(isCancel: Bool, status: Int) -> String {\n  if isCancel { return "CANCELLED" }\n  return (200..<300).contains(status) ? "OK" : "ERR_\\(status)"\n}\nprint(apiOutcome(isCancel: true, status: 0), apiOutcome(isCancel: false, status: 404))`,
            solutionExplanation: 'Prevents showing transient errors when SwiftUI `.task` cancels on Back navigation.'
          },
          mcqs: [
            { q: 'Does `try await URLSession.shared.data(from: url)` throw an error automatically when your backend returns `HTTP 404` or `500`?', opts: ['Yes', 'No! It returns successfully with the error body—always validate `HTTPURLResponse.statusCode` in `200..<300` first!', 'Only 500 throws', 'Only on physical iPhone'], ans: 1, exp: 'Cast `(response as? HTTPURLResponse)` cleanly before decoding JSON.' },
            { q: 'Clean Swift `JSONDecoder` setting mapping JSON `"created_at"` cleanly onto Swift `var createdAt` without custom `CodingKeys`?', opts: ['`.none`', '`.keyDecodingStrategy = .convertFromSnakeCase`!', '`.iso8601`', '`.useDefaultKeys`'], ans: 1, exp: 'Keeps DTO structs clean and idiomatic.' },
            { q: 'Why configure `JSONDecoder().dateDecodingStrategy = .iso8601` instead of creating un-cached `DateFormatter`s per cell?', opts: ['Better font', '`DateFormatter` allocation is expensive AND unsafe across shared mutable background writes—`.iso8601` handles standard API timestamps cleanly!', 'Skips Swift types', 'Required for Keychain'], ans: 1, exp: 'Safe, concise, and fast.' },
            { q: 'Why mark decoded API models `struct TrackDTO: Decodable, Sendable` cleanly?', opts: ['Smaller IPA', 'Allows safely passing parsed results from background networking actors onto `@MainActor` UI threads under Swift 6!', 'Enables UIKit auto', 'Needed for Storyboards'], ans: 1, exp: 'Immutable `Sendable` structs compile cleanly without data races.' },
            { q: 'What happens if a user navigates back while SwiftUI `.task { await vm.load() }` runs a `URLSession` request?', opts: ['Continues blindly', 'SwiftUI automatically cancels the `Task`, causing `URLSession` to throw `CancellationError` / `URLError(.cancelled)`!', 'App crashes', 'Locks UI'], ans: 1, exp: 'Ignore cancellation errors gracefully cleanly without flashing error alerts!' }
          ]
        },
        {
          id: 'ios-mvvm-combine',
          title: 'MVVM Architecture, Observation (`@Observable`) & Combine Pipelines',
          chapterTitle: 'Chapter 1: iOS Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['@Observable (iOS 17+) vs ObservableObject + Combine @Published', 'Debounce search streams cleanly', 'Protocol-oriented Repository mocking for XCTest', 'Keeping ViewModels UIKit/SwiftUI agnostic'],
          shortSummary: 'Architect clean testable iOS ViewModels using `@Observable` (`@MainActor`), Combine `debounce`/`removeDuplicates` pipelines, and protocol-injected Repositories.',
          whyImportant: 'Tightly coupling `URLSession.shared` directly inside `ViewModel` makes XCTest unit specs slow and flaky on CI; protocol injection + `@Observable` makes screens fast and clean.',
          realWorldUse: 'Reactive typeahead search, loading/error ViewModel states, and swappable test mocks.',
          explanation: [
            'Modern iOS 17+ **`@Observable`** tracks strictly accessed properties automatically (zero `@Published` boilerplate and fewer redundant View redraws!), while Combine (`debounce`, `removeDuplicates`) or Swift AsyncAlgorithms (`debounce`) stays ideal for throttling typeahead queries.',
            'Keep `ViewModel`s completely free of `UIImage`/`SwiftUI.Color` types cleanly inside pure testable Swift classes importing ONLY `Foundation` / `Observation`!'
          ],
          howItWorks: '`@Observable` instruments getter/setter property hooks via Swift Macros so SwiftUI views re-evaluate strictly when read properties mutate.',
          syntax: `@Observable @MainActor final class TracksVM { var state: LoadState = .loading; private let repo: TrackRepo }`,
          keyRules: ['Keep `ViewModel`s decoupled from concrete `URLSession`/SwiftData engines via repository protocols.', 'Store Combine `AnyCancellable`s cleanly inside `private var cancellables = Set<AnyCancellable>()` (or migrate seamlessly to `async/await`!).'],
          commonMistakes: ['Dropping `AnyCancellable` return value from `.sink { ... }` cancels the subscription immediately on that exact line!', 'Using Combine `.debounce` directly without `.receive(on: DispatchQueue.main)` updates UI from background RunLoop threads!'],
          terminology: [
            { term: '@Observable Macro', definition: 'iOS 17+ Swift macro generating granular property-level dependency tracking without `ObservableObject` wrapper noise.' },
            { term: 'AnyCancellable Trap', definition: 'Failing to store Combine subscription tokens causes pipelines to tear down instantaneously before emitting anything.' }
          ],
          code: `protocol Repo { func trackCount() -> Int }\nstruct MockRepo: Repo { func trackCount() -> Int { 29 } }\nfinal class MobileVM {\n  let repo: Repo\n  init(repo: Repo) { self.repo = repo }\n  func loadLabel() -> String { "Loaded \\(repo.trackCount()) tracks" }\n}\nprint(MobileVM(repo: MockRepo()).loadLabel())`,
          expectedOutput: 'Loaded 29 tracks',
          lineByLine: [{ line: 'init(repo: Repo)', explanation: 'Enables swapping instant deterministic mock repositories inside `XCTest`!' }],
          exercise: {
            title: 'Combine Search Debounce State Evaluator',
            question: 'Write Swift `shouldSearch(prev: String, cur: String, minChars: Int) -> Bool` returning `true` only if trimmed `cur != prev && cur.count >= minChars`.',
            requirements: ['Deduplicate identical search queries and guard minimum length cleanly'],
            starterCode: `func shouldSearch(prev: String, cur: String, minChars: Int) -> Bool {\n  return false\n}\nprint(shouldSearch(prev: "swift", cur: "swift", minChars: 2), shouldSearch(prev: "sw", cur: "swift", minChars: 2))`,
            hint: 'Return `cur != prev && cur.count >= minChars`.',
            testCases: [{ input: '', expectedOutput: 'false true' }],
            solutionCode: `func shouldSearch(prev: String, cur: String, minChars: Int) -> Bool {\n  return cur != prev && cur.count >= minChars\n}\nprint(shouldSearch(prev: "swift", cur: "swift", minChars: 2), shouldSearch(prev: "sw", cur: "swift", minChars: 2))`,
            solutionExplanation: 'Mirrors `.removeDuplicates().filter { $0.count >= 2 }` throttling noisy API lookups.'
          },
          mcqs: [
            { q: 'Why does writing `publisher.debounce(...).sink { updateUI() }` WITHOUT storing the return token fail silently?', opts: ['Needs `URLSession`', 'Combine cancels the pipeline immediately the instant the returned `AnyCancellable` goes out of scope!', 'Only works in UIKit', 'Breaks ARC'], ans: 1, exp: 'Store cleanly in `Set<AnyCancellable>` (`.store(in: &cancellables)`).' },
            { q: 'Key performance & ergonomics advantage of iOS 17+ `@Observable` over `ObservableObject` + `@Published`?', opts: ['Works on Android', 'Tracks ONLY properties actually read inside a View’s `body` cleanly, eliminating needless sibling redraws!', 'Replaces Swift', 'Skips memory checks'], ans: 1, exp: 'Cleaner syntax AND finer-grained redraw performance.' },
            { q: 'Why forget `.receive(on: DispatchQueue.main)` on a Combine `URLSession` -> `.sink` pipeline causes runtime purple Xcode warnings?', opts: ['No internet', '`URLSession` publishes responses on background queues—UI updates MUST hop back onto `DispatchQueue.main`!', 'Combine is synchronous', 'Invalid JSON'], ans: 1, exp: 'Or use `@MainActor` async/await `Task` cleanly!' },
            { q: 'Single best way to write fast millisecond `XCTestCase` ViewModel tests without real server calls?', opts: ['Test against production DB', 'Inject a `protocol TrackServiceProtocol` accepting fast mock stubs in tests!', 'Disable UIKit', 'Add `sleep(3)`'], ans: 1, exp: 'Protocol-Oriented Programming makes Apple platforms trivial to unit test.' },
            { q: 'What happens to a Combine `Future` vs an `async/await` function if you don’t store/await it cleanly?', opts: ['Identical', 'Combine `Future` runs **eagerly** upon creation, whereas `async` tasks compose cleanly with cancellation!', '`Future` loops forever', '`async` ignores types'], ans: 1, exp: 'Use Swift `async/await` + `Task` cleanly for single-shot API fetches.' }
          ]
        },
        {
          id: 'ios-uikit-autolayout-diffable',
          title: 'UIKit Essentials, Auto Layout & DiffableDataSource',
          chapterTitle: 'Chapter 1: iOS Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['translatesAutoresizingMaskIntoConstraints = false', 'UICollectionView CompositionalLayout + DiffableDataSource', 'UIHostingController embedding SwiftUI inside UIKit', 'Avoid reloadData() index-out-of-bounds crashes'],
          shortSummary: 'Build rock-solid UIKit screens with programmatic Auto Layout (`NSLayoutConstraint`), crash-free `UITableViewDiffableDataSource`, and `UIHostingController` SwiftUI bridges.',
          whyImportant: 'Many real-world iOS jobs maintain UIKit `UINavigationController` / `UICollectionView` shells housing SwiftUI cells via `UIHostingController` / `UIHostingConfiguration`!',
          realWorldUse: 'Enterprise iOS apps, high-speed custom collection layouts, and incremental SwiftUI adoption.',
          explanation: [
            'Always set `translatesAutoresizingMaskIntoConstraints = false` BEFORE activating `NSLayoutConstraint.activate([...])` on programmatic UIKit views cleanly!',
            'Replace error-prone manual `numberOfRows` + `reloadData()` calls with **`UICollectionViewDiffableDataSource`**, which computes smooth animated snapshots without index-mismatch crashes!'
          ],
          howItWorks: 'Cassowary constraint solver resolves linear Auto Layout anchors (`topAnchor`, `leadingAnchor`) while DiffableDataSource diffs Hashable item IDs cleanly.',
          syntax: `childView.translatesAutoresizingMaskIntoConstraints = false\nNSLayoutConstraint.activate([...])`,
          keyRules: ['Set `translatesAutoresizingMaskIntoConstraints = false` before activating constraints.', 'Use `UIHostingConfiguration` cleanly to render SwiftUI right inside UIKit `UICollectionViewCell`s!'],
          commonMistakes: ['Forgetting `translatesAutoresizingMaskIntoConstraints = false` creates un-satisfiable conflicting autoresizing constraints silently breaking layouts!', 'Storing full mutable heavy objects instead of lightweight `UUID`/`String` IDs inside `NSDiffableDataSourceSnapshot`!'],
          terminology: [
            { term: 'DiffableDataSource', definition: 'Type-safe Hashable snapshot table/collection data source eliminating `IndexOutOfRange` animation crashes.' },
            { term: 'UIHostingConfiguration', definition: 'iOS 16+ lightweight wrapper embedding declarative SwiftUI views natively inside UIKit table/collection cells.' }
          ],
          code: `func autoLayoutValid(disabledAutoresizing: Bool, activeCount: Int) -> String {\n  if !disabledAutoresizing { return "CONFLICTING_AUTORESIZE_MASK" }\n  return activeCount >= 2 ? "AUTOLAYOUT_READY" : "UNDERCONSTRAINED"\n}\nprint(autoLayoutValid(disabledAutoresizing: true, activeCount: 4))`,
          expectedOutput: 'AUTOLAYOUT_READY',
          lineByLine: [{ line: '!disabledAutoresizing', explanation: 'Catches forgotten `translatesAutoresizingMaskIntoConstraints = false` bugs.' }],
          exercise: {
            title: 'DiffableDataSource Snapshot Validator',
            question: 'Write Swift `snapshotCheck(ids: [String]) -> String` returning `"DUPLICATE_ID_CRASH"` if IDs repeat else `"SNAPSHOT_VALID"` (`["a","b"]`).',
            requirements: ['Verify `Set(ids).count == ids.count` required by UIKit DiffableDataSource cleanly'],
            starterCode: `func snapshotCheck(ids: [String]) -> String {\n  return ""\n}\nprint(snapshotCheck(ids: ["a", "b"]), snapshotCheck(ids: ["a", "a"]))`,
            hint: 'Compare `Set(ids).count == ids.count`.',
            testCases: [{ input: '', expectedOutput: 'SNAPSHOT_VALID DUPLICATE_ID_CRASH' }],
            solutionCode: `func snapshotCheck(ids: [String]) -> String {\n  return Set(ids).count == ids.count ? "SNAPSHOT_VALID" : "DUPLICATE_ID_CRASH"\n}\nprint(snapshotCheck(ids: ["a", "b"]), snapshotCheck(ids: ["a", "a"]))`,
            solutionExplanation: 'Prevents fatal duplicate identifier exceptions when applying Diffable snapshots.'
          },
          mcqs: [
            { q: 'Classic runtime console flood in programmatic UIKit when forgetting `subview.translatesAutoresizingMaskIntoConstraints = false`?', opts: ['Silent blank', '`"Unable to simultaneously satisfy constraints"` as autoresizing masks clash with custom constraints!', 'Crashes SwiftData', 'Skips Keychain'], ans: 1, exp: 'Turn off autoresizing translation cleanly on every programmatic Auto Layout view.' },
            { q: 'Why does `UIKit` `DiffableDataSource` practically eliminate classic `"Invalid update: invalid number of rows"` table crashes?', opts: ['No indexes', 'Computes inserts/deletes/moves atomically by comparing `Hashable` snapshots automatically!', 'Runs on Metal', 'Disables scroll'], ans: 1, exp: 'Store lightweight unique IDs inside snapshots and look up models by ID during cell configuration.' },
            { q: 'Why embed SwiftUI views cleanly inside `UIHostingConfiguration { MyRowView(...) }` inside existing UIKit `UICollectionView` cells?', opts: ['Avoids Swift', 'Unlocks declarative SwiftUI cells cleanly inside mature UIKit list scrolling + swipe actions!', 'Needs Storyboards', 'Disables ARC'], ans: 1, exp: 'Zero manual `UIViewController` child juggling needed per recycled cell!' },
            { q: 'Which layout anchor swaps Left/Right cleanly automatically for Arabic/Hebrew RTL languages in UIKit?', opts: ['`leftAnchor`', '`leadingAnchor` & `trailingAnchor`!', '`centerXAnchor`', '`frame.origin.x`'], ans: 1, exp: 'Never hardcode `.leftAnchor`/`.rightAnchor` on directional text UI.' },
            { q: 'Where call `super.viewDidLoad()` when overriding `UIViewController.viewDidLoad()`?', opts: ['Never', 'First line inside `viewDidLoad()`!', 'Inside `deinit`', 'Inside `AppDelegate`'], ans: 1, exp: 'Initializes parent controller lifecycle cleanly first.' }
          ]
        }
      ]
    },
    {
      id: 'ios-m2-storage-security',
      title: 'Module 2: Persistence (SwiftData, UserDefaults), Keychain & Security',
      description: 'Master Keychain Services tokens, SwiftData & Core Data persistence, FileManager sandbox rules, Sign in with Apple / OAuth PKCE, and FaceID biometrics.',
      topics: [
        {
          id: 'ios-persistence-swiftdata',
          title: 'UserDefaults, FileManager & SwiftData Persistence',
          chapterTitle: 'Chapter 2: Persistence & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['UserDefaults strictly for tiny flags/settings', 'SwiftData @Model, ModelContainer & @Query', 'FileManager .documentDirectory vs .cachesDirectory', 'Schema migration & background ModelActor'],
          shortSummary: 'Choose the right iOS storage tier cleanly: `UserDefaults` for small settings, **SwiftData** (`@Model` + `ModelContainer`) for structured offline models, and `FileManager` sandbox paths for media.',
          whyImportant: 'Stuffing huge JSON feeds into `UserDefaults` slows app cold boot (since `UserDefaults` loads into memory synchronously!), while leaving caches in `Documents/` fails App Store iCloud backup checks.',
          realWorldUse: 'Offline lessons/notes, local cache directories, user preferences, and relational histories.',
          explanation: [
            '**SwiftData** builds cleanly on top of Core Data’s battle-tested SQLite engine using pure `@Model final class Note` Swift macros—keeping heavy batch inserts off the Main thread via `@ModelActor`!',
            'Keep `UserDefaults.standard` strictly for lightweight flags (`isDark`, `lastTrackSlug`), store re-downloadable downloads in `.cachesDirectory` (`isExcludedFromBackup = true`), and store user-created files in `.documentDirectory`.'
          ],
          howItWorks: '`ModelContainer` manages SQLite schema files & transactions while `@Query` refreshes Views cleanly on store saves.',
          syntax: `@Model final class TrackNote { var id: String; var body: String; init(...) }`,
          keyRules: ['NEVER store JWTs, passwords, or big blobs inside `UserDefaults`.', 'Mark heavy re-downloadable files inside `.cachesDirectory` so iCloud backups remain small and App Review compliant.'],
          commonMistakes: ['Saving sensitive auth tokens in `UserDefaults` (trivially dumped plaintext from device backups/plist!).', 'Running massive 5,000-row imports on `@MainActor` `mainContext` freezes scrolling instead of using a background `@ModelActor`!'],
          terminology: [
            { term: 'SwiftData @Model', definition: 'Swift macro persisting pure Swift classes onto Core Data / SQLite storage with automatic migration support.' },
            { term: '@ModelActor', definition: 'SwiftData background actor running heavy database batches completely off the UI main thread cleanly.' }
          ],
          code: `func pickIosStorage(_ dataKind: String) -> String {\n  switch dataKind {\n  case "authToken", "pin": return "Keychain"\n  case "offlineNotes": return "SwiftData"\n  case "tempVideo": return "CachesDir"\n  default: return "UserDefaults"\n  }\n}\nprint(pickIosStorage("authToken"))\nprint(pickIosStorage("offlineNotes"))`,
          expectedOutput: 'Keychain\nSwiftData',
          lineByLine: [{ line: 'case "authToken", "pin": return "Keychain"', explanation: 'Isolates sensitive credentials away from plaintext `.plist` files.' }],
          exercise: {
            title: 'iOS Storage & Backup Compliance Guard',
            question: 'Write Swift `storageAudit(kind: String) -> String` mapping `"refreshToken"` -> `"Keychain"`, `"downloadedAudio"` -> `"CachesDir"`, `"settings"` -> `"UserDefaults"`.',
            requirements: ['Enforce secure Keychain and Apple iCloud backup compliance cleanly'],
            starterCode: `func storageAudit(kind: String) -> String {\n  return ""\n}\nprint(storageAudit(kind: "refreshToken"), storageAudit(kind: "downloadedAudio"))`,
            hint: 'Use `switch kind` cleanly.',
            testCases: [{ input: '', expectedOutput: 'Keychain CachesDir' }],
            solutionCode: `func storageAudit(kind: String) -> String {\n  switch kind {\n  case "refreshToken": return "Keychain"\n  case "downloadedAudio": return "CachesDir"\n  default: return "UserDefaults"\n  }\n}\nprint(storageAudit(kind: "refreshToken"), storageAudit(kind: "downloadedAudio"))`,
            solutionExplanation: 'Prevents credential exposure in UserDefaults and avoids iCloud backup bloat rejections.'
          },
          mcqs: [
            { q: 'Why NEVER store a user’s OAuth `refreshToken` inside `UserDefaults.standard`?', opts: ['No async support', 'Stored plaintext inside unencrypted plist files easily read via Finder/Xcode/backups—use **iOS Keychain**!', 'Slows SwiftUI', 'Cleared daily'], ans: 1, exp: 'Use Security framework Keychain (`SecItemAdd`/`SecItemCopyMatching`).' },
            { q: 'Why can Apple reject an iOS app that writes 800MB of re-downloadable video files into `FileManager.default.urls(for: .documentDirectory, ...)`?', opts: ['Wrong Swift type', '`Documents/` syncs to users’ limited iCloud backups by default—put re-downloadable caches in `.cachesDirectory`!', 'Only UIKit allowed', 'Needs `WKWebView`'], ans: 1, exp: 'Or flag user files with `NSURLIsExcludedFromBackupKey` cleanly.' },
            { q: 'SwiftData mechanism keeping bulk 10,000-record JSON imports from freezing UI scrolling?', opts: ['Put inside `AppDelegate`', 'Background **`@ModelActor`** executing `ModelContext` work cleanly off `MainActor`!', 'Use `UserDefaults`', 'Disable `@Query`'], ans: 1, exp: 'Separate background writes cleanly from `@MainActor` `mainContext` reads.' },
            { q: 'Why avoid storing large multi-KB dictionaries inside `UserDefaults`?', opts: ['Syntax error', '`UserDefaults` loads the entire plist synchronously into memory at cold launch!', 'Deletes Keychain', 'Requires network'], ans: 1, exp: 'Keep `UserDefaults` strictly small scalar flags.' },
            { q: 'SwiftData property wrapper subscribing views directly to persisted records cleanly?', opts: ['`@StateObject`', '`@Query` (paired with `@Environment(\\.modelContext)`)!', '`@AppStorage`', '`@EnvironmentObject`'], ans: 1, exp: '`@Query` re-renders views automatically when `ModelContext` saves changes.' }
          ]
        },
        {
          id: 'ios-keychain-auth-biometrics',
          title: 'Keychain Services, Sign in with Apple, OAuth PKCE & FaceID (LocalAuthentication)',
          chapterTitle: 'Chapter 2: Persistence & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Keychain kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly', 'ASWebAuthenticationSession PKCE OAuth (zero WebViews!)', 'Mandatory Sign in with Apple rule', 'LAContext FaceID/TouchID + Keychain ACL'],
          shortSummary: 'Store auth secrets safely in hardware-backed **Keychain Services**, implement PKCE via `ASWebAuthenticationSession` + **Sign in with Apple**, and pair **FaceID** cleanly.',
          whyImportant: 'Using `WKWebView` for third-party OAuth violates Google policies & leaks credentials—while offering Google Login without **Sign in with Apple** triggers instant App Store rejection!',
          realWorldUse: 'Login flows, banking FaceID confirmation, and cross-session Keychain auth tokens.',
          explanation: [
            'Remember Keychain quirk: iOS Keychain items **SURVIVE app uninstall/reinstall**! Clear stale Keychain credentials cleanly on fresh install using a tiny `UserDefaults` `"hasLaunchedBefore"` check so users reinstalling clean don’t silently log back into old accounts unexpectedly.',
            'Launch OAuth safely with **`ASWebAuthenticationSession`** + PKCE (never `WKWebView`!), include **Sign in with Apple** (`ASAuthorizationAppleIDButton`) if offering any social login, and gate FaceID with `LAContext` (`canEvaluatePolicy` + handle `.biometryLockout` fallback cleanly).'
          ],
          howItWorks: '`SecItemAdd` writes encrypted credentials into Secure Enclave-protected storage while `ASWebAuthenticationSession` opens isolated system Safari sheets.',
          syntax: `let ctx = LAContext()\nif ctx.canEvaluatePolicy(.deviceOwnerAuthentication, error: &err) { ... }`,
          keyRules: ['Set `kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly` on background-needed auth tokens.', 'Clear old Keychain entries on clean first launch if `UserDefaults` shows app was reinstalled!'],
          commonMistakes: ['Assuming uninstalling the iOS app wipes `Keychain`—it DOESN’T! Stale Keychain tokens remain after delete+reinstall!', 'Using `WKWebView` for Google OAuth (blocked cleanly by Google & RFC 8252)!'],
          terminology: [
            { term: 'ASWebAuthenticationSession', definition: 'Official isolated Safari authentication sheet supporting universal callback schemes & password autofill safely.' },
            { term: 'Keychain Uninstall Persistence', definition: 'iOS OS quirk preserving app Keychain secrets across uninstalls unless explicitly cleared on fresh launch.' }
          ],
          code: `func iosSocialLoginCheck(hasGoogle: Bool, hasApple: Bool, usesWebView: Bool) -> String {\n  if usesWebView { return "OAUTH_WEBVIEW_REJECTED" }\n  if hasGoogle && !hasApple { return "MISSING_SIGN_IN_WITH_APPLE" }\n  return "APP_REVIEW_COMPLIANT"\n}\nprint(iosSocialLoginCheck(hasGoogle: true, hasApple: false, usesWebView: false))\nprint(iosSocialLoginCheck(hasGoogle: true, hasApple: true, usesWebView: false))`,
          expectedOutput: 'MISSING_SIGN_IN_WITH_APPLE\nAPP_REVIEW_COMPLIANT',
          lineByLine: [{ line: 'hasGoogle && !hasApple', explanation: 'Enforces Apple Guideline 4.8 Sign in with Apple parity rule.' }],
          exercise: {
            title: 'Fresh-Reinstall Keychain Hygiene Checker',
            question: 'Write Swift `onBootKeychain(launchedBefore: Bool, hasStaleKeychainToken: Bool) -> String` returning `"CLEAR_STALE_TOKEN"` if `!launchedBefore && hasStaleKeychainToken` else `"KEEP_OR_LOGIN"`.',
            requirements: ['Detect leftover Keychain tokens after app uninstall/reinstall cleanly'],
            starterCode: `func onBootKeychain(launchedBefore: Bool, hasStaleToken: Bool) -> String {\n  return ""\n}\nprint(onBootKeychain(launchedBefore: false, hasStaleToken: true), onBootKeychain(launchedBefore: true, hasStaleToken: true))`,
            hint: 'Check `!launchedBefore && hasStaleToken`.',
            testCases: [{ input: '', expectedOutput: 'CLEAR_STALE_TOKEN KEEP_OR_LOGIN' }],
            solutionCode: `func onBootKeychain(launchedBefore: Bool, hasStaleToken: Bool) -> String {\n  return (!launchedBefore && hasStaleToken) ? "CLEAR_STALE_TOKEN" : "KEEP_OR_LOGIN"\n}\nprint(onBootKeychain(launchedBefore: false, hasStaleToken: true), onBootKeychain(launchedBefore: true, hasStaleToken: true))`,
            solutionExplanation: 'Prevents unexpected zombie logins after uninstalling & reinstalling the iOS app.'
          },
          mcqs: [
            { q: 'Surprising iOS OS quirk when a user deletes your app and reinstalls it fresh from App Store?', opts: ['Documents stay', 'Items saved in **iOS Keychain** SURVIVE app deletion unless cleared on first boot (`UserDefaults` wiped)!', 'UserDefaults stays', 'SwiftData stays'], ans: 1, exp: 'Flag `UserDefaults.bool(forKey: "didBoot")` to wipe stale Keychain items cleanly on fresh install.' },
            { q: 'App Store Guideline 4.8 rejection guarantee when adding "Sign in with Google" to an iOS app?', opts: ['No issue', 'Omitting **"Sign in with Apple"** alongside third-party social login triggers instant App Store rejection!', 'Using SwiftUI', 'Disabling FaceID'], ans: 1, exp: 'Always include Sign in with Apple symmetrically!' },
            { q: 'Secure iOS API launching OAuth logins safely (instead of banned `WKWebView`)?', opts: ['`UIAlertController`', '`ASWebAuthenticationSession`!', '`URLSession` raw', '`SFSafariViewController` only'], ans: 1, exp: 'Handles callback redirect URLs seamlessly & securely.' },
            { q: 'Correct `LocalAuthentication` policy allowing seamless Passcode fallback automatically when FaceID fails/locks out?', opts: ['`.deviceOwnerAuthenticationWithBiometrics`', '`.deviceOwnerAuthentication`!', '`.biometryCurrentSet`', '`.none`'], ans: 1, exp: '`.deviceOwnerAuthentication` handles FaceID/TouchID -> iPhone Passcode cleanly.' },
            { q: 'Recommended Keychain `kSecAttrAccessible` level when a token needs background refresh wakeup after boot AND should never migrate unencrypted across iCloud restores?', opts: ['`AfterFirstUnlockThisDeviceOnly`!', '`Always`', '`WhenPasscodeSetThisDeviceOnly`', '`InMemoryOnly`'], ans: 0, exp: 'Secure balance supporting silent background pushes without leaving tokens unlocked prior to first unlock.' }
          ]
        },
        {
          id: 'ios-deep-links-notifications',
          title: 'Universal Links (AASA), Push Notifications (APNs) & Foreground Handling',
          chapterTitle: 'Chapter 2: Persistence & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Universal Links (.well-known/apple-app-site-association)', 'UNUserNotificationCenter permission & UNUserNotificationCenterDelegate', 'Displaying banners while app is foregrounded', 'Silent APNs content-available & rich image UNNotificationServiceExtension'],
          shortSummary: 'Wire HTTPS **Universal Links** seamlessly into iOS scenes, configure **APNs** push permissions and `willPresent` foreground banners, and safeguard notification routing.',
          whyImportant: 'By default on iOS, incoming Push Notifications are completely SILENT/hidden while the user has the app open unless `UNUserNotificationCenterDelegate.willPresent` explicitly returns `[.banner, .sound]`!',
          realWorldUse: 'HTTPS link handoffs (`codepulse.dev/tracks/swift`), order alerts, and rich push notifications.',
          explanation: [
            'Host JSON `/.well-known/apple-app-site-association` over strict HTTPS with ZERO redirects and declare `applinks:codepulse.dev` in Xcode **Associated Domains** entitlements cleanly.',
            'Assign `UNUserNotificationCenter.current().delegate = ...` cleanly BEFORE returning from `didFinishLaunching`, implementing BOTH `willPresent` (foreground banners) and `didReceive` (tap navigation).'
          ],
          howItWorks: 'Apple CDN caches domain AASA manifests on install/update while APNs maintains persistent encrypted TLS connections to devices cleanly.',
          syntax: `completionHandler([.banner, .sound, .badge]) // Inside userNotificationCenter(_:willPresent:)`,
          keyRules: ['Register `UNUserNotificationCenter.current().delegate` before app launch completes.', 'Serve `apple-app-site-association` with `application/json` directly over HTTPS with zero HTTP 301/302 redirects.'],
          commonMistakes: ['Setting `UNUserNotificationCenter.delegate` inside a late Screen instead of `AppDelegate.didFinishLaunching` misses cold-start notification taps!', 'Putting HTTP redirects onto `/.well-known/apple-app-site-association` fails Apple’s AASA crawler completely!'],
          terminology: [
            { term: 'AASA (Apple App Site Association)', definition: 'Hosted HTTPS JSON manifest verifying TeamID + BundleID ownership for iOS Universal Links.' },
            { term: 'willPresent Delegate', definition: 'Notification Center callback choosing how incoming pushes behave while the app is open in foreground.' }
          ],
          code: `func apnsDelegateOutput(inForeground: Bool) -> [String] {\n  return inForeground ? ["banner", "sound"] : ["osTrayDelivered"]\n}\nprint(apnsDelegateOutput(inForeground: true))`,
          expectedOutput: '["banner", "sound"]',
          lineByLine: [{ line: '["banner", "sound"]', explanation: 'Instructs iOS cleanly to display visible alerts even while user uses the app.' }],
          exercise: {
            title: 'Universal Link Domain & AASA Validator',
            question: 'Write Swift `aasaCheck(httpsNoRedirect: Bool, teamMatches: Bool) -> String` returning `"LINKS_ACTIVE"` only if both true else `"AASA_FAILED"`.',
            requirements: ['Verify strict HTTPS zero-redirect and TeamID match requirements'],
            starterCode: `func aasaCheck(httpsNoRedirect: Bool, teamMatches: Bool) -> String {\n  return ""\n}\nprint(aasaCheck(httpsNoRedirect: true, teamMatches: true), aasaCheck(httpsNoRedirect: false, teamMatches: true))`,
            hint: 'Check both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'LINKS_ACTIVE AASA_FAILED' }],
            solutionCode: `func aasaCheck(httpsNoRedirect: Bool, teamMatches: Bool) -> String {\n  return (httpsNoRedirect && teamMatches) ? "LINKS_ACTIVE" : "AASA_FAILED"\n}\nprint(aasaCheck(httpsNoRedirect: true, teamMatches: true), aasaCheck(httpsNoRedirect: false, teamMatches: true))`,
            solutionExplanation: 'Avoids subtle AASA CDN fetch failures on production domains.'
          },
          mcqs: [
            { q: 'Why do APNs notifications fail to pop visual banners whenever the user already has your iOS app open?', opts: ['APNs broken', 'iOS hides foreground notifications by default unless `willPresent` returns `[.banner, .sound]`!', 'Needs Keychain', 'Requires iPadOS'], ans: 1, exp: 'Explicitly opt in inside `UNUserNotificationCenterDelegate`.' },
            { q: 'Where MUST `UNUserNotificationCenter.current().delegate = self` be assigned so cold-start taps from terminated apps never get dropped?', opts: ['Inside Settings tab', 'Inside `AppDelegate.application(_:didFinishLaunchingWithOptions:)`!', 'Inside SwiftUI `.onAppear`', 'Inside `deinit`'], ans: 1, exp: 'Must attach before initial app launch return.' },
            { q: 'Common server deployment mistake breaking iOS Universal Links (`applinks:example.com`) completely?', opts: ['Valid JSON', 'Returning a HTTP `301` redirect on `/.well-known/apple-app-site-association`!', 'Too fast server', 'Using HTTPS'], ans: 1, exp: 'Serve the AASA file cleanly with HTTP 200 directly without redirects.' },
            { q: 'Notice when iOS users decline `.requestAuthorization([.alert, .sound, .badge])` once — what can code do next time they tap "Enable Alerts"?', opts: ['Pop OS sheet endlessly', 'Open Settings cleanly via `UIApplication.openSettingsURLString`!', 'Force enable via `UserDefaults`', 'Restart app'], ans: 1, exp: 'iOS only shows the OS Push prompt ONCE per install!' },
            { q: 'iOS App Extension allowing modifying APNs payloads cleanly (e.g. downloading rich thumbnail images or decrypting E2EE payloads) before banner display?', opts: ['`WidgetExtension`', '**`UNNotificationServiceExtension`**!', '`AppClip`', '`ShareExtension`'], ans: 1, exp: 'Runs briefly (~30s max) even when main app isn’t running!' }
          ]
        },
        {
          id: 'ios-storekit2-iap',
          title: 'StoreKit 2 In-App Purchases, Subscriptions & Receipt Verification',
          chapterTitle: 'Chapter 2: Persistence & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Modern Swift async StoreKit 2 Product.products & purchase()', 'Cryptographically signed JWS Transaction.updates listener', 'finish() vs skipped entitlement updates', 'Restore Purchases & Apple Guideline 3.1.1'],
          shortSummary: 'Implement clean Swift async/await In-App Subscriptions with **StoreKit 2**, listen continuously to `Transaction.updates`, verify cryptographically signed JWS transactions, and add **Restore Purchases**.',
          whyImportant: 'Forgetting `Transaction.updates` drops Family Sharing, Ask-to-Buy parental approvals, or external App Store subscription renewals—and missing Restore Purchases fails Apple Review!',
          realWorldUse: 'iOS Pro subscriptions, free trials, App Store receipt syncing, and Restore buttons.',
          explanation: [
            '**StoreKit 2** handles App Store JWS signature verification natively right on device (`VerificationResult.verified(tx)`), while `for await result in Transaction.updates` listens throughout the entire app lifetime cleanly!',
            'ALWAYS call `await transaction.finish()` cleanly ONLY AFTER granting entitlement/recording on your backend, AND provide a visible **Restore Purchases** button (`AppStore.sync()`)!'
          ],
          howItWorks: 'StoreKit 2 verifies ECDSA JWS signatures directly against Apple’s App Store certificate chain and delivers pending renewals via `Transaction.updates`.',
          syntax: `for await verification in Transaction.updates { if case .verified(let tx) = verification { await unlock(tx); await tx.finish() } }`,
          keyRules: ['Start listening to `Transaction.updates` at app launch inside a long-lived `Task.detached`.', 'ALWAYS provide a visible **Restore Purchases** control calling `try await AppStore.sync()`.'],
          commonMistakes: ['Calling `await tx.finish()` BEFORE syncing/granting access risks dropping purchases permanently on network hiccups!', 'Accepting `.unverified(tx, err)` transactions without rejecting spoofed jailbreak receipts!'],
          terminology: [
            { term: 'StoreKit 2 JWS Verification', definition: 'Built-in Apple cryptographic verification wrapping every transaction (`verified` vs `unverified`).' },
            { term: 'Transaction.updates', definition: 'App-lifetime `AsyncSequence` emitting renewals, Ask-to-Buy completions, and revocations.' }
          ],
          code: `func evalStoreKit2(verified: Bool, granted: Bool) -> String {\n  guard verified else { return "REJECT_UNVERIFIED_JWS" }\n  return granted ? "CALL_TX_FINISH" : "RETRY_GRANT_BEFORE_FINISH"\n}\nprint(evalStoreKit2(verified: true, granted: true))\nprint(evalStoreKit2(verified: false, granted: false))`,
          expectedOutput: 'CALL_TX_FINISH\nREJECT_UNVERIFIED_JWS',
          lineByLine: [{ line: 'guard verified else', explanation: 'Rejects tampered StoreKit JWS payloads prior to granting access.' }],
          exercise: {
            title: 'StoreKit Entitlements & Restore Audit',
            question: 'Write Swift `iapAudit(hasUpdatesTask: Bool, hasRestoreBtn: Bool, checksCurrentEntitlements: Bool) -> String` returning `"STOREKIT2_READY"` only if all 3 true else `"REVIEW_REJECTION_RISK"`.',
            requirements: ['Verify `Transaction.updates`, Restore Purchases UI, and `Transaction.currentEntitlements`'],
            starterCode: `func iapAudit(hasUpdatesTask: Bool, hasRestoreBtn: Bool, checksCurrentEntitlements: Bool) -> String {\n  return ""\n}\nprint(iapAudit(hasUpdatesTask: true, hasRestoreBtn: true, checksCurrentEntitlements: true), iapAudit(hasUpdatesTask: true, hasRestoreBtn: false, checksCurrentEntitlements: true))`,
            hint: 'Return `"STOREKIT2_READY"` when all 3 booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'STOREKIT2_READY REVIEW_REJECTION_RISK' }],
            solutionCode: `func iapAudit(hasUpdatesTask: Bool, hasRestoreBtn: Bool, checksCurrentEntitlements: Bool) -> String {\n  return (hasUpdatesTask && hasRestoreBtn && checksCurrentEntitlements) ? "STOREKIT2_READY" : "REVIEW_REJECTION_RISK"\n}\nprint(iapAudit(hasUpdatesTask: true, hasRestoreBtn: true, checksCurrentEntitlements: true), iapAudit(hasUpdatesTask: true, hasRestoreBtn: false, checksCurrentEntitlements: true))`,
            solutionExplanation: 'Prevents StoreKit subscription loss and Apple Review Guideline 3.1.1 rejections.'
          },
          mcqs: [
            { q: 'Why start `for await result in Transaction.updates` right at iOS app startup?', opts: ['Faster graphics', 'Catches renewals, Ask-to-Buy parent approvals, and interrupted payments completing outside initial purchase sheet!', 'Avoids `Info.plist`', 'Disables Keychain'], ans: 1, exp: 'Apple explicitly requires app-launch `Transaction.updates` observers.' },
            { q: 'When MUST `await transaction.finish()` be invoked in StoreKit 2?', opts: ['Before payment starts', 'ONLY AFTER verifying the signature and safely persisting/delivering the user’s entitlement!', 'In `deinit`', 'Never'], ans: 1, exp: 'Unfinished transactions redeliver automatically on next boot until safely finished.' },
            { q: 'Missing UI button on any non-consumable / subscription paywall causing immediate App Review rejection?', opts: ['Dark Mode toggle', '**Restore Purchases** button (`try await AppStore.sync()`)!', 'Camera shortcut', 'Export PDF'], ans: 1, exp: 'Required so users switching iPhones recover existing subscriptions reliably.' },
            { q: 'What MUST happen if StoreKit 2 emits `.unverified(tx, error)`?', opts: ['Unlock Pro anyway', 'Do NOT grant entitlement (or investigate tampered client)—only unlock `.verified(tx)`!', 'Crash app', 'Delete Apple ID'], ans: 1, exp: 'Protects against local StoreKit receipt spoofing tweaks.' },
            { q: 'Apple rule for selling digital course unlocks inside an iOS app vs external Stripe links?', opts: ['Stripe allowed everywhere', 'Digital unlocked app features/content consumed in-app must integrate **Apple In-App Purchase (StoreKit)** cleanly under Guideline 3.1.1!', 'Free only', 'Crypto required'], ans: 1, exp: 'Follow current region-specific StoreKit / Reader App rules accurately.' }
          ]
        },
        {
          id: 'ios-privacy-ats-security',
          title: 'iOS Privacy Manifests (`PrivacyInfo.xcprivacy`), ATS & App Security',
          chapterTitle: 'Chapter 2: Persistence & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['PrivacyInfo.xcprivacy Required Reason APIs', 'App Transport Security (ATS) HTTPS enforcement', 'Jailbreak / Certificate Pinning tradeoffs & URLSession delegates', 'Avoiding UserDefaults/Clipboard secret leaks'],
          shortSummary: 'Satisfy mandatory Apple `PrivacyInfo.xcprivacy` Required Reason API disclosures, keep App Transport Security (ATS) strict HTTPS enabled, and harden sensitive data against clipboard/screenshot leaks.',
          whyImportant: 'Since 2024, App Store Connect rejects uploads missing `PrivacyInfo.xcprivacy` reasons whenever your code OR third-party SDKs call `UserDefaults`, file timestamps, or disk space APIs!',
          realWorldUse: 'App Store automated static upload validation, fintech privacy compliance, and secure iOS networking.',
          explanation: [
            'Declare exact approved reasons inside `PrivacyInfo.xcprivacy` (`NSPrivacyAccessedAPICategoryUserDefaults` reason `CA92.1`, file timestamps `C617.1`, etc.) AND include Privacy-Manifest-updated versions of third-party SPM packages!',
            'Keep App Transport Security (`NSAllowsArbitraryLoads`) **disabled/false** so plain HTTP requests fail closed cleanly in production.'
          ],
          howItWorks: 'App Store ingestion scanners inspect compiled Mach-O symbol tables against declared `PrivacyInfo.xcprivacy` entries right on upload!',
          syntax: `// PrivacyInfo.xcprivacy declares Required Reason APIs cleanly (UserDefaults: CA92.1, FileTimestamp: C617.1)`,
          keyRules: ['Verify `PrivacyInfo.xcprivacy` covers all Required Reason APIs used by your target and dependencies.', 'NEVER set `NSAllowsArbitraryLoads = YES` globally in `Info.plist`.'],
          commonMistakes: ['Setting `NSAllowsArbitraryLoads = true` during dev testing and shipping plaintext HTTP vulnerability to App Store!', 'Leaving outdated third-party SDK binaries lacking `PrivacyInfo.xcprivacy` triggers App Store ITMS-91061 warnings/rejections!'],
          terminology: [
            { term: 'Required Reason API', definition: 'iOS APIs (`UserDefaults`, `fileModificationDate`, `systemUptime`) capable of fingerprinting unless disclosed in `PrivacyInfo.xcprivacy`.' },
            { term: 'NSAllowsArbitraryLoads', definition: 'Dangerous `Info.plist` key disabling Apple App Transport Security TLS enforcement globally.' }
          ],
          code: `func iosUploadCompliance(hasPrivacyManifest: Bool, allowsArbitraryHttp: Bool) -> String {\n  if allowsArbitraryHttp { return "ATS_SECURITY_REJECTED" }\n  if !hasPrivacyManifest { return "ITMS_MISSING_PRIVACY_MANIFEST" }\n  return "APPLE_PRIVACY_OK"\n}\nprint(iosUploadCompliance(hasPrivacyManifest: true, allowsArbitraryHttp: false))`,
          expectedOutput: 'APPLE_PRIVACY_OK',
          lineByLine: [{ line: 'if allowsArbitraryHttp', explanation: 'Catches unsafe `NSAllowsArbitraryLoads = true` configurations prior to upload.' }],
          exercise: {
            title: 'ATS & Clipboard Leak Guard',
            question: 'Write Swift `iosPrivacyCheck(httpsOnly: Bool, disablesSensitiveAutofill: Bool) -> String` returning `"SECURE"` when both true else `"AUDIT_FAIL"`.',
            requirements: ['Verify strict HTTPS ATS and clipboard/screenshot hygiene cleanly'],
            starterCode: `func iosPrivacyCheck(httpsOnly: Bool, clearsPasteboard: Bool) -> String {\n  return ""\n}\nprint(iosPrivacyCheck(httpsOnly: true, clearsPasteboard: true), iosPrivacyCheck(httpsOnly: false, clearsPasteboard: true))`,
            hint: 'Check both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'SECURE AUDIT_FAIL' }],
            solutionCode: `func iosPrivacyCheck(httpsOnly: Bool, clearsPasteboard: Bool) -> String {\n  return (httpsOnly && clearsPasteboard) ? "SECURE" : "AUDIT_FAIL"\n}\nprint(iosPrivacyCheck(httpsOnly: true, clearsPasteboard: true), iosPrivacyCheck(httpsOnly: false, clearsPasteboard: true))`,
            solutionExplanation: 'Guards transport security and sensitive copy-paste clipboard lifetimes cleanly.'
          },
          mcqs: [
            { q: 'Why does App Store Connect reject or warn `ITMS-91053` on valid Swift apps calling `UserDefaults.standard`?', opts: ['`UserDefaults` removed', 'Missing `PrivacyInfo.xcprivacy` disclosure explaining your legitimate reason code (`CA92.1`)!', 'Wrong Swift version', 'No Keychain'], ans: 1, exp: 'Every app + SDK bundle must declare Required Reason APIs accurately.' },
            { q: 'Why MUST `NSAllowsArbitraryLoads` stay `false` (absent) in shipping `Info.plist`?', opts: ['Faster Xcode', 'Disabling ATS permits unencrypted `http://` MITM interception and triggers App Store security review justification!', 'Saves memory', 'Required by SwiftUI'], ans: 1, exp: 'Use HTTPS TLS everywhere (or temporary `NSAllowsLocalNetworking` strictly for local debug).' },
            { q: 'Helpful Xcode Privacy feature generating a combined Privacy Report PDF straight from your app + all SPM libraries?', opts: ['Instruments', '`Product -> Archive -> Organizer / Generate Privacy Report`!', 'Playgrounds', 'Asset Catalog'], ans: 1, exp: 'Verifies exact privacy disclosures needed for App Store Connect labels.' },
            { q: 'How allow temporary `UIPasteboard.general` copy of a sensitive 2FA backup code cleanly without leaving it sitting in clipboard all day?', opts: ['Forbidden in iOS', 'Use `UIPasteboard.general.setItems([...], options: [.expirationDate: Date().addingTimeInterval(60), .localOnly: true])`!', 'Write to `UserDefaults`', 'Disable copy button'], ans: 1, exp: 'Expires sensitive clipboard secrets cleanly after 60s and prevents Universal Clipboard sync!' },
            { q: 'If implementing TLS Certificate Pinning via `URLSessionDelegate`, best safety rule preventing permanent user lockout on cert rotation?', opts: ['Hardcode 1 leaf cert forever', 'Pin the **public key hash (SPKI)** with at least ONE backup pin + remote config fallback!', 'Disable HTTPS', 'Pin `localhost`'], ans: 1, exp: 'Leaf certificates expire frequently—backup SPKI pins avoid bricking installed apps.' }
          ]
        }
      ]
    },
    {
      id: 'ios-m3-a11y-testing-perf',
      title: 'Module 3: Accessibility (VoiceOver), Testing & Instruments Profiling',
      description: 'Master VoiceOver + Dynamic Type, XCTest / Swift Testing + XCUITest, Instruments Leaks/Time Profiler, and Localization.',
      topics: [
        {
          id: 'ios-accessibility-instruments',
          title: 'VoiceOver Accessibility & Memory Leak Profiling (Instruments)',
          chapterTitle: 'Chapter 3: Quality & Profiling',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['VoiceOver accessibilityLabel, Value, Traits & combined containers', 'Dynamic Type preferredFont & Accessibility Inspector', 'Instruments Leaks & Allocations cycle detection', 'Time Profiler Main-Thread hang diagnosis'],
          shortSummary: 'Engineer top-tier **VoiceOver** + **Dynamic Type** accessibility and hunt retain cycles & main-thread frame hangs systematically using Xcode **Instruments**.',
          whyImportant: 'An app that leaks `ViewController`s on every tab push or truncates buttons at 200% Dynamic Type gets flagged by Accessibility Inspector and crashes heavy sessions!',
          realWorldUse: 'Banking/health accessibility compliance, Xcode Instruments profiling, and smooth 120Hz ProMotion apps.',
          explanation: [
            'Combine fragmented labels on cards cleanly (`.accessibilityElement(children: .combine)`), set concise `accessibilityLabel` + `accessibilityTraits` (`isButton`, `isHeader`), and support OS Dynamic Type (`UIFont.preferredFont(forTextStyle:)` + `adjustsFontForContentSizeCategory = true`).',
            'Profile Release-optimized builds inside **Xcode Instruments** (`Time Profiler` for Main-thread CPU spikes; `Leaks` + `Memory Graph Debugger` for retain cycles)!'
          ],
          howItWorks: 'VoiceOver walks `UIAccessibility` container elements sequentially while Instruments samples CPU stacks & tracks live heap allocations.',
          syntax: `label.font = .preferredFont(forTextStyle: .body)\nlabel.adjustsFontForContentSizeCategory = true`,
          keyRules: ['Profile performance strictly in **Release** (`Profile` action Cmd+I), NEVER Debug!', 'Verify every screen with Xcode Accessibility Inspector (Large Text + Color Contrast + VoiceOver audit).'],
          commonMistakes: ['Testing scrolling/startup speed in Debug builds (unoptimized `-Onone` Swift executes dramatically slower than `-O` Release!).', 'Putting `accessibilityLabel = "Save button"` (VoiceOver speaks `"Save button button"`—omit `"button"` cleanly!).'],
          terminology: [
            { term: 'Time Profiler', definition: 'Xcode Instruments profiler sampling CPU call stacks to pinpoint heavy Main-thread JSON/layout stalls.' },
            { term: 'Dynamic Type', definition: 'iOS system-wide readable text scaling automatically adjusting fonts across user accessibility settings.' }
          ],
          code: `func a11yButtonLabel(_ actionWord: String) -> String {\n  return actionWord.replacingOccurrences(of: " button", with: "")\n}\nprint(a11yButtonLabel("Save button"))`,
          expectedOutput: 'Save',
          lineByLine: [{ line: 'replacingOccurrences(of: " button", with: "")', explanation: 'Avoids redundant `"Save button button"` VoiceOver announcements when `.isButton` trait is set.' }],
          exercise: {
            title: 'Dynamic Type & Instruments Build Gate',
            question: 'Return `"PROFILE_IN_RELEASE"` if `!isReleaseMode`, `"ENABLE_DYNAMIC_TYPE"` if `!scalesFont`, else `"QA_A11Y_PERF_PASS"` in Swift.',
            requirements: ['Verify Release profiling AND Dynamic Type support cleanly'],
            starterCode: `func qaCheck(isReleaseMode: Bool, scalesFont: Bool) -> String {\n  return ""\n}\nprint(qaCheck(isReleaseMode: false, scalesFont: true), qaCheck(isReleaseMode: true, scalesFont: true))`,
            hint: 'Check `!isReleaseMode`, then `!scalesFont`.',
            testCases: [{ input: '', expectedOutput: 'PROFILE_IN_RELEASE QA_A11Y_PERF_PASS' }],
            solutionCode: `func qaCheck(isReleaseMode: Bool, scalesFont: Bool) -> String {\n  if !isReleaseMode { return "PROFILE_IN_RELEASE" }\n  if !scalesFont { return "ENABLE_DYNAMIC_TYPE" }\n  return "QA_A11Y_PERF_PASS"\n}\nprint(qaCheck(isReleaseMode: false, scalesFont: true), qaCheck(isReleaseMode: true, scalesFont: true))`,
            solutionExplanation: 'Prevents misdiagnosing Debug performance and catches static non-scaling fonts.'
          },
          mcqs: [
            { q: 'Why press **Cmd+I (Xcode Profile)** rather than **Cmd+R (Debug Run)** when diagnosing scroll jank in Instruments?', opts: ['Same binary', '`Profile` compiles with Release `-O` optimizations, whereas Debug runs `-Onone` with extra sanity checks!', 'Instruments rejects Release', 'Faster Simulator'], ans: 1, exp: 'Release builds reflect actual App Store customer speed cleanly.' },
            { q: 'Two UIKit settings enabling automatic OS Dynamic Type font scaling cleanly when users adjust iPhone Text Size?', opts: ['`systemFont` only', '`UIFont.preferredFont(forTextStyle:)` + `adjustsFontForContentSizeCategory = true` (plus `numberOfLines = 0` wrapping)!', '`minimumScaleFactor` only', '`UIScreen.brightness`'], ans: 1, exp: 'SwiftUI scales `Font.body` / `.headline` automatically out of the box!' },
            { q: 'Tool built straight into Xcode to audit VoiceOver missing labels, tiny <44×44pt hit targets, and contrast ratios quickly?', opts: ['Keychain Access', '**Accessibility Inspector** (`Open Developer Tool -> Accessibility Inspector`)!', 'SPM', 'Info.plist'], ans: 1, exp: 'Runs an automated accessibility audit directly on Simulator!' },
            { q: 'How tell VoiceOver a view (`"Account Settings"`) acts as a section jump header cleanly?', opts: ['Bold font only', 'Add `.isHeader` trait (`accessibilityTraits.insert(.header)`)!', 'Set `isHidden`', 'Add `"heading"` to text'], ans: 1, exp: 'Lets Rotor users swipe rapidly across headings.' },
            { q: 'Xcode debugger button visualizing all live object references and purple-exclamation retain cycles right while paused?', opts: ['Asset Catalog', '**Debug Memory Graph** button in the debug bar!', 'Breakpoints navigator', 'Build Log'], ans: 1, exp: 'Exposes leaked closures/delegates immediately without guessing.' }
          ]
        },
        {
          id: 'ios-xctest-swift-testing',
          title: 'Swift Testing (`@Test`, `#expect`), XCTest & Reliable XCUITest',
          chapterTitle: 'Chapter 3: Quality & Profiling',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Modern Swift Testing (@Test, #expect, #require)', 'Testing @MainActor & async ViewModels cleanly', 'URLProtocol offline network stubbing', 'XCUITest launchArguments deterministic mocks'],
          shortSummary: 'Write blazing-fast unit tests using Xcode 16 **Swift Testing** (`@Test`, `#expect`), stub `URLSession` cleanly via `URLProtocol`, and run reliable headless **XCUITest** flows.',
          whyImportant: 'Testing real live staging servers in XCUITest causes random CI timeouts—passing `-UITesting` `launchArguments` swaps deterministic offline fixtures cleanly in <2 seconds!',
          realWorldUse: 'Xcode Cloud PR checks, ViewModel async testing, and regression-free release pipelines.',
          explanation: [
            '**Swift Testing** (`import Testing`) modernizes unit specs cleanly with `@Test func fetchesTracks() async throws`, concise `#expect(res.count == 29)` diffs, parameterized `@Test(arguments: ...)` inputs, and zero `XCTAssertEqual` boilerplate.',
            'Inject custom `URLSessionConfiguration.ephemeral` with a lightweight `MockURLProtocol` in unit tests so API decoders, 401 refresh flows, and 500 errors test cleanly offline!'
          ],
          howItWorks: 'Swift Testing executes isolated struct test suites in parallel by default without subclassing `NSObject`/`XCTestCase`.',
          syntax: `@Test("Parses 200 payload") func parseTrack() async throws {\n  let dto = try JSONDecoder().decode(Track.self, from: sample)\n  #expect(dto.id == "ios")\n}`,
          keyRules: ['Keep unit tests 100% network-free via protocol stubs or `MockURLProtocol`.', 'Avoid `sleep(3)` inside XCUITest—wait deterministically using `element.waitForExistence(timeout: 3)` cleanly!'],
          commonMistakes: ['Letting `XCUITest` hit live remote APIs or real Sign-in screens causes constant CI flakes!', 'Forgetting `waitForExistence` after async screen transitions clicks elements prematurely!'],
          terminology: [
            { term: 'Swift Testing (@Test)', definition: 'Apple’s modern Xcode 16+ macro-based Swift test framework featuring `#expect`, `#require`, and parallel struct suites.' },
            { term: 'URLProtocol Mock', definition: 'Custom `URLSession` protocol handler intercepting requests in memory for deterministic HTTP status/JSON testing.' }
          ],
          code: `func evalUiTestWait(waitResult: Bool, usesSleep: Bool) -> String {\n  if usesSleep { return "FLAKY_TEST_SLEEP" }\n  return waitResult ? "XCUITEST_PASS" : "TIMEOUT_FAIL"\n}\nprint(evalUiTestWait(waitResult: true, usesSleep: false))\nprint(evalUiTestWait(waitResult: true, usesSleep: true))`,
          expectedOutput: 'XCUITEST_PASS\nFLAKY_TEST_SLEEP',
          lineByLine: [{ line: 'if usesSleep { return "FLAKY_TEST_SLEEP" }', explanation: 'Replaces fixed delays cleanly with `waitForExistence(timeout:)`.' }],
          exercise: {
            title: 'Swift Testing Mock Route Guard',
            question: 'Write Swift `testIsolation(_ usesMockProto: Bool, _ passesLaunchArg: Bool) -> String` returning `"CI_STABLE"` when both true else `"FIX_TEST_FLAKE"`.',
            requirements: ['Verify offline unit mocks and deterministic XCUITest launch flags'],
            starterCode: `func testIsolation(_ usesMockProto: Bool, _ passesLaunchArg: Bool) -> String {\n  return ""\n}\nprint(testIsolation(true, true), testIsolation(false, true))`,
            hint: 'Return `"CI_STABLE"` when both booleans are true.',
            testCases: [{ input: '', expectedOutput: 'CI_STABLE FIX_TEST_FLAKE' }],
            solutionCode: `func testIsolation(_ usesMockProto: Bool, _ passesLaunchArg: Bool) -> String {\n  return (usesMockProto && passesLaunchArg) ? "CI_STABLE" : "FIX_TEST_FLAKE"\n}\nprint(testIsolation(true, true), testIsolation(false, true))`,
            solutionExplanation: 'Keeps CI suites fast, offline-deterministic, and zero-flake.'
          },
          mcqs: [
            { q: 'Key advantage of **Swift Testing** (`@Test`, `#expect`) over legacy `XCTestCase`?', opts: ['Runs on Android', 'Runs parallel struct suites automatically with rich diff failures on `#expect(a == b)` and zero `setUp` inheritance noise!', 'Needs Objective-C', 'Slows Xcode'], ans: 1, exp: 'Modern expressive macro diagnostics right inside Xcode 16+.' },
            { q: 'How test `URLSession` decoding + 401/500 error recovery cleanly WITHOUT spinning up a web server?', opts: ['Ignore error paths', 'Register a `URLProtocol` subclass on an ephemeral `URLSessionConfiguration`!', 'Use `sleep()`', 'Edit `/etc/hosts`'], ans: 1, exp: 'Tests exact headers, timeouts, and JSON decoding in milliseconds.' },
            { q: 'Why NEVER put `sleep(5)` inside XCUITest assertions?', opts: ['Syntax bug', 'Causes slow brittle CI failures whenever macOS runners pause momentarily—use `waitForExistence(timeout:)` cleanly!', 'Blocks StoreKit', 'Invalid on iPad'], ans: 1, exp: 'Polls cleanly until element mounts.' },
            { q: 'How inject fake signed-in demo data cleanly into an app solely during `XCUITest` runs?', opts: ['Commit fake password in Release', 'Pass `app.launchArguments = ["-UITesting"]` checked inside `#if DEBUG` / test startup!', 'Use Keychain forever', 'Disable App Sandbox'], ans: 1, exp: 'Keeps production code clean while letting E2E flows boot deterministically.' },
            { q: 'Macro in Swift Testing that unwraps an optional (`let user = try #require(result)`) and immediately halts that test cleanly if `nil`?', opts: ['`#expect`', '`#require`!', '`assert!`', '`guard`'], ans: 1, exp: 'Avoids force-unwrapping `!` crashes stopping the whole test runner process!' }
          ]
        },
        {
          id: 'ios-localization-rtl-intl',
          title: 'Localization (String Catalogs `.xcstrings`), RTL & Intl Formatting',
          chapterTitle: 'Chapter 3: Quality & Profiling',
          difficulty: 'Beginner',
          estimatedMinutes: 14,
          subtopics: ['Xcode String Catalogs (.xcstrings) & plurals', 'SwiftUI LocalizedStringKey vs explicit String', 'Date.FormatStyle & currency formatting (Locale-aware)', 'RTL flipping cleanly'],
          shortSummary: 'Localize cleanly using Xcode **String Catalogs (`.xcstrings`)** with built-in plural/device variants, locale-aware `FormatStyle`, and automatic RTL mirroring.',
          whyImportant: 'Interpolating `"\\(n) topics"` manually breaks Russian/Arabic plural grammars and skips Xcode String Catalog translation extraction!',
          realWorldUse: 'Multi-country App Store apps, localized prices/dates, and Arabic/Hebrew RTL parity.',
          explanation: [
            'Xcode **String Catalogs (`.xcstrings`)** track translation percentage automatically AND support pluralization (`^[\\%lld Topic](inflect: true)` or plural rules) right in one JSON catalog.',
            'Format currencies and dates strictly via Swift’s `FormatStyle` (`price.formatted(.currency(code: "USD"))`, `date.formatted(date: .abbreviated, time: .shortened)`)—never build hardcoded regexes!'
          ],
          howItWorks: 'SwiftUI `Text("Hello \\(name)")` constructs a `LocalizedStringKey` auto-extracted into `.xcstrings` at build time.',
          syntax: 'Text("^[\\(count) Module](inflect: true)")\nText(99, format: .currency(code: "USD"))',
          keyRules: ['Use `.xcstrings` String Catalogs + `.formatted(...)` for numbers, currencies, and dates.', 'Never assemble English sentence concatenation dynamically across multiple translated snippets.'],
          commonMistakes: ['Passing `let msg: String = "Save"; Text(msg)` bypasses `LocalizedStringKey` auto-extraction unless wrapped in `String(localized: "Save")`!', 'Hardcoding `$99` format strings fails in Euro/Yen locales!'],
          terminology: [
            { term: 'String Catalog (.xcstrings)', definition: 'Modern single-file Xcode localization catalog managing translations, plural variations, and coverage percentages.' },
            { term: 'FormatStyle', definition: 'Type-safe Apple API formatting dates, measurements, lists, and currencies cleanly for every user Locale.' }
          ],
          code: `func localizeCount(_ n: Int) -> String {\n  return n == 1 ? "1 Module" : "\\(n) Modules"\n}\nprint(localizeCount(1))\nprint(localizeCount(4))`,
          expectedOutput: '1 Module\n4 Modules',
          lineByLine: [{ line: 'n == 1 ? "1 Module" : "\\(n) Modules"', explanation: 'Illustrates plural rule variations managed natively by `.xcstrings`.' }],
          exercise: {
            title: 'String Localization Extraction Guard',
            question: 'Write Swift `l10nCheck(usesFormatStyle: Bool, usesStringLocalized: Bool) -> String` returning `"I18N_READY"` when both true else `"FIX_HARDCODED_TEXT"`.',
            requirements: ['Verify `FormatStyle` and `String(localized:)` usage cleanly'],
            starterCode: `func l10nCheck(usesFormatStyle: Bool, usesStringLocalized: Bool) -> String {\n  return ""\n}\nprint(l10nCheck(usesFormatStyle: true, usesStringLocalized: true), l10nCheck(usesFormatStyle: false, usesStringLocalized: true))`,
            hint: 'Return `"I18N_READY"` only if both booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'I18N_READY FIX_HARDCODED_TEXT' }],
            solutionCode: `func l10nCheck(usesFormatStyle: Bool, usesStringLocalized: Bool) -> String {\n  return (usesFormatStyle && usesStringLocalized) ? "I18N_READY" : "FIX_HARDCODED_TEXT"\n}\nprint(l10nCheck(usesFormatStyle: true, usesStringLocalized: true), l10nCheck(usesFormatStyle: false, usesStringLocalized: true))`,
            solutionExplanation: 'Ensures dynamic strings and currencies localize automatically across locales.'
          },
          mcqs: [
            { q: 'Why does `let title: String = "Welcome"; Text(title)` skip Xcode `.xcstrings` localization extraction unless written `Text("Welcome")` or `String(localized: "Welcome")`?', opts: ['Xcode bug', 'Only `LocalizedStringKey` literals (or `String(localized:)`) get extracted & looked up automatically!', 'SwiftUI ignores `String`', 'Missing Keychain'], ans: 1, exp: 'Use `String(localized:)` for localized ViewModel strings!' },
            { q: 'Modern single-file Xcode localization asset replacing scattered legacy `Localizable.strings` + `.stringsdict` files?', opts: ['`Strings.plist`', '**String Catalog (`.xcstrings`)**!', '`Info.json`', '`Assets.xcassets`'], ans: 1, exp: 'Handles plurals, device forms, and translation progress cleanly.' },
            { q: 'Built-in Swift formatting helper printing `29.99` in the user’s exact locale symbol & grouping cleanly?', opts: ['`"$" + String(price)`', '`price.formatted(.currency(code: "USD"))`!', '`NSLog`', '`JSONEncoder`'], ans: 1, exp: 'Automatically formats commas vs periods cleanly by locale.' },
            { q: 'Xcode Scheme Run option testing German long-word overflows (`"Double Length Pseudolanguage"`) or Arabic RTL in seconds without translating yet?', opts: ['Clear Cache', 'Edit Scheme -> Options -> **App Language: Pseudolanguage / Right-to-Left**!', 'Reset Simulator', 'Disable SafeArea'], ans: 1, exp: 'Spots UI truncation and flipped-icon bugs immediately before hiring translators.' },
            { q: 'Note on icons containing directional arrows ("Back", "Next") under RTL locales (`Arabic`/`Hebrew`)?', opts: ['Leave fixed', 'Use SF Symbols / asset catalogs with **Mirrors for Right-to-Left** enabled (while keeping media playback controls un-mirrored)!', 'Rotate 90deg', 'Hide icons'], ans: 1, exp: 'Navigation cues flip in RTL; play/pause & clocks do not!' }
          ]
        },
        {
          id: 'ios-widgets-extensions-handoff',
          title: 'WidgetKit Home/Lock Widgets, App Intents & App Groups Data Sharing',
          chapterTitle: 'Chapter 3: Quality & Profiling',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['App Groups suite sharing between Main App & Widget', 'WidgetKit TimelineProvider static snapshots', 'Interactive iOS 17+ Widget Buttons via AppIntents', 'Reloading timelines cleanly via WidgetCenter.shared'],
          shortSummary: 'Build crisp Home Screen and Lock Screen widgets with **WidgetKit**, share lightweight caches securely via **App Groups**, and wire interactive buttons cleanly with **AppIntents**.',
          whyImportant: 'Widget Extensions run in a **completely separate OS sandbox process**—normal `UserDefaults.standard` and default SQLite containers are completely invisible to your Widget unless moved into a shared **App Group**!',
          realWorldUse: 'Study streak widgets, quick-add buttons, Lock Screen circular rings, and Live Activities.',
          explanation: [
            'Enable the exact same **App Group** (`group.com.codepulse.shared`) entitlement on BOTH your Main App Target AND Widget Extension Target so both read `UserDefaults(suiteName:)` and shared SwiftData `ModelConfiguration(groupContainer: .identifier(...))`!',
            'Call `WidgetCenter.shared.reloadTimelines(ofKind: "StreakWidget")` cleanly whenever user progress updates in the main app; add iOS 17+ interactivity directly with `Button(intent: LogRepIntent())`.'
          ],
          howItWorks: 'iOS renders archived Widget timeline snapshots ahead-of-time out of memory, conserving battery while invoking `AppIntent` extensions cleanly on taps.',
          syntax: `UserDefaults(suiteName: "group.com.codepulse.shared")\nWidgetCenter.shared.reloadAllTimelines()`,
          keyRules: ['Place shared widget state strictly inside a matching **App Group** container.', 'Respect Widget strict ~30MB memory budget (pre-resize/cache small thumbnails rather than downloading 4K banners!).'],
          commonMistakes: ['Reading `UserDefaults.standard` inside a Widget always returns `nil`/empty because `.standard` belongs ONLY to the Widget extension bundle!', 'Calling `WidgetCenter.shared.reloadAllTimelines()` inside every scroll loop hits iOS daily widget reload budgets!'],
          terminology: [
            { term: 'App Group', definition: 'Shared OS container (`group.*`) permitting a main app and its Widget/Share extensions to share UserDefaults and SwiftData safely.' },
            { term: 'AppIntent', definition: 'iOS 17+ declarative Swift action enabling interactive buttons & toggles directly inside Home Screen Widgets & Siri Shortcuts.' }
          ],
          code: `func widgetSharedSuite(mainGroup: String, widgetGroup: String) -> String {\n  return (mainGroup == widgetGroup && mainGroup.hasPrefix("group.")) ? "WIDGET_SYNC_OK" : "SANDBOX_ISOLATED"\n}\nprint(widgetSharedSuite(mainGroup: "group.com.codepulse.shared", widgetGroup: "group.com.codepulse.shared"))`,
          expectedOutput: 'WIDGET_SYNC_OK',
          lineByLine: [{ line: 'mainGroup == widgetGroup', explanation: 'Ensures both app target and Widget extension point cleanly at the exact same App Group.' }],
          exercise: {
            title: 'Widget App Group & Reload Audit',
            question: 'Write Swift `widgetReady(usesAppGroup: Bool, reloadsOnSaveOnly: Bool) -> String` returning `"WIDGET_PASS"` if both true else `"FIX_WIDGET_SYNC"`.',
            requirements: ['Verify shared App Group container AND budgeted `WidgetCenter` reloads'],
            starterCode: `func widgetReady(usesAppGroup: Bool, reloadsOnSaveOnly: Bool) -> String {\n  return ""\n}\nprint(widgetReady(usesAppGroup: true, reloadsOnSaveOnly: true), widgetReady(usesAppGroup: false, reloadsOnSaveOnly: true))`,
            hint: 'Check both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'WIDGET_PASS FIX_WIDGET_SYNC' }],
            solutionCode: `func widgetReady(usesAppGroup: Bool, reloadsOnSaveOnly: Bool) -> String {\n  return (usesAppGroup && reloadsOnSaveOnly) ? "WIDGET_PASS" : "FIX_WIDGET_SYNC"\n}\nprint(widgetReady(usesAppGroup: true, reloadsOnSaveOnly: true), widgetReady(usesAppGroup: false, reloadsOnSaveOnly: true))`,
            solutionExplanation: 'Prevents empty Widget screens and throttled iOS timeline budgets.'
          },
          mcqs: [
            { q: 'Why does a Widget reading `UserDefaults.standard.integer(forKey: "streak")` ALWAYS show `0` even though the main app saved `12`?', opts: ['SwiftUI bug', 'Widget Extensions have their own isolated sandbox—both targets must share an **App Group** (`UserDefaults(suiteName: "group...")`)!', 'Widgets clear nightly', 'Needs StoreKit'], ans: 1, exp: 'Enable identical App Group capabilities on both Xcode targets.' },
            { q: 'Framework enabling interactive checkmarks and "+1 Rep" buttons directly inside Home Screen Widgets on iOS 17+?', opts: ['`URLSession`', '**`AppIntents`** (`Button(intent: ...)`)!', '`Combine`', '`CoreLocation`'], ans: 1, exp: 'Runs lightweight intent logic cleanly without forcing main app launch.' },
            { q: 'Why pre-downscale images saved for WidgetKit inside App Group storage rather than passing 12MP originals?', opts: ['Looks sharper', 'Widget extensions enforce a tight **~30MB** RAM limit—decoding oversized images crashes the widget blank!', 'Saves iCloud', 'Required by ATS'], ans: 1, exp: 'Downscale thumbnails cleanly inside the main app first.' },
            { q: 'API triggering WidgetKit to update right after a user completes a topic inside your main iOS app?', opts: ['`NotificationCenter`', '`WidgetCenter.shared.reloadTimelines(ofKind: "StreakWidget")`!', '`UIApplication.reload()`', '`exit(0)`'], ans: 1, exp: 'Explicit foreground reloads are exempted from background budget caps.' },
            { q: 'Feature turning live iOS timers, delivery tracking, and workout counters onto the **Lock Screen & Dynamic Island**?', opts: ['`Handoff`', '**Live Activities** (`ActivityKit`)!', '`SFSafariViewController`', '`UserDefaults`'], ans: 1, exp: 'Built cleanly on WidgetKit + ActivityKit push updates.' }
          ]
        },
        {
          id: 'ios-debugging-crash-symbols',
          title: 'Memory Graph Debugger, dSYM Symbolication & Background Performance',
          chapterTitle: 'Chapter 3: Quality & Profiling',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['Archive dSYM symbols & Xcode Organizer Crashes', 'os.Logger vs legacy print() performance & privacy', 'Offloading heavy JSON/PDF decoding off MainActor', 'Fixing Main Thread Checker violations'],
          shortSummary: 'Debug production `.ips` crash reports cleanly via **dSYM symbolication**, adopt structured low-overhead `os.Logger` privacy masking, and keep the Main Thread silky smooth.',
          whyImportant: 'Calling `print("Token: \\(jwt)")` everywhere hurts scroll FPS and logs secrets into readable Console streams; `os.Logger` uses lazy formatting & redacts private interpolations automatically!',
          realWorldUse: 'Triage of TestFlight crash logs, structured production logging, and smooth 120Hz scrolling.',
          explanation: [
            'Use Apple’s modern `Logger` (`import os`)—strings default to **`.private`** privacy redaction in non-attached release Console logs (`logger.info("Signed in userId=\\(uid, privacy: .public)")`) and evaluate lazily!',
            'Preserve Xcode Archive **`.dSYM`** files cleanly (or upload to Crashlytics/Sentry in CI) so Xcode Organizer / crash tools symbolicate hex memory offsets into exact Swift line numbers.'
          ],
          howItWorks: 'Unified Logging (`os.Logger`) stores structured binary trace logs directly in OS ring buffers with minimal CPU overhead.',
          syntax: `let logger = Logger(subsystem: "com.codepulse.app", category: "auth")\nlogger.error("Refresh failed code=\\(code, privacy: .public)")`,
          keyRules: ['Replace sensitive `print()` statements with `os.Logger` respecting `.private` defaults.', 'Archive and upload `.dSYM` files cleanly for every TestFlight & App Store build.'],
          commonMistakes: ['Setting `privacy: .public` on user emails, tokens, or passwords in `Logger`!', 'Stripping debug symbols without uploading `.dSYM` makes production crash logs completely unreadable hex offsets (`0x104a8f`)!'],
          terminology: [
            { term: 'dSYM Symbolication', definition: 'Translating stripped ARM64 hexadecimal crash addresses back into Swift file names and exact lines.' },
            { term: 'os.Logger Privacy Masking', definition: 'Apple unified logging default automatically hiding dynamic strings (`<private>`) in device logs unless explicitly marked `.public`.' }
          ],
          code: `func logPolicy(hasTokenInMsg: Bool, usesOsLogger: Bool) -> String {\n  if hasTokenInMsg { return "BLOCK_PII_IN_LOG" }\n  return usesOsLogger ? "UNIFIED_LOG_OK" : "REPLACE_PRINT"\n}\nprint(logPolicy(hasTokenInMsg: false, usesOsLogger: true))\nprint(logPolicy(hasTokenInMsg: true, usesOsLogger: true))`,
          expectedOutput: 'UNIFIED_LOG_OK\nBLOCK_PII_IN_LOG',
          lineByLine: [{ line: 'hasTokenInMsg -> "BLOCK_PII_IN_LOG"', explanation: 'Enforces strict zero-secret logging discipline.' }],
          exercise: {
            title: 'Production Crash & Log Audit',
            question: 'Write Swift `triageReady(hasDsym: Bool, noPrintSecrets: Bool) -> String` returning `"TRIAGE_READY"` if both true else `"FIX_OBSERVABILITY"`.',
            requirements: ['Verify dSYM symbol availability and zero-PII logging cleanly'],
            starterCode: `func triageReady(hasDsym: Bool, noPrintSecrets: Bool) -> String {\n  return ""\n}\nprint(triageReady(hasDsym: true, noPrintSecrets: true), triageReady(hasDsym: false, noPrintSecrets: true))`,
            hint: 'Return `"TRIAGE_READY"` when both booleans are true.',
            testCases: [{ input: '', expectedOutput: 'TRIAGE_READY FIX_OBSERVABILITY' }],
            solutionCode: `func triageReady(hasDsym: Bool, noPrintSecrets: Bool) -> String {\n  return (hasDsym && noPrintSecrets) ? "TRIAGE_READY" : "FIX_OBSERVABILITY"\n}\nprint(triageReady(hasDsym: true, noPrintSecrets: true), triageReady(hasDsym: false, noPrintSecrets: true))`,
            solutionExplanation: 'Ensures every crash can be symbolicated accurately without leaking PII.'
          },
          mcqs: [
            { q: 'Why prefer `os.Logger` over scattered `print(...)` calls in production iOS apps?', opts: ['Runs on Android', 'Near-zero binary log overhead, persists crash history cleanly, and masks private strings automatically by default!', 'Deletes files', 'Skips Xcode'], ans: 1, exp: 'Standard modern Apple logging system.' },
            { q: 'What MUST you upload to Crashlytics/Sentry (or preserve via Xcode Archive) per release build so crash traces show Swift lines instead of `0x1029c4`?', opts: ['`Info.plist`', 'Matching **`.dSYM`** debug symbol archives!', '`Package.resolved`', '`Strings.xcstrings`'], ans: 1, exp: 'Every unique build UUID requires its exact `.dSYM` bundle.' },
            { q: 'Diagnostic runtime warning flashing purple inside Xcode whenever background networking code touches a UILabel directly?', opts: ['ARC Error', '**Main Thread Checker**!', 'SwiftData Lock', 'ATS Warning'], ans: 1, exp: '`@MainActor` catches these statically at compile time cleanly too.' },
            { q: 'What value appears in Release Console logs when calling `logger.info("Email: \\(email)")` WITHOUT specifying `privacy: .public`?', opts: ['Full email', '`<private>` safely masking potential PII!', 'Empty string', 'App crashes'], ans: 1, exp: 'Privacy-preserving default in Apple Unified Logging.' },
            { q: 'Safe place in Xcode Organizer to view real anonymous opt-in App Store customer crash stacks, battery hang rates, and launch times?', opts: ['Simulator Console', '**Xcode Organizer -> Crashes / Hangs / Metrics**!', 'Swift Playgrounds', 'SPM Cache'], ans: 1, exp: 'Direct first-party Apple Telemetry right inside Xcode.' }
          ]
        }
      ]
    },
    {
      id: 'ios-m4-distribution-release',
      title: 'Module 4: Code Signing, TestFlight, Xcode Cloud & App Store Release',
      description: 'Master Apple Certificates & Provisioning Profiles, TestFlight beta tracks, Xcode Cloud CI/CD, Phased Releases, and App Store Review readiness.',
      topics: [
        {
          id: 'ios-signing-profiles-spm',
          title: 'Certificates, Provisioning Profiles, Entitlements & Fastlane / Xcode Signing',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Development vs Distribution Certificates', 'Provisioning Profiles (BundleID + Cert + Devices/Entitlements)', 'Xcode Automatic Signing vs CI App Store Connect API Key', 'Fastlane Match team secret hygiene'],
          shortSummary: 'Understand Apple Code Signing cleanly (`Certificate` + `Identifier` + `Entitlements` = `Provisioning Profile`) and automate CI signing safely via App Store Connect API keys.',
          whyImportant: 'Signing confusion stalls solo devs and teams every release—understanding the 3 ingredients inside every Provisioning Profile makes debugging signing instant!',
          realWorldUse: 'Xcode Archive exports, GitHub Actions CI/CD, and multi-developer team signing.',
          explanation: [
            'A **Provisioning Profile** cryptographically binds: (1) WHO built it (**Certificate**), (2) WHAT app (**Bundle ID** + **Entitlements** like Push/AppGroups), and (3) WHERE it can run (Dev UDIDs vs App Store Distribution)!',
            'On CI/CD (Xcode Cloud or GitHub Actions + Fastlane), authenticate cleanly with scoped **App Store Connect API Keys (`.p8`)** rather than personal Apple ID logins + 2FA SMS loops!'
          ],
          howItWorks: 'iOS kernel code signing validates Mach-O CDHash signatures against the embedded `embedded.mobileprovision` entitlements before execution.',
          syntax: `// Signing Equation: (Certificate + BundleID/Entitlements + Scope) => Provisioning Profile`,
          keyRules: ['Keep Distribution private `.p12` keys & `.p8` API keys encrypted in CI Secrets / Keychain—never inside Git!', 'Match capabilities (`App Groups`, `Push`, `Sign in with Apple`) across Xcode Entitlements & Developer Portal Identifiers.'],
          commonMistakes: ['Revoking an active team Apple Distribution certificate breaks builds for teammates unless using Apple Cloud Managed Signing or Fastlane Match!', 'Hardcoding personal Apple ID passwords inside CI scripts!'],
          terminology: [
            { term: 'App Store Connect API Key (.p8)', definition: 'Revocable token authenticating headless CI uploads cleanly without personal Apple ID 2FA prompts.' },
            { term: 'Entitlements', definition: 'Signed plist permissions granting OS capabilities (`aps-environment`, `com.apple.security.application-groups`).' }
          ],
          code: `func signingTupleValid(hasCert: Bool, hasMatchingBundleId: Bool, hasEntitlements: Bool) -> String {\n  return (hasCert && hasMatchingBundleId && hasEntitlements) ? "PROFILE_VALID" : "CODESIGN_FAILED"\n}\nprint(signingTupleValid(hasCert: true, hasMatchingBundleId: true, hasEntitlements: true))`,
          expectedOutput: 'PROFILE_VALID',
          lineByLine: [{ line: 'hasCert && hasMatchingBundleId && hasEntitlements', explanation: 'Verifies all three cryptographic components embedded in an iOS Provisioning Profile.' }],
          exercise: {
            title: 'CI Code Signing Secret Guard',
            question: 'Write Swift `ciSignMethod(usesP8Key: Bool, hardcodedApplePass: Bool) -> String` returning `"BLOCK_PASSWORD_IN_CI"` if `hardcodedApplePass`, `"CI_ASC_API_OK"` if `usesP8Key`, else `"USE_ASC_KEY"`.',
            requirements: ['Enforce App Store Connect `.p8` keys cleanly instead of personal 2FA credentials'],
            starterCode: `func ciSignMethod(usesP8Key: Bool, hardcodedApplePass: Bool) -> String {\n  return ""\n}\nprint(ciSignMethod(usesP8Key: true, hardcodedApplePass: false), ciSignMethod(usesP8Key: false, hardcodedApplePass: true))`,
            hint: 'Check `hardcodedApplePass` first.',
            testCases: [{ input: '', expectedOutput: 'CI_ASC_API_OK BLOCK_PASSWORD_IN_CI' }],
            solutionCode: `func ciSignMethod(usesP8Key: Bool, hardcodedApplePass: Bool) -> String {\n  if hardcodedApplePass { return "BLOCK_PASSWORD_IN_CI" }\n  return usesP8Key ? "CI_ASC_API_OK" : "USE_ASC_KEY"\n}\nprint(ciSignMethod(usesP8Key: true, hardcodedApplePass: false), ciSignMethod(usesP8Key: false, hardcodedApplePass: true))`,
            solutionExplanation: 'Automates headless TestFlight uploads safely.'
          },
          mcqs: [
            { q: 'Which 3 pieces combine inside every iOS **Provisioning Profile** (`embedded.mobileprovision`)?', opts: ['Xcode version + SwiftUI + UIKit', '**Signing Certificate + Bundle ID/Entitlements + Device UDIDs/Distribution Scope**!', 'SQLite + Keychain + SPM', 'Icons + Strings + Info.plist'], ans: 1, exp: 'Missing any matching piece triggers code-sign validation failures.' },
            { q: 'Best credential type authenticating GitHub Actions / Fastlane uploads cleanly to App Store Connect WITHOUT 2FA prompts?', opts: ['Personal Apple ID password', 'Scoped **App Store Connect API Key (`.p8`)**!', 'Shared `UserDefaults`', 'Xcode Simulator'], ans: 1, exp: 'Supports clean rotation and scoped permissions.' },
            { q: 'What breaks for teammates if you click "Revoke" on an active team **Apple Distribution Certificate** locally?', opts: ['Nothing', 'Existing profiles signed by that certificate invalidate immediately for everyone unless using Cloud Signing or Fastlane Match!', 'Deletes TestFlight', 'Wipes SwiftData'], ans: 1, exp: 'Prefer Apple Cloud-managed signing or encrypted Match repos.' },
            { q: 'Xcode build error `"Provisioning profile doesn\'t support the Associated Domains capability"` means:', opts: ['Wrong Swift version', 'The App ID in Apple Developer Portal needs that capability enabled & the profile regenerated cleanly!', 'iPhone full', 'No Wi-Fi'], ans: 1, exp: 'Capabilities must match across Xcode `.entitlements` and Developer Portal App IDs.' },
            { q: 'Why NEVER commit `.p12` private keys or `.p8` AuthKeys unencrypted inside Git repositories?', opts: ['Slows Git clone', 'Anyone reading the repo could sign builds or upload binaries to your App Store Connect account!', 'Xcode fails compile', 'Ignored by iOS'], ans: 1, exp: 'Keep private signing material strictly in Keychain or CI Encrypted Secrets.' }
          ]
        },
        {
          id: 'ios-appstore-release',
          title: 'Provisioning, TestFlight Beta & App Store Submission Prep',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Internal vs External TestFlight Beta Review', 'CFBundleVersion (build) vs CFBundleShortVersionString (marketing)', '7-Day Phased Release & Emergency Pause', 'App Review Notes, Demo Login Account & Guideline Checks'],
          shortSummary: 'Ship smoothly through **TestFlight** internal & external rings, bump build numbers reliably, provide App Review demo credentials, and safeguard launches with **Phased 7-Day Releases**.',
          whyImportant: 'Forgetting to supply a working demo account for login-gated apps causes immediate App Review rejection—and 7-day Phased Releases cap blast radius on day 1!',
          realWorldUse: 'App Store Connect uploads, external beta cohorts, and production rollouts.',
          explanation: [
            'Every uploaded `.ipa` build for marketing version `1.4.0` MUST strictly increment `CFBundleVersion` (`build 42 -> 43`), or App Store Connect rejects the upload automatically (`ITMS-90062`).',
            'Always provide clear **App Review Notes** + working demo account credentials if authentication gates screens, configure **7-Day Phased Release** (`1% -> 2% -> 5% -> 10% -> 20% -> 50% -> 100%`), and monitor Xcode Organizer Crashes daily.'
          ],
          howItWorks: 'App Store Connect validates Mach-O signatures, privacy manifests, and version uniqueness on upload before distributing TestFlight or Phased production rollouts.',
          syntax: `// Marketing: CFBundleShortVersionString = "1.4.0" | Build: CFBundleVersion = "43" (strictly increasing!)`,
          keyRules: ['Increment `CFBundleVersion` monotonically on every Archive upload.', 'Enable **Phased Release for Automatic Updates** and supply working Review demo credentials cleanly.'],
          commonMistakes: ['Leaving placeholder demo accounts inactive or behind 2FA OTP SMS traps stalls App Store Review!', 'Releasing straight to 100% disables phased halt safety if an OS edge crash occurs.'],
          terminology: [
            { term: 'Phased Release', definition: 'App Store Connect automatic 7-day rollout schedule ramping updates from 1% to 100% with manual Pause protection.' },
            { term: 'CFBundleVersion', definition: 'Monotonically increasing build number distinguishing uploads within the same user-facing version.' }
          ],
          code: `func ascUploadValid(prevBuild: Int, nextBuild: Int, hasDemoUser: Bool) -> String {\n  if nextBuild <= prevBuild { return "ITMS_90062_DUPLICATE_BUILD" }\n  return hasDemoUser ? "TESTFLIGHT_AND_REVIEW_READY" : "PROVIDE_REVIEW_DEMO_LOGIN"\n}\nprint(ascUploadValid(prevBuild: 41, nextBuild: 42, hasDemoUser: true))`,
          expectedOutput: 'TESTFLIGHT_AND_REVIEW_READY',
          lineByLine: [{ line: 'nextBuild <= prevBuild', explanation: 'Enforces monotonically increasing build numbers on App Store Connect.' }],
          exercise: {
            title: 'App Store Connect Submission Validator',
            question: 'Write Swift `canSubmitAppStore(buildHigher: Bool, hasDeleteAcct: Bool, hasPrivacyLabels: Bool) -> String` returning `"SUBMIT_REVIEW"` only if all 3 true else `"FIX_METADATA"`.',
            requirements: ['Verify build bump, Apple Account Deletion compliance, and Privacy Labels cleanly'],
            starterCode: `func canSubmitAppStore(buildHigher: Bool, hasDeleteAcct: Bool, hasPrivacyLabels: Bool) -> String {\n  return ""\n}\nprint(canSubmitAppStore(buildHigher: true, hasDeleteAcct: true, hasPrivacyLabels: true), canSubmitAppStore(buildHigher: true, hasDeleteAcct: false, hasPrivacyLabels: true))`,
            hint: 'Check all 3 flags cleanly.',
            testCases: [{ input: '', expectedOutput: 'SUBMIT_REVIEW FIX_METADATA' }],
            solutionCode: `func canSubmitAppStore(buildHigher: Bool, hasDeleteAcct: Bool, hasPrivacyLabels: Bool) -> String {\n  return (buildHigher && hasDeleteAcct && hasPrivacyLabels) ? "SUBMIT_REVIEW" : "FIX_METADATA"\n}\nprint(canSubmitAppStore(buildHigher: true, hasDeleteAcct: true, hasPrivacyLabels: true), canSubmitAppStore(buildHigher: true, hasDeleteAcct: false, hasPrivacyLabels: true))`,
            solutionExplanation: 'Prevents top 3 automated ITMS errors and App Store Guideline rejections.'
          },
          mcqs: [
            { q: 'Error `ITMS-90062: This bundle is invalid. The value for key CFBundleVersion must be higher` means:', opts: ['Wrong Swift version', 'Upload forgot to increment the **Build Number** (`CFBundleVersion`) higher than the previous upload!', 'Missing Dark Mode', 'No App Icon'], ans: 1, exp: 'Increment build numbers cleanly on every CI/Archive run.' },
            { q: 'Why does Apple reject login-required apps whose **App Review Notes** lack usable demo credentials?', opts: ['No reason', 'Reviewers cannot verify in-app features behind SMS/OTP or registration gates unless given an unlocked demo login!', 'Too slow SwiftUI', 'Requires iPad'], ans: 1, exp: 'Provide a demo email/password free of live SMS blockers.' },
            { q: 'Rollout protection letting you PAUSE an iOS production release at 1%–5% if an unexpected crash spikes?', opts: ['TestFlight only', '**Phased Release for Automatic Updates** (7-day gradual rollout in App Store Connect)!', 'Force Update', 'App Sandbox'], ans: 1, exp: 'Protects up to 95% of your user base while shipping a hotfix.' },
            { q: 'Mandatory Apple requirement for any app allowing users to create accounts?', opts: ['Android APK link', 'Easy-to-find in-app **Account Deletion** (Guideline 5.1.1(v))!', 'WidgetKit support', 'Push notifications'], ans: 1, exp: 'Must initiate deletion cleanly inside the app (not merely "email support").' },
            { q: 'Difference between TestFlight **Internal** vs **External** testing groups?', opts: ['Identical', 'Internal accepts up to 100 team members instantly WITHOUT Beta App Review; External reaches 10,000 public testers after quick first-build review!', 'External skips Xcode', 'Internal requires Mac only'], ans: 1, exp: 'Instant internal dogfooding, broad external beta telemetry.' }
          ]
        },
        {
          id: 'ios-swift6-strict-concurrency',
          title: 'Swift 6 Strict Concurrency, Actors, `Sendable` & Data-Race Safety',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Compile-time data race safety in Swift 6', 'Custom actor isolation protecting mutable shared caches', 'Sendable value types vs @unchecked Sendable', '@MainActor ViewModels & nonisolated helpers'],
          shortSummary: 'Eliminate subtle multi-threaded memory corruption at compile time cleanly using Swift **actors**, **`Sendable`** value types, and **Swift 6** strict concurrency.',
          whyImportant: 'Classic `DispatchQueue` race bugs silently corrupted dictionaries in production; Swift `actor`s + `Sendable` turn concurrent shared-state mutations into compile-time errors!',
          realWorldUse: 'In-memory token caches, network request coalescers (`Task` deduplication), and thread-safe managers.',
          explanation: [
            'Wrap mutable shared caches (like an active refresh-token single-flight `Task?` or memory LRU cache) inside a Swift **`actor`**—serializing state mutations cleanly with zero manual `NSLock` deadlocks!',
            'Watch out for **Actor Reentrancy**: across an `await` suspension inside an `actor`, state CAN change cleanly while suspended—ALWAYS cache the single-flight `Task` object BEFORE `await`ing it!'
          ],
          howItWorks: 'Actors serialize access cleanly via cooperative thread pools while verifying `Sendable` data safety across boundaries at compile time.',
          syntax: `actor TokenManager {\n  private var inFlight: Task<String, Error>?\n  func validToken() async throws -> String { ... }\n}`,
          keyRules: ['Guard single-flight async state cleanly inside `actor` methods BEFORE suspending on `await` (actor reentrancy safety!).', 'Keep DTO structs immutable & `Sendable` instead of slapping `@unchecked Sendable` lazily on unsafe classes.'],
          commonMistakes: ['Checking `if !isRefreshing { isRefreshing = true; await fetch() }` inside an `actor` STILL leaks race windows across `await` unless storing the shared `Task` reference before `await`!', 'Slapping `@unchecked Sendable` on un-synchronized mutable dictionaries hides data races rather than fixing them!'],
          terminology: [
            { term: 'Actor Reentrancy', definition: 'Swift actor behavior where other callers may enter the actor while one method is suspended at an `await` point.' },
            { term: 'Sendable', definition: 'Marker protocol proving a value or thread-safe actor can cross Swift concurrency boundaries without data races.' }
          ],
          code: `func actorSafeRefresh(hasExistingTask: Bool) -> String {\n  return hasExistingTask ? "AWAIT_SHARED_TASK_NO_RACE" : "STORE_TASK_BEFORE_AWAIT"\n}\nprint(actorSafeRefresh(hasExistingTask: true))\nprint(actorSafeRefresh(hasExistingTask: false))`,
          expectedOutput: 'AWAIT_SHARED_TASK_NO_RACE\nSTORE_TASK_BEFORE_AWAIT',
          lineByLine: [{ line: 'hasExistingTask ? "AWAIT_SHARED_TASK_NO_RACE"', explanation: 'Stores `Task` handle synchronously before `await` so concurrent callers coalesce cleanly inside an `actor`.' }],
          exercise: {
            title: 'Actor Reentrancy Coalescing Check',
            question: 'Write Swift `reentrancyRule(storesTaskBeforeAwait: Bool, usesSendableDtos: Bool) -> String` returning `"SWIFT6_DATA_RACE_FREE"` when both true else `"FIX_ACTOR_RACE"`.',
            requirements: ['Verify reentrancy-safe `Task` caching and immutable `Sendable` DTOs'],
            starterCode: `func reentrancyRule(storesTaskBeforeAwait: Bool, usesSendableDtos: Bool) -> String {\n  return ""\n}\nprint(reentrancyRule(storesTaskBeforeAwait: true, usesSendableDtos: true), reentrancyRule(storesTaskBeforeAwait: false, usesSendableDtos: true))`,
            hint: 'Require both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'SWIFT6_DATA_RACE_FREE FIX_ACTOR_RACE' }],
            solutionCode: `func reentrancyRule(storesTaskBeforeAwait: Bool, usesSendableDtos: Bool) -> String {\n  return (storesTaskBeforeAwait && usesSendableDtos) ? "SWIFT6_DATA_RACE_FREE" : "FIX_ACTOR_RACE"\n}\nprint(reentrancyRule(storesTaskBeforeAwait: true, usesSendableDtos: true), reentrancyRule(storesTaskBeforeAwait: false, usesSendableDtos: true))`,
            solutionExplanation: 'Prevents duplicate token refreshes during actor suspension gaps.'
          },
          mcqs: [
            { q: 'Subtle **Actor Reentrancy** trap when refreshing expired JWTs inside `actor AuthClient { var refreshing = false ... }`?', opts: ['Actors block threads', 'While suspended at `await refreshApi()`, a second caller enters the actor cleanly! Instead, store `var inFlight: Task<Token, Error>?` BEFORE `await`!', 'Deadlock guaranteed', 'Only UIKit fails'], ans: 1, exp: 'Saving the active `Task` coalesces parallel requests atomically!' },
            { q: 'Why avoid adding `@unchecked Sendable` hastily onto a class holding a plain `var cache: [String: Data] = [:]`?', opts: ['No issue', 'Silences the compiler without fixing true thread collisions—wrap state inside an `actor` cleanly instead!', 'Disables SwiftUI', 'Slower compile'], ans: 1, exp: 'Only use `@unchecked Sendable` when guarded explicitly by `OSAllocatedUnfairLock` / `Mutex`.' },
            { q: 'Swift 6 concurrency benefit over GCD `DispatchQueue.async` + manual locks?', opts: ['Runs on Android', 'Detects data races at **compile time** and prevents priority inversions cleanly via cooperative pools!', 'Needs less UI', 'Avoids `struct`'], ans: 1, exp: 'Zero silent memory corruption in production.' },
            { q: 'Keyword marking a pure stateless helper method inside an `actor` so synchronous callers don’t need `await`?', opts: ['`@MainActor`', '`nonisolated`!', '`private`', '`static` always'], ans: 1, exp: 'Ideal for `CustomStringConvertible` or constant `let` properties.' },
            { q: 'Synchronization lock in Swift 6 / iOS 18 `Synchronization` module cleanly protecting tiny ultra-hot counters without async overhead?', opts: ['`UserDefaults`', '`Mutex<State>` (`import Synchronization`)!', '`NSTimer`', '`FileManager`'], ans: 1, exp: 'Zero-allocation thread-safe synchronous state guard.' }
          ]
        },
        {
          id: 'ios-background-tasks-urlsession',
          title: 'Background Tasks (`BGTaskScheduler`) & Background `URLSession`',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['BGAppRefreshTask & BGProcessingTask', 'Declaring BGTaskSchedulerPermittedIdentifiers in Info.plist', 'Background URLSession continuing large downloads after kill', 'Setting expirationHandler cleanly'],
          shortSummary: 'Sync fresh feeds opportunistically with `BGTaskScheduler` and sustain multi-hundred-MB downloads safely even after suspension using **Background `URLSession`**.',
          whyImportant: 'Standard `URLSession.shared` requests pause/fail once iOS suspends your backgrounded app—**Background `URLSession`** hands downloads cleanly off to iOS `nsurlsessiond` daemon!',
          realWorldUse: 'Offline podcast/course video downloads, overnight DB maintenance, and pre-fetched news.',
          explanation: [
            'Register background task IDs identically inside `Info.plist` (`BGTaskSchedulerPermittedIdentifiers`) AND `BGTaskScheduler.shared.register(forTaskWithIdentifier:...)` before `didFinishLaunching` ends—setting `task.expirationHandler` cleanly!',
            'For offline course downloads surviving app kill, create `URLSessionConfiguration.background(withIdentifier: "com.codepulse.dl")`, implement delegate callbacks, AND invoke Apple’s `backgroundCompletionHandler` cleanly!'
          ],
          howItWorks: 'iOS schedules `BGTask` slots opportunistically during charging/Wi-Fi while system `nsurlsessiond` wakes your app once large downloads complete.',
          syntax: `let cfg = URLSessionConfiguration.background(withIdentifier: "com.codepulse.download")\ncfg.sessionSendsLaunchEvents = true`,
          keyRules: ['List EVERY `BGTaskScheduler` ID verbatim inside `Info.plist` `BGTaskSchedulerPermittedIdentifiers`.', 'Set `task.expirationHandler` cleanly and call `task.setTaskCompleted(success: ...)` on ALL paths!'],
          commonMistakes: ['Calling `BGTaskScheduler.register` inside SwiftUI `.onAppear` instead of launch crashes or fails silently!', 'Omitting `task.setTaskCompleted(success: false)` inside `expirationHandler` throttles future OS background wakeups!'],
          terminology: [
            { term: 'Background URLSession', definition: 'Delegate-driven download/upload session managed out-of-process by iOS `nsurlsessiond` even across app suspension.' },
            { term: 'BGAppRefreshTask', definition: 'Short (~30s) opportunistic background refresh slot keeping widget & feed data fresh.' }
          ],
          code: `func bgConfigValid(inPlist: Bool, setsExpirationHandler: Bool, callsCompleted: Bool) -> String {\n  return (inPlist && setsExpirationHandler && callsCompleted) ? "BGTASK_COMPLIANT" : "OS_THROTTLED_OR_CRASH"\n}\nprint(bgConfigValid(inPlist: true, setsExpirationHandler: true, callsCompleted: true))`,
          expectedOutput: 'BGTASK_COMPLIANT',
          lineByLine: [{ line: 'inPlist && setsExpirationHandler && callsCompleted', explanation: 'Meets all 3 strict Apple `BGTaskScheduler` contracts.' }],
          exercise: {
            title: 'Background Download vs Sync Chooser',
            question: 'Write Swift `pickBgApi(_ kind: String) -> String` returning `"URLSession.background"` for `"200MB_Video"`, `"BGAppRefreshTask"` for `"feedSync"`, else `"UI_TASK"`.',
            requirements: ['Choose exact iOS background execution mechanism per workload'],
            starterCode: `func pickBgApi(_ kind: String) -> String {\n  return ""\n}\nprint(pickBgApi("200MB_Video"), pickBgApi("feedSync"))`,
            hint: 'Use `switch kind` cleanly.',
            testCases: [{ input: '', expectedOutput: 'URLSession.background BGAppRefreshTask' }],
            solutionCode: `func pickBgApi(_ kind: String) -> String {\n  switch kind {\n  case "200MB_Video": return "URLSession.background"\n  case "feedSync": return "BGAppRefreshTask"\n  default: return "UI_TASK"\n  }\n}\nprint(pickBgApi("200MB_Video"), pickBgApi("feedSync"))`,
            solutionExplanation: 'Uses system-managed out-of-process downloads cleanly without battery abuse.'
          },
          mcqs: [
            { q: 'Why does downloading a 300MB offline course video via `URLSession.shared` fail if the user switches to Safari cleanly for 2 minutes?', opts: ['No storage', '`URLSession.shared` pauses/cancels once iOS suspends the app—use `URLSessionConfiguration.background(withIdentifier:)`!', 'Needs `UserDefaults`', 'Xcode only'], ans: 1, exp: 'Delegate out-of-process system daemon `nsurlsessiond` handles large transfers reliably.' },
            { q: 'Two mandatory steps before `BGTaskScheduler.shared.submit(...)` succeeds without throwing unregistered errors?', opts: ['Add Keychain', 'List exact identifier in `Info.plist` (`BGTaskSchedulerPermittedIdentifiers`) AND call `.register(...)` at app launch!', 'Turn on Bluetooth', 'Add `UIKit`'], ans: 1, exp: 'Mismatched identifiers throw `BGTaskSchedulerErrorCode.unavailable`.' },
            { q: 'What MUST run inside `task.expirationHandler` if iOS reclaims background CPU time mid-refresh?', opts: ['Call `exit(0)`', 'Cancel in-flight operations cleanly and call `task.setTaskCompleted(success: false)`!', 'Start another `BGTask`', 'Clear SwiftData'], ans: 1, exp: 'Keeping completion honest prevents OS from deprioritizing future wakeups!' },
            { q: 'Why does `URLSessionConfiguration.background` disallow trailing-closure completion handlers (`dataTask(with:) { ... }`)?', opts: ['Swift compiler bug', 'If OS kills and relaunches the app on download finish, anonymous closures vanish—it requires **`URLSessionDownloadDelegate`**!', 'iOS 12 only', 'Needs JSON'], ans: 1, exp: 'Delegate callbacks deliver cleanly across cold app wakes.' },
            { q: 'Useful `BGProcessingTaskRequest` property restricting heavy overnight indexing strictly cleanly to wall-plugged phones?', opts: ['`requiresExternalPower = true` paired with `requiresNetworkConnectivity`!', '`prefersDarkMode = true`', '`priority = .max`', '`backgroundColor`'], ans: 0, exp: 'Good battery citizenship boosts scheduling reliability.' }
          ]
        },
        {
          id: 'ios-camera-photos-media',
          title: 'Privacy-First Media (`PhotosPicker`), `AVCaptureSession` Camera & Audio',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['PhotosPicker zero-permission privacy design', 'Limited Photos Library access awareness', 'AVCaptureSession background queue configuration', 'Downsampling large photos with ImageIO CGImageSource'],
          shortSummary: 'Pick user photos with ZERO broad gallery permissions via Apple **`PhotosPicker`**, drive `AVCaptureSession` safely off Main thread, and downsample camera photos without OOM spikes.',
          whyImportant: 'Decoding full 48MP HEIC phone images into `UIImage(data:)` consumes ~150MB of RAM per image—`CGImageSourceCreateThumbnailAtIndex` downscales straight at decode in ~3MB!',
          realWorldUse: 'Profile avatar uploads, QR barcode scanning, and in-app media posts.',
          explanation: [
            'Use **`PhotosPicker`** (`PhotosUI`) wherever users simply select 1–5 photos—system out-of-process picker displays their gallery safely with **ZERO** `NSPhotoLibraryUsageDescription` permission prompt required!',
            'Run `AVCaptureSession.startRunning()` on a dedicated serial `DispatchQueue` (never main thread—triggers Main-thread hang warnings!), and downsample huge photos cleanly with `ImageIO` `kCGImageSourceThumbnailMaxPixelSize`!'
          ],
          howItWorks: '`PhotosPicker` renders in a privileged system process handing solely user-selected asset `Transferable` bytes back to your app.',
          syntax: `PhotosPicker("Choose Avatar", selection: $pickerItem, matching: .images)`,
          keyRules: ['Prefer `PhotosPicker` over requesting broad `PHPhotoLibrary` permissions cleanly.', 'Run `AVCaptureSession.startRunning()` on a background serial queue and downsample photos via `ImageIO`.'],
          commonMistakes: ['Calling `captureSession.startRunning()` synchronously inside `viewDidLoad()` freezes camera launch for 400ms+ (Xcode flags main-thread UI hang!).', 'Holding full uncompressed `UIImage` copies inside arrays triggers Jetsam OOM crashes!'],
          terminology: [
            { term: 'PhotosPicker (PhotosUI)', definition: 'Modern iOS privacy-preserving gallery sheet needing zero library permissions.' },
            { term: 'Jetsam (OOM Kill)', definition: 'iOS kernel memory watchdog immediately killing apps exceeding RAM budgets from large decoded bitmaps.' }
          ],
          code: `func selectPhotoFlow(needsSingleUserPick: Bool) -> String {\n  return needsSingleUserPick ? "PHOTOSPICKER_ZERO_PERMISSION" : "REQUEST_PH_LIBRARY_AUTH"\n}\nprint(selectPhotoFlow(needsSingleUserPick: true))\nprint(selectPhotoFlow(needsSingleUserPick: false))`,
          expectedOutput: 'PHOTOSPICKER_ZERO_PERMISSION\nREQUEST_PH_LIBRARY_AUTH',
          lineByLine: [{ line: 'needsSingleUserPick ? "PHOTOSPICKER_ZERO_PERMISSION"', explanation: 'Eliminates intimidating permission prompts on routine avatar uploads.' }],
          exercise: {
            title: 'Media Queue & Downsampling Audit',
            question: 'Return `"SAFE_MEDIA"` if `cameraOnBgQueue && usesImageIoDownsample`, else `"HANG_OR_JETSAM_RISK"` in Swift.',
            requirements: ['Verify non-blocking camera startup AND memory-safe ImageIO thumbnailing'],
            starterCode: `func mediaAudit(cameraOnBgQueue: Bool, usesImageIoDownsample: Bool) -> String {\n  return ""\n}\nprint(mediaAudit(cameraOnBgQueue: true, usesImageIoDownsample: true), mediaAudit(cameraOnBgQueue: false, usesImageIoDownsample: true))`,
            hint: 'Check both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'SAFE_MEDIA HANG_OR_JETSAM_RISK' }],
            solutionCode: `func mediaAudit(cameraOnBgQueue: Bool, usesImageIoDownsample: Bool) -> String {\n  return (cameraOnBgQueue && usesImageIoDownsample) ? "SAFE_MEDIA" : "HANG_OR_JETSAM_RISK"\n}\nprint(mediaAudit(cameraOnBgQueue: true, usesImageIoDownsample: true), mediaAudit(cameraOnBgQueue: false, usesImageIoDownsample: true))`,
            solutionExplanation: 'Prevents UI stalls on camera mount and Jetsam out-of-memory kills.'
          },
          mcqs: [
            { q: 'Why does Apple recommend `PhotosPicker` (`PhotosUI`) cleanly over `PHPhotoLibrary.requestAuthorization` for avatar uploaders?', opts: ['Supports filters only', 'Out-of-process system picker needs **ZERO** photo-library permission dialogs AND protects user privacy cleanly!', 'Faster JPEG', 'Works only in Objective-C'], ans: 1, exp: 'Higher user trust + simpler permissions!' },
            { q: 'Why does Xcode log a purple warning when `avCaptureSession.startRunning()` runs directly inside `viewWillAppear` on `MainActor`?', opts: ['No camera', 'Starting camera hardware is blocking I/O—dispatch `startRunning()` onto a dedicated background serial queue!', 'Missing `SwiftData`', 'ATS warning'], ans: 1, exp: 'Keeps navigation transitions butter smooth at 120fps.' },
            { q: 'Memory-efficient Apple framework downsampling 48MP HEIC images directly into 400px thumbnails without allocating a giant full UIImage buffer first?', opts: ['`UserDefaults`', '`ImageIO` (`CGImageSourceCreateThumbnailAtIndex` with `kCGImageSourceThumbnailMaxPixelSize`)!', '`SwiftUI.Canvas`', '`JSONDecoder`'], ans: 1, exp: 'Cuts decoded photo peak memory up to 95%, avoiding Jetsam crashes!' },
            { q: 'Behavior when an iOS user chooses **"Select Photos..." (Limited Access)** on `PHPhotoLibrary`?', opts: ['App sees everything', 'App sees ONLY those user-selected photos—avoid repeatedly nagging users for `"Full Access"` cleanly!', 'App crashes', 'Zero photos forever'], ans: 1, exp: 'Support `.limited` status respectfully via `presentLimitedLibraryPicker` only when user asks to add more!' },
            { q: 'Mandatory `Info.plist` key before launching `AVCaptureSession` camera preview cleanly on iPhone?', opts: ['`NSUserTrackingUsageDescription`', '`NSCameraUsageDescription`!', '`CFBundleVersion`', '`AppGroup`'], ans: 1, exp: 'Missing key terminates with OS `SIGABRT` privacy trap immediately!' }
          ]
        },
        {
          id: 'ios-corelocation-mapkit',
          title: 'CoreLocation (`CLLocationUpdate`), Geofencing & Modern MapKit SwiftUI',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['Modern iOS 17 async CLLocationUpdate.liveUpdates()', 'WhenInUse vs Always progressive permission upgrade', 'Handling Reduced Accuracy (Approximate Location) gracefully', 'Declarative SwiftUI MapKit Map + Marker/Annotation'],
          shortSummary: 'Stream battery-friendly locations using modern async `CLLocationUpdate.liveUpdates()`, honor **Approximate Location** privacy settings, and render declarative SwiftUI **MapKit** markers.',
          whyImportant: 'Requesting `Always` location upfront gets rejected by both users and Apple App Review—and ignoring iOS Approximate Location breaks radius assumptions cleanly!',
          realWorldUse: 'Nearby venue finders, delivery maps, fitness runs, and weather city lookup.',
          explanation: [
            'Always request **`requestWhenInUseAuthorization()`** first when location is genuinely needed; escalate to `Always` ONLY later if continuous background monitoring truly requires it AND explain why!',
            'Use modern async `for try await update in CLLocationUpdate.liveUpdates()` inside `.task` (automatically respects lifecycle pause/cancellation!), and gracefully support Approximate Location (`accuracyAuthorization == .reducedAccuracy`).'
          ],
          howItWorks: 'CoreLocation balances GPS, Wi-Fi, and cellular triangulation cleanly via power-budgeted `CLLocationUpdate` configurations.',
          syntax: `for try await update in CLLocationUpdate.liveUpdates() { if let loc = update.location { ... } }`,
          keyRules: ['Start with `.whenInUse` location authorization—never demand `.always` on first launch.', 'Support iOS 14+ `.reducedAccuracy` Approximate Location gracefully without blocking basic city/weather screens.'],
          commonMistakes: ['Spinning tight continuous GPS (`kCLLocationAccuracyBestForNavigation`) cleanly when merely checking a user’s city drains iPhone batteries fast!', 'Missing `NSLocationWhenInUseUsageDescription` in `Info.plist` silently prevents the permission alert from ever appearing!'],
          terminology: [
            { term: 'CLLocationUpdate.liveUpdates()', definition: 'iOS 17+ async `AsyncSequence` replacing legacy `CLLocationManagerDelegate` boilerplate cleanly.' },
            { term: 'Reduced Accuracy Mode', definition: 'iOS privacy setting sharing city-level ~5km location bubbles cleanly instead of exact street GPS coordinates.' }
          ],
          code: `func locPromptOrder(needsBgGeofence: Bool, hasWhenInUse: Bool) -> String {\n  if !hasWhenInUse { return "REQUEST_WHEN_IN_USE_FIRST" }\n  return needsBgGeofence ? "UPGRADE_TO_ALWAYS_WITH_RATIONALE" : "WHEN_IN_USE_SUFFICIENT"\n}\nprint(locPromptOrder(needsBgGeofence: true, hasWhenInUse: false))`,
          expectedOutput: 'REQUEST_WHEN_IN_USE_FIRST',
          lineByLine: [{ line: 'if !hasWhenInUse', explanation: 'Enforces Apple’s mandatory progressive `WhenInUse -> Always` location permission flow.' }],
          exercise: {
            title: 'Location Precision & Permission Router',
            question: 'Write Swift `mapPrecision(reducedAccuracy: Bool, needsTurnByTurn: Bool) -> String` returning `"ASK_TEMP_FULL_OR_CITY_OK"` if `reducedAccuracy && needsTurnByTurn`, `"CITY_RADIUS_OK"` if `reducedAccuracy`, else `"EXACT_GPS"`.',
            requirements: ['Handle Approximate Location cleanly without hard crashes or dead UI'],
            starterCode: `func mapPrecision(reducedAccuracy: Bool, needsTurnByTurn: Bool) -> String {\n  return ""\n}\nprint(mapPrecision(reducedAccuracy: true, needsTurnByTurn: false), mapPrecision(reducedAccuracy: false, needsTurnByTurn: true))`,
            hint: 'Check `reducedAccuracy` first.',
            testCases: [{ input: '', expectedOutput: 'CITY_RADIUS_OK EXACT_GPS' }],
            solutionCode: `func mapPrecision(reducedAccuracy: Bool, needsTurnByTurn: Bool) -> String {\n  if reducedAccuracy { return needsTurnByTurn ? "ASK_TEMP_FULL_OR_CITY_OK" : "CITY_RADIUS_OK" }\n  return "EXACT_GPS"\n}\nprint(mapPrecision(reducedAccuracy: true, needsTurnByTurn: false), mapPrecision(reducedAccuracy: false, needsTurnByTurn: true))`,
            solutionExplanation: 'Respects user Approximate Location toggles cleanly.'
          },
          mcqs: [
            { q: 'Why does calling `manager.requestAlwaysAuthorization()` BEFORE ever holding `WhenInUse` FAIL or frustrate iOS users?', opts: ['Deprecated', 'iOS requires escalating progressively (`WhenInUse` first -> `Always` later only when needed with rationale)!', 'Needs GPS off', 'Android rule'], ans: 1, exp: 'Respects least-privilege privacy naturally.' },
            { q: 'Modern iOS 17+ CoreLocation API letting Swift `.task` consume coordinates cleanly with `for try await`?', opts: ['`CLLocationListener`', '`CLLocationUpdate.liveUpdates()`!', '`Timer.publish`', '`NSURLConnection`'], ans: 1, exp: 'Automatically ties async location listening to Swift structured concurrency cancellation!' },
            { q: 'How should a weather or local events app handle users disabling **"Precise Location"** in iOS Settings?', opts: ['Lock app completely', 'Use Approximate Location smoothly for city-level forecasts & local radius results!', 'Spam alert every 5s', 'Hardcode Cupertino'], ans: 1, exp: 'Or request temporary one-session precision solely for turn-by-turn navigation.' },
            { q: 'What happens quietly if `NSLocationWhenInUseUsageDescription` is absent from `Info.plist` when calling `requestWhenInUseAuthorization()`?', opts: ['Shows generic Apple text', 'iOS ignores the call silently (`authorized = .notDetermined`) without ever displaying the prompt!', 'Uploads crash', 'Switches to `Always`'], ans: 1, exp: 'Always verify usage strings inside `Info.plist`.' },
            { q: 'Modern iOS 17 SwiftUI MapKit API plotting clean pin annotations directly inside SwiftUI `body` without `UIViewRepresentable`?', opts: ['`MKView`', '`Map(position: $camera) { Marker("Hub", coordinate: coord) }`!', '`AnnotationCanvas`', '`ZStack`'], ans: 1, exp: 'First-class pure SwiftUI MapKit support.' }
          ]
        },
        {
          id: 'ios-appclips-spotlight-modular',
          title: 'Modular Swift Packages, XCFrameworks, Spotlight & App Clips',
          chapterTitle: 'Chapter 4: Signing & Release',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Extracting :CoreNetwork & :DesignSystem into local Swift Packages', 'Clean incremental Xcode build speed', 'CoreSpotlight indexing app tracks in iPhone Search', 'App Clips (<15MB) instant NFC/QR mini-experiences'],
          shortSummary: 'Speed up Xcode builds via modular local **Swift Packages**, distribute precompiled **XCFrameworks**, surface lessons inside iOS **Spotlight**, and ship instant `<15MB` **App Clips**.',
          whyImportant: 'Giant single-target Xcode projects rebuild 500 Swift files slowly on small edits—extracting cohesive SPM feature/core packages accelerates incremental compilation and preview stability dramatically!',
          realWorldUse: 'Large iOS codebases, Spotlight in-app deep links, and instant App Clips.',
          explanation: [
            'Split a growing Xcode app into focused local **Swift Packages** (`Domain`, `Networking`, `DesignSystem`, `FeatureTracks`) inside `Packages/`—improving Xcode SwiftUI `#Preview` build reliability and enforcing clean acyclic module boundaries!',
            'Index saved offline tracks/notes via **`CSSearchableIndex.default()`** so typing `"SwiftUI"` on iPhone Home Swipe searches right into your screen cleanly.'
          ],
          howItWorks: 'Local Swift Packages compile independently as modular `.swiftmodule` boundaries, cached cleanly across unrelated target rebuilds.',
          syntax: `// Local SPM Modularization: App Target -> Feature Packages -> Core Packages (zero circular links!)`,
          keyRules: ['Keep local SPM modules acyclic with minimal imports so `#Preview` compiles sub-second.', 'Keep App Clip targets tiny (uncompressed `<15MB` limit—reuse lightweight shared Swift Packages!).'],
          commonMistakes: ['Putting ALL 40 shared dependencies into one bloated `SharedUtils` SPM package slows every single package cleanly!', 'Distributing universal third-party SDKs as plain `.framework` instead of modern `.xcframework` (lacks Apple Silicon Simulator + Device slices together!).'],
          terminology: [
            { term: 'Local Swift Package', definition: 'Self-contained SPM module inside your repository isolating features cleanly and accelerating incremental Xcode builds.' },
            { term: 'XCFramework', definition: 'Modern multi-architecture binary bundle supporting iOS Device (`arm64`) + Apple Silicon/Intel Simulator cleanly in one archive.' }
          ],
          code: `func checkModularSize(appClipMb: Double, usesSharedPkg: Bool) -> String {\n  if appClipMb > 15.0 { return "EXCEEDS_APPCLIP_LIMIT" }\n  return usesSharedPkg ? "MODULAR_FAST_BUILD" : "EXTRACT_LOCAL_SPM"\n}\nprint(checkModularSize(appClipMb: 6.4, usesSharedPkg: true))`,
          expectedOutput: 'MODULAR_FAST_BUILD',
          lineByLine: [{ line: 'appClipMb > 15.0', explanation: 'Respects Apple’s strict App Clip uncompressed download budget.' }],
          exercise: {
            title: 'Modular iOS Package & Binary Audit',
            question: 'Write Swift `iosModCheck(binaryKind: String, acyclicSpm: Bool) -> String` returning `"XCFRAMEWORK_SPM_OK"` if `binaryKind == "xcframework" && acyclicSpm`, else `"FIX_MODULAR_SETUP"`.',
            requirements: ['Verify multi-slice `.xcframework` distribution and acyclic local SPM graph'],
            starterCode: `func iosModCheck(binaryKind: String, acyclicSpm: Bool) -> String {\n  return ""\n}\nprint(iosModCheck(binaryKind: "xcframework", acyclicSpm: true), iosModCheck(binaryKind: "fat-framework", acyclicSpm: true))`,
            hint: 'Check both conditions cleanly.',
            testCases: [{ input: '', expectedOutput: 'XCFRAMEWORK_SPM_OK FIX_MODULAR_SETUP' }],
            solutionCode: `func iosModCheck(binaryKind: String, acyclicSpm: Bool) -> String {\n  return (binaryKind == "xcframework" && acyclicSpm) ? "XCFRAMEWORK_SPM_OK" : "FIX_MODULAR_SETUP"\n}\nprint(iosModCheck(binaryKind: "xcframework", acyclicSpm: true), iosModCheck(binaryKind: "fat-framework", acyclicSpm: true))`,
            solutionExplanation: 'Supports Apple Silicon simulators + physical iPhones cleanly alongside fast Xcode incremental builds.'
          },
          mcqs: [
            { q: 'Top architectural payoff of splitting monolithic Xcode apps into **Local Swift Packages** (`CoreNetwork`, `DesignSystem`, `FeatureHome`)?', opts: ['Smaller App Icon', 'Faster incremental `#Preview` compiles, isolated unit tests, and strict dependency boundaries!', 'Skips App Review', 'Removes Keychain'], ans: 1, exp: 'SwiftUI `#Preview`s compile just their own lightweight feature package!' },
            { q: 'Modern Apple binary distribution format cleanly bundling BOTH `arm64` physical iPhone AND `arm64` Apple Silicon Mac Simulator slices together?', opts: ['Legacy `lipo` fat `.framework`', '**`.xcframework`** (`xcodebuild -create-xcframework`)!', '`.jar`', '`.dylib`'], ans: 1, exp: 'Old fat `.framework` slices collide (`arm64` device vs `arm64` simulator) on Apple Silicon Macs!' },
            { q: 'Framework surfacing a user’s bookmarked lessons directly inside iPhone’s global home-screen Swipe Down Search?', opts: ['`UserDefaults`', '**`CoreSpotlight`** (`CSSearchableItem`)!', '`AVFoundation`', '`BGTaskScheduler`'], ans: 1, exp: 'Pairs cleanly with `NSUserActivity` / `.onContinueUserActivity` deep linking!' },
            { q: 'Size constraint keeping **iOS App Clips** launchable instantaneously right from QR/NFC tags without downloading the full app?', opts: ['200 MB', 'Strict **`< 15 MB`** (uncompressed — higher on iOS 16+ NFC/Safari Smart Banners, stay minimal)!', '4 GB', '500 KB'], ans: 1, exp: 'Share lean core SPM targets between Full App and App Clip!' },
            { q: 'Apple’s managed first-party CI/CD workflow runner built cleanly into App Store Connect & Xcode?', opts: ['Jenkins', '**Xcode Cloud**!', 'CircleCI only', 'Gradle'], ans: 1, exp: 'Handles automated signing, Swift Testing runs, & TestFlight uploads effortlessly.' }
          ]
        },
        {
          id: 'ios-activitykit-dynamic-island',
          title: 'Live Activities (ActivityKit), Dynamic Island & APNs Token Pushes',
          chapterTitle: 'Chapter 4: Live Activities & Hardware',
          difficulty: 'Advanced',
          estimatedMinutes: 22,
          subtopics: ['ActivityAttributes & ActivityContent<State>', 'DynamicIsland Compact, Expanded & Minimal regions', 'Push-to-update Activity.pushTokenUpdates', '8-hour active lock screen lifecycle & Activity.end()'],
          shortSummary: 'Build real-time Lock Screen cards and **Dynamic Island** views with `ActivityKit`, defining immutable `ActivityAttributes`, mutable `ContentState` updates, and remote APNs push-to-update tokens.',
          whyImportant: 'Polling timers die in the background on iOS—`ActivityKit` + APNs `apns-push-type: liveactivity` keeps ride status, food delivery, or workout timers fresh with minimal battery impact.',
          realWorldUse: 'Uber ride arrival countdowns, Flighty gate updates, Pomodoro study timers, and sports scorebars.',
          prerequisites: ['WidgetKit & APNs certificates overview', 'Swift Concurrency AsyncSequence'],
          explanation: ['An `ActivityAttributes` struct separates static start-time properties (e.g., `orderId`) from dynamic mutable `ContentState` values updated locally via `await activity.update(using:)` or remotely via `activity.pushTokenUpdates` sent to APNs.'],
          howItWorks: 'iOS enforces an 8-hour active runtime limit cleanly (plus 4 hours visible on Lock Screen) unless explicitly ended early via `activity.end(finalContent, dismissalPolicy:)`.',
          syntax: 'let activity = try Activity.request(attributes: attr, content: .init(state: st, staleDate: nil), pushType: .token)',
          keyRules: ['Keep `ActivityAttributes.ContentState` small (`< 4 KB` serialized JSON) so remote APNs Live Activity pushes succeed reliably', 'Always invoke `await activity.end(..., dismissalPolicy: .default)` once a ride or study sprint finishes cleanly', 'Provide all Dynamic Island layout variants (`expanded`, `compactLeading`, `compactTrailing`, `minimal`) inside `ActivityConfiguration`'],
          commonMistakes: ['Attempting to fetch HTTP requests inside the Live Activity view instead of pushing `ContentState` payloads from the app or APNs', 'Forgetting to call `activity.end()` after completion, leaving finished tasks lingering on Lock Screen for 4+ hours'],
          terminology: [
            { term: 'ActivityAttributes', definition: 'Protocol pairing immutable launch attributes with a nested `Codable & Hashable` `ContentState` payload.' },
            { term: 'pushType: .token', definition: 'Requests a per-activity APNs device token delivered via `activity.pushTokenUpdates` for background remote updates.' }
          ],
          code: `func liveActivityAction(isCompleted: Bool, payloadBytes: Int) -> String {
  guard payloadBytes <= 4096 else { return "ERR_PAYLOAD_TOO_LARGE" }
  return isCompleted ? "END_ACTIVITY" : "UPDATE_CONTENT_STATE"
}
print(liveActivityAction(isCompleted: false, payloadBytes: 640))
print(liveActivityAction(isCompleted: true, payloadBytes: 640))`,
          expectedOutput: 'UPDATE_CONTENT_STATE\nEND_ACTIVITY',
          lineByLine: [
            { line: 'guard payloadBytes <= 4096 else ...', explanation: 'Enforces APNs ~4 KB Live Activity payload budget cleanly.' },
            { line: 'return isCompleted ? "END_ACTIVITY" : ...', explanation: 'Transitions completed live sessions promptly to `activity.end(...)`.' },
            { line: 'print(liveActivityAction(...))', explanation: 'Outputs clean Live Activity lifecycle transitions.' }
          ],
          exercise: {
            title: 'Live Activity Lifecycle & Payload Guard',
            question: 'Write Swift `liveActivityGuard(bytes: Int, finished: Bool) -> String` returning `"REJECT_SIZE"` if `bytes > 4096`, `"END_LIVE"` if `finished`, else `"PUSH_UPDATE"`.',
            requirements: ['Protect APNs payload ceiling and clean up finished Live Activities promptly'],
            starterCode: `func liveActivityGuard(bytes: Int, finished: Bool) -> String {
  return ""
}
print(liveActivityGuard(bytes: 512, finished: false), liveActivityGuard(bytes: 512, finished: true), liveActivityGuard(bytes: 5000, finished: false))`,
            hint: 'Check `bytes > 4096` first, then branch on `finished`.',
            testCases: [{ input: '', expectedOutput: 'PUSH_UPDATE END_LIVE REJECT_SIZE' }],
            solutionCode: `func liveActivityGuard(bytes: Int, finished: Bool) -> String {
  if bytes > 4096 { return "REJECT_SIZE" }
  return finished ? "END_LIVE" : "PUSH_UPDATE"
}
print(liveActivityGuard(bytes: 512, finished: false), liveActivityGuard(bytes: 512, finished: true), liveActivityGuard(bytes: 5000, finished: false))`,
            solutionExplanation: 'Models real APNs Live Activity constraints cleanly.'
          },
          mcqs: [
            { q: 'Strict serialized payload ceiling for remote APNs updates targeting an iOS **Live Activity**?', opts: ['10 MB', '**`4 KB` (4096 bytes)**!', '128 bytes', 'Unlimited'], ans: 1, exp: 'Only pass concise `ContentState` fields (`status`, `etaTimestamp`, `step`)!' },
            { q: 'How long can an active `ActivityKit` Live Activity run before iOS ends its active updates automatically?', opts: ['30 seconds', 'Up to **8 hours** active (+ 4 hours lingering on Lock Screen unless ended early)!', '30 days', '5 minutes'], ans: 1, exp: 'Call `await activity.end(...)` early when finished!' },
            { q: 'Why does `ActivityConfiguration` declare `compactLeading`, `compactTrailing`, `minimal`, AND `expanded`?', opts: ['Different iPhone colors', 'Dynamic Island morphs cleanly between single pill, split dual-app minimal badges, and long-press expanded cards!', 'Mac menu bar', 'CarPlay only'], ans: 1, exp: 'Missing a compact or minimal variant breaks Dynamic Island transitions when 2 apps run together.' },
            { q: 'Where do remote `ContentState` updates come from when your app is suspended cleanly in the background?', opts: ['`Timer.scheduledTimer`', 'Signed **APNs** requests with `apns-push-type: liveactivity` sent to `activity.pushTokenUpdates`!', '`DispatchQueue.global`', '`NotificationCenter`'], ans: 1, exp: 'Zero background polling battery drain!' },
            { q: 'How do you display an automatically counting elapsed/remaining clock inside a static Live Activity snapshot without 1s pushes?', opts: ['Push every second', 'Use **`Text(targetDate, style: .timer)`** or `ProgressView(timerInterval:)`!', 'Run `while true`', 'JavaScript'], ans: 1, exp: 'SpringBoard ticks countdown UI natively on Lock Screen & Dynamic Island!' }
          ]
        },
        {
          id: 'ios-corehaptics-bluetooth-nfc',
          title: 'CoreBluetooth (BLE), CoreNFC Tag Reading & CoreHaptics Tactile Feedback',
          chapterTitle: 'Chapter 4: Live Activities & Hardware',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['CBCentralManager & peripheral characteristic discovery', 'NFCNDEFReaderSession contactless tag reading', 'UIImpactFeedbackGenerator & CHHapticEngine custom waveforms', 'Info.plist hardware usage descriptions & capability entitlements'],
          shortSummary: 'Connect physical hardware peripherals safely on iOS using **CoreBluetooth** (`CBCentralManager`), read NDEF tags with **CoreNFC**, and deliver crisp tactile feedback with **CoreHaptics** / `sensoryFeedback`.',
          whyImportant: 'Skipping `NSBluetoothAlwaysUsageDescription`, `NFCReaderUsageDescription`, or `CoreNFC` entitlements crashes iOS apps immediately at runtime when hardware sessions open.',
          realWorldUse: 'Smartwatch/fitness tracker syncing, smart lock NFC tap pairing, & precision tactile UI confirmations.',
          prerequisites: ['iOS Entitlements & Info.plist usage keys'],
          explanation: ['Wait cleanly for `centralManagerDidUpdateState` (`central.state == .poweredOn`) before calling `scanForPeripherals(withServices:)`. Use `NFCNDEFReaderSession` with NFC entitlements to scan hardware tags, and prefer declarative `.sensoryFeedback(.success, trigger:)` or `UIImpactFeedbackGenerator` `prepare()` ahead of rapid interactions.'],
          howItWorks: 'Apple gates Bluetooth LE and NFC behind explicit `Info.plist` purpose strings and physical-device entitlement checks, surfacing system OS prompts upon first session activation.',
          syntax: 'Button("Unlock") { locked.toggle() }.sensoryFeedback(.impact(weight: .medium), trigger: locked)',
          keyRules: ['Always wait for `central.state == .poweredOn` inside `centralManagerDidUpdateState` before scanning BLE peripherals', 'Include specific `Info.plist` keys (`NSBluetoothAlwaysUsageDescription`, `NFCReaderUsageDescription`) before opening hardware sessions', 'Call `generator.prepare()` briefly before tactile triggers or use `.sensoryFeedback()` declaratively in SwiftUI'],
          commonMistakes: ['Calling `central.scanForPeripherals()` right inside `init()` before `central.state` reaches `.poweredOn` (silently ignored!)', 'Testing CoreNFC or CoreHaptics inside the Xcode Simulator (many hardware radios require a real physical iPhone)'],
          terminology: [
            { term: 'CBCentralManager', definition: 'CoreBluetooth host controller scanning, connecting, and reading GATT services/characteristics from BLE devices.' },
            { term: 'NFCNDEFReaderSession', definition: 'CoreNFC session controller presenting iOS’s native "Ready to Scan" NFC sheet.' }
          ],
          code: `func bleScanGuard(poweredOn: Bool, hasUsageKey: Bool) -> String {
  guard hasUsageKey else { return "ERR_MISSING_PLIST_KEY" }
  return poweredOn ? "BLE_SCAN_STARTED" : "WAIT_POWERED_ON"
}
print(bleScanGuard(poweredOn: true, hasUsageKey: true), bleScanGuard(poweredOn: false, hasUsageKey: true))`,
          expectedOutput: 'BLE_SCAN_STARTED WAIT_POWERED_ON',
          lineByLine: [
            { line: 'guard hasUsageKey else { return "ERR_MISSING_PLIST_KEY" }', explanation: 'Prevents instant TCC `NSBluetoothAlwaysUsageDescription` crash.' },
            { line: 'return poweredOn ? "BLE_SCAN_STARTED" : "WAIT_POWERED_ON"', explanation: 'Delays BLE scan safely until `centralManagerDidUpdateState` reports `.poweredOn`.' },
            { line: 'print(bleScanGuard(...))', explanation: 'Prints deterministic hardware guard status.' }
          ],
          exercise: {
            title: 'BLE & NFC Hardware Gate',
            question: 'Write Swift `hardwareSessionStatus(hasEntitlement: Bool, radioReady: Bool) -> String` returning `"SESSION_ACTIVE"` when both are true else `"ABORT_OR_WAIT"`.',
            requirements: ['Enforce Apple hardware entitlement + powered-on radio precondition cleanly'],
            starterCode: `func hardwareSessionStatus(hasEntitlement: Bool, radioReady: Bool) -> String {
  return ""
}
print(hardwareSessionStatus(hasEntitlement: true, radioReady: true), hardwareSessionStatus(hasEntitlement: false, radioReady: true))`,
            hint: 'Check `hasEntitlement && radioReady` cleanly.',
            testCases: [{ input: '', expectedOutput: 'SESSION_ACTIVE ABORT_OR_WAIT' }],
            solutionCode: `func hardwareSessionStatus(hasEntitlement: Bool, radioReady: Bool) -> String {
  return (hasEntitlement && radioReady) ? "SESSION_ACTIVE" : "ABORT_OR_WAIT"
}
print(hardwareSessionStatus(hasEntitlement: true, radioReady: true), hardwareSessionStatus(hasEntitlement: false, radioReady: true))`,
            solutionExplanation: 'Prevents silent BLE scan drops and missing-entitlement NFC failures.'
          },
          mcqs: [
            { q: 'Why does calling `centralManager.scanForPeripherals(...)` immediately on the line after creating `CBCentralManager()` fail silently?', opts: ['Wrong Swift version', 'You must wait until `centralManagerDidUpdateState` fires with `central.state == .poweredOn`!', 'Bluetooth needs Wi-Fi', 'Missing Dark Mode'], ans: 1, exp: 'Scanning before `.poweredOn` logs an API misuse warning and scans nothing.' },
            { q: 'Result when an iOS app instantiates `CBCentralManager` WITHOUT `NSBluetoothAlwaysUsageDescription` in `Info.plist`?', opts: ['Quietly prompts later', 'iOS terminates the process immediately due to missing **TCC privacy purpose string**!', 'Auto-generates text', 'Uses Wi-Fi instead'], ans: 1, exp: 'All TCC-protected hardware radios require explicit `Info.plist` descriptions!' },
            { q: 'Why should BLE scans pass explicit GATT `serviceUUIDs` rather than `scanForPeripherals(withServices: nil)` when running in the background?', opts: ['Shorter array', 'Background CoreBluetooth scanning on iOS REQUIRES non-nil `serviceUUIDs` & `bluetooth-central` background mode!', 'Nil breaks Swift', 'Battery doubles'], ans: 1, exp: 'Wildcard scans only execute in foreground and waste radio power.' },
            { q: 'Cleanest modern SwiftUI modifier (iOS 17+) triggering system-synchronized haptic ticks when a counter or success state changes?', opts: ['`AVAudioPlayer`', '**`.sensoryFeedback(.success, trigger: count)`**!', '`Text.bold()`', '`DragGesture()`'], ans: 1, exp: 'Zero `UIImpactFeedbackGenerator` boilerplate needed in SwiftUI!' },
            { q: 'Two prerequisites before calling `NFCNDEFReaderSession.begin()` on iOS?', opts: ['Only `UIKit`', 'Near Field Communication Tag Reading **Capability/Entitlement** AND `NFCReaderUsageDescription` in `Info.plist`!', 'StoreKit 2', 'App Clip URL'], ans: 1, exp: 'Without the NFC entitlement, `begin()` immediately invalidates with security error.' }
          ]
        }
      ]
    },
    {
      id: 'ios-m5-projects-interview',
      title: 'Module 5: Projects & Senior iOS Engineering Interview Prep',
      description: 'Synthesize senior iOS interviews plus Beginner, Intermediate, and Capstone native iOS Swift applications.',
      topics: [
        {
          id: 'ios-interview-prep',
          title: 'Top iOS Interview Questions (ARC, Concurrency, Keychain, Lifecycle, Profiling)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['weak vs unowned ARC retain cycles', 'Keychain persistence across app deletion', 'URLSession HTTP status + Actor Reentrancy', 'Instruments Time Profiler vs Leaks in Release'],
          shortSummary: 'Synthesize battle-tested iOS engineering mastery cleanly: `[weak self]` vs `unowned`, Keychain vs UserDefaults, `HTTPURLResponse` + Actor Reentrancy, PrivacyInfo, and Instruments profiling.',
          whyImportant: 'Senior iOS interviews probe real system edge cases—knowing Keychain reinstall retention, `0x8badf00d` watchdogs, and Actor reentrancy distinguishes seasoned Apple platform engineers.',
          realWorldUse: 'Senior iOS Engineer interviews and App Store launch technical audits.',
          explanation: [
            'Be ready to trace ARC retain cycles (`weak` vs `unowned` vs `@MainActor`), explain Keychain survival past uninstall, describe Swift 6 actor reentrancy across `await`, and defend `PrivacyInfo.xcprivacy` + `PhotosPicker` + StoreKit 2 `Transaction.updates`.',
            'Always profile CPU/Memory strictly on **Release `-O`** (`Cmd+I` Instruments) and verify every release has matching `.dSYM` symbol files!'
          ],
          howItWorks: 'Unites Swift compile-time safety (`Sendable`, ARC, Codable) cleanly with iOS OS Sandbox, Watchdog, and App Review contracts.',
          syntax: `// iOS Mastery: [weak self] + @MainActor + HTTPURLResponse + Keychain + StoreKit 2 + PrivacyInfo + dSYM`,
          keyRules: ['Keep Main Thread fast (`0x8badf00d` prevention) and use `[weak self]` in long-lived escaping closures.', 'Secure tokens in Keychain, clear on fresh reinstall, and enforce strict HTTPS ATS.'],
          commonMistakes: ['Claiming `UserDefaults` encrypts secrets or assuming iOS uninstall wipes Keychain!'],
          terminology: [
            { term: 'Jetsam vs Watchdog', definition: 'Jetsam kills for excessive RAM (un-downsampled 48MP images); Watchdog (`0x8badf00d`) kills for blocked Main Thread!' },
            { term: 'ATS & PrivacyInfo', definition: 'Strict TLS transport enforcement and Apple Required-Reason API disclosures.' }
          ],
          code: `func iosInterview(_ q: String) -> String {\n  switch q {\n  case "crashCode": return "0x8badf00d Main-Thread Watchdog timeout"\n  case "reinstallBug": return "Keychain persists across app deletion"\n  default: return "[weak self] + Actor Reentrancy + Keychain + dSYM"\n  }\n}\nprint(iosInterview("crashCode"))\nprint(iosInterview("reinstallBug"))`,
          expectedOutput: '0x8badf00d Main-Thread Watchdog timeout\nKeychain persists across app deletion',
          lineByLine: [{ line: 'case "reinstallBug":', explanation: 'Highlights classic subtle iOS Keychain uninstall persistence quirk.' }],
          exercise: {
            title: 'iOS Crash & Compliance Triage Matrix',
            question: 'Return `"SAVE_TASK_IN_ACTOR"` for `"actorReentrancy"`, `"CHECK_HTTP_STATUS"` for `"htmlJsonCrash"`, `"ADD_SIGN_IN_APPLE"` for `"socialRejection"` in Swift.',
            requirements: ['Map top 3 senior iOS concurrency, networking, and App Review issues cleanly'],
            starterCode: `func triageIos(_ issue: String) -> String {\n  return ""\n}\nprint(triageIos("actorReentrancy"), triageIos("htmlJsonCrash"), triageIos("socialRejection"))`,
            hint: 'Use `switch issue` cleanly.',
            testCases: [{ input: '', expectedOutput: 'SAVE_TASK_IN_ACTOR CHECK_HTTP_STATUS ADD_SIGN_IN_APPLE' }],
            solutionCode: `func triageIos(_ issue: String) -> String {\n  switch issue {\n  case "actorReentrancy": return "SAVE_TASK_IN_ACTOR"\n  case "htmlJsonCrash": return "CHECK_HTTP_STATUS"\n  default: return "ADD_SIGN_IN_APPLE"\n  }\n}\nprint(triageIos("actorReentrancy"), triageIos("htmlJsonCrash"), triageIos("socialRejection"))`,
            solutionExplanation: 'Addresses exact real-world concurrency, networking, and Apple review failures.'
          },
          mcqs: [
            { q: 'Why does an iPhone user who deleted & freshly reinstalled your app sometimes land immediately logged in unless prevented?', opts: ['UserDefaults synced', '**iOS Keychain** items persist across app deletion cleanly unless wiped on fresh first-launch flag!', 'SwiftData backed up', 'TestFlight cache'], ans: 1, exp: 'Flag `UserDefaults` on first boot to purge leftover Keychain tokens cleanly.' },
            { q: 'Crash hex `0x8badf00d` inside an Xcode crash log indicates:', opts: ['Corrupt PNG', 'App blocked Main Thread / `didFinishLaunching` / Background expiration beyond iOS **Watchdog** time limit!', 'Missing Keychain', 'Bad Dark Mode'], ans: 1, exp: 'Keep launch and foreground transitions fast and async.' },
            { q: 'Best practice preventing Actor Reentrancy from dispatching 2 concurrent JWT refreshes inside an `actor AuthClient`?', opts: ['Use `[unowned self]`', 'Cache `var activeTask: Task<Token, Error>?` **BEFORE** reaching `await`!', 'Use `sleep(1)`', 'Disable `@MainActor`'], ans: 1, exp: 'Concurrent awaits join the exact same active Task cleanly.' },
            { q: 'Why test scrolling speed and leaks inside Instruments on **Release (`-O`)** rather than Debug (`Cmd+R`)?', opts: ['Darker font', 'Debug disables compiler optimizations & ARC cleanup checks run vastly slower than shipping `-O` Release binaries!', 'Simulator blocks Release', 'No Instruments in Debug'], ans: 1, exp: 'Always profile Release builds.' },
            { q: 'Safest way to let users upload an avatar photo from iPhone Photo Library without triggering broad privacy warnings?', opts: ['Ask Full Library access upfront', 'Use Apple **`PhotosPicker`**, which runs out-of-process with zero permission dialogs needed!', 'Scan Documents/', 'Copy Pasteboard'], ans: 1, exp: 'Downsample selected image cleanly with `ImageIO` afterward.' }
          ]
        },
        {
          id: 'ios-project-beginner',
          title: 'Project 1 (Beginner): Protocol-Backed URLSession Codable Client',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['Decodable Sendable DTO models', 'HTTPURLResponse status code guard', 'Injected protocol client + Swift Testing mock spec', 'MainActor @Observable ViewModel binding'],
          shortSummary: 'Build Project 1: a clean async/await REST API client & `@Observable` ViewModel decoding `Codable` DTOs safely behind an HTTP status guard and tested cleanly offline.',
          whyImportant: 'Establishes clean iOS networking foundations eliminating silent 404/500 JSON parse errors and untestable singletons.',
          realWorldUse: 'Every production REST feature module in iOS.',
          explanation: ['Validate `(200..<300).contains(http.statusCode)` cleanly before JSON decoding, handle `CancellationError` without flashing red alerts, and cover decoding + error states in Swift Testing.'],
          howItWorks: 'Injected `TrackService` protocol swaps real `URLSession` cleanly for instant unit-test doubles.',
          syntax: `protocol TrackAPI: Sendable { func fetchAll() async throws -> [TrackDTO] }`,
          keyRules: ['Keep DTOs `Sendable` and verify `HTTPURLResponse.statusCode` explicitly.', 'Ignore `CancellationError` / `URLError.cancelled` gracefully in ViewModels.'],
          commonMistakes: ['Calling `URLSession.shared` statically inside Views/ViewModels makes offline unit tests brittle.'],
          terminology: [{ term: 'Protocol-Injected Client', definition: 'Swappable network abstraction allowing deterministic offline unit testing cleanly.' }],
          code: `func decodeMock(status: Int, count: Int) -> String {\n  guard (200..<300).contains(status) else { return "HTTP_ERR_\\(status)" }\n  return "DECODED_\\(count)_TRACKS"\n}\nprint(decodeMock(status: 200, count: 29))\nprint(decodeMock(status: 502, count: 0))`,
          expectedOutput: 'DECODED_29_TRACKS\nHTTP_ERR_502',
          lineByLine: [{ line: 'guard (200..<300).contains(status)', explanation: 'Rejects 4xx/5xx HTML payloads prior to attempting `JSONDecoder.decode`.' }],
          exercise: {
            title: 'HTTP Status & SnakeCase DTO Mapper',
            question: 'Write Swift `handleDtoResponse(status: Int, title: String) -> String` returning `"ERR:\\(status)"` outside `200..<300`, else `"OK:\\(title)"`.',
            requirements: ['Enforce 2xx HTTP validation before accepting decoded title'],
            starterCode: `func handleDtoResponse(status: Int, title: String) -> String {\n  return ""\n}\nprint(handleDtoResponse(status: 200, title: "iOS"), handleDtoResponse(status: 404, title: "Err"))`,
            hint: 'Check `(200..<300).contains(status)` cleanly.',
            testCases: [{ input: '', expectedOutput: 'OK:iOS ERR:404' }],
            solutionCode: `func handleDtoResponse(status: Int, title: String) -> String {\n  return (200..<300).contains(status) ? "OK:\\(title)" : "ERR:\\(status)"\n}\nprint(handleDtoResponse(status: 200, title: "iOS"), handleDtoResponse(status: 404, title: "Err"))`,
            solutionExplanation: 'Guarantees clean typed network error surfaces.'
          },
          mcqs: [
            { q: 'Why inspect `HTTPURLResponse.statusCode` explicitly before running `JSONDecoder().decode(...)`?', opts: ['No reason', '`URLSession` resolves HTTP 404/500 responses without throwing—catching non-2xx avoids opaque HTML parse failures!', 'Faster Swift', 'Required for ARC'], ans: 1, exp: 'Separate HTTP domain errors cleanly.' },
            { q: 'Best `JSONDecoder` setting automatically converting backend `"estimated_minutes"` -> `estimatedMinutes`?', opts: ['Manual regex', '`.convertFromSnakeCase`!', '`.iso8601`', '`.base64`'], ans: 1, exp: 'Keep Swift struct properties idiomatic camelCase cleanly.' },
            { q: 'How test `401` and `500` client error handling in XCTest / Swift Testing WITHOUT live staging servers?', opts: ['Skip tests', 'Mock `URLProtocol` on an ephemeral `URLSessionConfiguration` (or protocol stub)!', 'Sleep 5s', 'Edit `Info.plist`'], ans: 1, exp: 'Runs reliably in milliseconds offline.' },
            { q: 'Why keep decoded DTO structs conforming cleanly to `Sendable`?', opts: ['Smaller size', 'Crosses background network actor boundaries safely back onto `@MainActor` ViewModels in Swift 6!', 'Avoids JSON', 'Required by Keychain'], ans: 1, exp: 'Prevents compiler concurrency errors cleanly.' },
            { q: 'How treat `CancellationError` cleanly inside ViewModel `catch` blocks?', opts: ['Flash red alert', 'Return quietly without displaying scary failure alerts when user popped back!', 'Crash', 'Clear Keychain'], ans: 1, exp: 'Suppresses benign navigation cancellations cleanly.' }
          ]
        },
        {
          id: 'ios-project-intermediate',
          title: 'Project 2 (Intermediate): Keychain Auth Client + Reentrancy-Safe Refresh Actor',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['Keychain wrapper + reinstall cleanup flag', 'Actor AuthClient coalescing single-flight refresh', 'ASWebAuthenticationSession PKCE + Sign in with Apple', 'SwiftData user-scoped notes cache'],
          shortSummary: 'Build Project 2: a production iOS Authentication & Persistence module combining **Keychain** token safety, reinstall stale-key wipe, a reentrancy-safe **Swift `actor`**, and **SwiftData** storage.',
          whyImportant: 'Fixes three classic iOS production vulnerabilities at once: Keychain uninstall zombies, parallel 401 refresh storms, and plaintext UserDefaults secrets.',
          realWorldUse: 'Real iOS mobile banking, LMS, and SaaS auth/persistence layers.',
          explanation: ['Store refresh tokens in Keychain (`AfterFirstUnlockThisDeviceOnly`), wipe stale Keychain data on fresh first-launch flag, coalesce parallel 401 refreshes in an `actor` storing `Task` before `await`, and purge SwiftData on Logout.'],
          howItWorks: 'Central `actor TokenStore` serializes reads/refreshes cleanly while SwiftData separates private records on sign-out.',
          syntax: `// Reentrancy-Safe Actor: if let existing = inFlight { return try await existing.value }`,
          keyRules: ['Cache active refresh `Task` synchronously inside `actor` BEFORE calling `await`.', 'Wipe stale Keychain items if fresh install (`!defaults.bool(forKey: "hasLaunched")`).'],
          commonMistakes: ['Testing login once without testing delete+reinstall or concurrent 401 bursts on boot!'],
          terminology: [{ term: 'Single-Flight Actor', definition: 'Swift `actor` coalescing multiple simultaneous expired-token calls onto ONE shared refresh `Task`.' }],
          code: `func refreshPolicy(hasInFlight: Bool, refreshUrlHit401: Bool) -> String {\n  if refreshUrlHit401 { return "FORCE_LOGOUT_CLEAR_KEYCHAIN" }\n  return hasInFlight ? "JOIN_SHARED_REFRESH_TASK" : "START_ONE_REFRESH_TASK"\n}\nprint(refreshPolicy(hasInFlight: true, refreshUrlHit401: false))\nprint(refreshPolicy(hasInFlight: false, refreshUrlHit401: true))`,
          expectedOutput: 'JOIN_SHARED_REFRESH_TASK\nFORCE_LOGOUT_CLEAR_KEYCHAIN',
          lineByLine: [{ line: 'if refreshUrlHit401', explanation: 'Stops infinite 401 refresh loops and clears expired Keychain tokens safely.' }],
          exercise: {
            title: 'Keychain & Auth Actor Flow Guard',
            question: 'Write Swift `authFlowStep(freshInstall: Bool, staleKeychain: Bool, tokenValid: Bool) -> String` returning `"WIPE_REINSTALL"` if `freshInstall && staleKeychain`, `"AUTH_READY"` if `tokenValid`, else `"LAUNCH_PKCE_SIGNIN"`.',
            requirements: ['Catch zombie Keychain credentials across reinstalls before routing auth cleanly'],
            starterCode: `func authFlowStep(freshInstall: Bool, staleKeychain: Bool, tokenValid: Bool) -> String {\n  return ""\n}\nprint(authFlowStep(freshInstall: true, staleKeychain: true, tokenValid: true), authFlowStep(freshInstall: false, staleKeychain: false, tokenValid: true))`,
            hint: 'Check `freshInstall && staleKeychain` first.',
            testCases: [{ input: '', expectedOutput: 'WIPE_REINSTALL AUTH_READY' }],
            solutionCode: `func authFlowStep(freshInstall: Bool, staleKeychain: Bool, tokenValid: Bool) -> String {\n  if freshInstall && staleKeychain { return "WIPE_REINSTALL" }\n  return tokenValid ? "AUTH_READY" : "LAUNCH_PKCE_SIGNIN"\n}\nprint(authFlowStep(freshInstall: true, staleKeychain: true, tokenValid: true), authFlowStep(freshInstall: false, staleKeychain: false, tokenValid: true))`,
            solutionExplanation: 'Prevents fresh-reinstall zombie sessions cleanly.'
          },
          mcqs: [
            { q: 'Why verify Keychain wipe on a clean fresh install (`UserDefaults` missing `"didLaunch"`)?', opts: ['Faster boot', 'iOS preserves old **Keychain** credentials even after app delete+reinstall!', 'Clears `Bundle.main`', 'Stops `0x8badf00d`'], ans: 1, exp: 'Avoids silently keeping deleted users logged in on shared phones.' },
            { q: 'What safeguards rotating refresh tokens when 4 screens simultaneously launch `URLSession` calls after token expiry?', opts: ['Launch sequentially always', 'Store single shared `Task<Token, Error>` inside an `actor` BEFORE hitting `await`!', 'Put token in `UserDefaults`', 'Restart app'], ans: 1, exp: 'Prevents concurrent refresh calls revoking token families.' },
            { q: 'Two mandatory App Review rules when implementing `"Sign in with Google"` in an iOS app?', opts: ['No rules', 'Include **Sign in with Apple** cleanly + open OAuth via `ASWebAuthenticationSession` (never embedded WebViews)!', 'Hide Logout', 'Use `WKWebView`'], ans: 1, exp: 'Compliance + security in one clean implementation.' },
            { q: 'What MUST happen inside the Logout cleanup handler besides deleting the Keychain item?', opts: ['Nothing', 'Clear in-memory caches, reset SwiftData user records, and revoke push token registration!', 'Delete app icon', 'Toggle Dark Mode'], ans: 1, exp: 'Leaves zero private residue across user switches.' },
            { q: 'Recommended background-friendly Keychain accessibility constant for silent push/sync access after first unlock?', opts: ['`kSecAttrAccessibleAfterFirstUnlockThisDeviceOnly`!', '`kSecAttrAccessibleAlways`', '`UserDefaults`', '`nil`'], ans: 0, exp: 'Locks secrets when rebooted before passcode unlock while permitting unlocked background work.' }
          ]
        },
        {
          id: 'ios-project-capstone',
          title: 'Project 3 (Capstone): App Store Production Architecture & Modular SPM Release',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['Acyclic Local SPM Modules + .xcframework', 'PrivacyInfo.xcprivacy + ATS + StoreKit 2 + App Groups', 'Instruments Time Profiler + Leaks + dSYM Archive', 'TestFlight -> 7-Day Phased Release + Review Checklist'],
          shortSummary: 'Synthesize Project 3 (Capstone): complete App Store-ready iOS architecture combining local SPM modularization, strict `PrivacyInfo.xcprivacy`/ATS security, WidgetKit App Groups, StoreKit 2 `Transaction.updates`, Instruments Release profiling, and 7-day Phased Releases.',
          whyImportant: 'Connects every Apple platform requirement cleanly into a disciplined release pipeline minimizing rejections, crashes, and technical debt.',
          realWorldUse: 'Real consumer/SaaS iOS apps scaled and shipped to millions on the Apple App Store.',
          explanation: ['Enforce acyclic local Swift Packages, keep `.dSYM` archives + `PrivacyInfo.xcprivacy` green, listen to `Transaction.updates` + share `App Groups` with Widgets, and release calmly via TestFlight -> 7-day Phased Release.'],
          howItWorks: 'Every layer enforces strict Apple sandbox safety, compile-time concurrency, and automated App Store Connect readiness.',
          syntax: `// iOS Capstone: Local SPM + PrivacyInfo + StoreKit2 + Keychain + Widget AppGroup + dSYM + Phased Release`,
          keyRules: ['Verify `PrivacyInfo.xcprivacy`, `NSAllowsArbitraryLoads=false`, `CFBundleVersion` bump, Demo Review credentials, and Account Deletion before Submit.', 'Monitor Xcode Organizer Hangs/Crashes continuously during 7-day Phased Rollout.'],
          commonMistakes: ['Shipping un-profiled `-Onone` guesses, missing `.dSYM`s, or skipping Account Deletion / Restore Purchases triggers immediate Store rejections!'],
          terminology: [{ term: 'App Store Release Readiness', definition: 'Comprehensive verification spanning code signing, PrivacyInfo, StoreKit 2, A11y, dSYM symbols, and Review Notes.' }],
          code: `func iosCapstoneShip(privacyOk: Bool, storeKit2Ok: Bool, dsymSaved: Bool, phasedRollout: Bool) -> String {\n  return (privacyOk && storeKit2Ok && dsymSaved && phasedRollout) ? "APPSTORE_READY" : "CHECK_RELEASE_GATES"\n}\nprint(iosCapstoneShip(privacyOk: true, storeKit2Ok: true, dsymSaved: true, phasedRollout: true))`,
          expectedOutput: 'APPSTORE_READY',
          lineByLine: [{ line: 'privacyOk && storeKit2Ok && dsymSaved && phasedRollout', explanation: 'Enforces Privacy Manifest, StoreKit JWS/Restore, symbolication, and phased launch protection.' }],
          exercise: {
            title: 'Production iOS Pre-Submit Audit Gate',
            question: 'Return `"SUBMIT_APP_STORE"` if `higherBuild && hasAccountDelete && hasRestoreIap && noPlainHttp`, else `"FIX_PRE_SUBMIT"` in Swift.',
            requirements: ['Verify version bump, Apple compliance flows, IAP restore, and strict ATS HTTPS'],
            starterCode: `func preSubmitCheck(_ a: Bool, _ b: Bool, _ c: Bool, _ d: Bool) -> String {\n  return ""\n}\nprint(preSubmitCheck(true, true, true, true), preSubmitCheck(true, false, true, true))`,
            hint: 'Return `"SUBMIT_APP_STORE"` only when all 4 booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'SUBMIT_APP_STORE FIX_PRE_SUBMIT' }],
            solutionCode: `func preSubmitCheck(_ a: Bool, _ b: Bool, _ c: Bool, _ d: Bool) -> String {\n  return (a && b && c && d) ? "SUBMIT_APP_STORE" : "FIX_PRE_SUBMIT"\n}\nprint(preSubmitCheck(true, true, true, true), preSubmitCheck(true, false, true, true))`,
            solutionExplanation: 'Prevents every common App Store Connect rejection and security regression.'
          },
          mcqs: [
            { q: 'Which 3 items commonly cause instant automated ITMS errors or App Review rejections on an otherwise working iOS app?', opts: ['SwiftUI fonts', 'Missing **`PrivacyInfo.xcprivacy` reasons + missing Demo Login credentials + missing In-App Account Deletion**!', 'Using `async/await`', 'Using Dark Mode'], ans: 1, exp: 'Audit all 3 right inside your release checklist cleanly.' },
            { q: 'How ensure WidgetKit targets read the exact same offline streak counters as your main iOS app?', opts: ['Use `UserDefaults.standard`', 'Share an explicit **App Group (`group.*`)** capability across both Xcode targets cleanly!', 'Send Push every second', 'Copy `Bundle.main`'], ans: 1, exp: 'Separate sandbox containers require App Groups cleanly.' },
            { q: 'Mandatory release safeguard when integrating StoreKit 2 subscriptions cleanly?', opts: ['Store JWS in `UserDefaults`', 'Listen to `Transaction.updates` at launch + call `finish()` AFTER granting + show **Restore Purchases**!', 'Skip `.unverified` check', 'Use Stripe for digital unlocks'], ans: 1, exp: 'Full Apple IAP compliance and zero dropped Ask-to-Buy renewals.' },
            { q: 'Why preserve `.dSYM` bundles and enable **Phased 7-Day Release** on App Store launches?', opts: ['Shorter Xcode', 'Symbolicates any field crash hex trace cleanly AND caps day-1 blast radius while rolling out gradually!', 'Skips TestFlight', 'Hides App Store rating'], ans: 1, exp: 'Reliable safety net during global releases.' },
            { q: 'Best practice keeping large multi-screen iOS teams shipping rapidly with healthy `#Preview` & incremental builds?', opts: ['Put 200 files in 1 target', 'Modularize acyclic **Local Swift Packages** (`CoreNetwork`, `DesignSystem`, `Feature*`) tested via Swift Testing!', 'Use CocoaPods manually', 'Avoid protocols'], ans: 1, exp: 'Fast compilation + clean architectural isolation!' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'ios-proj-1',
      title: 'Protocol-Backed URLSession REST Client + `@Observable` ViewModel',
      difficulty: 'Beginner',
      overview: 'Build a Swift 6-ready REST service validating `HTTPURLResponse` 2xx status codes, `.convertFromSnakeCase` decoding, `CancellationError` suppression, and Swift Testing mocks.',
      objectives: ['Guard `JSONDecoder.decode` strictly behind 2xx HTTP checks', 'Unit test decoding + 500 error branches cleanly with `MockURLProtocol`'],
      requiredConcepts: ['URLSession async/await', 'Codable', 'Sendable', '@Observable', 'Swift Testing @Test'],
      steps: ['Define immutable `Sendable` `Decodable` DTOs.', 'Inject `TrackAPI` protocol cleanly into `@Observable @MainActor` ViewModel.', 'Test 200/404/Cancel states offline cleanly with `@Test` + `#expect`.'],
      sourceCode: `func decodeCheck(_ status: Int) -> String { (200..<300).contains(status) ? "OK_DECODE" : "ERR_\\(status)" }\nprint(decodeCheck(200), decodeCheck(500))`,
      expectedResult: 'OK_DECODE ERR_500',
      explanation: 'Prevents opaque HTML-as-JSON decoding bugs and keeps networking offline-testable.',
      extensions: ['Add `timeoutInterval` retry with backoff on transient 503s.', 'Bind UI into `UIHostingConfiguration` or SwiftUI.'],
      languageLabel: 'Swift'
    },
    {
      id: 'ios-proj-2',
      title: 'Keychain Auth Store & Reentrancy-Safe Refresh Actor + SwiftData Cache',
      difficulty: 'Intermediate',
      overview: 'Implement secure iOS auth storing tokens in Keychain (`AfterFirstUnlockThisDeviceOnly`), clearing leftover tokens after reinstalls, coalescing 401 refreshes in an `actor`, and storing offline notes in SwiftData.',
      objectives: ['Avoid Actor Reentrancy duplicate refresh calls', 'Clear Keychain on reinstall + Logout cleanly'],
      requiredConcepts: ['Keychain Services', 'Swift Actor', 'SwiftData @ModelActor', 'ASWebAuthenticationSession', 'Sign in with Apple'],
      steps: ['Cache active refresh `Task` synchronously inside `actor` prior to `await`.', 'Check first-launch `UserDefaults` marker to wipe stale Keychain items cleanly.', 'Move heavy SwiftData imports onto background `@ModelActor`.'],
      sourceCode: `func authStep(hasToken: Bool, isReinstall: Bool) -> String { isReinstall ? "CLEAR_STALE" : (hasToken ? "SIGNED_IN" : "SHOW_LOGIN") }\nprint(authStep(hasToken: true, isReinstall: false))`,
      expectedResult: 'SIGNED_IN',
      explanation: 'Eliminates zombie Keychain tokens and parallel refresh-token revocations.',
      extensions: ['Add `LAContext` FaceID unlock gate.', 'Wire background `URLSession` course media download.'],
      languageLabel: 'Swift'
    },
    {
      id: 'ios-proj-3',
      title: 'App Store Production Blueprint (SPM + PrivacyInfo + StoreKit 2 + WidgetKit)',
      difficulty: 'Advanced',
      overview: 'Package a modular iOS app using local Swift Packages, compliant `PrivacyInfo.xcprivacy` + ATS HTTPS, App-Group-shared WidgetKit extensions, StoreKit 2 `Transaction.updates`, and Phased Release gates.',
      objectives: ['Ship zero-warning App Store Connect builds (`PrivacyInfo`, dSYM, build bump)', 'Profile `-O` Release frames & leaks in Instruments cleanly'],
      requiredConcepts: ['Local SPM Packages', 'PrivacyInfo.xcprivacy', 'App Groups', 'StoreKit 2', 'Phased 7-Day Release'],
      steps: ['Split domain/network cleanly into acyclic local Swift Packages.', 'Verify `.xcprivacy` Required-Reason APIs + strict HTTPS ATS.', 'Verify StoreKit 2 `Transaction.updates`, Restore Purchases, and TestFlight -> 7-day Phased Rollout.'],
      sourceCode: `func releaseAudit(privacyOk: Bool, dsymOk: Bool, phasedOk: Bool) -> String { (privacyOk && dsymOk && phasedOk) ? "ASC_GO" : "HOLD" }\nprint(releaseAudit(privacyOk: true, dsymOk: true, phasedOk: true))`,
      expectedResult: 'ASC_GO',
      explanation: 'Full App Store shipping pipeline engineered for zero surprise rejections or crash blindness.',
      extensions: ['Automate TestFlight uploads via Xcode Cloud + App Store Connect `.p8` key.', 'Index offline lessons in `CoreSpotlight`.'],
      languageLabel: 'Swift'
    }
  ]
};

