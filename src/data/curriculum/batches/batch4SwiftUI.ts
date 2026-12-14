import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch4SwiftUICourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Swift', 'simulated', [
    {
      id: 'sui-m1-foundations',
      title: 'Module 1: SwiftUI State, Layout Stacks & Modifiers',
      description: 'Master declarative Views, @State & @Binding, VStack/HStack/ZStack & Spacer, View modifier order, Text/Images/Buttons, and NavigationStack basics.',
      topics: [
        {
          id: 'sui-declarative-views',
          title: 'Declarative SwiftUI Views, `some View`, Identity & `@ViewBuilder`',
          chapterTitle: 'Chapter 1: SwiftUI Core',
          difficulty: 'Beginner',
          estimatedMinutes: 14,
          subtopics: ['Value-type structs (not UIViews!)', 'Opaque `some View` return type', 'Structural vs Explicit `.id()` identity', 'Composing custom `@ViewBuilder` slots'],
          shortSummary: 'Think declaratively in SwiftUI: views are lightweight value-type structs re-evaluated automatically whenever underlying `@State` or `@Observable` data mutates.',
          whyImportant: 'Treating SwiftUI `View` structs like UIKit reference objects or slapping unstable `.id(UUID())` onto rows destroys animations, focus, and scroll states completely!',
          realWorldUse: 'Every declarative SwiftUI screen, reusable card wrapper, and container view.',
          explanation: [
            'SwiftUI `View`s are cheap immutable value descriptions (`struct`), NOT heap `UIView` objects; SwiftUI diffs structural branches (`if/else` vs ternary modifiers) cleanly under the hood.',
            'Keep the SAME structural node (`Text(label).opacity(visible ? 1 : 0)`) instead of branching `if visible { ... }` when animating properties smoothly, and NEVER set `.id(UUID())` inside `body`!'
          ],
          howItWorks: 'AttributeGraph diffs structural View identity per position, only creating/updating underlying render nodes whose dependencies changed.',
          syntax: `struct Card<Content: View>: View {\n  @ViewBuilder let content: () -> Content\n  var body: some View { VStack(content: content).padding() }\n}`,
          keyRules: ['Prefer ternary modifiers (`.opacity`, `.foregroundStyle`) over structural `if/else` branches when smoothly animating properties.', 'NEVER generate random `.id(UUID())` inside `body`—pass stable domain IDs (`track.id`).'],
          commonMistakes: ['Writing `.id(UUID())` forces SwiftUI to destroy and recreate views + reset `@State` on EVERY single redraw!', 'Returning concrete mismatched branches (`if x { Text("a") } else { Image(...) }`) without `@ViewBuilder` fails Swift type checking!'],
          terminology: [
            { term: 'Structural Identity', definition: 'SwiftUI tracking a view’s persistence by its static branch position inside `VStack`/`if`/`switch`.' },
            { term: '@ViewBuilder', definition: 'Result builder DSL allowing declarative multi-statement conditional views cleanly inside closures.' }
          ],
          code: `func evalViewId(_ kind: String) -> String {\n  return kind == "UUID()" ? "RESETS_STATE_EVERY_REDRAW" : "PRESERVES_STATE_AND_ANIMATIONS"\n}\nprint(evalViewId("track.id"))\nprint(evalViewId("UUID()"))`,
          expectedOutput: 'PRESERVES_STATE_AND_ANIMATIONS\nRESETS_STATE_EVERY_REDRAW',
          lineByLine: [{ line: 'kind == "UUID()"', explanation: 'Flags volatile `UUID()` identities destroying SwiftUI state on parent updates.' }],
          exercise: {
            title: 'SwiftUI Identity & Animation Branch Check',
            question: 'Return `"TERNARY_MODIFIER"` for smooth fade opacity, `"STRUCTURAL_IF"` for loading/error swap, `"DANGER_UUID"` for `UUID()` id in Swift.',
            requirements: ['Differentiate ternary animation modifiers cleanly from structural resets'],
            starterCode: `func identityChoice(_ need: String) -> String {\n  return ""\n}\nprint(identityChoice("fade"), identityChoice("swapState"), identityChoice("randomId"))`,
            hint: 'Use `switch need` cleanly.',
            testCases: [{ input: '', expectedOutput: 'TERNARY_MODIFIER STRUCTURAL_IF DANGER_UUID' }],
            solutionCode: `func identityChoice(_ need: String) -> String {\n  switch need {\n  case "fade": return "TERNARY_MODIFIER"\n  case "swapState": return "STRUCTURAL_IF"\n  default: return "DANGER_UUID"\n  }\n}\nprint(identityChoice("fade"), identityChoice("swapState"), identityChoice("randomId"))`,
            solutionExplanation: 'Preserves smooth SwiftUI transitions cleanly across state changes.'
          },
          mcqs: [
            { q: 'Why does adding `.id(UUID())` on a SwiftUI row or screen break typing, scroll position, and `@State`?', opts: ['Swift syntax error', 'Every parent redraw generates a new UUID, forcing SwiftUI to tear down & recreate the View completely!', 'Slows Xcode', 'Disables Dark Mode'], ans: 1, exp: 'Use stable unique model identifiers (e.g. `track.id`)!' },
            { q: 'Why prefer `.opacity(isHidden ? 0 : 1)` over `if !isHidden { Box() }` when crossfading or transitioning frames smoothly?', opts: ['No difference', 'Keeps the same structural View identity so SwiftUI interpolates smoothly between 0 and 1 instead of destroying nodes!', 'Requires UIKit', 'Saves memory only'], ans: 1, exp: 'Branches create distinct view identities.' },
            { q: 'Swift attribute letting reusable custom `Card` views accept nested SwiftUI DSL children inside `{ ... }`?', opts: ['`@Published`', '`@ViewBuilder`!', '`@MainActor`', '`@Observable`'], ans: 1, exp: 'Powers `VStack { ... }`, `List { ... }`, and custom slot containers cleanly.' },
            { q: 'Why do SwiftUI `struct View` allocations inside `body` run cheaply at 120fps without causing GC pauses?', opts: ['Uses ARC heaps', 'Stack-allocated value structs containing minimal descriptors—diffed swiftly without heavy `UIView` instantiations!', 'Skips Swift compiler', 'Runs on GPU'], ans: 1, exp: 'Only the AttributeGraph persists backing render state.' },
            { q: 'Which return type allows `var body` to return complex nested views without writing gigantic explicit nested generics?', opts: ['`Any`', '`some View` (opaque return type)!', '`AnyView` always', '`UIView`'], ans: 1, exp: 'Avoid `AnyView` type-erasure cleanly in hot paths (`@ViewBuilder` preserves static type diffs!).' }
          ]
        },
        {
          id: 'sui-state-view',
          title: 'SwiftUI @State, @Binding & One-Way Data Flow',
          chapterTitle: 'Chapter 1: SwiftUI Core',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['private @State ownership rules', 'Passing two-way $value into @Binding child controls', 'Stateful Container vs Stateless Child Views', 'Never pass initial params straight into @State(initialValue:) silently!'],
          shortSummary: 'Own local UI state safely with `private @State`, wire reusable child editors via two-way `@Binding` (`$count`), and avoid initial-value state trap bugs cleanly.',
          whyImportant: 'Initializing `@State private var text: String` inside a custom `init` fails to update when parents pass updated props later—understand true state ownership!',
          realWorldUse: 'Reusable toggles, custom steppers, sheet dismissal bindings (`@Binding var isPresented`), and search fields.',
          explanation: [
            'Declare `@State` strictly **`private`** on the View that owns it cleanly, passing `$prop` downward into child `@Binding var prop` controls (`Toggle`, `TextField`, custom pickers).',
            'When building a read-only leaf badge (`StatBadge(count: count)`), pass a plain immutable `let count: Int` rather than unnecessarily binding mutable `@Binding`!'
          ],
          howItWorks: '`@State` allocates persistent heap backing managed by SwiftUI’s AttributeGraph across `struct` re-creations.',
          syntax: `@State private var qty = 1\nQuantityStepper(qty: $qty) // child takes @Binding var qty: Int`,
          keyRules: ['Mark `@State` properties `private` so parent callers cannot inject broken external initializers cleanly.', 'Never initialize `@State(initialValue: prop)` from changing parent arguments (unless explicitly resetting via `.id()`).'],
          commonMistakes: ['Attempting to initialize `@State var name` in a child `init(name: String) { _name = State(initialValue: name) }` ignores future parent `name` updates!', 'Wrapping plain read-only values in `@Binding` instead of `let` exposes needless mutation surfaces!'],
          terminology: [
            { term: '@Binding', definition: 'Two-way read/write reference projection (`$prop`) letting child controls mutate parent-owned `@State` cleanly.' },
            { term: 'Private @State Rule', definition: 'Keeping `@State` strictly `private` to reflect SwiftUI’s internal storage lifecycle cleanly.' }
          ],
          code: `struct StepperModel {\n  var reps: Int = 1\n  mutating func add() { reps += 1 }\n}\nvar s = StepperModel()\ns.add()\ns.add()\nprint("SwiftUI @State reps: \\(s.reps)")`,
          expectedOutput: 'SwiftUI @State reps: 3',
          lineByLine: [{ line: 's.add()', explanation: 'Models two-way `@Binding` incrementing owning `@State` source cleanly.' }],
          exercise: {
            title: '@State vs @Binding vs Immutable `let` Selector',
            question: 'Write Swift `propWrapper(ownsValue: Bool, mutatesParent: Bool) -> String` returning `"@State"`, `"@Binding"`, or `"let"`.',
            requirements: ['Assign exact SwiftUI property declaration cleanly'],
            starterCode: `func propWrapper(ownsValue: Bool, mutatesParent: Bool) -> String {\n  return ""\n}\nprint(propWrapper(ownsValue: true, mutatesParent: false), propWrapper(ownsValue: false, mutatesParent: true), propWrapper(ownsValue: false, mutatesParent: false))`,
            hint: 'Return `"@State"` if `ownsValue`, `"@Binding"` if `mutatesParent`, else `"let"`.',
            testCases: [{ input: '', expectedOutput: '@State @Binding let' }],
            solutionCode: `func propWrapper(ownsValue: Bool, mutatesParent: Bool) -> String {\n  if ownsValue { return "@State" }\n  return mutatesParent ? "@Binding" : "let"\n}\nprint(propWrapper(ownsValue: true, mutatesParent: false), propWrapper(ownsValue: false, mutatesParent: true), propWrapper(ownsValue: false, mutatesParent: false))`,
            solutionExplanation: 'Keeps leaf views minimal and parent state strictly owned.'
          },
          mcqs: [
            { q: 'Why does Apple’s SwiftUI guide advise writing `@State private var count = 0` (`private`)?', opts: ['Syntax error otherwise', 'Prevents external parents from calling `MyView(count: x)` thinking `@State` will update whenever parent `x` changes!', 'Hides from Preview', 'Faster Swift'], ans: 1, exp: 'SwiftUI `@State` initializes strictly once for that identity!' },
            { q: 'Syntax prefix passing a writable two-way `@Binding` down into `TextField("Email", text: ???)`?', opts: ['`&email`', '`$email`!', '`*email`', '`@email`'], ans: 1, exp: '`$prop` accesses the projected `Binding<T>` wrapper.' },
            { q: 'When a child `ProfileAvatarView` strictly displays `userName` without editing it, which property declaration is cleanest?', opts: ['`@State private var`', 'Plain `let userName: String`!', '`@Binding var`', '`@AppStorage`'], ans: 1, exp: 'Simplest, fastest diffing with zero unwanted write permissions.' },
            { q: 'How programmatically create a unit-testable `Binding` directly inside a `#Preview` without wiring parent `@State`?', opts: ['Needs `ViewModel`', '`@Previewable @State var on = true` (Xcode 16+) or `Binding.constant(true)`!', 'Impossible', 'Requires `UIKit`'], ans: 1, exp: '`@Previewable` makes interactive SwiftUI `#Preview`s effortless!' },
            { q: 'Subtle iOS 17 warning when attaching `@StateObject` / `ObservableObject` vs `@State` on iOS 17 `@Observable` classes?', opts: ['No change', 'With `@Observable` classes, store the owning reference cleanly in `@State` (NOT `@StateObject`), and read via `@Bindable` for bindings!', 'Use `@ObservedObject`', 'Use `@Binding` always'], ans: 1, exp: '`@Observable` pairs with `@State`, `@Environment`, and `@Bindable`!' }
          ]
        },
        {
          id: 'sui-stacks-modifiers',
          title: 'VStack, HStack, ZStack, Spacer & View Modifiers Order',
          chapterTitle: 'Chapter 1: SwiftUI Core',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['VStack, HStack, ZStack alignment & spacing', 'Modifier chain wrapping order (.padding -> .background vs .background -> .padding)', 'Spacer & .frame(maxWidth: .infinity)', 'containerRelativeFrame & ViewThatFits'],
          shortSummary: 'Build crisp SwiftUI layouts with `VStack`, `HStack`, `ZStack`, and `Spacer`, mastering **Modifier chaining order** and modern `ViewThatFits` responsiveness.',
          whyImportant: 'Putting `.background(.blue)` BEFORE `.padding()` highlights ONLY the tiny inner text bounds instead of creating a full padded button pill!',
          realWorldUse: 'Button pills, badge overlays (`ZStack`), full-width cards, and adaptive tablet bars.',
          explanation: [
            '**Each SwiftUI modifier wraps the preceding View in a brand-new outer layer** (`Text -> Padding -> Background -> ClipShape` creates a padded pill; reversing padding & background leaves un-padded colored tight text!).',
            'Use `ViewThatFits` cleanly to pick the first variant (`HStack` vs fallback `VStack`) that fits available screen width without clipping text!'
          ],
          howItWorks: 'SwiftUI proposes available space top-down, children choose sizes bottom-up, and parents align children cleanly along integer pixel grids.',
          syntax: `Text("Start")\n  .padding(.horizontal, 16)\n  .padding(.vertical, 10)\n  .background(.blue, in: Capsule())`,
          keyRules: ['Apply inner `.padding()` BEFORE `.background(..., in: RoundedRectangle(...))` for full button backgrounds.', 'Use `.frame(maxWidth: .infinity)` + `Spacer()` thoughtfully instead of fragile fixed pixel widths.'],
          commonMistakes: ['Putting `.background(.blue)` BEFORE `.padding()` makes tap targets look tiny and misses outer spacing!', 'Ignoring `GeometryReader` greedy sizing (prefer `.containerRelativeFrame` or `ViewThatFits` cleanly instead!).'],
          terminology: [
            { term: 'Modifier Onion Wrapping', definition: 'SwiftUI composition model where each chained `.modifier()` wraps inside/outside sequentially.' },
            { term: 'ViewThatFits', definition: 'Adaptive container automatically selecting the first child view fitting current constraints without truncation.' }
          ],
          code: `func evalPillOrder(_ first: String, _ second: String) -> String {\n  return (first == "padding" && second == "background") ? "PROPER_BUTTON_PILL" : "TIGHT_TEXT_ONLY"\n}\nprint(evalPillOrder("padding", "background"))\nprint(evalPillOrder("background", "padding"))`,
          expectedOutput: 'PROPER_BUTTON_PILL\nTIGHT_TEXT_ONLY',
          lineByLine: [{ line: 'first == "padding" && second == "background"', explanation: 'Applies background around padded inner bounds rather than wrapping just raw glyphs.' }],
          exercise: {
            title: 'SwiftUI Stack & Modifier Audit',
            question: 'Return `"OVERLAY_ZSTACK"` for overlapping avatar badge, `"FULL_CARD"` if `.padding().background()` in order, else `"REORDER_MODIFIERS"` in Swift.',
            requirements: ['Verify overlay container selection and modifier wrap sequence'],
            starterCode: `func layoutAudit(isOverlay: Bool, padBeforeBg: Bool) -> String {\n  return ""\n}\nprint(layoutAudit(isOverlay: true, padBeforeBg: true), layoutAudit(isOverlay: false, padBeforeBg: false))`,
            hint: 'Check `isOverlay` first.',
            testCases: [{ input: '', expectedOutput: 'OVERLAY_ZSTACK REORDER_MODIFIERS' }],
            solutionCode: `func layoutAudit(isOverlay: Bool, padBeforeBg: Bool) -> String {\n  if isOverlay { return "OVERLAY_ZSTACK" }\n  return padBeforeBg ? "FULL_CARD" : "REORDER_MODIFIERS"\n}\nprint(layoutAudit(isOverlay: true, padBeforeBg: true), layoutAudit(isOverlay: false, padBeforeBg: false))`,
            solutionExplanation: 'Guards badge layering and padded Material/Apple card styling cleanly.'
          },
          mcqs: [
            { q: 'Visual result of writing `Text("Save").background(.blue).padding(16)` vs `.padding(16).background(.blue)`?', opts: ['Identical', 'First colors ONLY tightly around `"Save"` letters leaving transparent 16pt outside; second creates a crisp blue padded card!', 'Second clips text', 'First hides text'], ans: 1, exp: 'Every modifier wraps the view produced before it!' },
            { q: 'Why wrap an image in `.aspectRatio(contentMode: .fill)` followed by `.frame(width: 100, height: 100).clipped()`?', opts: ['No reason', '`.fill` overflows the 100×100 bounds cleanly unless `.clipped()` trims edges outside the box!', 'Saves RAM', 'Required for Dark Mode'], ans: 1, exp: 'SwiftUI frames clip ONLY when `.clipped()` / `.clipShape(...)` is explicitly applied!' },
            { q: 'Which stack aligns an `"Online"` green dot onto the bottom-right corner of a user avatar?', opts: ['`HStack`', '`ZStack(alignment: .bottomTrailing)` (or `.overlay(alignment: .bottomTrailing)`)!', '`VStack`', '`LazyVGrid`'], ans: 1, exp: '`.overlay(alignment:)` preserves base avatar sizing effortlessly!' },
            { q: 'Modern SwiftUI alternative to greedy `GeometryReader` when sizing carousel cards cleanly at 80% screen width?', opts: ['`UIScreen.main.bounds`', '`.containerRelativeFrame(.horizontal) { len, _ in len * 0.8 }`!', '`Spacer()`', '`ScrollView`'], ans: 1, exp: 'Cleanly responsive across iPad split views without distorting geometry proposals.' },
            { q: 'Cleanest container automatically switching from horizontal `HStack` buttons to stacked `VStack` if long localized labels or Dynamic Type run out of room?', opts: ['`List`', '**`ViewThatFits`**!', '`ZStack`', '`NavigationStack`'], ans: 1, exp: 'Zero truncation across translations or 200% font scaling!' }
          ]
        },
        {
          id: 'sui-text-images-sf-symbols',
          title: 'Typography, SF Symbols, `AsyncImage` & Button Roles/Styles',
          chapterTitle: 'Chapter 1: SwiftUI Core',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Semantic Font styles (.headline, .body) + foregroundStyle', 'SF Symbols hierarchical / palette rendering & SymbolEffect', 'AsyncImage phase handling (empty/success/failure)', 'Button(role: .destructive) & .buttonStyle(.borderedProminent)'],
          shortSummary: 'Build native Apple look-and-feel using Dynamic Type semantic `Font` styles, animated multicolor **SF Symbols**, resilient `AsyncImage` phase switches, and `Button(role:)`.',
          whyImportant: 'Using system semantic styles (`.primary`, `.secondary`, `.borderedProminent`) gives instant Dark Mode, high contrast, & accessibility parity cleanly without custom hex math!',
          realWorldUse: 'Toolbar icons, destructive delete buttons, avatar loading placeholders, and styled CTAs.',
          explanation: [
            'Use `.foregroundStyle(.primary)` / `.secondary` and `.font(.headline)` instead of fixed pixel sizes, and style native CTAs via `.buttonStyle(.borderedProminent)` + `Button("Delete", role: .destructive)`!',
            'Inside `AsyncImage(url: url) { phase in ... }`, always handle `.empty` (placeholder), `.success(image)`, AND `.failure` fallback gracefully.'
          ],
          howItWorks: 'SF Symbols behave like vector fonts scaling automatically alongside Dynamic Type typography weights and RTL mirrors.',
          syntax: `AsyncImage(url: url) { phase in switch phase { case .success(let img): img.resizable().scaledToFill() ... } }`,
          keyRules: ['Always use `phase` switch inside `AsyncImage` so offline/404 thumbnails show a clean fallback icon.', 'Set `role: .destructive` on delete actions inside buttons, alerts, and swipe actions.'],
          commonMistakes: ['Calling `AsyncImage(url:)` without `image.resizable().scaledToFill()` draws oversized images spilling past card frames!', 'Using `.font(.system(size: 16))` disables OS Accessibility Dynamic Type scaling cleanly (`Font.callout` scales automatically!).'],
          terminology: [
            { term: 'SF Symbols', definition: 'Apple’s 6,000+ scalable vector icon system automatically matching text weights, colors, and RTL directions.' },
            { term: 'AsyncImage Phase', definition: 'Enum state (`empty`, `success`, `failure`) driving safe placeholder, image, and retry fallbacks.' }
          ],
          code: `func asyncImageView(_ phase: String) -> String {\n  switch phase {\n  case "success": return "RENDER_RESIZABLE_FILL"\n  case "failure": return "RENDER_SF_SYMBOL_FALLBACK"\n  default: return "RENDER_PROGRESS_VIEW"\n  }\n}\nprint(asyncImageView("success"))\nprint(asyncImageView("failure"))`,
          expectedOutput: 'RENDER_RESIZABLE_FILL\nRENDER_SF_SYMBOL_FALLBACK',
          lineByLine: [{ line: 'case "failure":', explanation: 'Prevents permanently broken blank spots on offline/404 URLs.' }],
          exercise: {
            title: 'SwiftUI Destructive Button & Dynamic Font Check',
            question: 'Return `"APPLE_NATIVE_OK"` if `usesSemanticFont && setsDestructiveRole && checksAsyncPhase`, else `"POLISH_UI"` in Swift.',
            requirements: ['Verify semantic Dynamic Type, explicit `.destructive` role, and AsyncImage phase checks'],
            starterCode: `func suiAudit(usesSemanticFont: Bool, setsDestructiveRole: Bool, checksAsyncPhase: Bool) -> String {\n  return ""\n}\nprint(suiAudit(usesSemanticFont: true, setsDestructiveRole: true, checksAsyncPhase: true), suiAudit(usesSemanticFont: false, setsDestructiveRole: true, checksAsyncPhase: true))`,
            hint: 'Require all 3 booleans to be `true`.',
            testCases: [{ input: '', expectedOutput: 'APPLE_NATIVE_OK POLISH_UI' }],
            solutionCode: `func suiAudit(usesSemanticFont: Bool, setsDestructiveRole: Bool, checksAsyncPhase: Bool) -> String {\n  return (usesSemanticFont && setsDestructiveRole && checksAsyncPhase) ? "APPLE_NATIVE_OK" : "POLISH_UI"\n}\nprint(suiAudit(usesSemanticFont: true, setsDestructiveRole: true, checksAsyncPhase: true), suiAudit(usesSemanticFont: false, setsDestructiveRole: true, checksAsyncPhase: true))`,
            solutionExplanation: 'Ensures Apple Human Interface Guidelines compliance cleanly.'
          },
          mcqs: [
            { q: 'Why does `AsyncImage(url: url)` render an oversized cropped-off 2000px banner ignoring `.frame(width: 60, height: 60)` unless configured carefully?', opts: ['Bug', 'Images inside SwiftUI require `.resizable()` before `.scaledToFill()` / `.frame()` can resize pixels!', 'HTTPS blocked', 'Needs `VStack`'], ans: 1, exp: 'Apply `image.resizable().scaledToFill()` on `.success(let image)`!' },
            { q: 'Which button parameter turns delete buttons red inside lists, confirmation dialogs, and swipe actions automatically across iOS/macOS?', opts: ['`.foregroundColor(.red)` only', '`Button("Delete", role: .destructive) { ... }`!', '`type: .danger`', '`.tint(.orange)`'], ans: 1, exp: 'System dialogs & VoiceOver recognize `.destructive` semantics automatically.' },
            { q: 'Font modifier respecting OS Accessibility Dynamic Type automatically while matching standard iOS hierarchy?', opts: ['`.font(.system(size: 17))`', '`.font(.body)` / `.font(.headline)`!', '`.fontWeight(.bold)` alone', '`.fixedSize()`'], ans: 1, exp: 'Semantic text styles scale cleanly from Small up to Accessibility XXXL.' },
            { q: 'Why pass explicit `.contentShape(Rectangle())` onto a sparse `HStack` row containing `Spacer()` when attaching `.onTapGesture`?', opts: ['Adds shadow', 'Otherwise blank whitespace inside `Spacer()` fails hit-testing cleanly—`.contentShape(Rectangle())` makes the whole row tappable!', 'Fixes AsyncImage', 'Saves RAM'], ans: 1, exp: 'Even better, wrap interactive rows cleanly in `Button { ... } label: { ... }` for full VoiceOver & highlight polish!' },
            { q: 'iOS 17+ modifier animating SF Symbols smoothly (`bell.badge` `.bounce`, `.pulse`) right inside SwiftUI?', opts: ['`LottieView`', '`.symbolEffect(.bounce, value: trigger)`!', '`.opacity()`', '`.rotationEffect()`'], ans: 1, exp: 'Zero external animation bundles required!' }
          ]
        },
        {
          id: 'sui-list-navigation',
          title: 'List, ForEach, LazyVStack & NavigationStack Routing',
          chapterTitle: 'Chapter 1: SwiftUI Core',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['Identifiable ForEach & swipeActions', 'LazyVStack vs VStack (never eager inside giant ScrollViews)', 'NavigationStack + NavigationLink(value:) + navigationDestination(for:)', 'Programmatic deep-link NavigationPath'],
          shortSummary: 'Stream performant scrolling rows with `List`, `ForEach`, and `LazyVStack`, and wire programmatic deep-link back stacks cleanly using **`NavigationStack`** + `NavigationPath`.',
          whyImportant: 'Deprecated `NavigationView` and inline `NavigationLink(destination: DetailView(item))` eagerly instantiate destinations before tapping—`NavigationStack` + `.navigationDestination(for:)` is lazy, faster, and deep-linkable!',
          realWorldUse: 'Course catalogs, multi-step onboarding stacks, swipe-to-delete lists, and URL deep-link jumps.',
          explanation: [
            'Use **`NavigationStack(path: $path)`** paired with **`NavigationLink(value: item.id)`** and **`.navigationDestination(for: String.self) { id in TrackDetail(id: id) }`**—deferring detail View allocation strictly until tapped!',
            'Inside `ScrollView`, wrap long item collections in `LazyVStack` (not eager `VStack`) with `Identifiable` items (never `indices` on mutable arrays!).'
          ],
          howItWorks: '`NavigationPath` encodes heterogeneous `Hashable` route values as a stack easily pushed, popped (`removeLast()`), or reset to root cleanly.',
          syntax: `NavigationStack(path: $path) {\n  List(tracks) { t in NavigationLink(t.title, value: t) }\n  .navigationDestination(for: Track.self) { TrackDetail(track: $0) }\n}`,
          keyRules: ['Use `NavigationStack` + value-based `.navigationDestination(for:)` instead of deprecated `NavigationView` or eager `destination:` links.', 'Use `Identifiable` IDs (`ForEach(items)`)—never `ForEach(items.indices)` on dynamic arrays!'],
          commonMistakes: ['Writing `ForEach(items.indices, id: \\.self)` crashes with Index Out of Bounds when swipe-deleting the last item!', 'Putting `ScrollView { VStack { ForEach(2000_items) ... } }` instantiates all 2000 cells eagerly at startup!'],
          terminology: [
            { term: 'Value-Based NavigationLink', definition: '`NavigationLink(value:)` separating clicked route data from lazy `.navigationDestination(for:)` view creation.' },
            { term: 'NavigationPath', definition: 'Type-erased SwiftUI back-stack array supporting push, pop-to-root (`removeLast(path.count)`), and deep-link arrays cleanly.' }
          ],
          code: `func popToRoot(_ stackDepth: Int) -> Int {\n  var pathCount = stackDepth\n  pathCount -= pathCount\n  return pathCount\n}\nprint("After pop to root:", popToRoot(4))`,
          expectedOutput: 'After pop to root: 0',
          lineByLine: [{ line: 'pathCount -= pathCount', explanation: 'Models `path.removeLast(path.count)` popping straight back to root.' }],
          exercise: {
            title: 'SwiftUI List & NavStack Safety Audit',
            question: 'Write Swift `navCheck(usesNavStack: Bool, usesValueLink: Bool, usesStableId: Bool) -> String` returning `"SUI_NAV_CLEAN"` if all 3 true else `"FIX_NAV"`.',
            requirements: ['Verify `NavigationStack`, lazy value links, and stable `Identifiable` keys'],
            starterCode: `func navCheck(usesNavStack: Bool, usesValueLink: Bool, usesStableId: Bool) -> String {\n  return ""\n}\nprint(navCheck(usesNavStack: true, usesValueLink: true, usesStableId: true), navCheck(usesNavStack: false, usesValueLink: true, usesStableId: true))`,
            hint: 'Require all 3 booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'SUI_NAV_CLEAN FIX_NAV' }],
            solutionCode: `func navCheck(usesNavStack: Bool, usesValueLink: Bool, usesStableId: Bool) -> String {\n  return (usesNavStack && usesValueLink && usesStableId) ? "SUI_NAV_CLEAN" : "FIX_NAV"\n}\nprint(navCheck(usesNavStack: true, usesValueLink: true, usesStableId: true), navCheck(usesNavStack: false, usesValueLink: true, usesStableId: true))`,
            solutionExplanation: 'Prevents eager destination instantiations and index deletion crashes.'
          },
          mcqs: [
            { q: 'Fatal crash bug when writing `ForEach(items.indices, id: \\.self) { i in Row(items[i]) }` on a swipe-to-delete `List`?', opts: ['No issue', 'Deleting an item shrinks `items` while animated old index remains briefly accessible -> **`Index out of range`** crash! Use `Identifiable` `ForEach(items)`!', 'Skips colors', 'Breaks Dark Mode'], ans: 1, exp: 'Also `ForEach(items.indices)` triggers SwiftUI warnings on dynamic data.' },
            { q: 'Why prefer `NavigationLink(value: track)` + `.navigationDestination(for: Track.self)` over old `NavigationLink(destination: DetailView(track))`?', opts: ['Shorter word', 'Avoids constructing 50 hidden `DetailView` structs eagerly on list render & unlocks `NavigationPath` deep links!', 'Removes back button', 'Required for `VStack`'], ans: 1, exp: 'Lazy destination resolution scales cleanly.' },
            { q: 'How pop cleanly from 4 levels deep straight back to the root screen using `NavigationStack(path: $path)`?', opts: ['Call dismiss 4x', '`path.removeLast(path.count)` (or `path = NavigationPath()`)!', 'Reset app', 'Use `.sheet`'], ans: 1, exp: 'Single clean programmatic stack assignment!' },
            { q: 'Important placement rule for `.navigationDestination(for: ...)` inside SwiftUI `List` / `ScrollView`?', opts: ['Attach inside EVERY list row', 'Attach **outside** `LazyVStack` / `List` (e.g. inside `NavigationStack` root content) so it registers once cleanly!', 'Attach on `Button` only', 'In `@AppStorage`'], ans: 1, exp: 'Putting `.navigationDestination` inside lazy scrolling containers logs runtime warnings!' },
            { q: 'Built-in `List` modifier enabling native iOS Pull-to-Refresh in one line cleanly with `async`?', opts: ['`.onScroll`', '`.refreshable { await vm.reload() }`!', '`.swipeActions`', '`.searchable`'], ans: 1, exp: 'Supports automatic spinner & cancellation automatically!' }
          ]
        },
        {
          id: 'sui-searchable-toolbar-sheets',
          title: 'Searchable Bars, Toolbars, Sheets (`sheet(item:)`) & ConfirmationDialogs',
          chapterTitle: 'Chapter 1: SwiftUI Core',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['.searchable + .searchScopes filtering', '.sheet(item: $selected) vs .sheet(isPresented:) nil traps', '.confirmationDialog destructive actions', '.toolbar ToolbarItem placements'],
          shortSummary: 'Wire native iOS search bars (`.searchable`), native `.toolbar` placements, safe `.sheet(item:)` presentations (never empty-sheet nil races!), and `.confirmationDialog`s cleanly.',
          whyImportant: 'Using `.sheet(isPresented: $show) { Detail(item: selected!) }` frequently flashes empty sheets or crashes on `selected!`—`.sheet(item: $selected)` binds non-optional `item` atomically!',
          realWorldUse: 'Catalog search bars, item detail modals, account delete confirmations, and toolbar actions.',
          explanation: [
            'Prefer **`.sheet(item: $selectedItem) { item in DetailSheet(item: item) }`** over boolean `isPresented` pairs—the closure receives a guaranteed non-optional `item` and auto-dismisses when reset to `nil`!',
            'Add `.searchable(text: $query)` cleanly onto `NavigationStack` content so iOS renders the native collapsing search bar with cancel button automatically.'
          ],
          howItWorks: '`sheet(item:)` watches an `Identifiable?` binding atomically, syncing sheet visibility cleanly with non-nil data.',
          syntax: `.sheet(item: $selectedTrack) { track in TrackDetailSheet(track: track) }`,
          keyRules: ['Use `.sheet(item: $model)` whenever presenting a sheet displaying a selected model.', 'Pair destructive `Button("Delete", role: .destructive)` cleanly inside `.confirmationDialog` / `.alert`.'],
          commonMistakes: ['Writing `.sheet(isPresented: $show) { EditView(item: selected!) }` suffers timing races leaving `selected == nil` on open!', 'Attaching two sibling `.sheet()` modifiers on the exact same View conflicts silently (only the last fires reliably—attach on distinct buttons or consolidate into an enum `SheetRoute: Identifiable`).'],
          terminology: [
            { term: '.sheet(item:)', definition: 'Optional-Identifiable modal presentation guaranteeing non-nil data inside the sheet builder cleanly.' },
            { term: 'Enum SheetRoute', definition: 'Clean `enum ActiveSheet: Identifiable` handling multiple distinct modals via ONE `.sheet(item:)` modifier cleanly.' }
          ],
          code: `enum SheetKind: String { case filter, share }\nfunc sheetPresent(_ active: SheetKind?) -> String {\n  return active.map { "SHOWING:\\($0.rawValue)" } ?? "DISMISSED"\n}\nprint(sheetPresent(.filter))\nprint(sheetPresent(nil))`,
          expectedOutput: 'SHOWING:filter\nDISMISSED',
          lineByLine: [{ line: 'active.map { ... } ?? "DISMISSED"', explanation: 'Single enum `Identifiable?` cleanly prevents conflicting `.sheet` sibling modifiers.' }],
          exercise: {
            title: 'Modal Sheet Route Conflict Guard',
            question: 'Return `"SAFE_ENUM_SHEET"` if `usesEnumSheetItem`, `"CONFLICT_SIBLINGS"` if `siblingSheetsCount > 1`, else `"SINGLE_SHEET"` in Swift.',
            requirements: ['Catch conflicting adjacent `.sheet` modifiers cleanly'],
            starterCode: `func checkModals(usesEnumSheetItem: Bool, siblingSheetsCount: Int) -> String {\n  return ""\n}\nprint(checkModals(usesEnumSheetItem: true, siblingSheetsCount: 1), checkModals(usesEnumSheetItem: false, siblingSheetsCount: 2))`,
            hint: 'Check `usesEnumSheetItem`, then `siblingSheetsCount > 1`.',
            testCases: [{ input: '', expectedOutput: 'SAFE_ENUM_SHEET CONFLICT_SIBLINGS' }],
            solutionCode: `func checkModals(usesEnumSheetItem: Bool, siblingSheetsCount: Int) -> String {\n  if usesEnumSheetItem { return "SAFE_ENUM_SHEET" }\n  return siblingSheetsCount > 1 ? "CONFLICT_SIBLINGS" : "SINGLE_SHEET"\n}\nprint(checkModals(usesEnumSheetItem: true, siblingSheetsCount: 1), checkModals(usesEnumSheetItem: false, siblingSheetsCount: 2))`,
            solutionExplanation: 'Consolidates modal sheets reliably under one `.sheet(item:)` modifier.'
          },
          mcqs: [
            { q: 'Bug fixed cleanly by `.sheet(item: $selectedUser) { user in ProfileSheet(user: user) }` vs separate `showSheet` boolean?', opts: ['Slower load', 'Eliminates empty/crash race conditions where `showSheet` flipped true while `selectedUser` was still `nil`!', 'Disables swipe-down', 'Required by iPadOS'], ans: 1, exp: 'Guarantees a valid unwrapped `user` inside the sheet builder.' },
            { q: 'Silent SwiftUI bug when stacking TWO `.sheet(isPresented: ...)` modifiers directly on the exact same `VStack`?', opts: ['Shows stacked sheets', 'SwiftUI overrides/drops the first sheet presentation—use ONE enum `.sheet(item: $activeRoute)` instead!', 'Compile error', 'Crash'], ans: 1, exp: 'Single `enum ActiveSheet: Identifiable` routes cleanly across modals.' },
            { q: 'Toolbar placement positioning a primary action icon consistently in the trailing top navigation bar on iOS & macOS?', opts: ['`ToolbarItem(placement: .bottomBar)`', '`ToolbarItem(placement: .topBarTrailing)` / `.primaryAction`!', '`ToolbarItem(placement: .keyboard)`', '`Spacer()`'], ans: 1, exp: '`.primaryAction` adapts seamlessly across iOS, iPadOS, and macOS.' },
            { q: 'Modifier adding an interactive toolbar above the iOS soft keyboard (`Done` / `Clear` buttons cleanly above typing)?', opts: ['`.navigationBar`', '`ToolbarItemGroup(placement: .keyboard)`!', '`.confirmationDialog`', '`.searchable`'], ans: 1, exp: 'Crucial UX polish for numeric decimal/phone keypads lacking Return keys!' },
            { q: 'SwiftUI modifier turning `.presentationDetents([.medium, .large])` into a draggable half-height iOS bottom sheet?', opts: ['`.frame(height: 300)`', '`.presentationDetents([.medium, .large])` inside `.sheet` content!', '`.popover`', '`.offset`'], ans: 1, exp: 'Supports drag indicator and interactive half/full snapping natively!' }
          ]
        }
      ]
    },
    {
      id: 'sui-m2-data-async-forms',
      title: 'Module 2: @Observable, `.task`, Forms, Animations & Previews',
      description: 'Master @Observable & @Environment, lifecycle .task async loading, Forms/@AppStorage/#Preview, and withAnimation/matchedGeometryEffect/Gestures.',
      topics: [
        {
          id: 'sui-observable-env',
          title: '@Observable Models, @Environment & Async `.task`',
          chapterTitle: 'Chapter 2: Data, Async & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['@Observable granular property tracking', '@Environment(AppStore.self) injection', '.task vs .onAppear auto-cancellation', '.task(id: query) automatic debounce/restart'],
          shortSummary: 'Inject shared stores cleanly with `@Environment` + iOS 17 `@Observable`, and load data safely via `.task` (with automatic cancellation when Views dismiss or `id:` changes).',
          whyImportant: 'Using `.onAppear { Task { ... } }` leaks in-flight tasks when users swipe back early—whereas **`.task`** cancels them automatically cleanly on disappear!',
          realWorldUse: 'Authenticated session stores, API-driven screens, and live search re-fetches.',
          explanation: [
            'Provide `@Observable` app stores via `.environment(appStore)` cleanly at root and read via `@Environment(AppStore.self) private var store` (no manual `EnvironmentKey` boilerplate needed in iOS 17+!).',
            'Use `.task(id: selectedSlug) { await vm.load(slug: selectedSlug) }` so changing `selectedSlug` or popping back **automatically cancels** the previous async task cleanly!'
          ],
          howItWorks: '`.task` binds Swift Structured Concurrency `Task` lifetime strictly to View appearance and `id` Equatable changes.',
          syntax: `.task(id: trackId) { await vm.fetchTrack(id: trackId) }`,
          keyRules: ['Prefer `.task` / `.task(id:)` cleanly over manual `.onAppear { Task { ... } }`.', 'Inject shared `@Observable` state with `.environment(store)` and bind edits via `@Bindable var s = store`.'],
          commonMistakes: ['Attempting `$store.filter` directly on `@Environment(Store.self)` fails compilation until wrapped locally with `@Bindable var store = store`!', 'Missing `id:` on `.task` leaves old screen data frozen when sibling selection changes!'],
          terminology: [
            { term: '.task(id:)', definition: 'SwiftUI async lifecycle modifier auto-canceling prior task and relaunching whenever `id` changes.' },
            { term: '@Bindable', definition: 'iOS 17 property wrapper deriving two-way `$` bindings cleanly from `@Observable` reference objects.' }
          ],
          code: `func taskLifecycle(_ previousId: String, _ newId: String, visible: Bool) -> String {\n  if !visible { return "CANCELLED_ON_DISAPPEAR" }\n  return previousId != newId ? "CANCEL_PREV_AND_RUN_\\(newId)" : "KEEP_ACTIVE"\n}\nprint(taskLifecycle("c", "swift", true))\nprint(taskLifecycle("swift", "swift", false))`,
          expectedOutput: 'CANCEL_PREV_AND_RUN_swift\nCANCELLED_ON_DISAPPEAR',
          lineByLine: [{ line: 'previousId != newId', explanation: 'Models `.task(id:)` automatically restarting async fetch when route parameters update.' }],
          exercise: {
            title: 'Observable & Task Cancellation Check',
            question: 'Return `"ADD_BINDABLE"` if `needsTwoWayBinding && !hasBindable`, `"USE_TASK_MODIFIER"` if `usesOnAppearManualTask`, else `"MODERN_OBSERVABLE"` in Swift.',
            requirements: ['Verify `@Bindable` usage and `.task` automatic cancellation'],
            starterCode: `func suiAsyncAudit(needsTwoWayBinding: Bool, hasBindable: Bool, usesOnAppearManualTask: Bool) -> String {\n  return ""\n}\nprint(suiAsyncAudit(needsTwoWayBinding: true, hasBindable: false, usesOnAppearManualTask: false), suiAsyncAudit(needsTwoWayBinding: true, hasBindable: true, usesOnAppearManualTask: false))`,
            hint: 'Check `needsTwoWayBinding && !hasBindable`, then `usesOnAppearManualTask`.',
            testCases: [{ input: '', expectedOutput: 'ADD_BINDABLE MODERN_OBSERVABLE' }],
            solutionCode: `func suiAsyncAudit(needsTwoWayBinding: Bool, hasBindable: Bool, usesOnAppearManualTask: Bool) -> String {\n  if needsTwoWayBinding && !hasBindable { return "ADD_BINDABLE" }\n  if usesOnAppearManualTask { return "USE_TASK_MODIFIER" }\n  return "MODERN_OBSERVABLE"\n}\nprint(suiAsyncAudit(needsTwoWayBinding: true, hasBindable: false, usesOnAppearManualTask: false), suiAsyncAudit(needsTwoWayBinding: true, hasBindable: true, usesOnAppearManualTask: false))`,
            solutionExplanation: 'Enforces crisp Observation bindings and leak-free `.task` lifetimes.'
          },
          mcqs: [
            { q: 'Critical advantage of `.task { await vm.load() }` over `.onAppear { Task { await vm.load() } }`?', opts: ['Runs slower', '`.task` automatically cancels the async Task cleanly if the user pops back mid-request!', 'Needs Combine', 'Runs on background thread always'], ans: 1, exp: 'Saves network/battery cleanly on fast navigation reversals.' },
            { q: 'Wrapper needed locally inside `body` to derive a `$store.query` binding from an `@Environment(AppStore.self)` `@Observable` instance?', opts: ['`@State`', '`@Bindable var store = store`!', '`@ObservedObject`', '`@Binding`'], ans: 1, exp: 'Unlocks `$` two-way bindings on injected `@Observable` objects cleanly!' },
            { q: 'Why pass `.task(id: selectedCategory)` when a picker filters an API-backed list?', opts: ['Darker picker', 'Cancels slow prior fetch AND triggers a clean fresh async call every time `selectedCategory` changes!', 'Resets `NavigationStack`', 'Disables cache'], ans: 1, exp: 'Zero manual `onChange` + Task tracking boilerplate.' },
            { q: 'Where does `@Environment(CartStore.self)` get its runtime value so Views don’t crash with missing environment fatal errors?', opts: ['Global static var', 'Injected via ancestor `.environment(cartStore)` (including inside `#Preview` helpers)!', 'From `Info.plist`', 'Automatically generated'], ans: 1, exp: 'Remember to also supply `.environment(...)` inside `#Preview`s reading it!' },
            { q: 'Execution actor of SwiftUI `View` `.task { ... }` closures automatically?', opts: ['Background pool', '`@MainActor` (so suspend `await` runs network off-thread while UI state assignments stay safely main-actor isolated)!', 'Undefined', 'Database thread'], ans: 1, exp: 'Calls to `await URLSession` still hop cleanly off main thread automatically.' }
          ]
        },
        {
          id: 'sui-forms-previews',
          title: 'Forms, `@FocusState`, `@AppStorage`, ColorScheme & `#Preview`',
          chapterTitle: 'Chapter 2: Data, Async & Forms',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Form Section grouping & Picker / Toggle', '@FocusState keyboard stepping & SubmitLabel', '@AppStorage UserDefaults syncing', 'Interactive #Preview & @Previewable'],
          shortSummary: 'Build native iOS Settings & Signup screens cleanly using `Form`, `Section`, `@FocusState`, persistent `@AppStorage`, and interactive `#Preview` macros.',
          whyImportant: '`@FocusState` + `.onSubmit` eliminates clunky manual UIKit first-responder boilerplate, while `@AppStorage` keeps user theme/filter preferences cleanly synced.',
          realWorldUse: 'Settings screens, sign-in forms, theme toggles, and interactive component previews.',
          explanation: [
            'Use `@FocusState private var focusedField: Field?` paired with `.focused($focusedField, equals: .email)` and `.submitLabel(.next)` / `.onSubmit` to flow focus seamlessly from Email -> Password -> Submit!',
            'Persist simple user preferences (`@AppStorage("isDarkMode") private var isDark = false`) cleanly while reserving Keychain strictly for auth secrets (`@AppStorage` sits in plain `UserDefaults`!).'
          ],
          howItWorks: '`Form` adapts natively per Apple platform (grouped inset cards on iOS, alignment grids on macOS) automatically.',
          syntax: `@FocusState private var field: Field?\nTextField("Email", text: $email).focused($field, equals: .email).submitLabel(.next)`,
          keyRules: ['Keep `@AppStorage` strictly for non-sensitive preferences (NEVER tokens/passwords!).', 'Always supply accessible inline validation hints inside `Section { ... } footer: { ... }`.'],
          commonMistakes: ['Saving JWT tokens inside `@AppStorage("token")` exposes plaintext tokens inside unencrypted UserDefaults plist files!', 'Putting heavy `Timer` or `URLSession` calls directly inside default `#Preview` without mocked stubs slows Xcode canvas!'],
          terminology: [
            { term: '@FocusState', definition: 'SwiftUI focus binding cleanly inspecting, setting, or dismissing keyboard focus (`focusedField = nil`).' },
            { term: '@AppStorage', definition: 'Property wrapper binding SwiftUI Views directly to `UserDefaults` values cleanly across launches.' }
          ],
          code: `func nextFocusField(_ cur: String) -> String {\n  return cur == "email" ? "password" : "submitAndDismissKeyboard"\n}\nprint(nextFocusField("email"))\nprint(nextFocusField("password"))`,
          expectedOutput: 'password\nsubmitAndDismissKeyboard',
          lineByLine: [{ line: 'cur == "email" ? "password"', explanation: 'Advances `@FocusState` seamlessly on keyboard `Next` press.' }],
          exercise: {
            title: 'AppStorage Safety & Form Submit Check',
            question: 'Write Swift `checkAppStorageKey(_ key: String) -> String` returning `"USE_KEYCHAIN"` for `"jwt"` or `"password"`, else `"APP_STORAGE_OK"`.',
            requirements: ['Block credentials from plain `UserDefaults` / `@AppStorage` cleanly'],
            starterCode: `func checkAppStorageKey(_ key: String) -> String {\n  return ""\n}\nprint(checkAppStorageKey("jwt"), checkAppStorageKey("preferredTheme"))`,
            hint: 'Check `"jwt"` or `"password"` cleanly.',
            testCases: [{ input: '', expectedOutput: 'USE_KEYCHAIN APP_STORAGE_OK' }],
            solutionCode: `func checkAppStorageKey(_ key: String) -> String {\n  return (key == "jwt" || key == "password") ? "USE_KEYCHAIN" : "APP_STORAGE_OK"\n}\nprint(checkAppStorageKey("jwt"), checkAppStorageKey("preferredTheme"))`,
            solutionExplanation: 'Separates safe UI settings from hardware-protected Keychain credentials.'
          },
          mcqs: [
            { q: 'Why NEVER persist a logged-in user’s auth token cleanly with `@AppStorage("accessToken")`?', opts: ['Too slow', '`@AppStorage` reads/writes unencrypted `UserDefaults`—auth tokens MUST live in **iOS Keychain**!', 'Clears on rotation', 'Only works in UIKit'], ans: 1, exp: 'Reserve `@AppStorage` solely for benign settings like `"theme"` or `"sortOrder"`.' },
            { q: 'Clean SwiftUI way to dismiss the software keyboard when user taps Done?', opts: ['`UIApplication.exit`', 'Set `@FocusState private var isFocused: Bool` -> `isFocused = false`!', 'Reload `NavigationStack`', 'Toggle `@AppStorage`'], ans: 1, exp: 'Also add `.scrollDismissesKeyboard(.interactively)` on scrollable Forms!' },
            { q: 'Macro simplifying interactive stateful `#Preview` blocks cleanly in Xcode 16+ without helper wrapper structs?', opts: ['`@Published`', '`@Previewable @State var enabled = true` right inside `#Preview { ... }`!', '`@Observable`', '`@MainActor`'], ans: 1, exp: 'Lets you toggle checkboxes & steppers live in Xcode Canvas immediately!' },
            { q: 'Best placement inside SwiftUI `Form { Section { ... } footer: { ... } }` to show accessible field validation errors?', opts: ['Separate hidden Alert', 'Display concise error text inside `Section` `footer:` (or subtle animated inline text cleanly)!', 'Title bar', '`Toolbar`'], ans: 1, exp: 'Renders crisp native grouped Apple error typography automatically.' },
            { q: 'SwiftUI modifier flipping dark/light appearance cleanly solely on a `#Preview` or root scene?', opts: ['`.background(.black)`', '`.preferredColorScheme(.dark)`!', '`.colorInvert()`', '`.tint(.black)`'], ans: 1, exp: 'Preserves full semantic system token contrasts across dark previews.' }
          ]
        },
        {
          id: 'sui-animations-gestures',
          title: 'withAnimation, Matched Geometry, PhaseAnimator & Gestures',
          chapterTitle: 'Chapter 2: Data, Async & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Explicit withAnimation(.spring) vs implicit .animation(..., value:)', 'matchedGeometryEffect(@Namespace) card-to-hero morphing', 'DragGesture + @GestureState auto-reset', 'PhaseAnimator & KeyframeAnimator multi-step motion'],
          shortSummary: 'Build fluid iOS spring motion using value-scoped `.animation(..., value:)`, `@Namespace` `matchedGeometryEffect` transitions, `@GestureState` drags, and `PhaseAnimator`.',
          whyImportant: 'Deprecated `.animation(.default)` without `value:` accidentally animated layout/rotation glitches—and `@GestureState` snaps cards home automatically if a touch gets interrupted!',
          realWorldUse: 'Expandable media players, card hero transitions, swipe-to-dismiss sheets, and celebratory badge springs.',
          explanation: [
            'Always pass **`value:`** (`animation(.snappy, value: isExpanded)`) or wrap state updates cleanly inside `withAnimation(.spring(duration: 0.35, bounce: 0.25)) { ... }`—scoped strictly to the mutation!',
            'Use **`@GestureState`** for active finger drag offsets (automatically resets smoothly to zero even when an OS alert interrupts mid-swipe!), and respect `@Environment(\\.accessibilityReduceMotion)`!'
          ],
          howItWorks: 'SwiftUI tracks continuous spring velocity cleanly across interruptions so reversing an expanding sheet mid-flight feels zero-latency natural.',
          syntax: `withAnimation(.snappy) { selectedTab = nextTab }\n.matchedGeometryEffect(id: item.id, in: heroNamespace)`,
          keyRules: ['Bind `.animation(..., value: prop)` explicitly to a triggering value; respect `.accessibilityReduceMotion`.', 'Keep `matchedGeometryEffect` `isSource` unique (`true` on ONE active instance cleanly at a time!).'],
          commonMistakes: ['Putting two active Views in the same `@Namespace` with `isSource: true` causes jumping hero glitches!', 'Storing continuous drag offsets in `@State` without resetting inside `onEnded` leaves cards stranded if a phone call cancels the touch (`@GestureState` resets automatically)!'],
          terminology: [
            { term: '@GestureState', definition: 'Transient gesture property automatically resetting back to initial state when drags end or get cancelled by OS interruptions.' },
            { term: 'matchedGeometryEffect', definition: 'SwiftUI `@Namespace` modifier smoothly morphing frame position & size between outgoing and incoming views.' }
          ],
          code: `func pickMotionCurve(reduceMotion: Bool) -> String {\n  return reduceMotion ? "CROSSFADE_OR_NONE" : "SPRING_SNAPPY"\n}\nprint(pickMotionCurve(reduceMotion: false))\nprint(pickMotionCurve(reduceMotion: true))`,
          expectedOutput: 'SPRING_SNAPPY\nCROSSFADE_OR_NONE',
          lineByLine: [{ line: 'reduceMotion ? "CROSSFADE_OR_NONE"', explanation: 'Honors iOS Accessibility Reduce Motion setting cleanly.' }],
          exercise: {
            title: 'Reduce Motion & MatchedGeometry Audit',
            question: 'Return `"REDUCE_MOTION_RESPECTED"` if `checksReduceMotion && uniqueSourceId`, else `"FIX_MOTION"` in Swift.',
            requirements: ['Verify Accessibility Reduce Motion support and unique `isSource` IDs'],
            starterCode: `func motionAudit(checksReduceMotion: Bool, uniqueSourceId: Bool) -> String {\n  return ""\n}\nprint(motionAudit(checksReduceMotion: true, uniqueSourceId: true), motionAudit(checksReduceMotion: true, uniqueSourceId: false))`,
            hint: 'Return `"REDUCE_MOTION_RESPECTED"` only when both booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'REDUCE_MOTION_RESPECTED FIX_MOTION' }],
            solutionCode: `func motionAudit(checksReduceMotion: Bool, uniqueSourceId: Bool) -> String {\n  return (checksReduceMotion && uniqueSourceId) ? "REDUCE_MOTION_RESPECTED" : "FIX_MOTION"\n}\nprint(motionAudit(checksReduceMotion: true, uniqueSourceId: true), motionAudit(checksReduceMotion: true, uniqueSourceId: false))`,
            solutionExplanation: 'Prevents vestibular discomfort and hero morph collisions.'
          },
          mcqs: [
            { q: 'Major safety advantage of `@GestureState private var dragX = 0.0` over `@State` for tracking active finger swipes?', opts: ['Faster FPS', 'If a phone call or notification interrupts a swipe mid-drag (`onEnded` skipped), `@GestureState` automatically resets to `0`!', 'Stores to disk', 'Skips layout'], ans: 1, exp: 'Never strand a half-dragged card stuck mid-screen!' },
            { q: 'Why did SwiftUI deprecate bare `.animation(.spring())` in favor of `.animation(.spring(), value: trigger)`?', opts: ['Slower CPU', 'Implicit un-scoped `.animation()` accidentally animated screen rotations & unrelated safe-area shifts!', 'Needs `@Observable`', 'UIKit conflict'], ans: 1, exp: 'Always scope implicit animations strictly with `value:`!' },
            { q: 'Modifier morphing a mini video thumbnail smoothly into a full-screen player header inside `@Namespace`?', opts: ['`.offset()`', '`.matchedGeometryEffect(id: "player", in: ns)`!', '`.transition(.scale)`', '`.clipped()`'], ans: 1, exp: 'Connects two structural branches seamlessly during `withAnimation`.' },
            { q: 'Environment boolean checked before running bouncy multi-step slide transitions in production Apple apps?', opts: ['`@Environment(\\.colorScheme)`', '`@Environment(\\.accessibilityReduceMotion)`!', '`@Environment(\\.scenePhase)`', '`@Environment(\\.locale)`'], ans: 1, exp: 'Swap bouncing slides cleanly to subtle opacity or `nil` when enabled.' },
            { q: 'iOS 17 declarative multi-step animation modifier looping `[Phase.idle, .pulse, .done]` without manual timers?', opts: ['`TimerView`', '`PhaseAnimator` (or `KeyframeAnimator` for independent per-property curves)!', '`ForEach`', '`NavigationStack`'], ans: 1, exp: 'Ultra-clean multi-phase micro-interactions.' }
          ]
        },
        {
          id: 'sui-grids-scrollview-paging',
          title: 'LazyVGrid, ScrollView Targets (`scrollTargetBehavior`), Safe Scrolling & Pull-to-Refresh',
          chapterTitle: 'Chapter 2: Data, Async & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['LazyVGrid GridItem(.adaptive(minimum: 160))', 'iOS 17 scrollTargetLayout + scrollTargetBehavior(.viewAligned)', 'scrollPosition(id:) programmatic scroll sync', 'Never stick non-lazy ForEach(1000) directly inside ScrollView'],
          shortSummary: 'Build responsive `LazyVGrid` adaptive grids and buttery paginated carousels using iOS 17 **`scrollTargetBehavior(.viewAligned)`** and **`scrollPosition(id:)`**.',
          whyImportant: 'Nesting plain `ForEach(1000_items)` directly inside `ScrollView { VStack { ... } }` instantiates every view synchronously on mount—whereas `LazyVStack` / `LazyVGrid` virtualizes cleanly!',
          realWorldUse: 'Card carousels, adaptive tablet track grids, chat bottom-pinning (`defaultScrollAnchor(.bottom)`), and horizontal tabs.',
          explanation: [
            'Inside `ScrollView(.horizontal)`, attach `.scrollTargetLayout()` to the `LazyHStack` and `.scrollTargetBehavior(.viewAligned)` onto the `ScrollView` for silky native snap-to-card paging!',
            'Track and scroll directly to specific items cleanly with `.scrollPosition(id: $scrolledId)` without wrapping fragile `ScrollViewReader` proxies everywhere.'
          ],
          howItWorks: '`LazyVGrid` lazily measures visible grid tracks via adaptive `GridItem` rules while `.viewAligned` calculates snap targets on the ScrollView physics engine.',
          syntax: `ScrollView(.horizontal) {\n  LazyHStack { ... }.scrollTargetLayout()\n}.scrollTargetBehavior(.viewAligned)`,
          keyRules: ['Use `LazyVStack` / `LazyVGrid` inside `ScrollView` whenever collections exceed ~20 rows.', 'Use `GridItem(.adaptive(minimum: 160))` to automatically expand from 2 columns on phones to 4+ columns on iPads.'],
          commonMistakes: ['Writing `ScrollView { VStack { ForEach(allItems) { ... } } }` eliminates all lazy reuse completely!', 'Using `.scrollPosition(id:)` without matching `Hashable` `.id()` or `ForEach` items!'],
          terminology: [
            { term: 'scrollTargetBehavior(.viewAligned)', definition: 'iOS 17 modifier snapping horizontal/vertical carousels smoothly onto aligned child card boundaries.' },
            { term: 'GridItem.adaptive', definition: 'SwiftUI grid rule packing as many minimum-width columns as fit current container bounds automatically.' }
          ],
          code: `func adaptiveColumns(containerWidth: Int, minCardWidth: Int) -> Int {\n  return max(1, containerWidth / minCardWidth)\n}\nprint("iPhone:", adaptiveColumns(containerWidth: 390, minCardWidth: 170), "iPad:", adaptiveColumns(containerWidth: 1024, minCardWidth: 170))`,
          expectedOutput: 'iPhone: 2 iPad: 6',
          lineByLine: [{ line: 'max(1, containerWidth / minCardWidth)', explanation: 'Mirrors `GridItem(.adaptive(minimum: 170))` column responsiveness cleanly.' }],
          exercise: {
            title: 'Lazy Carousel Snapping Config Check',
            question: 'Write Swift `scrollCheck(isLazyContainer: Bool, hasTargetLayout: Bool) -> String` returning `"SILKY_SNAP_CAROUSEL"` if both true else `"FIX_SCROLL_SNAP"`.',
            requirements: ['Verify lazy child container and `.scrollTargetLayout()` cleanly'],
            starterCode: `func scrollCheck(isLazyContainer: Bool, hasTargetLayout: Bool) -> String {\n  return ""\n}\nprint(scrollCheck(isLazyContainer: true, hasTargetLayout: true), scrollCheck(isLazyContainer: false, hasTargetLayout: true))`,
            hint: 'Return `"SILKY_SNAP_CAROUSEL"` when both are true.',
            testCases: [{ input: '', expectedOutput: 'SILKY_SNAP_CAROUSEL FIX_SCROLL_SNAP' }],
            solutionCode: `func scrollCheck(isLazyContainer: Bool, hasTargetLayout: Bool) -> String {\n  return (isLazyContainer && hasTargetLayout) ? "SILKY_SNAP_CAROUSEL" : "FIX_SCROLL_SNAP"\n}\nprint(scrollCheck(isLazyContainer: true, hasTargetLayout: true), scrollCheck(isLazyContainer: false, hasTargetLayout: true))`,
            solutionExplanation: 'Ensures lazy memory consumption and crisp card snap behavior.'
          },
          mcqs: [
            { q: 'Memory & startup performance bug when putting `ForEach(items)` inside `ScrollView { VStack { ... } }` on 500 items?', opts: ['None', 'Plain `VStack` is **eager**—creating all 500 views immediately instead of using lazy `LazyVStack`!', 'ScrollView disables touch', 'Hides dividers'], ans: 1, exp: 'Switch `VStack` -> `LazyVStack` inside big `ScrollView`s!' },
            { q: 'Two paired iOS 17 SwiftUI modifiers making horizontal card carousels snap cleanly card-by-card?', opts: ['`.offset` + `Spacer`', '`.scrollTargetLayout()` on inner stack + `.scrollTargetBehavior(.viewAligned)` on outer `ScrollView`!', '`.paging` on `List`', '`.matchedGeometryEffect`'], ans: 1, exp: 'Native snap physics with zero custom `DragGesture` math!' },
            { q: 'Grid rule expanding automatically from 2 cards on iPhone to 5 cards on iPad without checking device idioms manually?', opts: ['`GridItem(.fixed(2))`', '`GridItem(.adaptive(minimum: 160))`!', '`HStack`', '`Spacer`'], ans: 1, exp: 'Responsive across split-view & landscape automatically.' },
            { q: 'iOS 17 modifier starting chat logs anchored right at the newest bottom messages cleanly without upside-down hacks?', opts: ['`scrollTo(0)`', '`.defaultScrollAnchor(.bottom)`!', '`.rotationEffect(.degrees(180))`', '`.clipped()`'], ans: 1, exp: 'Clean bottom-anchored ScrollView behavior.' },
            { q: 'Cleaner iOS 17 replacement for tracking & jumping to a specific item inside `ScrollView`?', opts: ['`GeometryReader`', '`.scrollPosition(id: $activeId)`!', '`UIKit` delegate', '`NotificationCenter`'], ans: 1, exp: 'Two-way binding reads current top item AND scrolls programmatically when mutated!' }
          ]
        },
        {
          id: 'sui-custom-shapes-canvas-charts',
          title: 'Custom Shapes, Paths, `Canvas` & Native Swift Charts',
          chapterTitle: 'Chapter 2: Data, Async & Forms',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Custom Shape path(in rect: CGRect)', 'High-FPS SwiftUI Canvas immediate mode drawing', 'Native Swift Charts (BarMark, LineMark, AreaMark)', 'TimelineView real-time clock/progress updates'],
          shortSummary: 'Draw crisp vector badges with custom `Shape`s, plot smooth responsive analytics cleanly using **Swift Charts**, and render 120Hz particle/waveform graphics inside `Canvas`.',
          whyImportant: 'Drawing 300 animated particles or sparklines as individual `Circle()` Views clogs AttributeGraph—**Swift Charts** & **`Canvas`** give hardware-fast rendering AND built-in VoiceOver Audio Graphs!',
          realWorldUse: 'Study XP bar charts, habit streak sparklines, progress rings, and custom curved headers.',
          explanation: [
            'Prefer Apple’s native **Swift Charts (`import Charts`)** for bar, line, and pie charts—it adapts cleanly to Dark Mode, Dynamic Type, selection tooltips (`chartXSelection`), AND generates automatic VoiceOver **Audio Graphs**!',
            'Use `Canvas { context, size in ... }` paired with `TimelineView(.animation)` for particle systems or custom high-frequency waveforms without allocating thousands of View structs.'
          ],
          howItWorks: '`Canvas` renders CoreGraphics/Metal immediate drawing commands straight into a single layer cleanly off the View structural diff tree.',
          syntax: `Chart(points) { p in BarMark(x: .value("Day", p.day), y: .value("XP", p.xp)) }`,
          keyRules: ['Use Apple **Swift Charts** for analytics graphs so VoiceOver Audio Graphs work automatically.', 'Use `Canvas` instead of creating hundreds of `ForEach` shapes inside animated graphics.'],
          commonMistakes: ['Nesting 400 animated `Circle()` views inside `ZStack` causes severe CPU overhead—switch cleanly to `Canvas`!', 'Drawing fixed `CGFloat` pixel sizes inside `Shape.path(in rect:)` instead of scaling proportionally to `rect.width`/`rect.height`!'],
          terminology: [
            { term: 'Swift Charts', definition: 'Declarative first-party charting framework supporting interactive selection, scrolling, and automatic Accessibility Audio Graphs.' },
            { term: 'Canvas View', definition: 'Immediate-mode SwiftUI drawing container avoiding View-graph memory allocation for hundreds of graphic marks.' }
          ],
          code: `func scaleY(xp: Double, maxXp: Double, height: Double) -> Double {\n  guard maxXp > 0 else { return 0 }\n  return (xp / maxXp) * height\n}\nprint("Bar height:", scaleY(xp: 75, maxXp: 100, height: 200))`,
          expectedOutput: 'Bar height: 150.0',
          lineByLine: [{ line: '(xp / maxXp) * height', explanation: 'Scales data coordinates proportionally relative to container bounds (`rect`).' }],
          exercise: {
            title: 'Canvas Scaling & Charts Selection Check',
            question: 'Return `"RECT_SCALED"` if `usesRectWidth` and `usesSwiftCharts`, else `"FIXED_PIXEL_BUG"` in Swift.',
            requirements: ['Verify rect-proportional Shape geometry and native Swift Charts usage'],
            starterCode: `func graphicsAudit(usesRectWidth: Bool, usesSwiftCharts: Bool) -> String {\n  return ""\n}\nprint(graphicsAudit(usesRectWidth: true, usesSwiftCharts: true), graphicsAudit(usesRectWidth: false, usesSwiftCharts: true))`,
            hint: 'Check both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'RECT_SCALED FIXED_PIXEL_BUG' }],
            solutionCode: `func graphicsAudit(usesRectWidth: Bool, usesSwiftCharts: Bool) -> String {\n  return (usesRectWidth && usesSwiftCharts) ? "RECT_SCALED" : "FIXED_PIXEL_BUG"\n}\nprint(graphicsAudit(usesRectWidth: true, usesSwiftCharts: true), graphicsAudit(usesRectWidth: false, usesSwiftCharts: true))`,
            solutionExplanation: 'Ensures crisp scaling across iPhone SE, Pro Max, and iPad screens.'
          },
          mcqs: [
            { q: 'Two massive benefits of using native **Swift Charts** (`BarMark`/`LineMark`) over drawing rectangles in `HStack` manually?', opts: ['Works on Android', 'Built-in smooth axis formatting, dark mode contrast, AND automatic VoiceOver Audio Graphs accessibility!', 'Skips iOS 16+', 'No compilation'], ans: 1, exp: 'Saves weeks of manual chart math and accessibility plumbing.' },
            { q: 'Why switch from `ForEach(0..<400) { Circle() ... }` inside `ZStack` to `Canvas { ctx, size in ... }` for animated sparks?', opts: ['No change', '`Canvas` draws all 400 circles in a single immediate-mode layer with ZERO 400-node AttributeGraph diff overhead!', 'Allows HTML', 'Clears memory'], ans: 1, exp: 'Dramatically faster 120Hz frame budgets for dense graphics.' },
            { q: 'Inside custom `Shape.path(in rect: CGRect)`, why scale points via `rect.minX`, `rect.width * 0.5` rather than literal `100`?', opts: ['Faster Swift', 'Automatically adapts cleanly to any `.frame(...)` or adaptive iPad container size!', 'Required by Keychain', 'Enables `@State`'], ans: 1, exp: 'Never hardcode absolute pixel coordinates inside `Shape`s.' },
            { q: 'Wrapper updating an animated clock hand or custom waveform smoothly every vsync tick cleanly inside `Canvas`?', opts: ['`Timer` + `Thread.sleep`', '`TimelineView(.animation) { timeline in Canvas { ... } }`!', '`NavigationStack`', '`@AppStorage`'], ans: 1, exp: '`TimelineView` automatically pauses when backgrounded or offscreen!' },
            { q: 'iOS 17+ Swift Charts modifier letting users scroll smoothly horizontally across 90 days of streak metrics?', opts: ['`.clipped()`', '`.chartScrollableAxes(.horizontal)` paired with `.chartXVisibleDomain(...)`!', '`.pagingEnabled`', '`.listStyle`'], ans: 1, exp: 'Native multi-week/month pan gestures cleanly inside Charts.' }
          ]
        }
      ]
    },
    {
      id: 'sui-m3-architecture-adaptive',
      title: 'Module 3: Custom Modifiers, Adaptive UI, SwiftData & UIKit Interop',
      description: 'Master ViewModifier extensions, NavigationSplitView for iPad/macOS, SwiftData @Query integration, UIViewRepresentable bridges, and Deep Accessibility.',
      topics: [
        {
          id: 'sui-custom-modifiers-styles',
          title: 'Custom ViewModifiers, ButtonStyles & EnvironmentKey Extensions',
          chapterTitle: 'Chapter 3: Architecture & Interop',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Custom ViewModifier + View extension helper', 'Custom ButtonStyle reading configuration.isPressed', '@Entry macro cleanly declaring EnvironmentValues (Xcode 16)', 'Composing crisp design system primitives'],
          shortSummary: 'Package reusable card styles, press-scale `ButtonStyle` animations, and custom `.environment()` tokens cleanly with `ViewModifier` and Xcode 16’s `@Entry` macro.',
          whyImportant: 'Writing bespoke `struct MyEnvKey: EnvironmentKey` boilerplate across 15 tokens clutters files—`@Entry var cardPadding = 16.0` eliminates boilerplate cleanly while `ButtonStyle` keeps `.isPressed` responsive without hijacking `.onTapGesture`!',
          realWorldUse: 'Design system buttons, consistent card elevations, and theme/toast environment overrides.',
          explanation: [
            'Build custom interactive press animations via `struct ScaleButtonStyle: ButtonStyle` checking `configuration.isPressed`—keeping accessibility `Button` semantics 100% intact cleanly (unlike `.onTapGesture`!).',
            'Use `@Entry var brandAccent: Color = .blue` inside `extension EnvironmentValues` (Xcode 16+) instead of hand-writing `EnvironmentKey` boilerplate!'
          ],
          howItWorks: '`ButtonStyle` intercepts real UIKit/SwiftUI `Button` gesture highlights cleanly while `ViewModifier` encapsulates reusable style chains.',
          syntax: `struct PressScaleStyle: ButtonStyle {\n  func makeBody(configuration: Configuration) -> some View { configuration.label.scaleEffect(configuration.isPressed ? 0.96 : 1) }\n}`,
          keyRules: ['Use `Button` + custom `ButtonStyle` instead of `.onTapGesture` whenever you want native pressed feedback + accessibility.', 'Expose custom `ViewModifier`s concisely through `extension View` helpers.'],
          commonMistakes: ['Replacing `Button` completely with `.onTapGesture` breaks VoiceOver `"Button"` announcements and automatic pressed highlighting!', 'Putting heavy `View` wrappers needlessly inside every modifier chain.'],
          terminology: [
            { term: 'ButtonStyle', definition: 'Protocol customizing visual press states cleanly (`configuration.isPressed`) without breaking `Button` focus/VoiceOver roles.' },
            { term: '@Entry Macro', definition: 'Xcode 16 Swift macro auto-generating `EnvironmentKey`, `FocusKey`, and `TransactionKey` boilerplate in one line.' }
          ],
          code: `func buttonScale(isPressed: Bool) -> Double {\n  return isPressed ? 0.96 : 1.0\n}\nprint("Idle:", buttonScale(isPressed: false), "Pressed:", buttonScale(isPressed: true))`,
          expectedOutput: 'Idle: 1.0 Pressed: 0.96',
          lineByLine: [{ line: 'isPressed ? 0.96 : 1.0', explanation: 'Adds crisp tactile spring compression cleanly inside custom `ButtonStyle`.' }],
          exercise: {
            title: 'ButtonStyle Accessibility Check',
            question: 'Return `"ACCESSIBLE_STYLE"` if `usesButtonAndStyle && scalesOnPressed`, else `"AVOID_RAW_TAP_GESTURE"` in Swift.',
            requirements: ['Verify `Button` + `ButtonStyle` over non-accessible `.onTapGesture`'],
            starterCode: `func btnStyleCheck(usesButtonAndStyle: Bool, scalesOnPressed: Bool) -> String {\n  return ""\n}\nprint(btnStyleCheck(usesButtonAndStyle: true, scalesOnPressed: true), btnStyleCheck(usesButtonAndStyle: false, scalesOnPressed: true))`,
            hint: 'Check both booleans cleanly.',
            testCases: [{ input: '', expectedOutput: 'ACCESSIBLE_STYLE AVOID_RAW_TAP_GESTURE' }],
            solutionCode: `func btnStyleCheck(usesButtonAndStyle: Bool, scalesOnPressed: Bool) -> String {\n  return (usesButtonAndStyle && scalesOnPressed) ? "ACCESSIBLE_STYLE" : "AVOID_RAW_TAP_GESTURE"\n}\nprint(btnStyleCheck(usesButtonAndStyle: true, scalesOnPressed: true), btnStyleCheck(usesButtonAndStyle: false, scalesOnPressed: true))`,
            solutionExplanation: 'Preserves full keyboard/VoiceOver support alongside crisp custom animations.'
          },
          mcqs: [
            { q: 'Why implement interactive press-scale shrink animations via `ButtonStyle` (`configuration.isPressed`) instead of `VStack.onTapGesture`?', opts: ['Shorter word', '`Button` keeps native `"Button"` VoiceOver trait, disabled-dimming, & keyboard Enter triggering automatically!', 'Smaller binary', 'Saves RAM'], ans: 1, exp: 'Never sacrifice native `Button` semantics just for visual custom styling!' },
            { q: 'One-line Xcode 16+ Swift macro replacing manual `struct FooKey: EnvironmentKey` + getter/setter extensions?', opts: ['`@Published`', '`@Entry var themeSpacing: CGFloat = 16` inside `extension EnvironmentValues`!', '`@State`', '`@Bindable`'], ans: 1, exp: 'Dramatically simplifies clean custom environment tokens.' },
            { q: 'Clean Swift idiom applying a reusable `CardStyle` `ViewModifier` across views?', opts: ['Wrap `CardStyle(content: ...)`', 'Add `extension View { func cardStyle() -> some View { modifier(CardStyle()) } }`!', 'Copy-paste 8 lines', 'Use `AnyView`'], ans: 1, exp: 'Feels completely native right in modifier chains (`.cardStyle()`).' },
            { q: 'Can custom `ViewModifier` hold its own `@State` or `@Environment` properties cleanly?', opts: ['No, structs cannot', 'Yes! `ViewModifier` conforms to SwiftUI state & `@Environment` dependency graphs just like `View`!', 'Only in UIKit', 'Only macOS'], ans: 1, exp: 'Makes stateful modifiers like Toast overlays clean and self-contained.' },
            { q: 'How allow a custom `ButtonStyle` to react automatically when parents pass `.disabled(true)`?', opts: ['Ignore disabled', 'Read `@Environment(\\.isEnabled) private var isEnabled` right inside your `ButtonStyle` struct!', 'Pass extra param', 'Use `GlobalVar`'], ans: 1, exp: 'Responds natively to standard `.disabled()` ancestor modifiers!' }
          ]
        },
        {
          id: 'sui-navigation-split-adaptive',
          title: 'NavigationSplitView (iPhone, iPad, macOS) & Size Classes',
          chapterTitle: 'Chapter 3: Architecture & Interop',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['NavigationSplitView 2-column & 3-column layouts', 'Automatic collapse into single stack on compact iPhone', 'horizontalSizeClass (.compact vs .regular)', 'iOS 18 TabView sidebarAdaptable'],
          shortSummary: 'Build adaptive multi-platform SwiftUI apps scaling from 1-column iPhone push stacks to 2/3-column iPad & Mac split views effortlessly with `NavigationSplitView`.',
          whyImportant: 'Stretching a single iPhone `List` edge-to-edge across a 13-inch iPad looks awkward—`NavigationSplitView` gives genuine native Apple desktop/iPad master-detail ergonomics for free!',
          realWorldUse: 'iPad & Mac split sidebars, Mail/Notes multi-column browsers, and adaptive TabViews.',
          explanation: [
            'Wrap `NavigationSplitView { Sidebar } detail: { Detail }` cleanly with optional selection (`@State private var selectedId: String?`)—on compact iPhones it collapses seamlessly to a classic stack, while expanding automatically side-by-side on iPads/Macs!',
            'Inspect `@Environment(\\.horizontalSizeClass)` (`.compact` vs `.regular`) whenever switching inner HStack/Grid density between narrow phones and wide iPad splits.'
          ],
          howItWorks: '`NavigationSplitView` coordinates column visibility (`NavigationSplitViewVisibility`), toolbar placement, and compact collapse transitions automatically.',
          syntax: `NavigationSplitView {\n  List(tracks, selection: $selectedId) { ... }\n} detail: { DetailOrEmpty(selectedId) }`,
          keyRules: ['Bind `List(..., selection: $selected)` cleanly when using `NavigationSplitView` sidebars.', 'Supply a friendly `ContentUnavailableView` inside `detail:` when `selected == nil` on initial iPad launch!'],
          commonMistakes: ['Nesting an extra `NavigationStack` inside BOTH outer AND detail panes erroneously without checking column behavior.', 'Forgetting `ContentUnavailableView` empty state leaves the right iPad detail pane completely blank on launch!'],
          terminology: [
            { term: 'ContentUnavailableView', definition: 'Built-in iOS 17 empty/placeholder/search-no-results screen with SF Symbol, title, description, and retry CTA.' },
            { term: 'horizontalSizeClass', definition: 'SwiftUI environment trait `.compact` (iPhone portrait / narrow split) vs `.regular` (iPad full / iPhone Plus landscape).' }
          ],
          code: `func splitLayout(sizeClass: String, hasSelection: Bool) -> String {\n  if sizeClass == "compact" { return hasSelection ? "PUSHED_DETAIL" : "SIDEBAR_LIST" }\n  return hasSelection ? "TWO_COLUMN_SPLIT_ACTIVE" : "TWO_COLUMN_EMPTY_PLACEHOLDER"\n}\nprint(splitLayout(sizeClass: "regular", hasSelection: false))\nprint(splitLayout(sizeClass: "regular", hasSelection: true))`,
          expectedOutput: 'TWO_COLUMN_EMPTY_PLACEHOLDER\nTWO_COLUMN_SPLIT_ACTIVE',
          lineByLine: [{ line: '!hasSelection -> "TWO_COLUMN_EMPTY_PLACEHOLDER"', explanation: 'Renders crisp `ContentUnavailableView` on iPad launch before selecting a track.' }],
          exercise: {
            title: 'Adaptive SplitView Empty-State Guard',
            question: 'Write Swift `detailView(selectedTrack: String?) -> String` returning `"ContentUnavailableView"` if `nil`, else `"Detail:\\(selectedTrack!)"`.',
            requirements: ['Handle optional selection safely without blank detail screens on iPad'],
            starterCode: `func detailView(selectedTrack: String?) -> String {\n  return ""\n}\nprint(detailView(selectedTrack: nil), detailView(selectedTrack: "SwiftUI"))`,
            hint: 'Use `guard let t = selectedTrack else { return "ContentUnavailableView" }`.',
            testCases: [{ input: '', expectedOutput: 'ContentUnavailableView Detail:SwiftUI' }],
            solutionCode: `func detailView(selectedTrack: String?) -> String {\n  guard let t = selectedTrack else { return "ContentUnavailableView" }\n  return "Detail:\\(t)"\n}\nprint(detailView(selectedTrack: nil), detailView(selectedTrack: "SwiftUI"))`,
            solutionExplanation: 'Prevents empty detail panels on initial multi-column launch.'
          },
          mcqs: [
            { q: 'What renders in the right iPad `NavigationSplitView` `detail:` pane when `selectedId == nil` unless handled explicitly?', opts: ['Auto-selects first item always', 'Completely empty white screen—render a clean `ContentUnavailableView("Select a Track", systemImage: ...)`!', 'Crashes', 'Opens Safari'], ans: 1, exp: 'Instant polished native Apple empty state.' },
            { q: 'SwiftUI environment property separating narrow iPhone/split-view layouts from wide iPad screens reliably?', opts: ['`UIScreen.width`', '`@Environment(\\.horizontalSizeClass)` (`.compact` vs `.regular`)!', '`colorScheme`', '`scenePhase`'], ans: 1, exp: 'Reacts live as users resize iPad Stage Manager windows!' },
            { q: 'iOS 18 `TabView` style allowing tabs to automatically transform into a floating top bar/collapsible sidebar on iPadOS?', opts: ['`.tabViewStyle(.page)`', '`.tabViewStyle(.sidebarAdaptable)`!', '`.listStyle(.insetGrouped)`', '`.stack`'], ans: 1, exp: 'One `TabView` definition scales seamlessly across iPhone and iPad!' },
            { q: 'How wire a `List` inside `NavigationSplitView` sidebar so iPad highlights the currently active row AND iPhone pushes cleanly?', opts: ['Manual `.onTapGesture`', '`List(items, selection: $selectedId) { ... }` (using `NavigationLink(value: item.id)` inside)!', 'Use `Button` only', 'Remove `id`'], ans: 1, exp: 'System handles selection highlight & automatic push cleanly.' },
            { q: 'Built-in iOS 17 empty-search view shortcut showing native magnifying-glass "No Results for ..." UI automatically?', opts: ['`EmptyView()`', '`ContentUnavailableView.search(text: query)`!', '`Text("")`', '`ProgressView()`'], ans: 1, exp: 'Matches Apple Notes/Settings empty search UX effortlessly!' }
          ]
        },
        {
          id: 'sui-swiftdata-query-crud',
          title: 'SwiftData in SwiftUI (`@Query`, Dynamic Sort/Filter & Undo)',
          chapterTitle: 'Chapter 3: Architecture & Interop',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['@Query reactive SwiftData lists', 'Dynamic #Predicate filter re-init inside child ListView', 'Inserting/deleting via modelContext', 'Keeping previews clean with inMemory ModelContainer'],
          shortSummary: 'Connect **SwiftData** cleanly into SwiftUI Views via `@Query`, pass dynamic `#Predicate` searches into subviews for reactive filtering, and configure instant `inMemory` `#Preview` containers.',
          whyImportant: 'Trying to modify a `@Query` sort/predicate dynamically inside the SAME view fails unless pushed into a dedicated child `FilteredNotesView(search: query)` `init`!',
          realWorldUse: 'Offline note apps, bookmark managers, local expense ledgers, and fast SwiftUI `#Preview`s.',
          explanation: [
            'To dynamically filter or re-sort a `@Query` by user search text, pass `search` into a child subview whose `init(search: String)` assigns `_notes = Query(filter: #Predicate { ... }, sort: ...)`!',
            'Inside `#Preview`, pass `.modelContainer(for: Note.self, inMemory: true)` loaded with tiny sample entries so Xcode Canvas never pollutes real Simulator databases!'
          ],
          howItWorks: 'Setting `_queryProperty = Query(...)` inside subview `init` refreshes underlying Core Data fetch predicates cleanly whenever parent `search` updates.',
          syntax: `init(query: String) {\n  _items = Query(filter: #Predicate<Note> { query.isEmpty || $0.title.localizedStandardContains(query) })\n}`,
          keyRules: ['Put dynamic `@Query(filter:)` sorting/search into a dedicated child subview `init`.', 'Always pass `inMemory: true` `ModelContainer` inside `#Preview` and unit tests!'],
          commonMistakes: ['Attempting to mutate `@Query` directly inside `body` throws compile errors (`get-only property`)!', 'Previewing without `inMemory: true` fails or crashes Xcode Canvas!'],
          terminology: [
            { term: '_items = Query(...)', definition: 'Assigning SwiftUI property wrapper backing `_property` in subview `init` to inject dynamic `#Predicate` / `SortDescriptor` filters.' },
            { term: 'inMemory ModelContainer', definition: 'Transient RAM-only SwiftData container keeping `#Preview`s and unit tests lightning fast and isolated.' }
          ],
          code: `func filterNotes(_ notes: [String], query: String) -> [String] {\n  let q = query.trimmingCharacters(in: .whitespaces).lowercased()\n  return q.isEmpty ? notes : notes.filter { $0.lowercased().contains(q) }\n}\nprint(filterNotes(["SwiftData Query", "UIKit Bridge", "SwiftData Predicates"], "swiftdata"))`,
          expectedOutput: '["SwiftData Query", "SwiftData Predicates"]',
          lineByLine: [{ line: 'q.isEmpty ? notes : ...', explanation: 'Models `#Predicate { q.isEmpty || $0.title.localizedStandardContains(q) }`.' }],
          exercise: {
            title: 'Dynamic @Query Subview Pattern Audit',
            question: 'Write Swift `auditSwiftDataView(dynamicInitChild: Bool, previewInMemory: Bool) -> String` returning `"SWIFTDATA_CLEAN"` if both true else `"FIX_QUERY_OR_PREVIEW"`.',
            requirements: ['Verify child-init dynamic query pattern and `inMemory` preview isolation'],
            starterCode: `func auditSwiftDataView(dynamicInitChild: Bool, previewInMemory: Bool) -> String {\n  return ""\n}\nprint(auditSwiftDataView(dynamicInitChild: true, previewInMemory: true), auditSwiftDataView(dynamicInitChild: false, previewInMemory: true))`,
            hint: 'Return `"SWIFTDATA_CLEAN"` only when both booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'SWIFTDATA_CLEAN FIX_QUERY_OR_PREVIEW' }],
            solutionCode: `func auditSwiftDataView(dynamicInitChild: Bool, previewInMemory: Bool) -> String {\n  return (dynamicInitChild && previewInMemory) ? "SWIFTDATA_CLEAN" : "FIX_QUERY_OR_PREVIEW"\n}\nprint(auditSwiftDataView(dynamicInitChild: true, previewInMemory: true), auditSwiftDataView(dynamicInitChild: false, previewInMemory: true))`,
            solutionExplanation: 'Unlocks reactive SwiftData searches and glitch-free Xcode previews.'
          },
          mcqs: [
            { q: 'Clean SwiftUI pattern making a `@Query` `List` update dynamically as the user changes Sort Order or Search string?', opts: ['Mutate `@Query` directly in `body`', 'Extract `NotesListSubview(sortOrder: order, query: q)` and initialize `_items = Query(...)` inside its `init`!', 'Recreate `ModelContainer`', 'Use `UserDefaults`'], ans: 1, exp: 'Standard Apple SwiftData dynamic `@Query` architecture.' },
            { q: 'Flag EVERY `#Preview` / `XCTest` `ModelConfiguration` should set so preview data never leaks into disk?', opts: ['`readOnly: true`', '`isStoredInMemoryOnly: true` (or `.modelContainer(for: ..., inMemory: true)`)!', '`allowsSave: false`', '`cloudKitDatabase: .automatic`'], ans: 1, exp: 'Keeps tests isolated and repeatable.' },
            { q: 'Safe macro building compile-checked SQLite filter expressions inside SwiftData `@Query`?', opts: ['`NSPredicate(format:)` strings', '`#Predicate<Track> { $0.completed == false }`!', '`Regex`', '`JSONSerialization`'], ans: 1, exp: 'Catches property name typos cleanly at compile time!' },
            { q: 'SwiftUI environment variable providing `insert`, `delete`, and `save` operations on SwiftData models cleanly?', opts: ['`@Environment(\\.dismiss)`', '`@Environment(\\.modelContext)`!', '`@AppStorage`', '`@FocusState`'], ans: 1, exp: 'Note: keep massive batch imports inside background `@ModelActor` instead of `modelContext`!' },
            { q: 'Why delete explicit old items inside `@ModelActor` or via `modelContext.delete(item)` rather than mutating `@Query` array?', opts: ['Syntax error', '`@Query` is a read-only database projection—persisted writes go strictly through `modelContext`!', 'Slows SwiftUI', 'Requires Combine'], ans: 1, exp: '`@Query` auto-refreshes once `modelContext` updates.' }
          ]
        },
        {
          id: 'sui-uikit-interop-representable',
          title: 'UIKit & AppKit Interop (`UIViewRepresentable`, `Coordinator`, `UIHostingController`)',
          chapterTitle: 'Chapter 3: Architecture & Interop',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['UIViewRepresentable makeUIView vs updateUIView', 'Coordinator delegate bridge & weak references', 'Sizing UIViewRepresentable cleanly via sizeThatFits', 'UIHostingController embedding SwiftUI inside UIKit'],
          shortSummary: 'Wrap native UIKit views (`MKMapView`, `AVPlayerViewController`, `WKWebView`) cleanly inside SwiftUI using `UIViewRepresentable` + `Coordinator` delegates.',
          whyImportant: 'Mutating UIKit view properties solely in `makeUIView` never updates when SwiftUI state changes—and forgetting `Coordinator` breaks UIKit `Delegate` callbacks cleanly!',
          realWorldUse: 'Embedded Maps, rich text/PDF readers, web views, and camera previews inside SwiftUI.',
          explanation: [
            'Construct the `UIView` once inside `makeUIView(context:)`, connect delegates to `context.coordinator`, and sync EVERY state-driven prop update strictly inside `updateUIView(_:context:)`!',
            'Avoid heavy state feedback loops inside `Coordinator`: defer SwiftUI `@Binding` updates asynchronously (`Task { @MainActor in ... }` or guard `parent.text != newText`) when delegates fire mid-UIKit update!'
          ],
          howItWorks: 'SwiftUI creates one persistent `Coordinator` per Representable instance to hold UIKit delegates cleanly across View struct refreshes.',
          syntax: `func makeUIView(context: Context) -> UITextView { let v = UITextView(); v.delegate = context.coordinator; return v }\nfunc updateUIView(_ uiView: UITextView, context: Context) { if uiView.text != text { uiView.text = text } }`,
          keyRules: ['Construct once in `makeUIView`; apply SwiftUI `@Binding`/`let` updates strictly in `updateUIView`.', 'Guard `if view.prop != newProp` inside `updateUIView` to stop UIKit feedback infinite loops!'],
          commonMistakes: ['Setting `uiView.delegate = self` on the `UIViewRepresentable` struct (`struct` cannot implement `NSObjectProtocol` UIKit delegates—use `Coordinator`)!', 'Modifying SwiftUI `@Binding` synchronously inside `updateUIView` triggers runtime `"Modifying state during view update, this will cause undefined behavior"`!'],
          terminology: [
            { term: 'Coordinator Pattern', definition: 'Class managed by `UIViewRepresentable` acting as UIKit `delegate`/`dataSource` cleanly bridging events back to SwiftUI.' },
            { term: 'sizeThatFits (iOS 16+)', definition: '`UIViewRepresentable` method proposing clean intrinsic height/width directly into SwiftUI layout!' }
          ],
          code: `func updateCheck(uiKitText: String, swiftUiText: String) -> String {\n  return uiKitText == swiftUiText ? "SKIP_REDUNDANT_SET" : "SYNC_UIKIT_TEXT"\n}\nprint(updateCheck(uiKitText: "Hello", swiftUiText: "Hello"))\nprint(updateCheck(uiKitText: "Hello", swiftUiText: "Updated"))`,
          expectedOutput: 'SKIP_REDUNDANT_SET\nSYNC_UIKIT_TEXT',
          lineByLine: [{ line: 'uiKitText == swiftUiText', explanation: 'Breaks infinite UIKit delegate <-> SwiftUI `updateUIView` binding loops cleanly!' }],
          exercise: {
            title: 'UIViewRepresentable Lifecycle Router',
            question: 'Return `"makeUIView"` for `"create"`, `"updateUIView"` for `"sync"`, `"Coordinator"` for `"delegate"` in Swift.',
            requirements: ['Assign exact `UIViewRepresentable` method/object responsibility'],
            starterCode: `func representablePart(_ role: String) -> String {\n  return ""\n}\nprint(representablePart("create"), representablePart("sync"), representablePart("delegate"))`,
            hint: 'Use `switch role` cleanly.',
            testCases: [{ input: '', expectedOutput: 'makeUIView updateUIView Coordinator' }],
            solutionCode: `func representablePart(_ role: String) -> String {\n  switch role {\n  case "create": return "makeUIView"\n  case "sync": return "updateUIView"\n  default: return "Coordinator"\n  }\n}\nprint(representablePart("create"), representablePart("sync"), representablePart("delegate"))`,
            solutionExplanation: 'Enforces clean separation between UIKit creation, SwiftUI state syncing, and delegates.'
          },
          mcqs: [
            { q: 'SwiftUI runtime warning triggered if `updateUIView` mutates a SwiftUI `@Binding` synchronously during redraw?', opts: ['ARC Warning', '`"Modifying state during view update, this will cause undefined behavior"`!', 'No warning', 'Dark Mode crash'], ans: 1, exp: 'Defer `Coordinator` state writes via UIKit events or `if uiView.val != newVal` guards!' },
            { q: 'Why MUST `UIViewRepresentable` use a nested `class Coordinator: NSObject` for `MKMapViewDelegate` / `UITextViewDelegate`?', opts: ['No reason', '`UIViewRepresentable` is a value `struct`, whereas UIKit/Cocoa Touch delegates require `NSObject` class references!', 'Faster GPU', 'Required by SwiftData'], ans: 1, exp: 'Also update `context.coordinator.parent = self` in `updateUIView` so closures stay fresh!' },
            { q: 'Why check `if uiView.text != text { uiView.text = text }` inside `updateUIView` for an editable wrapped `UITextView`?', opts: ['Shorter code', 'Unconditionally resetting `uiView.text` resets the user’s cursor selection back to the end on every SwiftUI tick!', 'Stops animations', 'Fixes Dark Mode'], ans: 1, exp: 'Only assign UIKit properties when value actually differs!' },
            { q: 'iOS 16+ `UIViewRepresentable` method letting wrapped UIKit multi-line labels report natural intrinsic height seamlessly inside SwiftUI `VStack`s?', opts: ['`viewDidLayoutSubviews`', '`sizeThatFits(_ proposal: ProposedViewSize, uiView:, context:) -> CGSize?`!', '`frame()`', '`onAppear()`'], ans: 1, exp: 'Eliminates `GeometryReader` workarounds around auto-sizing UIKit wrappers cleanly!' },
            { q: 'When embedding a SwiftUI child controller inside a UIKit `UIViewController` cleanly using `UIHostingController`, remember to call:', opts: ['Nothing', '`addChild`, add view + constraints, AND `didMove(toParent: self)`!', '`runApp()`', '`@Observable`'], ans: 1, exp: 'Standard UIKit child view controller containment rule (plus `sizingOptions = .intrinsicContentSize` in iOS 16+!).' }
          ]
        },
        {
          id: 'sui-accessibility-voiceover',
          title: 'SwiftUI Accessibility (`.accessibilityElement`, Rotor, Dynamic Type & Scaling)',
          chapterTitle: 'Chapter 3: Architecture & Interop',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['.accessibilityElement(children: .combine)', '.accessibilityLabel vs .accessibilityValue vs .accessibilityHint', 'Interactive .accessibilityAction custom Rotor actions', 'DynamicTypeSize clamping & ScaledMetric'],
          shortSummary: 'Build Apple Design Award-grade VoiceOver accessibility cleanly using `.accessibilityElement(children: .combine)`, `@ScaledMetric`, and `.accessibilityRepresentation`.',
          whyImportant: 'Un-combined multi-text SwiftUI `VStack` cards force VoiceOver users to swipe 5 separate times per row—`.accessibilityElement(children: .combine)` turns all 5 elements into ONE crisp announcement!',
          realWorldUse: 'Accessible custom cards, custom sliders/ratings, icon buttons, and scalable layouts.',
          explanation: [
            'Combine non-interactive card texts (`Title + Subtitle + Badge`) cleanly via `.accessibilityElement(children: .combine)`—and use `.accessibilityAddTraits(.isHeader)` on section titles.',
            'Scale icon sizes or spacing alongside Dynamic Type smoothly using **`@ScaledMetric private var iconSize = 24.0`**, and avoid fixed line limits (`.lineLimit(1)`) on body text when users enable huge accessibility fonts!'
          ],
          howItWorks: 'SwiftUI aggregates child accessibility trees dynamically according to `.combine`, `.contain`, or `.ignore` rules.',
          syntax: `VStack { Text(title); Text(badge) }.accessibilityElement(children: .combine)`,
          keyRules: ['Use `children: .combine` on summary cards and `.isHeader` on section titles.', 'Scale custom dimensions cleanly alongside Dynamic Type via `@ScaledMetric`.'],
          commonMistakes: ['Putting `accessibilityHidden(true)` onto essential controls blocks VoiceOver completely!', 'Using `.accessibilityLabel("Complete button")` repeats `"button"` awkwardly twice when SwiftUI already knows `.isButton`!'],
          terminology: [
            { term: '@ScaledMetric', definition: 'SwiftUI property wrapper automatically scaling numeric paddings or icon sizes proportionally with iOS Dynamic Type!' },
            { term: 'children: .combine', definition: 'Accessibility grouping combining child text/badges smoothly into one concise spoken VoiceOver announcement.' }
          ],
          code: `func scaledPadding(_ base: Double, factor: Double) -> Double {\n  return base * factor\n}\nprint("Scaled:", scaledPadding(16, factor: 1.5))`,
          expectedOutput: 'Scaled: 24.0',
          lineByLine: [{ line: 'base * factor', explanation: 'Models `@ScaledMetric` scaling padding proportionally at 150% Dynamic Type.' }],
          exercise: {
            title: 'SwiftUI VoiceOver Grouping & Metric Audit',
            question: 'Write Swift `suiA11yAudit(combinesCardTexts: Bool, usesScaledMetric: Bool) -> String` returning `"VOICEOVER_POLISHED"` when both true else `"A11Y_IMPROVE"`.',
            requirements: ['Verify combined card children and `@ScaledMetric` support'],
            starterCode: `func suiA11yAudit(combinesCardTexts: Bool, usesScaledMetric: Bool) -> String {\n  return ""\n}\nprint(suiA11yAudit(combinesCardTexts: true, usesScaledMetric: true), suiA11yAudit(combinesCardTexts: false, usesScaledMetric: true))`,
            hint: 'Return `"VOICEOVER_POLISHED"` only when both booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'VOICEOVER_POLISHED A11Y_IMPROVE' }],
            solutionCode: `func suiA11yAudit(combinesCardTexts: Bool, usesScaledMetric: Bool) -> String {\n  return (combinesCardTexts && usesScaledMetric) ? "VOICEOVER_POLISHED" : "A11Y_IMPROVE"\n}\nprint(suiA11yAudit(combinesCardTexts: true, usesScaledMetric: true), suiA11yAudit(combinesCardTexts: false, usesScaledMetric: true))`,
            solutionExplanation: 'Prevents noisy swipe-by-swipe card fragmentation for VoiceOver users.'
          },
          mcqs: [
            { q: 'Cleanest 1-line modifier so VoiceOver reads a 3-label Card (`"React"`, `"29 topics"`, `"Complete"`) smoothly in a SINGLE swipe?', opts: ['`.accessibilityHidden(true)`', '`.accessibilityElement(children: .combine)`!', '`.accessibilityLabel("")`', '`.lineLimit(3)`'], ans: 1, exp: 'Saves blind users dozens of needless swipes per screen.' },
            { q: 'Property wrapper scaling an icon’s `.frame(width: iconSize)` harmoniously when a user sets OS Text Size to XXL?', opts: ['`@State`', '`@ScaledMetric`!', '`@AppStorage`', '`@EnvironmentObject`'], ans: 1, exp: 'Pairs cleanly with `@Environment(\\.dynamicTypeSize)`.' },
            { q: 'Why pass `"Bookmark"` instead of `"Bookmark button"` to `.accessibilityLabel(...)` on a SwiftUI `Button`?', opts: ['Too long', 'SwiftUI `Button` already supplies `.isButton` trait—VoiceOver otherwise speaks `"Bookmark button button"`!', 'Crash', 'Disabled in Dark Mode'], ans: 1, exp: 'Keep accessibility labels strictly focused on meaning, not control type.' },
            { q: 'Modifier adding an interactive VoiceOver `"Delete"` / `"Archive"` shortcut cleanly inside a combined row without crowding visual UI?', opts: ['`.accessibilityAction(named: "Archive") { archive() }`!', '`.disabled(false)`', '`.hidden()`', '`.zIndex`'], ans: 0, exp: 'Matches iOS Mail/Messages Rotor gesture conventions cleanly.' },
            { q: 'SwiftUI check detecting whether the user prefers larger accessibility layouts (`accessibility1`+) so an `HStack` can switch neatly to `VStack`?', opts: ['`colorScheme`', '`dynamicTypeSize.isAccessibilitySize` (read from `@Environment(\\.dynamicTypeSize)`)!', '`locale`', '`scenePhase`'], ans: 1, exp: 'Keep horizontal text readable with zero ellipsis at XXXL sizes!' }
          ]
        }
      ]
    },
    {
      id: 'sui-m4-performance-production',
      title: 'Module 4: SwiftUI Performance, Debugging & Production Scale',
      description: 'Hunt redundant body evaluations with _printChanges, optimize Lazy collections, manage deep NavigationPaths cleanly, and test SwiftUI flows.',
      topics: [
        {
          id: 'sui-perf-printchanges-equatable',
          title: 'Debugging Redraws (`Self._printChanges()`), Instruments & Tight State Scoping',
          chapterTitle: 'Chapter 4: SwiftUI Performance & Scale',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['Self._printChanges() finding why body re-ran', 'Scoping fast timers cleanly into TimelineView or leaf subviews', 'Instruments SwiftUI View Body profiler', 'Splitting monolithic giant View bodies into tiny structs'],
          shortSummary: 'Diagnose mysterious SwiftUI redraw spikes cleanly using `Self._printChanges()`, Xcode’s **SwiftUI Instruments** template, and tight leaf state scoping.',
          whyImportant: 'Putting a 1-second `@State` countdown timer at top of a huge `ContentView` redraws 50 unrelated cards every second—moving that timer cleanly into a tiny `TimerBadge` subview eliminates 98% of CPU work!',
          realWorldUse: '120Hz smooth scrolling, live stopwatch overlays, and complex production dashboards.',
          explanation: [
            'Drop `let _ = Self._printChanges()` temporarily inside `var body` in Debug to see the EXACT state/environment property triggering unexpected re-evaluations (`ContentView: @self, _count changed`)!',
            'Split heavy sub-sections into focused `struct` subviews passing only simple primitives/models each leaf truly uses—and use Instruments **SwiftUI** template to catch long body evaluations cleanly!'
          ],
          howItWorks: 'Breaking large views into smaller `View` structs narrows SwiftUI’s AttributeGraph dependency edges so mutations invalidate ONLY impacted subtrees.',
          syntax: `// Debug only: let _ = Self._printChanges() inside var body`,
          keyRules: ['Keep rapid timer/scroll states isolated in tiny leaf `struct` subviews (never at root `ContentView`).', 'Always inspect slow updates with Xcode Instruments **SwiftUI** profiler on Release builds.'],
          commonMistakes: ['Committing `Self._printChanges()` accidentally into shipping production releases floods logs cleanly (wrap `#if DEBUG` and delete after triage!).', 'Reading wide `ScrollView` / timer ticks at root view scope instead of leaf subviews!'],
          terminology: [
            { term: 'Self._printChanges()', definition: 'Built-in SwiftUI debug utility printing exact changed dependencies causing a View’s `body` to re-run.' },
            { term: 'Leaf State Scoping', definition: 'Extracting high-frequency ticking UI (stopwatches, audio meters) into tiny independent `View` structs.' }
          ],
          code: `func isolateTimerImpact(splitLeaf: Bool, siblingCards: Int) -> Int {\n  return splitLeaf ? 1 : siblingCards + 1\n}\nprint("Body evaluations per tick — root timer:", isolateTimerImpact(splitLeaf: false, siblingCards: 24), "leaf timer:", isolateTimerImpact(splitLeaf: true, siblingCards: 24))`,
          expectedOutput: 'Body evaluations per tick — root timer: 25 leaf timer: 1',
          lineByLine: [{ line: 'splitLeaf ? 1 : siblingCards + 1', explanation: 'Moving fast ticks cleanly into a tiny leaf struct drops 25 redraws down to 1!' }],
          exercise: {
            title: 'SwiftUI Performance Scoping Audit',
            question: 'Return `"REMOVE_DEBUG_PRINT"` if `leftPrintChanges`, `"SPLIT_LEAF_TIMER"` if `rootHoldsFastTimer`, else `"SWIFTUI_PERF_OK"` in Swift.',
            requirements: ['Catch forgotten debug instrumentation AND un-isolated fast timer state'],
            starterCode: `func perfCheck(leftPrintChanges: Bool, rootHoldsFastTimer: Bool) -> String {\n  return ""\n}\nprint(perfCheck(leftPrintChanges: false, rootHoldsFastTimer: true), perfCheck(leftPrintChanges: false, rootHoldsFastTimer: false))`,
            hint: 'Check `leftPrintChanges` then `rootHoldsFastTimer`.',
            testCases: [{ input: '', expectedOutput: 'SPLIT_LEAF_TIMER SWIFTUI_PERF_OK' }],
            solutionCode: `func perfCheck(leftPrintChanges: Bool, rootHoldsFastTimer: Bool) -> String {\n  if leftPrintChanges { return "REMOVE_DEBUG_PRINT" }\n  if rootHoldsFastTimer { return "SPLIT_LEAF_TIMER" }\n  return "SWIFTUI_PERF_OK"\n}\nprint(perfCheck(leftPrintChanges: false, rootHoldsFastTimer: true), perfCheck(leftPrintChanges: false, rootHoldsFastTimer: false))`,
            solutionExplanation: 'Keeps dependency graphs narrow and debug console logs clean.'
          },
          mcqs: [
            { q: 'Built-in SwiftUI debug method printing right inside Xcode Console WHICH exact property triggered a `body` re-evaluation?', opts: ['`NSLog(self)`', '`let _ = Self._printChanges()` inside `body` (remove before commit)!', '`print(UUID())`', '`dump(Environment)`'], ans: 1, exp: 'Pinpoints unwanted redraw triggers cleanly in seconds.' },
            { q: 'Fastest refactor if a 60fps audio waveform or 1-sec stopwatch at the top of `CourseScreen` slows down scrolling below?', opts: ['Add `@Binding` everywhere', 'Extract the timer/waveform into a small dedicated leaf `struct` owning its own state / `TimelineView`!', 'Use `AnyView`', 'Remove `LazyVStack`'], ans: 1, exp: 'Prevents sibling list cards from evaluating every timer tick.' },
            { q: 'Why avoid wrapping dynamic arrays blindly in `AnyView(...)` inside large SwiftUI `List` / `ForEach` cells?', opts: ['Syntax bug', '`AnyView` erases static type structure cleanly, forcing SwiftUI to tear down & re-diff subtrees more expensively instead of `@ViewBuilder`!', 'Breaks `@State` always', 'iOS 15 only'], ans: 1, exp: 'Prefer `@ViewBuilder` switches/if-else over `AnyView` type erasure.' },
            { q: 'Why does passing an entire big `AppStore` via `@Environment` into every tiny static badge row cause occasional wasted checks vs passing `let title: String`?', opts: ['Crashes Xcode', 'Unrelated store reads couple leaf cells broadly; primitive `let` value params skip effortlessly when equal!', 'Needs UIKit', 'Breaks Dark Mode'], ans: 1, exp: 'Pass simple value slices cleanly to reusable rows.' },
            { q: 'Xcode Instruments template built specifically to visualize View Body duration counts and Update Group stalls cleanly?', opts: ['Core Animation only', 'The **`SwiftUI`** Instruments template!', 'File Activity', 'Metal System Trace only'], ans: 1, exp: 'Inspects SwiftUI View Body counts & excessive long updates directly.' }
          ]
        },
        {
          id: 'sui-navigation-architecture-deep',
          title: 'Type-Safe App Router, Modal Coordination & Deep Link Restoration',
          chapterTitle: 'Chapter 4: SwiftUI Performance & Scale',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['@Observable AppRouter holding typed NavigationPath', 'Enum Route: Hashable, Codable persistence', '.onOpenURL Universal Link parsing', 'Zero NavigationPath crashes on invalid JSON restore'],
          shortSummary: 'Scale multi-tab SwiftUI routing across 30+ screens cleanly with an `@Observable AppRouter` per tab, `Codable` route restoration, and `.onOpenURL` deep-link handling.',
          whyImportant: 'Scattering `NavigationLink`s and `.sheet` flags across 15 nested child views makes Universal Link deep-linking painful—centralized `@Observable` Routers solve it cleanly!',
          realWorldUse: 'Push-notification deep links, tabbed app routers, and preserving navigation state across relaunches.',
          explanation: [
            'Define `enum Route: Hashable, Codable { case track(id: String), lesson(trackId: String, topicId: String) }` inside an `@Observable Router` holding `[Route]` per tab—supporting trivial push, pop, pop-to-root, AND unit tests!',
            'Handle external Universal Links via `.onOpenURL { url in router.handle(url) }` cleanly, validating hosts/paths safely before pushing onto the stack.'
          ],
          howItWorks: 'Because `[Route]` is a plain `Array` of `Hashable & Codable` enums, SwiftUI updates the visible `NavigationStack` deterministically in lockstep.',
          syntax: `NavigationStack(path: $router.tracksPath) { ... .navigationDestination(for: Route.self) { viewFor($0) } }`,
          keyRules: ['Keep per-tab navigation paths isolated so switching tabs preserves back stacks cleanly.', 'Validate `.onOpenURL` URL paths & auth gates cleanly before pushing protected destinations.'],
          commonMistakes: ['Sharing ONE single `path` across all 4 tabs corrupts `TabView` state when switching tabs!', 'Force-decoding corrupted stored `NavigationPath.CodableRepresentation` without `try?` crashes on upgrade!'],
          terminology: [
            { term: 'Typed Enum Route Array', definition: 'Storing `[AppRoute]` instead of untyped `NavigationPath` so unit tests can inspect exact route stack contents directly.' },
            { term: '.onOpenURL', definition: 'SwiftUI view modifier intercepting Universal Links and custom URL schemes cleanly.' }
          ],
          code: `enum AppRoute: Equatable { case track(String); case lesson(String, String) }\nstruct TabRouter {\n  var path: [AppRoute] = []\n  mutating func openLesson(_ t: String, _ l: String) { path.append(.lesson(t, l)) }\n  mutating func popRoot() { path.removeAll() }\n}\nvar r = TabRouter()\nr.openLesson("swiftui", "sui-state-view")\nprint("Depth:", r.path.count)\nr.popRoot()\nprint("After root:", r.path.count)`,
          expectedOutput: 'Depth: 1\nAfter root: 0',
          lineByLine: [{ line: 'var path: [AppRoute] = []', explanation: 'Typed route array supports effortless programmatic navigation and XCTest assertions.' }],
          exercise: {
            title: 'SwiftUI Deep-Link Route Parser',
            question: 'Write Swift `parseDeepLink(_ path: String) -> String` converting `"/tracks/swiftui"` into `"PUSH_TRACK:swiftui"` else `"FALLBACK_HOME"`.',
            requirements: ['Parse verified path components safely cleanly without crashing on empty/trailing slashes'],
            starterCode: `func parseDeepLink(_ path: String) -> String {\n  return ""\n}\nprint(parseDeepLink("/tracks/swiftui"), parseDeepLink("/unknown"))`,
            hint: 'Split on `"/"` omitting empties and check `parts.count == 2 && parts[0] == "tracks"`.',
            testCases: [{ input: '', expectedOutput: 'PUSH_TRACK:swiftui FALLBACK_HOME' }],
            solutionCode: `func parseDeepLink(_ path: String) -> String {\n  let parts = path.split(separator: "/").map(String.init)\n  if parts.count == 2 && parts[0] == "tracks" { return "PUSH_TRACK:\\(parts[1])" }\n  return "FALLBACK_HOME"\n}\nprint(parseDeepLink("/tracks/swiftui"), parseDeepLink("/unknown"))`,
            solutionExplanation: 'Prevents malformed Universal Links from opening dead screens.'
          },
          mcqs: [
            { q: 'Why prefer `var path: [AppRoute] = []` (`AppRoute: Hashable, Codable`) over untyped `NavigationPath()` inside complex apps?', opts: ['Faster Metal', 'Lets Swift Testing/XCTest unit tests assert `router.path == [.track("swiftui")]` cleanly without guessing internal representations!', 'Required for iPhone SE', 'Avoids `Hashable`'], ans: 1, exp: 'Fully inspectable stack state in both UI & tests!' },
            { q: 'Bug caused by binding ALL 4 `TabView` tabs to the exact SAME `@State var sharedNavPath`?', opts: ['No issue', 'Pushing a detail screen inside Tab 1 pushes/conflicts across Tab 2—give each tab its own `NavigationStack` & `path`!', 'Breaks Keychain', 'Slower animations'], ans: 1, exp: 'Independent per-tab `NavigationStack`s preserve standard Apple iOS tab stacks.' },
            { q: 'SwiftUI modifier intercepting tapped Universal Links (`https://codepulse.dev/tracks/dsa`) cleanly at app root?', opts: ['`.onAppear`', '`.onOpenURL { url in router.handle(url) }`!', '`.task`', '`.sheet`'], ans: 1, exp: 'Works cleanly across cold launches and foreground link taps.' },
            { q: 'Safety safeguard when restoring persisted `Data` back into `NavigationPath.CodableRepresentation` after an app version upgrade?', opts: ['Force-unwrap `try!`', 'Use `try?` and fall back cleanly to an empty root `NavigationPath()` if old enums changed!', 'Crash intentionally', 'Clear Keychain'], ans: 1, exp: 'Old user archives shouldn’t brick an updated version on boot!' },
            { q: 'How ensure `.navigationDestination(for: AppRoute.self)` actually pushes screens when tapping a `NavigationLink(value:)`?', opts: ['Put inside each row', 'Place `.navigationDestination(for:)` directly inside `NavigationStack { ... }` OUTSIDE any `LazyVStack`/`List`!', 'Add `DispatchQueue`', 'Use `ZStack`'], ans: 1, exp: 'SwiftUI warns if destinations are registered lazily inside scrolling containers.' }
          ]
        },
        {
          id: 'sui-multiplatform-macos-visionos',
          title: 'Multiplatform SwiftUI (iOS, iPadOS, macOS & `#if os(...)`)',
          chapterTitle: 'Chapter 4: SwiftUI Performance & Scale',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['Shared SwiftUI codebase across iPhone, iPad & Mac', 'Targeted `#if os(macOS)` / `#if os(iOS)` compilation', 'CommandMenu keyboard shortcuts on iPad/Mac', 'Window / Settings scenes on macOS'],
          shortSummary: 'Scale one clean SwiftUI codebase smoothly across iPhone, iPad, and macOS using adaptive scene builders, `#if os(...)` guards cleanly at edges, and hardware keyboard `.commands`.',
          whyImportant: 'Trying to call `.navigationBarTitleDisplayMode(.inline)` or `UIColor` unconditionally breaks macOS builds cleanly unless wrapped via `#if canImport(UIKit)` / `#if os(iOS)`!',
          realWorldUse: 'Universal Apple apps sharing business logic and 90%+ SwiftUI UI across iPhone, iPad, and Mac.',
          explanation: [
            'Use native SwiftUI semantic tokens (`Color.accentColor`, `.primary`, `.secondary`) instead of `Color(uiColor: .systemBackground)` wherever possible so views compile identically on macOS AND iOS!',
            'Keep platform-specific `.navigationBarTitleDisplayMode` or `Settings {}` scenes wrapped in tiny readable `View` extensions using `#if os(iOS)` / `#if os(macOS)`, plus `.keyboardShortcut("k", modifiers: .command)` for iPad/Mac power users.'
          ],
          howItWorks: 'Conditional Swift `#if os(...)` checks compile strictly platform-appropriate modifiers without runtime overhead.',
          syntax: `.keyboardShortcut("k", modifiers: .command)\n#if os(macOS) Settings { SettingsView() } #endif`,
          keyRules: ['Avoid importing `UIKit` in shared cross-platform SwiftUI files unless guarded by `#if canImport(UIKit)`.', 'Add `.keyboardShortcut` onto key actions for seamless iPad keyboard & Mac productivity.'],
          commonMistakes: ['Importing `UIKit` unconditionally breaks macOS target compilation immediately!', 'Neglecting hover cursors / macOS `Settings` window makes Mac builds feel like bare iPad ports.'],
          terminology: [
            { term: '#if os(iOS) / canImport(UIKit)', definition: 'Compile-time Swift preprocessor guards keeping cross-platform SwiftUI files cleanly portable across Apple OS targets.' },
            { term: 'keyboardShortcut', definition: 'SwiftUI modifier mapping `Cmd+K`, `Return`, and `Escape` cleanly on iPadOS & macOS.' }
          ],
          code: `func targetPlatformChrome(_ osName: String) -> String {\n  switch osName {\n  case "macOS": return "WindowGroup_plus_SettingsScene_CmdK"\n  case "iPadOS": return "NavigationSplitView_plus_KeyboardShortcuts"\n  default: return "TabView_plus_NavigationStack"\n  }\n}\nprint(targetPlatformChrome("macOS"))\nprint(targetPlatformChrome("iOS"))`,
          expectedOutput: 'WindowGroup_plus_SettingsScene_CmdK\nTabView_plus_NavigationStack',
          lineByLine: [{ line: 'case "macOS":', explanation: 'Adapts native window/settings chrome cleanly per Apple hardware form factor.' }],
          exercise: {
            title: 'Cross-Platform Apple Target Guard',
            question: 'Write Swift `macCompileCheck(importsUIKitDirectly: Bool, guarded: Bool) -> String` returning `"COMPILE_ERROR_MAC"` if `importsUIKitDirectly && !guarded`, else `"UNIVERSAL_APPLE_OK"`.',
            requirements: ['Guard UIKit references cleanly inside cross-platform SwiftUI files'],
            starterCode: `func macCompileCheck(importsUIKitDirectly: Bool, guarded: Bool) -> String {\n  return ""\n}\nprint(macCompileCheck(importsUIKitDirectly: true, guarded: false), macCompileCheck(importsUIKitDirectly: true, guarded: true))`,
            hint: 'Check `importsUIKitDirectly && !guarded`.',
            testCases: [{ input: '', expectedOutput: 'COMPILE_ERROR_MAC UNIVERSAL_APPLE_OK' }],
            solutionCode: `func macCompileCheck(importsUIKitDirectly: Bool, guarded: Bool) -> String {\n  return (importsUIKitDirectly && !guarded) ? "COMPILE_ERROR_MAC" : "UNIVERSAL_APPLE_OK"\n}\nprint(macCompileCheck(importsUIKitDirectly: true, guarded: false), macCompileCheck(importsUIKitDirectly: true, guarded: true))`,
            solutionExplanation: 'Prevents breaking macOS universal targets when tapping UIKit APIs.'
          },
          mcqs: [
            { q: 'Why does referencing `Color(UIColor.systemBackground)` break compiling a multiplatform SwiftUI target for macOS?', opts: ['No Dark Mode', '`UIColor` lives inside `UIKit` (unavailable on native AppKit macOS)—wrap `#if canImport(UIKit)` or use pure SwiftUI `.background` materials!', 'Slow compiler', 'Requires Combine'], ans: 1, exp: 'SwiftUI `Color(.windowBackgroundColor)` vs semantic `.background` stays portable cleanly.' },
            { q: 'SwiftUI modifier enabling native `Cmd + K` Quick Search both on iPad Magic Keyboard and macOS apps?', opts: ['`.onTapGesture`', '`.keyboardShortcut("k", modifiers: .command)`!', '`.accessibilityLabel`', '`.submitLabel`'], ans: 1, exp: 'Automatically appears right inside iPadOS discoverability HUD when holding `Cmd`!' },
            { q: 'Scene macro inside `App` providing native `Cmd + ,` Preferences/Settings windows automatically on macOS?', opts: ['`TabView`', '`Settings { PreferencesView() }` wrapped in `#if os(macOS)`!', '`Sheet`', '`Popover`'], ans: 1, exp: 'Standard macOS native app expectation.' },
            { q: 'Why keep core `@Observable` ViewModels, Models, & networking inside a standalone **Swift Package** without `SwiftUI` imports?', opts: ['Smaller IPA', 'Makes unit tests compile fast natively & shares 100% logic cleanly across iOS, iPad, Mac, Widget, and Watch targets!', 'Hides variables', 'Avoids `Sendable`'], ans: 1, exp: 'Clean modular Apple multi-target architecture.' },
            { q: 'SwiftUI container matching native translucent frosted glass window sidebars & overlays on iOS/macOS automatically?', opts: ['`Color.gray.opacity(0.4)`', '`.background(.ultraThinMaterial)` / `.regularMaterial`!', '`.shadow(radius: 10)`', '`.clipped()`'], ans: 1, exp: 'Respects Dark/Light mode and Reduce Transparency accessibility settings cleanly!' }
          ]
        },
        {
          id: 'sui-testing-previews-workflow',
          title: 'Testing SwiftUI Views, Accessibility Identifiers & ViewModel Specs',
          chapterTitle: 'Chapter 4: SwiftUI Performance & Scale',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          subtopics: ['Keep logic in @Observable ViewModels for fast unit tests', 'accessibilityIdentifier strictly for UI tests', 'Interactive #Preview variant suites (Dark, XXL, iPad)', 'UIHostingController headless snapshot testing'],
          shortSummary: 'Achieve high SwiftUI reliability cleanly by keeping business logic in fast unit-tested `@Observable` ViewModels, tagging controls cleanly for `XCUITest`, and building comprehensive `#Preview` visual matrices.',
          whyImportant: 'Trying to unit-test SwiftUI `View.body` strings directly is brittle; testing pure ViewModel states in Swift Testing + verifying layout edge cases in `#Preview` & `XCUITest` is 10x cleaner!',
          realWorldUse: 'PR quality checks, iPhone SE vs iPad visual validation, and regression-proof flows.',
          explanation: [
            'Keep conditional business formatting, filter sorting, pagination, and network retries inside `@Observable` ViewModels tested natively with **Swift Testing (`@Test`)** in milliseconds.',
            'Reserve `.accessibilityIdentifier("save_btn")` strictly for XCUITest element hooks (leaving user-facing `.accessibilityLabel` human-readable for VoiceOver!), and capture `.dynamicTypeSize(.accessibility3)` + `.preferredColorScheme(.dark)` previews!'
          ],
          howItWorks: 'SwiftUI views remain thin declarative projections of tested ViewModel states, verified visually in Xcode Canvas and end-to-end in `XCUITest`.',
          syntax: `.accessibilityIdentifier("save_track_btn") // Never read aloud by VoiceOver!`,
          keyRules: ['Keep `.accessibilityIdentifier` for XCUITest and `.accessibilityLabel` strictly for humans/VoiceOver.', 'Cover compact SE width, Dark Mode, and XXL Dynamic Type across key `#Preview`s cleanly.'],
          commonMistakes: ['Putting business validation & sorting regexes directly inside `Button { ... }` makes logic untestable outside slow XCUITest runs!', 'Using `.accessibilityLabel` solely for XCUITest IDs breaks localization and VoiceOver phrasing cleanly!'],
          terminology: [
            { term: 'accessibilityIdentifier', definition: 'Hidden stable string identifier exposed purely to automated `XCUITest` queries without affecting VoiceOver speech.' },
            { term: 'Thin View Projection', definition: 'SwiftUI architecture minimizing imperative branching in `body` while moving logic to tested `@Observable` models.' }
          ],
          code: `func checkSelectorSeparation(idForTest: String, labelForVoiceOver: String) -> String {\n  return (idForTest != labelForVoiceOver && !labelForVoiceOver.contains("_")) ? "A11Y_AND_TEST_CLEAN" : "FIX_SELECTOR"\n}\nprint(checkSelectorSeparation(idForTest: "save_btn", labelForVoiceOver: "Save Track"))`,
          expectedOutput: 'A11Y_AND_TEST_CLEAN',
          lineByLine: [{ line: '!labelForVoiceOver.contains("_")', explanation: 'Prevents ugly snake_case developer IDs from speaking aloud on VoiceOver.' }],
          exercise: {
            title: 'SwiftUI Test & Preview Matrix Audit',
            question: 'Write Swift `suiTestStrategy(logicInVm: Bool, usesA11yIdForXcui: Bool) -> String` returning `"CLEAN_SUITE"` if both true else `"REFACTOR_LOGIC"`.',
            requirements: ['Verify thin declarative View logic extraction and clean XCUITest identifiers'],
            starterCode: `func suiTestStrategy(logicInVm: Bool, usesA11yIdForXcui: Bool) -> String {\n  return ""\n}\nprint(suiTestStrategy(logicInVm: true, usesA11yIdForXcui: true), suiTestStrategy(logicInVm: false, usesA11yIdForXcui: true))`,
            hint: 'Return `"CLEAN_SUITE"` when both booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'CLEAN_SUITE REFACTOR_LOGIC' }],
            solutionCode: `func suiTestStrategy(logicInVm: Bool, usesA11yIdForXcui: Bool) -> String {\n  return (logicInVm && usesA11yIdForXcui) ? "CLEAN_SUITE" : "REFACTOR_LOGIC"\n}\nprint(suiTestStrategy(logicInVm: true, usesA11yIdForXcui: true), suiTestStrategy(logicInVm: false, usesA11yIdForXcui: true))`,
            solutionExplanation: 'Keeps SwiftUI tests fast, maintainable, and VoiceOver-safe.'
          },
          mcqs: [
            { q: 'Difference between `.accessibilityLabel("Save")` and `.accessibilityIdentifier("save_btn")` in SwiftUI?', opts: ['Identical', '`.accessibilityLabel` is spoken aloud & localized for VoiceOver users; `.accessibilityIdentifier` is strictly for XCUITest hooks!', 'Identifier speaks louder', 'Label hides view'], ans: 1, exp: 'Never speak snake_case test IDs to blind users!' },
            { q: 'Why keep search filtering & checkout validation inside `@Observable` ViewModels instead of inside SwiftUI `Button` closures?', opts: ['No reason', 'Unit tests run in milliseconds with `@Test` without booting XCUITest simulators!', 'Required by `@AppStorage`', 'Fixes `Spacer`'], ans: 1, exp: 'Dramatically higher test speed and clarity.' },
            { q: 'Which `#Preview` modifier catches truncated button titles (`"Cont..."`) for accessibility font users right in Xcode Canvas?', opts: ['`.preferredColorScheme`', '`.environment(\\.dynamicTypeSize, .accessibility3)`!', '`.frame(width: 900)`', '`.clipped()`'], ans: 1, exp: 'Preview both compact widths and accessibility font scales cleanly!' },
            { q: 'Why pass pure static sample structs inside `#Preview` rather than hitting live network URLs?', opts: ['No Wi-Fi in Xcode', 'Renders instantaneously offline with zero flicker across SwiftUI Canvas reloads!', 'Smaller app icon', 'Required by App Store'], ans: 1, exp: 'Instant canvas feedback boosts UI iteration speed.' },
            { q: 'Clean way to run pixel visual regression snapshots of SwiftUI views in XCTest/CI?', opts: ['`print()`', 'Wrap View inside `UIHostingController` and assert via `swift-snapshot-testing`!', 'Use `AnyView`', 'Manual photos'], ans: 1, exp: 'Verifies exact pixels across Light, Dark, iPhone SE, and iPad sizes automatically!' }
          ]
        },
        {
          id: 'sui-gestures-drag-magnify',
          title: 'Composable Gestures: DragGesture, MagnifyGesture, GestureState & Priority',
          chapterTitle: 'Chapter 4: Gestures, Scroll Effects & System Sheets',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['@GestureState auto-reset vs @State persistent offset', 'DragGesture, MagnifyGesture, & RotateGesture composition', '.simultaneousGesture() vs .highPriorityGesture()', 'LongPressGesture sequenced .sequenced(before:) drag'],
          shortSummary: 'Compose interactive SwiftUI gestures using `@GestureState` for automatic spring-back offsets alongside `.simultaneousGesture()`, `.highPriorityGesture()`, and `.sequenced(before:)` touch conflict resolution.',
          whyImportant: 'Using `@State` instead of `@GestureState` leaves cards frozen mid-drag when a gesture is cancelled by an incoming phone call or swipe-back.',
          realWorldUse: 'Tinder-style swipeable cards, pinch-to-zoom photo viewers, pull-to-dismiss drawers, and reorderable boards.',
          prerequisites: ['SwiftUI @State & Animation basics'],
          explanation: ['`@GestureState` binds ephemeral drag/zoom deltas and automatically resets back to its initial value the moment a gesture finishes or cancels—even during system interruptions. Combine `MagnifyGesture` and `DragGesture` using `.simultaneously(with:)` or order them strictly via `LongPressGesture().sequenced(before: DragGesture())`.'],
          howItWorks: 'Combine persistent `@State` committed transforms with ephemeral `@GestureState` deltas that automatically revert to baseline if interrupted mid-touch.',
          syntax: 'DragGesture().updating($dragOffset) { val, state, _ in state = val.translation }',
          keyRules: ['Use `@GestureState` for live transient offsets that snap back cleanly on release or interruption', 'Use `.highPriorityGesture()` when child cards inside a `ScrollView` must win touch recognition cleanly', 'Guard zoom scales with clamped `min`/`max` bounds (`max(1.0, min(scale, 4.0))`)'],
          commonMistakes: ['Storing active drag translation purely in `@State` without handling `onEnded` / cancellation reset', 'Attaching conflicting `DragGesture` inside a vertical `ScrollView` without horizontal threshold filtering'],
          terminology: [
            { term: '@GestureState', definition: 'Transient gesture property wrapper that resets to its baseline automatically on completion or cancellation.' },
            { term: '.simultaneousGesture', definition: 'Modifier allowing parent and child gesture recognizers to evaluate touches concurrently.' }
          ],
          code: `func clampZoom(baseScale: Double, pinchDelta: Double) -> Double {
  let raw = baseScale * pinchDelta
  return min(4.0, max(1.0, raw))
}
print(clampZoom(baseScale: 1.5, pinchDelta: 3.0))
print(clampZoom(baseScale: 1.0, pinchDelta: 0.4))`,
          expectedOutput: '4.0\n1.0',
          lineByLine: [
            { line: 'let raw = baseScale * pinchDelta', explanation: 'Multiplies committed zoom state by active pinch delta.' },
            { line: 'return min(4.0, max(1.0, raw))', explanation: 'Clamps zoom safely between `1.0x` and `4.0x` to prevent inverted views.' },
            { line: 'print(clampZoom(...))', explanation: 'Demonstrates upper and lower pinch bounds cleanly.' }
          ],
          exercise: {
            title: 'Gesture Drag Dismiss Threshold',
            question: 'Write Swift `dragDismissAction(translationY: Int, threshold: Int) -> String` returning `"DISMISS"` when `translationY >= threshold` else `"SNAP_BACK"`.',
            requirements: ['Decide sheet dismiss vs spring snap-back threshold on gesture end'],
            starterCode: `func dragDismissAction(translationY: Int, threshold: Int) -> String {
  return ""
}
print(dragDismissAction(translationY: 140, threshold: 120), dragDismissAction(translationY: 60, threshold: 120))`,
            hint: 'Compare `translationY >= threshold` cleanly.',
            testCases: [{ input: '', expectedOutput: 'DISMISS SNAP_BACK' }],
            solutionCode: `func dragDismissAction(translationY: Int, threshold: Int) -> String {
  return translationY >= threshold ? "DISMISS" : "SNAP_BACK"
}
print(dragDismissAction(translationY: 140, threshold: 120), dragDismissAction(translationY: 60, threshold: 120))`,
            solutionExplanation: 'Drives clean dismiss thresholds at `onEnded` alongside `@GestureState` snap-backs.'
          },
          mcqs: [
            { q: 'Key safety advantage of **`@GestureState`** over regular `@State` for ephemeral drag offsets?', opts: ['Saves to iCloud', 'Resets automatically to its initial value on gesture completion OR system cancellation!', 'Runs on GPU thread', 'Blocks ScrollView'], ans: 1, exp: 'No stuck half-dragged cards when a gesture is interrupted!' },
            { q: 'How do you enforce pinch AND rotation concurrently on an image view in SwiftUI?', opts: ['Two `@State` buttons', '**`MagnifyGesture().simultaneously(with: RotateGesture())`**!', '`.onTapGesture`', 'Only UIKit'], ans: 1, exp: '`.simultaneously(with:)` recognizes both touch gestures at once.' },
            { q: 'Gesture composition requiring a brief hold BEFORE drag reordering kicks in?', opts: ['`.onAppear`', '**`LongPressGesture(minimumDuration: 0.3).sequenced(before: DragGesture())`**!', '`DragGesture().exclusively`', '`TapGesture(count: 2)`'], ans: 1, exp: '`.sequenced(before:)` gates the second gesture cleanly.' },
            { q: 'Why did iOS 17 introduce `MagnifyGesture` replacing `MagnificationGesture`?', opts: ['New name only', 'Provides rich `Value` struct containing `magnification`, velocity, and `startAnchor` point!', 'Removes `@State`', 'macOS only'], ans: 1, exp: 'Anchoring zoom around the user’s fingers improves precision dramatically.' },
            { q: 'Modifier allowing a parent swipe recognizer to trigger alongside a child button tap instead of swallowing it?', opts: ['`.disabled(true)`', '**`.simultaneousGesture(...)`**!', '`.hidden()`', '`.zIndex(-1)`'], ans: 1, exp: 'Lets parent & child recognizers cooperate cleanly.' }
          ]
        },
        {
          id: 'sui-scroll-transitions-phase',
          title: 'Modern ScrollView Effects: .scrollTransition, .visualEffect & scrollTargetBehavior',
          chapterTitle: 'Chapter 4: Gestures, Scroll Effects & System Sheets',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Zero-state .visualEffect { content, proxy in ... }', '.scrollTransition { content, phase in ... }', '.scrollTargetLayout() & .scrollTargetBehavior(.viewAligned)', 'ContainerRelativeFrame & horizontal paging carousels'],
          shortSummary: 'Build silky 120Hz ProMotion scroll animations, parallax headers, and snap-to-card carousels in iOS 17+ using `.scrollTransition`, `.visualEffect`, and `.scrollTargetBehavior(.viewAligned)` without triggering `@State` invalidations.',
          whyImportant: 'Reading `GeometryReader` offsets into `@State` during scroll causes 60+ SwiftUI body re-evaluations per second—`.visualEffect` and `.scrollTransition` transform render layers without touching View body state.',
          realWorldUse: 'App Store horizontal hero carousels, Apple Music album parallax headers, and snap-to-item photo galleries.',
          prerequisites: ['SwiftUI LazyHStack & Geometry basics'],
          explanation: ['Inside `.scrollTransition`, SwiftUI provides a `ScrollTransitionPhase` (`.topLeading`, `.identity`, `.bottomTrailing`) so off-screen cards scale and fade smoothly while entering the viewport. Pair `LazyHStack().scrollTargetLayout()` with `.scrollTargetBehavior(.viewAligned)` on the parent `ScrollView` for native snapping cards.'],
          howItWorks: 'SwiftUI evaluates `.visualEffect` & `.scrollTransition` inside the render transform pipeline rather than re-running `View.body`, preserving 120Hz scrolling.',
          syntax: 'CardView().scrollTransition { content, phase in content.scaleEffect(phase.isIdentity ? 1 : 0.92).opacity(phase.isIdentity ? 1 : 0.6) }',
          keyRules: ['Never store `GeometryProxy.frame(in: .scrollView)` inside `@State` for animations — use `.visualEffect` instead', 'Always pair `.scrollTargetBehavior(.viewAligned)` with `.scrollTargetLayout()` inside the direct `LazyHStack`/`HStack` child', 'Use `.containerRelativeFrame(.horizontal, count: 1, spacing: 16)` for adaptive hero card widths'],
          commonMistakes: ['Writing `scrollOffset = geo.frame(in: .global).minY` inside `Color.clear.onChange`, triggering infinite layout loops', 'Adding `.scrollTargetBehavior(.viewAligned)` without tagging items via `.scrollTargetLayout()`'],
          terminology: [
            { term: 'ScrollTransitionPhase', definition: 'Enum (`.topLeading`, `.identity`, `.bottomTrailing`) describing whether an item sits within the visible scroll bounds.' },
            { term: '.scrollTargetLayout()', definition: 'Marks direct stack children as snap targets for `.scrollTargetBehavior(.viewAligned)`.' }
          ],
          code: `func cardScale(isIdentity: Bool) -> Double {
  return isIdentity ? 1.0 : 0.92
}
print(cardScale(isIdentity: true), cardScale(isIdentity: false))`,
          expectedOutput: '1.0 0.92',
          lineByLine: [
            { line: 'isIdentity ? 1.0 :', explanation: 'Returns full `1.0` scale when the card sits cleanly inside the scroll viewport.' },
            { line: ': 0.92', explanation: 'Shrinks entering/exiting cards smoothly to `0.92` without `@State` churn.' },
            { line: 'print(cardScale(...))', explanation: 'Prints identity vs transition scales cleanly.' }
          ],
          exercise: {
            title: 'ScrollTransition Phase Opacity',
            question: 'Write Swift `scrollOpacity(isIdentity: Bool) -> String` returning `"FULL"` when `isIdentity` is true else `"DIMMED"`.',
            requirements: ['Drive declarative scroll transitions solely from `phase.isIdentity`'],
            starterCode: `func scrollOpacity(isIdentity: Bool) -> String {
  return ""
}
print(scrollOpacity(isIdentity: true), scrollOpacity(isIdentity: false))`,
            hint: 'Use a clean ternary on `isIdentity`.',
            testCases: [{ input: '', expectedOutput: 'FULL DIMMED' }],
            solutionCode: `func scrollOpacity(isIdentity: Bool) -> String {
  return isIdentity ? "FULL" : "DIMMED"
}
print(scrollOpacity(isIdentity: true), scrollOpacity(isIdentity: false))`,
            solutionExplanation: 'Mirrors `.scrollTransition` `phase.isIdentity` styling without frame-by-frame `@State` writes.'
          },
          mcqs: [
            { q: 'Why replace `GeometryReader` + `@State scrollOffset` hacks with **`.visualEffect`** in iOS 17+?', opts: ['Longer syntax', '`.visualEffect` computes transforms without re-evaluating `View.body` or triggering layout cycles!', 'Only works for `Text`', 'Disables Dark Mode'], ans: 1, exp: 'Runs transforms smoothly at 120Hz without View graph churn!' },
            { q: 'Which two modifiers work together to make a horizontal `ScrollView` snap cleanly to individual cards?', opts: ['`.frame` + `.padding`', '**`.scrollTargetLayout()`** on the stack + **`.scrollTargetBehavior(.viewAligned)`** on the `ScrollView`!', '`.id` + `.tag`', '`.clipped` + `.mask`'], ans: 1, exp: '`.scrollTargetLayout()` marks children as magnetic snap targets.' },
            { q: 'What does `phase.isIdentity` equal inside `.scrollTransition { content, phase in ... }`?', opts: ['View is deleted', 'Item is currently cleanly within the visible scroll viewport (zero transition effect applied)!', 'Item is scrolling left', 'Touch started'], ans: 1, exp: 'Apply `1.0` scale/opacity when `phase.isIdentity == true`.' },
            { q: 'Modifier sizing carousel cards dynamically relative to the enclosing `ScrollView` width without `GeometryReader`?', opts: ['`UIScreen.main.bounds`', '**`.containerRelativeFrame(.horizontal)`**!', '`.fixedSize()`', '`.layoutPriority(1)`'], ans: 1, exp: 'Adapts cleanly across iPhone SE, iPad Split View, and macOS windows.' },
            { q: 'Which modifiers are permitted inside `.visualEffect` closures?', opts: ['Modifying `@State` vars', 'Non-layout rendering transforms like `.offset`, `.scaleEffect`, `.opacity`, and `.hueRotation`!', 'Inserting new `Text` nodes', 'Network calls'], ans: 1, exp: 'Geometry cannot mutate during `.visualEffect` render passes.' }
          ]
        },
        {
          id: 'sui-sharelink-transferable-export',
          title: 'ShareLink, Transferable, PhotosPicker & ImageRenderer Export',
          chapterTitle: 'Chapter 4: Gestures, Scroll Effects & System Sheets',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['ShareLink(item:subject:message:) zero-UIKit sharing', 'Transferable protocol for custom model drag & share', 'PhotosPicker privacy-preserving asset loading', 'ImageRenderer SwiftUI-to-UIImage / PDF export'],
          shortSummary: 'Integrate modern declarative iOS system media flows cleanly: `ShareLink`, custom `Transferable` exports, zero-permission `PhotosPicker`, and `ImageRenderer` snapshot/PDF generation.',
          whyImportant: 'Modern `PhotosPicker` and `ShareLink` eliminate boilerplate `UIActivityViewController` and `PHPickerViewController` coordinator bridges while respecting user photo privacy.',
          realWorldUse: 'Exporting completion certificates as PNG/PDF, avatar photo uploads, and Drag-and-Drop clipboard/AirDrop sharing.',
          prerequisites: ['SwiftUI @State & Task async loading'],
          explanation: ['`PhotosPicker(selection: $pickedItem, matching: .images)` lets users grant access exclusively to the specific photo they select without prompting for full Photo Library permissions. Meanwhile, `ImageRenderer(content: CertificateCard())` renders any synchronous SwiftUI View directly into an exportable `UIImage` or vector PDF on `@MainActor`.'],
          howItWorks: '`PhotosPicker` runs in an isolated out-of-process privacy sandbox passing selected `Transferable` payloads back, while `@MainActor` `ImageRenderer` synchronously rasterizes SwiftUI trees.',
          syntax: 'ShareLink(item: certURL, preview: SharePreview("CodePulse Certificate", image: Image(systemName: "rosette")))',
          keyRules: ['Call `ImageRenderer` strictly on `@MainActor` using deterministic static view inputs (no async `AsyncImage`)', 'Prefer `PhotosPicker` over requesting full `PHPhotoLibrary.requestAuthorization` whenever users pick 1–N images manually', 'Pass a clean `SharePreview` icon + title to `ShareLink` so iOS share sheets show branded metadata'],
          commonMistakes: ['Attempting to snapshot an `AsyncImage` still downloading from URL inside `ImageRenderer` (renders blank!)', 'Requesting invasive "Allow Access to All Photos" when `PhotosPicker` needs zero library permission popup'],
          terminology: [
            { term: 'Transferable', definition: 'Swift protocol defining drag, drop, clipboard, and `ShareLink` byte/file representations.' },
            { term: 'ImageRenderer', definition: '`@MainActor` renderer converting synchronous SwiftUI views directly into `UIImage` or vector PDF.' }
          ],
          code: `func exportFormat(wantsVectorPrint: Bool) -> String {
  return wantsVectorPrint ? "PDF_RENDERER" : "UIIMAGE_PNG"
}
print(exportFormat(wantsVectorPrint: true), exportFormat(wantsVectorPrint: false))`,
          expectedOutput: 'PDF_RENDERER UIIMAGE_PNG',
          lineByLine: [
            { line: 'wantsVectorPrint ? "PDF_RENDERER" :', explanation: 'Routes print/certificate exports to vector PDF generation via `ImageRenderer.render`.' },
            { line: ': "UIIMAGE_PNG"', explanation: 'Routes quick social previews to raster `UIImage` PNG output.' },
            { line: 'print(exportFormat(...))', explanation: 'Confirms clean export pipeline selection.' }
          ],
          exercise: {
            title: 'Privacy-First Photo Picker Routing',
            question: 'Write Swift `photoPickerMode(needsFullLibraryScan: Bool) -> String` returning `"PHAuthorization"` if true else `"PRIVACY_PHOTOS_PICKER"`.',
            requirements: ['Default to privacy-first `PhotosPicker` unless full library scanning is genuinely needed'],
            starterCode: `func photoPickerMode(needsFullLibraryScan: Bool) -> String {
  return ""
}
print(photoPickerMode(needsFullLibraryScan: false), photoPickerMode(needsFullLibraryScan: true))`,
            hint: 'Return `"PHAuthorization"` when `needsFullLibraryScan` is true.',
            testCases: [{ input: '', expectedOutput: 'PRIVACY_PHOTOS_PICKER PHAuthorization' }],
            solutionCode: `func photoPickerMode(needsFullLibraryScan: Bool) -> String {
  return needsFullLibraryScan ? "PHAuthorization" : "PRIVACY_PHOTOS_PICKER"
}
print(photoPickerMode(needsFullLibraryScan: false), photoPickerMode(needsFullLibraryScan: true))`,
            solutionExplanation: 'Aligns with Apple’s privacy guidelines preferring scoped `PhotosPicker` selection.'
          },
          mcqs: [
            { q: 'Why does Apple recommend **`PhotosPicker`** over requesting full `PHPhotoLibrary` permissions for avatar selection?', opts: ['Faster Wi-Fi', 'Runs out-of-process granting access ONLY to user-chosen photos with zero scary permission alert!', 'Saves SVG icons', 'Only works in WatchOS'], ans: 1, exp: 'Higher user trust and fewer App Review privacy rejections!' },
            { q: 'Where must `ImageRenderer(content: view).uiImage` always execute?', opts: ['Background `Task.detached`', 'Strictly on **`@MainActor`**!', 'Inside `deinit`', 'Inside `.scrollTransition`'], ans: 1, exp: 'SwiftUI view rendering touches UIKit graphics contexts bound to `@MainActor`.' },
            { q: 'Why might a SwiftUI card containing `AsyncImage(url: ...)` export with a blank missing avatar inside `ImageRenderer`?', opts: ['Wrong color', '`ImageRenderer` snapshots synchronously at frame 0 before `AsyncImage` downloads from the network!', 'Needs `@State`', 'Too many shadows'], ans: 1, exp: 'Pre-fetch `UIImage` first and pass synchronous `Image(uiImage:)` into the rendered card!' },
            { q: 'Protocol letting a custom struct work across BOTH `ShareLink`, Drag-and-Drop, and Copy/Paste cleanly?', opts: ['`Codable` only', '**`Transferable`**!', '`Equatable`', '`RawRepresentable`'], ans: 1, exp: 'Define `CodableRepresentation` or `FileRepresentation` once in `transferRepresentation`.' },
            { q: 'Declarative SwiftUI share button replacing `UIActivityViewController` `UIViewControllerRepresentable` boilerplate?', opts: ['`LinkButton`', '**`ShareLink`**!', '`ActionSheet`', '`ExportButton`'], ans: 1, exp: 'Zero UIKit wrapper code required since iOS 16.' }
          ]
        },
        {
          id: 'sui-file-importer-exporter',
          title: 'Files Integration: .fileImporter, .fileExporter & Security-Scoped URLs',
          chapterTitle: 'Chapter 4: Gestures, Scroll Effects & System Sheets',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['.fileImporter(isPresented:allowedContentTypes:)', '.fileExporter with FileDocument / UTType', 'url.startAccessingSecurityScopedResource() & defer stopAccessing', 'Saving JSON backups & importing user data safely'],
          shortSummary: 'Allow users to back up and restore JSON/CSV files cleanly through iOS Files & iCloud Drive using `.fileImporter`, `.fileExporter`, custom `UTType`s, and mandatory security-scoped URL access guards.',
          whyImportant: 'Reading URLs returned by `.fileImporter` without `startAccessingSecurityScopedResource()` silently throws `Operation not permitted` sandbox errors on real iPhones.',
          realWorldUse: 'Exporting offline notes backups, importing `.csv`/`.json` flashcards, and saving user-generated documents.',
          prerequisites: ['UniformTypeIdentifiers (`UTType`)', 'Codable & FileManager basics'],
          explanation: ['Files chosen outside your app’s sandbox via `.fileImporter` arrive with a temporary **security-scoped bookmark token**. Wrap file reads strictly between `guard url.startAccessingSecurityScopedResource() else { return }` and `defer { url.stopAccessingSecurityScopedResource() }`, and use `FileDocument` with `.fileExporter` for clean Save-to-Files flows.'],
          howItWorks: 'The OS Files picker extends temporary sandbox read/write tokens only while `startAccessingSecurityScopedResource()` is active prior to `stopAccessingSecurityScopedResource()`.',
          syntax: 'guard url.startAccessingSecurityScopedResource() else { throw AccessError.denied }; defer { url.stopAccessingSecurityScopedResource() }',
          keyRules: ['Always pair `url.startAccessingSecurityScopedResource()` with `defer { url.stopAccessingSecurityScopedResource() }` on imported external URLs', 'Declare `UniformTypeIdentifiers` (`UTType.json`, `.commaSeparatedText`) cleanly rather than raw filename extensions', 'Implement `FileDocument` `snapshot` / `fileWrapper` cleanly without blocking `@MainActor` on huge files'],
          commonMistakes: ['Calling `Data(contentsOf: url)` straight from `.fileImporter` without `startAccessingSecurityScopedResource()`', 'Forgetting `defer { url.stopAccessingSecurityScopedResource() }`, leaking file descriptors'],
          terminology: [
            { term: 'Security-Scoped URL', definition: 'External URL carrying temporary OS sandbox access unlocked via `startAccessingSecurityScopedResource()`.' },
            { term: 'FileDocument', definition: 'SwiftUI value-type protocol reading and writing `FileWrapper` payloads for `.fileExporter`.' }
          ],
          code: `func readScopedFile(granted: Bool, validUtf8: Bool) -> String {
  guard granted else { return "ERR_SANDBOX_SCOPE" }
  return validUtf8 ? "IMPORT_SUCCESS" : "ERR_BAD_ENCODING"
}
print(readScopedFile(granted: true, validUtf8: true), readScopedFile(granted: false, validUtf8: true))`,
          expectedOutput: 'IMPORT_SUCCESS ERR_SANDBOX_SCOPE',
          lineByLine: [
            { line: 'guard granted else { return "ERR_SANDBOX_SCOPE" }', explanation: 'Guards reading external Files URLs on `startAccessingSecurityScopedResource()`.' },
            { line: 'return validUtf8 ? ... : ...', explanation: 'Validates UTF-8 decoding before parsing user backup records.' },
            { line: 'print(readScopedFile(...))', explanation: 'Prints deterministic import validation result.' }
          ],
          exercise: {
            title: 'Security-Scoped URL Cleanup Guard',
            question: 'Write Swift `scopedReadStatus(scopeGranted: Bool, stopCalled: Bool) -> String` returning `"CLEAN_SCOPED_READ"` if both true else `"FIX_SCOPE"`.',
            requirements: ['Verify paired start/stop security-scoped resource cleanup'],
            starterCode: `func scopedReadStatus(scopeGranted: Bool, stopCalled: Bool) -> String {
  return ""
}
print(scopedReadStatus(scopeGranted: true, stopCalled: true), scopedReadStatus(scopeGranted: true, stopCalled: false))`,
            hint: 'Return `"CLEAN_SCOPED_READ"` when both booleans are true.',
            testCases: [{ input: '', expectedOutput: 'CLEAN_SCOPED_READ FIX_SCOPE' }],
            solutionCode: `func scopedReadStatus(scopeGranted: Bool, stopCalled: Bool) -> String {
  return (scopeGranted && stopCalled) ? "CLEAN_SCOPED_READ" : "FIX_SCOPE"
}
print(scopedReadStatus(scopeGranted: true, stopCalled: true), scopedReadStatus(scopeGranted: true, stopCalled: false))`,
            solutionExplanation: 'Prevents sandbox `EPERM` read failures on physical iPhones and kernel handle leaks.'
          },
          mcqs: [
            { q: 'Why does `Data(contentsOf: importedUrl)` fail on a real iPhone even though it seemed to work in the Simulator?', opts: ['Simulator has faster SSD', 'Physical iOS enforces **security-scoped access** — call `url.startAccessingSecurityScopedResource()` first!', 'Needs CoreData', 'Needs HTTPS'], ans: 1, exp: 'Always pair `startAccessingSecurityScopedResource()` with `defer { stopAccessingSecurityScopedResource() }`!' },
            { q: 'Swift module supplying `.json`, `.plainText`, and `.commaSeparatedText` type constants for `.fileImporter`?', opts: ['`UIKit`', '**`UniformTypeIdentifiers`** (`UTType`)!', '`CoreGraphics`', '`StoreKit`'], ans: 1, exp: 'Modern Apple replacement for old `kUTType` string constants.' },
            { q: 'Protocol required by `.fileExporter(isPresented:document:contentType:)` to serialize an export payload cleanly?', opts: ['`Identifiable`', '**`FileDocument`** (or `ReferenceFileDocument`)!', '`ObservableObject`', '`ViewModifier`'], ans: 1, exp: 'SwiftUI reads `fileWrapper(configuration:)` automatically to write into iCloud Drive or Files.' },
            { q: 'Safest Swift pattern guaranteeing `url.stopAccessingSecurityScopedResource()` executes even if JSON decoding throws?', opts: ['Put it after `print`', 'Use **`defer { url.stopAccessingSecurityScopedResource() }`** right after the `guard` succeeds!', 'Never call stop', 'Call in `onDisappear`'], ans: 1, exp: '`defer` runs along every exit path of the scope cleanly.' },
            { q: 'How do you allow users to import MULTIPLE backup files in a single `.fileImporter` sheet on iOS 16+?', opts: ['Not possible', 'Set `allowsMultipleSelection: true` cleanly in `.fileImporter`!', 'Wrap in `List`', 'Use `Sheet` twice'], ans: 1, exp: 'Handler receives `Result<[URL], Error>` cleanly.' }
          ]
        },
        {
          id: 'sui-tipkit-storekit-views',
          title: 'TipKit Contextual Onboarding & StoreKit SwiftUI Paywall Views',
          chapterTitle: 'Chapter 4: Gestures, Scroll Effects & System Sheets',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Tip protocol, .popoverTip(), & TipView inline callouts', '@Parameter rules & Event.donate() eligibility triggers', 'Tips.configure() datastore persistence at launch', 'SubscriptionStoreView & ProductView StoreKit SwiftUI paywalls'],
          shortSummary: 'Guide learners through complex UI features non-intrusively via Apple **TipKit** (`Tip`, `.popoverTip`, `@Parameter` eligibility rules) and present native StoreKit 2 paywalls with `SubscriptionStoreView` / `ProductView`.',
          whyImportant: 'Custom hardcoded tooltip overlays clutter View hierarchies and re-appear after reinstalls or across screens—TipKit tracks display frequency, rules, and invalidations automatically.',
          realWorldUse: 'First-run workspace feature callouts, keyboard shortcut hints, and native App Store compliant subscription upgrade sheets.',
          prerequisites: ['SwiftUI Modifiers & StoreKit 2 overview'],
          explanation: ['Define structs conforming to `Tip` with declarative `rules` (`#Rule(Self.$didCompleteTopic) { $0 == true }`), configure `try? Tips.configure()` once inside your `@main App.init()`, attach `.popoverTip(myTip)` or inline `TipView(myTip)`, and call `myTip.invalidate(reason: .actionPerformed)` when the user completes the target action.'],
          howItWorks: 'TipKit persists `@Parameter` values, donated `Tips.Event` timestamps, and dismissal/invalidation status inside an app-scoped datastore so tips never repeat unnecessarily.',
          syntax: 'Button("Bookmark") { bookmarkTip.invalidate(reason: .actionPerformed) }.popoverTip(bookmarkTip)',
          keyRules: ['Call `Tips.configure()` once at app launch before views render tips', 'Invalidate tips explicitly (`invalidate(reason: .actionPerformed)`) the moment the learner discovers the action naturally', 'Use Apple’s native `SubscriptionStoreView` for automatic localized pricing, legal links, and Manage Subscriptions sheets'],
          commonMistakes: ['Forgetting `try? Tips.configure()` at launch, causing `.popoverTip` never to appear', 'Showing 4 tips simultaneously on screen instead of using `.displayFrequency(.daily)` rules'],
          terminology: [
            { term: 'Tip Protocol', definition: 'TipKit type defining title, message, asset, and declarative `@Parameter`/`Event` eligibility rules.' },
            { term: 'SubscriptionStoreView', definition: 'StoreKit 2 SwiftUI paywall presenting plans, localization, and required App Store terms automatically.' }
          ],
          code: `func shouldShowTip(hasBookmarkedBefore: Bool, seenCount: Int) -> Bool {
  return !hasBookmarkedBefore && seenCount < 1
}
print(shouldShowTip(hasBookmarkedBefore: false, seenCount: 0), shouldShowTip(hasBookmarkedBefore: true, seenCount: 0))`,
          expectedOutput: 'true false',
          lineByLine: [
            { line: '!hasBookmarkedBefore', explanation: 'Suppresses onboarding tooltips immediately once the user has already performed the action.' },
            { line: '&& seenCount < 1', explanation: 'Ensures a given tooltip shows cleanly once rather than nagging on every session.' },
            { line: 'print(shouldShowTip(...))', explanation: 'Prints eligibility results for new vs experienced learners.' }
          ],
          exercise: {
            title: 'TipKit Eligibility Gate',
            question: 'Write Swift `tipEligible(actionDone: Bool, dismissed: Bool) -> String` returning `"SHOW_TIP"` only when neither is true else `"HIDE_TIP"`.',
            requirements: ['Respect TipKit invalidation semantics when action occurs or user dismisses'],
            starterCode: `func tipEligible(actionDone: Bool, dismissed: Bool) -> String {
  return ""
}
print(tipEligible(actionDone: false, dismissed: false), tipEligible(actionDone: true, dismissed: false))`,
            hint: 'Return `"SHOW_TIP"` when `!actionDone && !dismissed`.',
            testCases: [{ input: '', expectedOutput: 'SHOW_TIP HIDE_TIP' }],
            solutionCode: `func tipEligible(actionDone: Bool, dismissed: Bool) -> String {
  return (!actionDone && !dismissed) ? "SHOW_TIP" : "HIDE_TIP"
}
print(tipEligible(actionDone: false, dismissed: false), tipEligible(actionDone: true, dismissed: false))`,
            solutionExplanation: 'Prevents repetitive onboarding nags once a user acts or taps close.'
          },
          mcqs: [
            { q: 'Method called when a user clicks your feature BEFORE seeing the tooltip so TipKit never bothers them later?', opts: ['`Tip.delete()`', '**`myTip.invalidate(reason: .actionPerformed)`**!', '`Tips.crash()`', '`@State = nil`'], ans: 1, exp: 'Marks the tip completed cleanly across future launches.' },
            { q: 'Where must `try? Tips.configure()` execute so TipKit tracks eligibility across views?', opts: ['Inside `Button` tap', 'Once during app startup inside `@main App.init()`!', 'Inside `List` row', 'Inside `deinit`'], ans: 1, exp: 'Initializes TipKit’s persistent datastore cleanly.' },
            { q: 'Built-in SwiftUI StoreKit view rendering full subscription tiers, localized billing intervals, & Privacy/Terms links out of the box?', opts: ['`PayButton`', '**`SubscriptionStoreView`**!', '`TextField`', '`GridItem`'], ans: 1, exp: 'Reduces custom App Review rejections over missing subscription terms.' },
            { q: 'How can `TipKit` wait until a user opens 3 lessons before suggesting Streak Reminders?', opts: ['`sleep(300)`', 'Use `@Parameter` or `Tips.Event` with `#Rule(Self.lessonOpenedEvent) { $0.donations.count >= 3 }`!', 'Manual `UserDefaults` timer', 'Not possible'], ans: 1, exp: 'TipKit `#Rule` expressions unlock progressive disclosure effortlessly.' },
            { q: 'Difference between `.popoverTip(tip)` and `TipView(tip)` in SwiftUI?', opts: ['Identical', '`.popoverTip` floats attached above a control as a popover bubble; `TipView` renders **inline** inside your `VStack` / `List`!', 'TipView only runs on Mac', 'Popover deletes state'], ans: 1, exp: 'Choose inline `TipView` when avoiding visual obstruction of nearby cards.' }
          ]
        }
      ]
    },
    {
      id: 'sui-m5-projects-interview',
      title: 'Module 5: Projects & Senior SwiftUI Interview Prep',
      description: 'Synthesize senior SwiftUI interviews plus Beginner, Intermediate, and Capstone native Apple applications.',
      topics: [
        {
          id: 'sui-interview-prep',
          title: 'Top SwiftUI Interview Questions (Identity, @State/@Observable, .task, Navigation)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Why .id(UUID()) breaks animations & state', '@State vs @Binding vs @Observable & @Bindable', 'Modifier onion wrapping order', '.task(id:) auto-cancellation & NavigationStack paths'],
          shortSummary: 'Synthesize senior SwiftUI mastery across view structural identity, `@Observable` dependency tracking, Modifier wrap ordering, `.task` cancellation, and `NavigationStack` routers.',
          whyImportant: 'SwiftUI interviews spot surface knowledge quickly—knowing WHY `.padding().background()` differs from `.background().padding()` or WHY `private @State` never re-inits from changed props separates senior engineers.',
          realWorldUse: 'Senior iOS/SwiftUI interviews and Apple design architecture reviews.',
          explanation: [
            'Explain structural vs explicit identity cleanly (`UUID()` resets `@State`, ternary modifiers preserve animations), contrast `ObservableObject` vs `@Observable` + `@Bindable`, and trace `.sheet(item:)` vs conflicting sibling sheets.',
            'Highlight SwiftUI performance levers cleanly: narrow leaf state scoping, `Self._printChanges()` triage, `LazyVStack`/`LazyVGrid`, and keeping business logic inside Swift Testing-verified ViewModels.'
          ],
          howItWorks: 'Combines declarative value-type diffing discipline with clean Apple HIG adaptive layout patterns.',
          syntax: `// SwiftUI Pillars: Stable Identity + Private @State / @Observable + Outer-to-Inner Modifiers + .task(id:)`,
          keyRules: ['Keep `@State` strictly `private`; never pass unstable `UUID()` `.id()`s.', 'Use `NavigationStack(path:)` + `.navigationDestination(for:)` cleanly over deprecated `NavigationView`.'],
          commonMistakes: ['Attempting to share one mutable `NavigationPath` across multiple tabs or omitting `.accessibilityElement(children: .combine)` on dense cards.'],
          terminology: [
            { term: 'Structural Identity Trap', definition: 'Using `if/else` structural branches where modifier ternaries should smoothly interpolate animations.' },
            { term: 'Value-Based Nav', definition: 'Lazy route creation pairing `NavigationLink(value:)` cleanly with typed `.navigationDestination(for:)`.' }
          ],
          code: `func suiInterview(_ q: String) -> String {\n  switch q {\n  case "uuidId": return "Destroys @State and animations on every body redraw"\n  case "taskVsOnAppear": return ".task cancels async work automatically on disappear"\n  default: return "@Observable + @Bindable + NavigationStack"\n  }\n}\nprint(suiInterview("uuidId"))\nprint(suiInterview("taskVsOnAppear"))`,
          expectedOutput: 'Destroys @State and animations on every body redraw\n.task cancels async work automatically on disappear',
          lineByLine: [{ line: 'case "taskVsOnAppear":', explanation: 'Summarizes Swift Structured Concurrency integration via `.task` cleanly.' }],
          exercise: {
            title: 'SwiftUI Anti-Pattern Fixer',
            question: 'Return `"USE_SHEET_ITEM"` for `"nilSheetCrash"`, `"WRAP_BINDABLE"` for `"envBindingErr"`, `"MAKE_LAZY_VSTACK"` for `"eager500Scroll"` in Swift.',
            requirements: ['Map top 3 real-world SwiftUI mistakes straight to clean idiomatic fixes'],
            starterCode: `func fixSwiftUI(_ bug: String) -> String {\n  return ""\n}\nprint(fixSwiftUI("nilSheetCrash"), fixSwiftUI("envBindingErr"), fixSwiftUI("eager500Scroll"))`,
            hint: 'Use `switch bug` cleanly.',
            testCases: [{ input: '', expectedOutput: 'USE_SHEET_ITEM WRAP_BINDABLE MAKE_LAZY_VSTACK' }],
            solutionCode: `func fixSwiftUI(_ bug: String) -> String {\n  switch bug {\n  case "nilSheetCrash": return "USE_SHEET_ITEM"\n  case "envBindingErr": return "WRAP_BINDABLE"\n  default: return "MAKE_LAZY_VSTACK"\n  }\n}\nprint(fixSwiftUI("nilSheetCrash"), fixSwiftUI("envBindingErr"), fixSwiftUI("eager500Scroll"))`,
            solutionExplanation: 'Prevents modal crashes, environment binding errors, and eager memory bloat.'
          },
          mcqs: [
            { q: 'Why does `struct ChildView: View { @State private var name: String; init(name: String) { _name = State(initialValue: name) } }` ignore updated `name` values from its parent?', opts: ['Compiler bug', '`@State` ignores subsequent `init` values once the view identity stays mounted—use plain `let name: String` or `.id()`!', 'Needs `Binding` always', 'Slow `@Observable`'], ans: 1, exp: 'Only the owning ancestor should wrap mutable data in `@State`.' },
            { q: 'Why does `.background(.blue).padding(16)` fail to color the padded area around a `Text("Save")` button?', opts: ['Needs `ZStack`', 'SwiftUI modifiers wrap sequentially—put `.padding(16)` BEFORE `.background(.blue, in: Capsule())`!', 'Dark mode bug', 'Disabled on iOS'], ans: 1, exp: 'Modifiers wrap outer layers sequentially.' },
            { q: 'Which lifecycle modifier replaces `.onAppear { Task { ... } }` so in-flight network requests auto-cancel on Back swipe?', opts: ['`.onDisappear`', '`.task` / `.task(id:)`!', '`.onChange`', '`.refreshable`'], ans: 1, exp: 'Automatic structured concurrency lifecycle cleanup.' },
            { q: 'Why wrap an `@Environment(AppStore.self)` object locally with `@Bindable var store = store` inside `body`?', opts: ['Saves RAM', 'Generates two-way `$store.query` `Binding` projections cleanly from iOS 17 `@Observable` objects!', 'Enables Keychain', 'Skips `Identifiable`'], ans: 1, exp: 'Required when binding `@Environment` `@Observable` fields into inputs/sheets.' },
            { q: 'Best practice keeping 3-text `TrackCard`s accessible to VoiceOver without forcing users to swipe 3 times per card?', opts: ['Hide text', '`.accessibilityElement(children: .combine)`!', 'Use `HStack`', '`.font(.largeTitle)`'], ans: 1, exp: 'Speaks clean single unified card descriptions automatically.' }
          ]
        },
        {
          id: 'sui-project-beginner',
          title: 'Project 1 (Beginner): Dynamic Course Habit Counter & Settings Form',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          subtopics: ['@State + @Binding stepper component', 'Form + Picker + @AppStorage persistence', 'Dynamic @Previewable dark/light cards', 'Accessible .accessibilityElement(children: .combine)'],
          shortSummary: 'Build Project 1: a clean interactive Study Streak Counter & Settings Form using `@State`, `@Binding`, `@AppStorage`, and dark-mode-ready `#Preview`s.',
          whyImportant: 'Cements core SwiftUI state ownership, two-way bindings, modifier ordering, and native `Form` ergonomics.',
          realWorldUse: 'Daily goal steppers, settings forms, and user preference toggles.',
          explanation: ['Keep `@State` `private`, extract a reusable `StepperRow(count: $dailyGoal)` `@Binding` child view, and persist user target safely in `@AppStorage`.'],
          howItWorks: 'Changes propagate instantaneously from child `@Binding` controls up to `@AppStorage` & derived completion badges.',
          syntax: `@AppStorage("dailyGoal") private var goal = 3`,
          keyRules: ['Mark owned `@State` `private` and keep leaf badge views immutable (`let`).', 'Never save tokens in `@AppStorage`.'],
          commonMistakes: ['Using `@AppStorage` for secrets or forgetting `.padding()` before `.background()` on badge buttons.'],
          terminology: [{ term: 'Goal Progress Badge', definition: 'Immutable leaf `View` receiving `let current: Int, let target: Int` cleanly for instant redraws.' }],
          code: `func goalProgressPct(done: Int, target: Int) -> Int {\n  guard target > 0 else { return 0 }\n  return min(100, (done * 100) / target)\n}\nprint("Progress:", goalProgressPct(done: 3, target: 4), "%")`,
          expectedOutput: 'Progress: 75 %',
          lineByLine: [{ line: 'min(100, (done * 100) / target)', explanation: 'Clamps completion percentage cleanly at 100% max.' }],
          exercise: {
            title: 'Habit Target Clamped Stepper',
            question: 'Write Swift `stepTarget(_ cur: Int, delta: Int) -> Int` clamping cleanly between `1` and `10` (`stepTarget(1, -1)` -> `1`, `stepTarget(10, 2)` -> `10`).',
            requirements: ['Enforce `[1, 10]` invariant cleanly in Swift'],
            starterCode: `func stepTarget(_ cur: Int, delta: Int) -> Int {\n  return 1\n}\nprint(stepTarget(1, -1), stepTarget(10, 2), stepTarget(4, 1))`,
            hint: 'Return `min(10, max(1, cur + delta))`.',
            testCases: [{ input: '', expectedOutput: '1 10 5' }],
            solutionCode: `func stepTarget(_ cur: Int, delta: Int) -> Int {\n  return min(10, max(1, cur + delta))\n}\nprint(stepTarget(1, -1), stepTarget(10, 2), stepTarget(4, 1))`,
            solutionExplanation: 'Prevents zero/negative daily targets cleanly inside steppers.'
          },
          mcqs: [
            { q: 'Cleanest property declaration inside `ProgressBadgeView` when parent holds `@AppStorage("goal") private var goal = 5`?', opts: ['`@Binding var goal`', '`let goal: Int` (read-only child needs no mutation access)!', '`@State var goal`', '`@EnvironmentObject`'], ans: 1, exp: 'Minimize write scopes down the tree.' },
            { q: 'Modifier placing `"Daily Goal"` inside native iOS inset grouped cards with rounded dividers automatically?', opts: ['`LazyVStack`', '`Form { Section("Study Target") { ... } }`!', '`HStack`', '`Canvas`'], ans: 1, exp: '`Form` styles iOS Settings natively across iPhone & Mac.' },
            { q: 'Why verify your `Form` preview with `.environment(\\.dynamicTypeSize, .accessibility3)`?', opts: ['Darker font', 'Ensures multi-column stepper `HStack`s wrap/resize cleanly without squishing labels into `"Dai..."`!', 'Faster compile', 'Skips Keychain'], ans: 1, exp: 'Catches compact-phone clipping at build time.' },
            { q: 'What happens if `StepperRow` wraps its label + value together via `.accessibilityElement(children: .combine)`?', opts: ['Hides stepper', 'VoiceOver announces value cleanly alongside interactive increment/decrement actions!', 'Clears `@State`', 'Breaks `NavigationStack`'], ans: 1, exp: 'Even cleaner with `.accessibilityAdjustableAction`!' },
            { q: 'Modifier pairing nicely with `Form` button styling to render a primary pill footer CTA?', opts: ['`.buttonStyle(.borderedProminent)` after inner sizing!', '`.foregroundColor(.black)`', '`.hidden()`', '`.zIndex`'], ans: 0, exp: 'Native platform accent color & highlight contrast out of the box.' }
          ]
        },
        {
          id: 'sui-project-intermediate',
          title: 'Project 2 (Intermediate): Adaptive Searchable Catalog + SplitView + SwiftData',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          subtopics: ['NavigationSplitView + ContentUnavailableView', '.searchable + dynamic @Query child filter', '.task(id:) async API sync -> SwiftData', '.sheet(item: $enumRoute) clean modals'],
          shortSummary: 'Build Project 2: an Adaptive Searchable Track & Bookmarks Browser combining `NavigationSplitView`, `.searchable`, dynamic SwiftData `@Query` subviews, `.task(id:)`, and enum `.sheet(item:)`.',
          whyImportant: 'Integrates modern iOS 17+ SwiftUI data flow, offline caching, adaptive iPad split views, and race-free modal routing in one realistic app.',
          realWorldUse: 'Course directories, library/notes browsers, and adaptive Apple apps.',
          explanation: ['Filter dynamically via dedicated `TrackListSubview(search: query)` `@Query` `init`, handle empty searches via `ContentUnavailableView.search`, and present modals via a single `SheetRoute: Identifiable` enum.'],
          howItWorks: 'SwiftData reacts cleanly across `@Query` updates while `.task` syncs remote catalog refreshes smoothly without freezing MainActor.',
          syntax: `.searchable(text: $query) // Feeds TrackListSubview(query: query) dynamically!`,
          keyRules: ['Use `ContentUnavailableView.search(text: query)` on empty matches cleanly.', 'Keep dynamic `@Query` predicates cleanly inside subview `init`.'],
          commonMistakes: ['Trying to mutate `@Query` directly inside parent `body` or stacking conflicting sibling `.sheet`s.'],
          terminology: [{ term: 'Adaptive Search Browser', definition: 'Split-capable catalog pairing native `.searchable` filtering cleanly with dynamic `@Query` predicates.' }],
          code: `func catalogEmptyState(query: String, count: Int) -> String {\n  if count > 0 { return "SHOW_LIST:\\(count)" }\n  return query.isEmpty ? "SHOW_SYNC_EMPTY" : "SHOW_SEARCH_UNAVAILABLE:\\(query)"\n}\nprint(catalogEmptyState(query: "rust", count: 0))\nprint(catalogEmptyState(query: "", count: 14))`,
          expectedOutput: 'SHOW_SEARCH_UNAVAILABLE:rust\nSHOW_LIST:14',
          lineByLine: [{ line: 'query.isEmpty ? "SHOW_SYNC_EMPTY"', explanation: 'Renders `ContentUnavailableView.search` vs initial empty state cleanly.' }],
          exercise: {
            title: 'SwiftUI Search Catalog Router',
            question: 'Write Swift `searchState(loading: Bool, count: Int, q: String) -> String` returning `"SPINNER"` if `loading && count == 0`, `"LIST"` if `count > 0`, else `"EMPTY_SEARCH"` (`!q.isEmpty`) or `"EMPTY_ALL"`.',
            requirements: ['Prioritize warm list display over spinner during background sync cleanly'],
            starterCode: `func searchState(loading: Bool, count: Int, q: String) -> String {\n  return ""\n}\nprint(searchState(loading: true, count: 5, q: ""), searchState(loading: false, count: 0, q: "ios"))`,
            hint: 'Check `count > 0` before spinner/empty states or `loading && count == 0` first.',
            testCases: [{ input: '', expectedOutput: 'LIST EMPTY_SEARCH' }],
            solutionCode: `func searchState(loading: Bool, count: Int, q: String) -> String {\n  if count > 0 { return "LIST" }\n  if loading { return "SPINNER" }\n  return q.isEmpty ? "EMPTY_ALL" : "EMPTY_SEARCH"\n}\nprint(searchState(loading: true, count: 5, q: ""), searchState(loading: false, count: 0, q: "ios"))`,
            solutionExplanation: 'Prevents hiding warm cached tracks while background `.task` refreshes.'
          },
          mcqs: [
            { q: 'Why show `LIST` cleanly instead of replacing the screen with `ProgressView()` while `.refreshable` / `.task` updates 10 cached rows?', opts: ['No reason', 'Users keep reading immediately with zero jarring spinner flash!', 'Skips SwiftData', 'Required by NavigationSplitView'], ans: 1, exp: 'Show only subtle inline indicator while warm rows stay interactive.' },
            { q: 'Modifier adding native swipe-to-bookmark/delete controls directly onto `List` rows?', opts: ['`.onTapGesture`', '`.swipeActions(edge: .trailing) { Button(role: .destructive) { ... } }`!', '`.searchable`', '`.toolbar`'], ans: 1, exp: 'Supports accessible trailing/leading native gestures cleanly.' },
            { q: 'Why supply `ContentUnavailableView.search(text: query)` when search returns 0 rows?', opts: ['Saves CPU', 'Matches native Apple Notes/Files empty search UI with clear localization & icon!', 'Fixes Dark Mode', 'Avoids `@State`'], ans: 1, exp: 'Built cleanly right into SwiftUI iOS 17+.' },
            { q: 'Cleanest fix when adding BOTH a Filter sheet AND a Share sheet to `CatalogView`?', opts: ['Attach two `.sheet(isPresented:)` on `NavigationSplitView`', 'Consolidate into `enum CatalogSheet: Identifiable` passed to ONE `.sheet(item: $activeSheet)`!', 'Wrap in `AnyView`', 'Use `ZStack`'], ans: 1, exp: 'Zero SwiftUI sibling `.sheet` conflict bugs!' },
            { q: 'How verify `TrackListSubview` dynamic search inside Xcode Canvas without dirtying disk?', opts: ['Run full Mac app', 'Attach `.modelContainer(for: TrackRecord.self, inMemory: true)` onto `#Preview`!', 'Use `UserDefaults`', 'Disable `#Predicate`'], ans: 1, exp: 'Isolated RAM preview every edit.' }
          ]
        },
        {
          id: 'sui-project-capstone',
          title: 'Project 3 (Capstone): Production Multiplatform SwiftUI Architecture',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          subtopics: ['AppRouter + @Observable Stores + @MainActor', 'Leaf State Scoping + Phase/MatchedGeometry Reduce Motion', 'Universal Link .onOpenURL + Cross-Platform macOS/iPadOS', 'Full Swift Testing + Accessibility + Release Checklist'],
          shortSummary: 'Synthesize Project 3 (Capstone): a complete multiplatform Apple SwiftUI architecture unifying `@Observable` stores, typed per-tab `NavigationStack` routers, `.task(id:)` structured concurrency, Reduce-Motion animations, `@ScaledMetric` VoiceOver parity, and Swift Testing specs.',
          whyImportant: 'Brings every modern Apple ecosystem craft standard together cleanly—ready for iOS, iPadOS, and macOS App Store excellence.',
          realWorldUse: 'Real Apple Design Award-caliber production SwiftUI apps.',
          explanation: ['Isolate UI state cleanly in `@Observable @MainActor` view models backed by protocol repositories, keep heavy ticks in tight leaves (`Self._printChanges()` audited), handle Universal Links safely in `.onOpenURL`, and support Dark/XXL/VoiceOver seamlessly.'],
          howItWorks: 'Thin pure views + `@Observable` state stores + typed enum routing achieve 120Hz responsiveness alongside fast headless unit verification.',
          syntax: `// SwiftUI Capstone: @Observable @MainActor + Typed TabRouter + .task(id:) + A11y + Swift Testing`,
          keyRules: ['Keep business logic decoupled behind Swift protocols tested via `@Test` + `#expect`.', 'Verify dark mode, `.accessibility3`, Reduce Motion, VoiceOver combine, and zero `UUID()` ID resets before release.'],
          commonMistakes: ['Shipping un-audited giant Views with `@AppStorage` tokens or missing macOS `#if os` guards when sharing across Apple devices.'],
          terminology: [{ term: 'SwiftUI Capstone Standard', definition: 'Full multiplatform architecture pairing clean `@Observable` state, lazy typed navigation, and accessible adaptive rendering.' }],
          code: `func suiCapstoneGate(observableClean: BooleanCompat, reduceMotionOk: BooleanCompat, routerTyped: BooleanCompat, a11yOk: BooleanCompat) -> String {\n  return (observableClean && reduceMotionOk && routerTyped && a11yOk) ? "APPLE_DESIGN_READY" : "POLISH_NEEDED"\n}\ntypealias BooleanCompat = Bool\nprint(suiCapstoneGate(observableClean: true, reduceMotionOk: true, routerTyped: true, a11yOk: true))`,
          expectedOutput: 'APPLE_DESIGN_READY',
          lineByLine: [{ line: 'observableClean && reduceMotionOk && routerTyped && a11yOk', explanation: 'Verifies state architecture, motion accessibility, typed routing, and VoiceOver parity.' }],
          exercise: {
            title: 'Multiplatform Release Audit Gate',
            question: 'Return `"SHIP_APPLE"` if `noAppStorageSecrets && checksDynamicType && typedRouter && testedVm`, else `"FIX_GATE"` in Swift.',
            requirements: ['Verify security, accessibility, typed routing, and Swift Testing coverage cleanly'],
            starterCode: `func appleShipGate(_ a: Bool, _ b: Bool, _ c: Bool, _ d: Bool) -> String {\n  return ""\n}\nprint(appleShipGate(true, true, true, true), appleShipGate(true, false, true, true))`,
            hint: 'Return `"SHIP_APPLE"` only when all 4 booleans are `true`.',
            testCases: [{ input: '', expectedOutput: 'SHIP_APPLE FIX_GATE' }],
            solutionCode: `func appleShipGate(_ a: Bool, _ b: Bool, _ c: Bool, _ d: Bool) -> String {\n  return (a && b && c && d) ? "SHIP_APPLE" : "FIX_GATE"\n}\nprint(appleShipGate(true, true, true, true), appleShipGate(true, false, true, true))`,
            solutionExplanation: 'Enforces high-craft production standards across iPhone, iPad, and Mac.'
          },
          mcqs: [
            { q: 'Why decouple `@Observable @MainActor` ViewModels cleanly behind `protocol Repository` dependencies without importing `SwiftUI` inside Model/Repo packages?', opts: ['No reason', 'Unlocks ultra-fast offline `@Test` / `#expect` unit tests AND shares cleanly with WidgetKit / Watch targets!', 'Disables Keychain', 'Needs `AnyView`'], ans: 1, exp: 'Core domain logic compiles and tests cleanly anywhere.' },
            { q: 'Which two modifiers together protect accessibility users when scaling fonts up AND toggling Reduce Motion?', opts: ['`.hidden` + `.opacity`', '`@ScaledMetric` / `@Environment(\\.dynamicTypeSize)` + `@Environment(\\.accessibilityReduceMotion)`!', '`.frame(height: 40)`', '`.id(UUID())`'], ans: 1, exp: 'Guarantees inclusive typography & comfortable animations.' },
            { q: 'Why keep `.accessibilityIdentifier("checkout_btn")` separate from `.accessibilityLabel("Complete Purchase")`?', opts: ['Darker font', 'Enables stable un-translated XCUITest hooks cleanly without breaking VoiceOver localization!', 'Saves IPA size', 'Required by SwiftData'], ans: 1, exp: 'Never confuse machine test IDs with human VoiceOver labels.' },
            { q: 'Tool in Xcode verifying zero stray retain cycles OR slow SwiftUI `View.body` evaluations on Release-optimized code?', opts: ['`UserDefaults`', '**Instruments (`SwiftUI` + `Leaks` templates via Cmd+I Profile)**!', '`Preview` only', 'App Store Connect'], ans: 1, exp: 'Measure true `-O` Release efficiency before App Store submission.' },
            { q: 'First security & App Review check before integrating Sign in with Google inside an iOS SwiftUI app?', opts: ['Embed secret in `Info.plist`', 'Add **Sign in with Apple** symmetrically + launch OAuth cleanly via `ASWebAuthenticationSession` (no WebViews)!', 'Use `@AppStorage` for JWT', 'Skip privacy manifest'], ans: 1, exp: 'Prevents both security vulnerabilities and instant Guideline 4.8 rejection.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'swiftui-proj-1',
      title: 'Habit Streak Stepper & Native Settings Form',
      difficulty: 'Beginner',
      overview: 'Build a reusable `@Binding` streak stepper paired with native grouped `Form` settings persisted via `@AppStorage` and verified in Light/Dark/XXL `#Preview`s.',
      objectives: ['Enforce `private @State` ownership cleanly', 'Clamp target bounds safely and respect `@ScaledMetric`'],
      requiredConcepts: ['@State', '@Binding', '@AppStorage', 'Form', '#Preview'],
      steps: ['Create `GoalStepperRow` taking `@Binding var target: Int`.', 'Persist safe non-secret defaults in `@AppStorage`.', 'Audit Light, Dark, and `.accessibility3` `#Preview` cards.'],
      sourceCode: `func stepGoal(_ cur: Int, delta: Int) -> Int { min(10, max(1, cur + delta)) }\nprint("Goal:", stepGoal(4, 1))`,
      expectedResult: 'Goal: 5',
      explanation: 'Pure two-way bindings update parent truth and derived badges cleanly.',
      extensions: ['Add `accessibilityAdjustableAction` for VoiceOver swipe steppers.', 'Add haptic `.sensoryFeedback(.increase, trigger: goal)`.'],
      languageLabel: 'Swift'
    },
    {
      id: 'swiftui-proj-2',
      title: 'Adaptive Searchable Course Browser (`NavigationSplitView` + `SwiftData`)',
      difficulty: 'Intermediate',
      overview: 'Create an adaptive catalog adapting seamlessly from iPhone stacks to iPad split views using `NavigationSplitView`, `.searchable`, dynamic SwiftData `@Query` subviews, and `.sheet(item:)`.',
      objectives: ['Query SQLite reactively via dynamic subview `#Predicate`', 'Eliminate sheet race bugs via `.sheet(item:)`'],
      requiredConcepts: ['NavigationSplitView', '.searchable', 'SwiftData @Query', 'ContentUnavailableView', '.sheet(item:)'],
      steps: ['Bind `List` selection cleanly inside `NavigationSplitView`.', 'Pass search text cleanly into child `FilteredList(query:)` `init`.', 'Handle zero-result queries with `ContentUnavailableView.search(text:)`.'],
      sourceCode: `func showSearchEmpty(_ count: Int, query: String) -> String { count == 0 && !query.isEmpty ? "SEARCH_UNAVAILABLE" : "SHOW_RESULTS" }\nprint(showSearchEmpty(0, "swiftui"))`,
      expectedResult: 'SHOW_SEARCH_UNAVAILABLE',
      explanation: 'Dynamic subview predicates and native empty states keep UI responsive cleanly.',
      extensions: ['Sync remote JSON via `.task` into `@ModelActor`.', 'Add `SwipeActions` bookmark toggles.'],
      languageLabel: 'Swift'
    },
    {
      id: 'swiftui-proj-3',
      title: 'Multiplatform `@Observable` App Architecture (Router + A11y + Swift Testing)',
      difficulty: 'Advanced',
      overview: 'Architect a production universal iOS/iPadOS/macOS app shell combining typed `@Observable TabRouter`s, `.task(id:)` auto-cancellation, Reduce Motion springs, and `@Test` unit specs.',
      objectives: ['Keep fast UI timers scoped strictly to leaf structs', 'Support `Cmd+K` shortcuts & cross-platform builds cleanly'],
      requiredConcepts: ['@Observable', '@Bindable', 'Typed NavigationPath', '.task(id:)', 'Swift Testing', '@ScaledMetric'],
      steps: ['Model per-tab `enum Route` stacks in `@Observable Router`.', 'Wire `.onOpenURL` validated deep links cleanly.', 'Cover ViewModel state transitions using Swift Testing `@Test` & `#expect`.'],
      sourceCode: `func routerDepth(_ count: Int, reset: Bool) -> Int { reset ? 0 : count }\nprint("Depth:", routerDepth(3, true))`,
      expectedResult: 'Depth: 0',
      explanation: 'Testable, multiplatform SwiftUI architecture ready for App Store production scale.',
      extensions: ['Profile body evaluations cleanly in Instruments SwiftUI template.', 'Export WidgetKit Extension sharing via App Groups.'],
      languageLabel: 'Swift'
    }
  ]
};
