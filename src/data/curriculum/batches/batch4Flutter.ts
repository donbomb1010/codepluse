import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch4FlutterCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Dart', 'flutter', [
    {
      id: 'fl-m1-foundations',
      title: 'Module 1: Flutter Architecture, Dart Foundations & First Widgets',
      description: 'Master Dart 3 null safety, collections, async Futures, Flutter engine layers, project structure, and StatelessWidget rendering.',
      topics: [
        {
          id: 'fl-architecture-setup',
          title: 'Flutter Architecture, Impeller Engine & Project Structure',
          chapterTitle: 'Chapter 1: Foundations & Dart',
          difficulty: 'Beginner',
          estimatedMinutes: 14,
          subtopics: ['Widget -> Element -> RenderObject trees', 'Dart AOT vs JIT hot reload', 'pubspec.yaml dependencies & assets', 'main() & runApp() entry'],
          shortSummary: 'Understand how Flutter renders 60/120fps native UI directly onto the GPU via Skia/Impeller without OEM UI bridges, and organize lib/ and pubspec.yaml cleanly.',
          whyImportant: 'Knowing the difference between immutable Widgets, persistent Elements, and layout RenderObjects explains why keys, const widgets, and BuildContext matter everywhere.',
          realWorldUse: 'Every production Flutter iOS, Android, Web, and Desktop codebase.',
          explanation: [
            'Flutter compiles Dart JIT in debug for sub-second Stateful Hot Reload and AOT to native ARM machine code in release builds.',
            '`main()` calls `runApp(const MyApp())` mounting the root Widget tree inside `MaterialApp` or `CupertinoApp`.'
          ],
          howItWorks: 'Flutter owns every pixel through three trees: immutable configuration (`Widget`), lifecycle node (`Element`), and geometry/paint (`RenderObject`).',
          syntax: `void main() => runApp(const MaterialApp(home: Scaffold(body: Center(child: Text('Hello')))));`,
          keyRules: ['Keep root `main()` minimal and use `const` constructors on immutable widgets.', 'Declare fonts, images, and packages accurately with 2-space YAML indentation inside `pubspec.yaml`.'],
          commonMistakes: ['Putting heavy synchronous loops inside `main()` before `runApp()` delays the first native splash frame.', 'Corrupting `pubspec.yaml` indentation silently breaks `flutter pub get`.'],
          terminology: [
            { term: 'Impeller', definition: 'Flutter’s modern precompiled shader rendering engine eliminating first-frame jank on iOS and Android.' },
            { term: 'Three-Tree Model', definition: 'Separation of lightweight immutable Widget blueprints from reusable Element instances and RenderObject layout nodes.' }
          ],
          code: `void main() {\n  const appName = 'CodePulse';\n  print('Booting $appName on Impeller');\n}`,
          expectedOutput: 'Booting CodePulse on Impeller',
          lineByLine: [
            { line: "const appName = 'CodePulse';", explanation: 'Declares a compile-time constant string cached cleanly in Dart.' },
            { line: "print('Booting $appName on Impeller');", explanation: 'Outputs formatted boot confirmation.' }
          ],
          exercise: {
            title: 'Flutter Boot Banner',
            question: 'Write Dart `void main()` printing `"Flutter ready: <target>"` with `target = "mobile"`.',
            requirements: ['Declare `const target = "mobile"`', 'Print exact banner with `$target` interpolation'],
            starterCode: `void main() {\n  // TODO: print Flutter ready: mobile\n}`,
            hint: 'Use `const target = \'mobile\'; print(\'Flutter ready: $target\');`.',
            testCases: [{ input: '', expectedOutput: 'Flutter ready: mobile' }],
            solutionCode: `void main() {\n  const target = 'mobile';\n  print('Flutter ready: $target');\n}`,
            solutionExplanation: 'Uses compile-time `const` and Dart `$target` interpolation.'
          },
          mcqs: [
            { q: 'Why do Dart AOT release builds launch fast without needing a JavaScript bridge?', opts: ['Uses WebViews', 'Dart compiles directly ahead-of-time to native ARM CPU instructions while Impeller draws pixels directly', 'Runs JVM', 'Skips GPU'], ans: 1, exp: 'Zero JS bridge marshaling means predictable native 60/120fps frame times.' },
            { q: 'What separates immutable `Widget` structs from expensive layout calculations in Flutter?', opts: ['`Element` and `RenderObject` trees retain state and geometry across cheap `Widget` rebuilds', 'Widgets mutate DOM nodes', 'Stateful Hot Reload skips build()', 'Global singletons'], ans: 0, exp: 'Rebuilding immutable Widget descriptions is intentionally lightweight.' },
            { q: 'Why keep `const` constructors on leaf Widgets whenever all fields are `final`?', opts: ['Requires less Dart syntax', 'Flutter short-circuits subtree diffing and reuses the exact identical Element & RenderObject!', 'Disables themes', 'Makes text larger'], ans: 1, exp: 'Canonical compile-time `const` instances skip needless rebuild work.' },
            { q: 'Where must images and custom fonts be registered before `Image.asset()` works?', opts: ['AndroidManifest.xml', 'Under `flutter: assets:` / `fonts:` in `pubspec.yaml`', 'Info.plist only', 'lib/main.dart'], ans: 1, exp: 'Flutter bundles assets declared in `pubspec.yaml`.' },
            { q: 'Why does `flutter run` feel nearly instant during UI edits while `--release` compiles slower?', opts: ['Debug omits Dart VM', 'Debug uses JIT compilation enabling sub-second Hot Reload; Release performs full AOT optimization', 'Release turns off tree-shaking', 'Debug downloads PNGs'], ans: 1, exp: 'JIT optimizes developer iteration; AOT maximizes shipping runtime performance.' }
          ]
        },
        {
          id: 'fl-dart-hello',
          title: 'Dart Hello World & Sound Null Safety',
          chapterTitle: 'Chapter 1: Foundations & Dart',
          difficulty: 'Beginner',
          estimatedMinutes: 14,
          subtopics: ['final vs const', 'Nullable String? types', 'Null-coalescing ?? & ?.', 'Avoiding unsafe ! assertions'],
          shortSummary: 'Write sound null-safe Dart variables using `final`, `const`, nullable types (`String?`), and fallback operators (`??`, `?.`).',
          whyImportant: 'Sound null safety eliminates an entire class of runtime NullPointerException crashes in production Flutter apps at compile time.',
          realWorldUse: 'Every Flutter widget constructor argument and optional API DTO field.',
          explanation: [
            'Types in Dart are non-nullable by default—`String` can never hold `null`, while `String?` explicitly permits absence.',
            'Use `nickname ?? "Developer"` for safe defaults and prefer `if (x != null)` flow promotion instead of the crash-prone `!` operator.'
          ],
          howItWorks: 'Dart static flow analysis guarantees non-nullable references never hold `null`, allowing faster AOT code generation.',
          syntax: `String? nickname;\nfinal label = nickname?.trim() ?? 'Developer';`,
          keyRules: ['Prefer `??` or explicit null checks over `!` (which throws at runtime if wrong).', 'Use `const` for compile-time literals and `final` for runtime read-once values.'],
          commonMistakes: ['Overusing `nickname!` on optional backend fields, crashing when users omit fields.', 'Marking every class field `late` even when initialization isn’t guaranteed.'],
          terminology: [
            { term: 'Sound Null Safety', definition: 'Guarantee checked both at compile time and runtime that non-nullable variables cannot contain `null`.' },
            { term: 'Type Promotion', definition: 'Automatic compiler narrowing of `String?` to `String` inside an `if (v != null)` block.' }
          ],
          code: `void main() {\n  const app = 'CodePulse';\n  String? nickname;\n  final user = nickname ?? 'Developer';\n  print('Hello $user from $app!');\n}`,
          expectedOutput: 'Hello Developer from CodePulse!',
          lineByLine: [
            { line: 'String? nickname;', explanation: 'Defaults nullable reference cleanly to `null`.' },
            { line: "final user = nickname ?? 'Developer';", explanation: 'Substitutes `"Developer"` only when `nickname` is `null`.' }
          ],
          exercise: {
            title: 'Safe Display Name Resolver',
            question: 'Format nullable `String? bio` cleanly falling back via `??` to `"No bio yet"`.',
            requirements: ['Use `String?` and `??` fallback cleanly', 'Print `"Bio: No bio yet"`'],
            starterCode: `void main() {\n  String? bio;\n  // TODO\n}`,
            hint: 'Assign `final out = bio ?? "No bio yet"; print("Bio: $out");`.',
            testCases: [{ input: '', expectedOutput: 'Bio: No bio yet' }],
            solutionCode: `void main() {\n  String? bio;\n  final out = bio ?? 'No bio yet';\n  print('Bio: $out');\n}`,
            solutionExplanation: 'Demonstrates safe default resolution without `!` crashes.'
          },
          mcqs: [
            { q: 'What happens at runtime if you write `String? s = null; print(s!.length);`?', opts: ['Prints `0`', 'Throws `TypeError` / Null check operator error crashing the widget', 'Prints `null`', 'Fails Dart analysis only'], ans: 1, exp: '`!` forces a runtime assertion that throws when the value is `null`.' },
            { q: 'Difference between `final now = DateTime.now()` and `const now = DateTime.now()`?', opts: ['Identical', '`final` succeeds at runtime; `const` fails compile-time because `DateTime.now()` is not constant', '`const` mutates later', '`final` cannot hold objects'], ans: 1, exp: '`const` requires values computable strictly at compile time.' },
            { q: 'What does `user?.name?.toUpperCase() ?? "GUEST"` return when `user` is `null`?', opts: ['Throws', '`"GUEST"` without evaluating `.name` or `.toUpperCase()`', '`""`', '`"null"`'], ans: 1, exp: 'Null-aware chaining short-circuits immediately to `??`.' },
            { q: 'Why does `late String token;` compile even without a constructor value?', opts: ['Auto-sets `""`', 'Promises Dart you will assign `token` before first read—or throw `LateInitializationError` at runtime', 'Makes it nullable', 'Makes it const'], ans: 1, exp: 'Use `late` sparingly when lifecycle `initState()` guarantees assignment.' },
            { q: 'How does flow analysis promote a local `String? name` variable cleanly?', opts: ['Call `name as dynamic`', 'Check `if (name != null) { /* name is non-null String here! */ }`', 'Wrap in `try/catch`', 'Use `var`'], ans: 1, exp: 'Local null checks automatically promote local variables.' }
          ]
        },
        {
          id: 'fl-dart-collections',
          title: 'Dart Lists, Maps & Collection-if',
          chapterTitle: 'Chapter 1: Foundations & Dart',
          difficulty: 'Beginner',
          estimatedMinutes: 14,
          subtopics: ['List & Map generics', 'Collection-if & Collection-for inside UI trees', 'Null-aware spread ...?', 'Unmodifiable collections'],
          shortSummary: 'Build expressive widget children lists concisely using Dart `collection-if`, `collection-for`, and null-aware spread operators (`...?`).',
          whyImportant: 'Flutter declarative UI trees rely heavily on `if (isAdmin) AdminTile()` and `for (var item in items) ItemTile(item)` right inside `Column.children`.',
          realWorldUse: 'Conditional menu items, role-based badges, and dynamic form step lists.',
          explanation: [
            'Instead of building mutable temporary `List<Widget>` arrays before returning, Dart embeds `if` and `for` expressions straight inside `[...]`.',
            'Use `...?nullableList` to flatten optional lists without `if (x != null)` wrapper noise.'
          ],
          howItWorks: 'The Dart compiler lowers inline `if` and `for` clauses into sequential conditional appends during list creation.',
          syntax: `children: [Header(), if (isPro) ProBanner(), for (final tag in tags) Chip(label: Text(tag))]`,
          keyRules: ['Prefer collection-if/for over imperative `.addAll()` mutations inside `build()`.', 'Use `const [...]` on static immutable collections.'],
          commonMistakes: ['Trying to use braces `{}` around a single collection-if statement inside a list literal (only single expressions or spreads `...` work).', 'Forgetting type arguments on empty maps (`<String, int>{}` vs untyped `{}`).'],
          terminology: [
            { term: 'Collection-if', definition: 'Inline conditional expression inside `List`, `Set`, or `Map` literals excluding false branches cleanly.' },
            { term: 'Spread Operator (...)', definition: 'Unpacks every element of another iterable inline inside a collection literal.' }
          ],
          code: `void main() {\n  const isPro = true;\n  final features = [\n    'Home',\n    if (isPro) 'Analytics',\n    'Settings',\n  ];\n  print(features);\n}`,
          expectedOutput: '[Home, Analytics, Settings]',
          lineByLine: [
            { line: "if (isPro) 'Analytics',", explanation: 'Conditionally injects `"Analytics"` directly inside the list literal.' }
          ],
          exercise: {
            title: 'Conditional Menu Builder',
            question: 'Construct a list `["Feed", "Profile"]` with `if (hasAlerts) "Alerts"` when `hasAlerts = true`.',
            requirements: ['Use Dart collection-if cleanly', 'Print `[Feed, Alerts, Profile]`'],
            starterCode: `void main() {\n  const hasAlerts = true;\n  // TODO\n}`,
            hint: 'Build `final nav = ["Feed", if (hasAlerts) "Alerts", "Profile"]; print(nav);`.',
            testCases: [{ input: '', expectedOutput: '[Feed, Alerts, Profile]' }],
            solutionCode: `void main() {\n  const hasAlerts = true;\n  final nav = ['Feed', if (hasAlerts) 'Alerts', 'Profile'];\n  print(nav);\n}`,
            solutionExplanation: 'Idiomatic Flutter collection-if inside `List` literals.'
          },
          mcqs: [
            { q: 'Valid way to insert TWO widgets conditionally inside a `Column(children: [...])` with collection-if?', opts: ['`if (ok) { Text("A"), Text("B") }`', '`if (ok) ...[Text("A"), Text("B")]` using the spread operator!', '`if (ok) return [A, B]`', 'Only ternaries work'], ans: 1, exp: 'Spread `...[a, b]` lets one `if` conditionally inject multiple children.' },
            { q: 'What happens if you write `if (ok) ...optionalItems;` when `optionalItems` might be `null`?', opts: ['Skips silently', 'Compile/runtime error unless written with null-aware spread `...?optionalItems`', 'Adds `null` item', 'Logs warning'], ans: 1, exp: '`...?` skips spreading cleanly when the operand is `null`.' },
            { q: 'Type inferred for `final m = {};` without annotations or entries in Dart?', opts: ['`Set<dynamic>`', '`Map<dynamic, dynamic>` (curly braces without `Set` inference default to Map)', '`List<Object>`', 'Compile error'], ans: 1, exp: 'Specify `<String>{}` for an empty `Set` and `<String, int>{}` for a typed `Map`.' },
            { q: 'Why prefer `[for (final x in xs) Tile(x)]` over `xs.map((x) => Tile(x)).toList()` when mixing static header/footer children?', opts: ['Faster GPU', 'Avoids creating intermediate wrapper lists or nested spreads right inside `children: []`', 'Required by Material 3', 'Avoids keys'], ans: 1, exp: 'Collection-for mixes seamlessly with headers, dividers, and collection-if.' },
            { q: 'What method converts an unmodifiable read-only copy so callers cannot accidentally mutate shared state?', opts: ['`List.unmodifiable(source)`', '`source.clear()`', '`source.toSet()`', '`dynamic(source)`'], ans: 0, exp: '`List.unmodifiable` prevents silent mutations outside state controllers.' }
          ]
        },
        {
          id: 'fl-dart-async',
          title: 'Classes, Named Params & Future Async',
          chapterTitle: 'Chapter 1: Foundations & Dart',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Named required constructor parameters', 'const & factory constructors', 'Future<T>, async/await & try/catch', 'Avoiding unawaited fire-and-forget bugs'],
          shortSummary: 'Model immutable domain classes with `required` named constructor parameters and await asynchronous `Future<T>` operations cleanly.',
          whyImportant: 'Flutter APIs use named `required` arguments everywhere to keep multi-property constructors readable and compile-checked.',
          realWorldUse: 'Repository services, JSON response models, auth tokens, and local storage I/O.',
          explanation: [
            'Adding `const User({required this.name});` enforces readability at call sites while enabling `const` canonicalization.',
            'Always `await` asynchronous `Future` calls inside `try / catch` and handle loading/error states gracefully.'
          ],
          howItWorks: 'Futures resolve on Dart’s single-threaded event loop; `async/await` suspends function frames cleanly without blocking UI frames.',
          syntax: `class User { final String name; const User({required this.name}); }\nfinal u = await Future.value(const User(name: 'Aarav'));`,
          keyRules: ['Use `const` on immutable value constructors whenever possible.', 'Handle exceptions explicitly around `await` calls cleanly.'],
          commonMistakes: ['Calling `async` functions from `build()` (triggers fresh network requests on every frame!).', 'Using positional booleans like `Button(true, false)` instead of named parameters.'],
          terminology: [
            { term: 'Future<T>', definition: 'Asynchronous handle representing a value or error arriving cleanly on a later event-loop turn.' },
            { term: 'Named Required Parameter', definition: 'Explicit `{required this.prop}` parameter enforcing readable label-based call sites at compile time.' }
          ],
          code: `class User {\n  final String name;\n  const User({required this.name});\n}\n\nFuture<void> main() async {\n  final u = await Future.value(const User(name: 'Aarav'));\n  print('Loaded: \${u.name}');\n}`,
          expectedOutput: 'Loaded: Aarav',
          lineByLine: [
            { line: 'const User({required this.name});', explanation: 'Enforces named `name:` parameter cleanly at compile time.' },
            { line: 'await Future.value(...)', explanation: 'Suspends `main()` cleanly until Future completes.' }
          ],
          exercise: {
            title: 'Immutable Course Model + Future',
            question: 'Create `const Course({required this.title})` and print `"Course: Flutter"` inside `async main()`.',
            requirements: ['Named required `title` property on `const Course`', 'Print exact text'],
            starterCode: `class Course {\n  final String title;\n  const Course({required this.title});\n}\nFuture<void> main() async {\n  // TODO\n}`,
            hint: 'Use `final c = await Future.value(const Course(title: "Flutter")); print("Course: ${c.title}");`.',
            testCases: [{ input: '', expectedOutput: 'Course: Flutter' }],
            solutionCode: `class Course {\n  final String title;\n  const Course({required this.title});\n}\nFuture<void> main() async {\n  final c = await Future.value(const Course(title: 'Flutter'));\n  print('Course: \${c.title}');\n}`,
            solutionExplanation: 'Combines immutable `const` named-param modeling with `Future` resolution.'
          },
          mcqs: [
            { q: 'Why does Flutter avoid calling `fetchData()` directly inside `Widget build(BuildContext context)`?', opts: ['Syntax error', '`build()` runs up to 120 times/second during animations or parent rebuilds—firing duplicate network loops!', 'Futures block threads', 'Hot reload breaks'], ans: 1, exp: 'Start async requests in `initState()`, controllers/Cubits, or cached providers.' },
            { q: 'Benefit of `factory User.fromJson(Map<String, dynamic> j)` over a plain generative constructor?', opts: ['Deletes fields', 'Allows validating/normalizing inputs or returning cached/subclass instances before returning `User`', 'Skips null safety', 'Runs on GPU'], ans: 1, exp: 'Standard pattern for JSON deserialization in Flutter models.' },
            { q: 'Why wrap constructor parameters in `{required this.id, this.role = "user"}`?', opts: ['Smaller binary', 'Call sites read cleanly (`User(id: "1")`), defaults stay flexible, and missing required args fail compilation', 'Mutates state', 'Enables globals'], ans: 1, exp: 'Self-documenting APIs prevent swapped positional argument bugs.' },
            { q: 'What happens if two independent `await` network calls (`a()` then `b()`) are awaited sequentially vs `Future.wait([a(), b()])`?', opts: ['Identical time', 'Sequential takes `time(a) + time(b)`; `Future.wait` runs both concurrently in `max(time(a), time(b))`!', 'Sequential crashes UI', 'Future.wait ignores errors'], ans: 1, exp: 'Parallelize independent network requests with `Future.wait`.' },
            { q: 'What happens to a `Future` error if an `async` function does NOT catch it and caller forgot `await`?', opts: ['Ignored safely', 'Uncaught asynchronous zone error crashing or flooding error reporters silently', 'Retries automatically', 'Returns `null`'], ans: 1, exp: 'Always `await` or attach error handlers / `unawaited()` consciously.' }
          ]
        },
        {
          id: 'fl-stateless-profile',
          title: 'StatelessWidget — Profile Card Screen',
          chapterTitle: 'Chapter 1: Foundations & Dart',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-profile',
          subtopics: ['Extending StatelessWidget', 'Widget build(BuildContext context)', 'super.key forwarding', 'Immutable final fields & Card/ListTile'],
          shortSummary: 'Build clean immutable `StatelessWidget` screens that accept final configuration props and render Material `Scaffold`, `Card`, and `ListTile` layouts live on Mobile.',
          whyImportant: 'Over 70% of well-structured Flutter widgets are `StatelessWidget`s receiving state from parent props or state managers.',
          realWorldUse: 'Profile cards, header banners, badges, list rows, and reusable CTA buttons.',
          explanation: [
            'A `StatelessWidget` stores zero mutable state internally—its UI is a pure deterministic function of constructor inputs and inherited `BuildContext` themes.',
            'Every custom widget should forward `{super.key}` cleanly and keep fields `final` so parents can pass `const` instances.'
          ],
          howItWorks: 'Whenever parent data changes, Flutter swaps in a fresh `StatelessWidget` configuration and runs `build()` to produce updated UI.',
          syntax: `class ProfileCard extends StatelessWidget {\n  const ProfileCard({super.key, required this.name});\n  final String name;\n  @override Widget build(BuildContext context) => Text(name);\n}`,
          keyRules: ['Keep every `StatelessWidget` field `final` and add `const WidgetName({super.key})`.', 'Never trigger side effects (`http.get`, timers) inside `StatelessWidget.build()`.'],
          commonMistakes: ['Declaring non-final mutable counters inside a `StatelessWidget` (changes silently vanish on rebuild!).', 'Forgetting `super.key`, breaking testability and diff matching.'],
          terminology: [
            { term: 'StatelessWidget', definition: 'Immutable Flutter UI blueprint rebuilt strictly when parent inputs or `InheritedWidget` dependencies change.' },
            { term: 'BuildContext', definition: 'Handle representing a widget’s exact Element position used to look up ancestor `Theme`, `MediaQuery`, or `Navigator`.' }
          ],
          code: `class ProfileCard extends StatelessWidget {\n  final String name = 'Aarav Sharma';\n  final String role = 'Senior Flutter Dev';\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: Card(\n        child: ListTile(\n          title: Text(name),\n          subtitle: Text(role),\n          trailing: Icon(Icons.verified),\n        ),\n      ),\n    );\n  }\n}`,
          expectedOutput: 'Flutter StatelessWidget rendered on Mobile Screen',
          lineByLine: [
            { line: 'extends StatelessWidget', explanation: 'Marks widget as pure immutable UI driven by fields.' },
            { line: 'ListTile(title: Text(name), subtitle: Text(role), ...)', explanation: 'Composes clean Material profile row with verification badge.' }
          ],
          exercise: {
            title: 'Immutable Badge StatelessWidget',
            question: 'Create `StatusBadge extends StatelessWidget` with `final String label = "Verified";` returning `Chip(label: Text(label))` cleanly.',
            requirements: ['Extend `StatelessWidget`', 'Declare `final String label` and return `Text(label)` inside `build()`'],
            starterCode: `class StatusBadge extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Add `final String label = "Verified"; @override Widget build(BuildContext context) => Chip(label: Text(label));`.',
            testCases: [{ input: '', expectedOutput: 'Flutter StatelessWidget rendered on Mobile Screen' }],
            solutionCode: `class StatusBadge extends StatelessWidget {\n  final String label = 'Verified';\n  @override\n  Widget build(BuildContext context) {\n    return Chip(label: Text(label));\n  }\n}`,
            solutionExplanation: 'Clean immutable widget deriving UI purely from `final` fields.'
          },
          mcqs: [
            { q: 'Why do linter rules flag mutable non-`final` fields inside a `StatelessWidget`?', opts: ['Slow RAM', '`StatelessWidget` instances get recreated on every parent rebuild, discarding mutated fields silently!', 'Breaks Android', 'Blocks dark mode'], ans: 1, exp: 'Mutable UI state belongs in `StatefulWidget` (`State<T>`) or external controllers.' },
            { q: 'What is `super.key` used for when passed to a custom `StatelessWidget`?', opts: ['API key', 'Lets Flutter’s Element tree identify matching widget instances across sibling reorders and widget tests', 'Fonts config', 'Route slug'], ans: 1, exp: 'Always include `const MyWidget({super.key})`.' },
            { q: 'Why can’t a `StatelessWidget` call `setState()`?', opts: ['Only Cupertino has it', 'Only a `State<T>` object created by `StatefulWidget` owns a dirty-marking element lifecycle!', 'Needs `main()`', 'Disabled in Dart 3'], ans: 1, exp: '`setState` lives on `State<T>`.' },
            { q: 'What does `BuildContext context` passed into `build(context)` represent?', opts: ['Global app store', 'The current widget’s Element location in the tree, allowing upward `Theme.of(context)` lookups', 'Database handle', 'Device GPU ID'], ans: 1, exp: 'Lookups walk UP the Element tree from the current `context`.' },
            { q: 'Can a `StatelessWidget` host stateful children like `TextField` or `CounterScreen` inside its `build()`?', opts: ['No, parent must be Stateful', 'Yes! Only the parent itself lacks local mutable state; its children remain free to hold `State<T>`!', 'Only 1 child', 'Only on iOS'], ans: 1, exp: 'Keeping outer shell widgets `StatelessWidget` improves modularity.' }
          ]
        },
        {
          id: 'fl-material-scaffold-text-buttons',
          title: 'MaterialApp, Scaffold, AppBar, Text/RichText & Material 3 Buttons',
          chapterTitle: 'Chapter 1: Foundations & Dart',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-profile',
          subtopics: ['MaterialApp root theme & home', 'Scaffold appBar, body, floatingActionButton', 'Text, RichText & TextSpan styling', 'FilledButton, ElevatedButton, OutlinedButton & IconButton'],
          shortSummary: 'Compose complete Material 3 mobile screens using `MaterialApp`, `Scaffold` slots, styled `Text`/`RichText` spans, and accessible `FilledButton`/`OutlinedButton` hierarchies.',
          whyImportant: 'Missing `MaterialApp` or `Scaffold` triggers infamous "No Material widget found" or "No MediaQuery widget found" crashes.',
          realWorldUse: 'Every screen header, brand copy span, and primary/secondary call-to-action.',
          explanation: [
            '`MaterialApp(theme: ThemeData(useMaterial3: true, colorSchemeSeed: Colors.blue), home: ...)` supplies navigation, typography, and `MediaQuery` to your entire app.',
            'Use Material 3 visual hierarchy cleanly: one high-emphasis `FilledButton` per screen, `OutlinedButton` for secondary actions, and `TextButton` for low-priority links.'
          ],
          howItWorks: '`Scaffold` coordinates `AppBar`, `SafeArea`, `Drawer`, `NavigationBar`, `SnackBar` overlays (`ScaffoldMessenger`), and FAB geometry automatically.',
          syntax: `Scaffold(\n  appBar: AppBar(title: const Text('Profile')),\n  body: FilledButton(onPressed: save, child: const Text('Save')),\n)`,
          keyRules: ['Place ONE `MaterialApp` at the root—never wrap sub-pages in nested `MaterialApp`s.', 'Provide `tooltip:` labels on icon-only `IconButton`s for screen readers!'],
          commonMistakes: ['Returning raw `Text("Hi")` directly into `runApp()` without `MaterialApp` or `Directionality` triggers immediate runtime layout errors.', 'Passing `onPressed: null` unexpectedly disables the button rather than leaving a no-op stub.'],
          terminology: [
            { term: 'Scaffold', definition: 'Material screen skeleton coordinating AppBar, body, FAB, Drawer, bottom bar, and SnackBar sheets.' },
            { term: 'RichText / Text.rich', definition: 'Paragraph widget supporting mixed bold/colored inline `TextSpan` runs and tap recognizers.' }
          ],
          code: `class WelcomeScreen extends StatelessWidget {\n  const WelcomeScreen({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('CodePulse')),\n      body: Column(\n        children: [\n          const Text('Master Mobile UI'),\n          FilledButton(onPressed: () {}, child: const Text('Start')),\n        ],\n      ),\n    );\n  }\n}`,
          expectedOutput: 'Flutter Material 3 Scaffold rendered on Mobile Screen',
          lineByLine: [
            { line: 'AppBar(title: const Text(...))', explanation: 'Renders pinned top Material app bar cleanly within status bar insets.' },
            { line: 'FilledButton(onPressed: () {}, ...)', explanation: 'Primary Material 3 high-emphasis action button.' }
          ],
          exercise: {
            title: 'Scaffold Screen with FilledButton',
            question: 'Build `ActionScreen extends StatelessWidget` returning a `Scaffold` with `AppBar(title: const Text("Dashboard"))` and a `FilledButton`.',
            requirements: ['Include `Scaffold`, `AppBar`, and `FilledButton` cleanly'],
            starterCode: `class ActionScreen extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Return `Scaffold(appBar: AppBar(title: const Text("Dashboard")), body: FilledButton(onPressed: () {}, child: const Text("Go")));`.',
            testCases: [{ input: '', expectedOutput: 'Flutter Material 3 Scaffold rendered on Mobile Screen' }],
            solutionCode: `class ActionScreen extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: const Text('Dashboard')),\n      body: FilledButton(onPressed: () {}, child: const Text('Go')),\n    );\n  }\n}`,
            solutionExplanation: 'Provides standard Material 3 top bar and primary button hierarchy.'
          },
          mcqs: [
            { q: 'Why does `runApp(const Text("Hello"))` throw "No Directionality widget found"?', opts: ['Text is deprecated', 'Without `MaterialApp` / `CupertinoApp` / `Directionality`, Flutter does not know LTR/RTL text layout direction or theme', 'Requires Dart 4', 'Needs internet'], ans: 1, exp: 'Always root Material apps with `MaterialApp` (or `WidgetsApp`).' },
            { q: 'What visually happens if you pass `onPressed: null` on an `ElevatedButton` or `FilledButton`?', opts: ['Triggers warning popup', 'Flutter renders the button in disabled style automatically!', 'Throws NullError', 'Hides the child'], ans: 1, exp: '`null` on `onPressed` is Flutter’s idiomatic way to disable buttons.' },
            { q: 'Why prefer `Text.rich(...)` over `RichText(...)` when inheriting Material app typography?', opts: ['`Text.rich` inherits `DefaultTextStyle` (color, font family, size) cleanly; raw `RichText` does NOT!', '`RichText` ignores spans', '`Text.rich` runs async', 'Identical'], ans: 0, exp: '`RichText` defaults to white/black unstyled font outside `DefaultTextStyle`!' },
            { q: 'How should you render a `SnackBar` safely inside async button callbacks in Flutter?', opts: ['Use global key only', 'Capture `final messenger = ScaffoldMessenger.of(context);` cleanly before `await` (or guard `context.mounted`)', 'Call `runApp()` again', 'Use `print()`'], ans: 1, exp: 'Preserves safe overlay toast delivery without stale unmounted `BuildContext` errors.' },
            { q: 'Why add `tooltip: "Delete item"` onto `IconButton(icon: Icon(Icons.delete))`?', opts: ['Changes icon color', 'Supplies accessible label for TalkBack/VoiceOver screen readers AND desktop hover tips', 'Validates forms', 'Speeds compile'], ans: 1, exp: 'Icon-only actions require accessible descriptions.' }
          ]
        }
      ]
    },
    {
      id: 'fl-m2-layouts-widgets',
      title: 'Module 2: StatefulWidget, Core Widgets, Layouts & Scrolling',
      description: 'Master StatefulWidget setState, Row/Column/Expanded/Flexible, Stack/Positioned, Container/Padding/Margin, ListView/GridView, and Images/Icons.',
      topics: [
        {
          id: 'fl-stateful-counter',
          title: 'StatefulWidget — Interactive Counter Screen',
          chapterTitle: 'Chapter 2: Stateful & Core Layouts',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-counter',
          subtopics: ['Widget + State<T> two-class split', 'Calling setState(() { ... })', 'Why State survives rebuilds', 'Interactive counter on Mobile Screen'],
          shortSummary: 'Store mutable local UI state safely inside `State<T>` and call `setState(() { ... })` to schedule lightweight frame rebuilds—live on Mobile Screen.',
          whyImportant: 'Every interactive counter, tab bar, toggle switch, or animation controller relies on `StatefulWidget` cleanly separating widget config from persistent `State`.',
          realWorldUse: 'Steppers, filters, expandable cards, modals, and animated forms.',
          explanation: [
            '`StatefulWidget` remains immutable; `createState()` attaches a long-lived `State<T>` onto the Element tree that retains `int count` even as parent widgets rebuild.',
            'Mutating `count++` OUTSIDE `setState()` updates memory silently without marking the Element dirty—always mutate inside `setState(() => count++)`!'
          ],
          howItWorks: '`setState` notifies the Element tree to mark `build()` dirty for the next vsync frame (`<= 16.6ms` / `8.3ms` budget).',
          syntax: `void increment() => setState(() => count++);`,
          keyRules: ['Keep `setState()` callbacks fast and synchronous (no `async` inside `setState`!).', 'Access immutable constructor props on `State<T>` via `widget.propName`.'],
          commonMistakes: ['Passing `async` callbacks into `setState(() async { ... })` throws a runtime assertion!', 'Calling `setState()` inside `build()` creates infinite frame rebuild loops.'],
          terminology: [
            { term: 'setState()', definition: 'Synchronous `State` hook signaling Flutter to rebuild this subtree on the next vsync frame.' },
            { term: 'widget Property', definition: 'Typed reference inside `State<MyWidget>` pointing to the latest immutable `MyWidget` configuration.' }
          ],
          code: `class CounterScreen extends StatefulWidget {\n  @override\n  State<CounterScreen> createState() => _CounterScreenState();\n}\n\nclass _CounterScreenState extends State<CounterScreen> {\n  int count = 1;\n  final String title = 'Daily Practice Reps';\n\n  void increment() => setState(() => count++);\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      appBar: AppBar(title: Text(title)),\n      body: Center(child: Text('Count: $count')),\n      floatingActionButton: FloatingActionButton(onPressed: increment),\n    );\n  }\n}`,
          expectedOutput: 'Interactive StatefulWidget active on Mobile Screen',
          lineByLine: [
            { line: 'State<CounterScreen> createState()', explanation: 'Creates persistent mutable state bound to the Element.' },
            { line: 'setState(() => count++)', explanation: 'Increments `count` and triggers UI rebuild.' }
          ],
          exercise: {
            title: 'Stateful Reset + Increment Counter',
            question: 'Write `increment()` and `reset()` methods inside `State<RepWidget>` updating `count` via `setState`.',
            requirements: ['Use `setState(() => count++)` and `setState(() => count = 0)` cleanly'],
            starterCode: `class _RepState {\n  int count = 0;\n  // TODO: add increment & reset\n}`,
            hint: 'Wrap `count++` and `count = 0` inside `setState(...)`.',
            testCases: [{ input: '', expectedOutput: 'Interactive StatefulWidget active on Mobile Screen' }],
            solutionCode: `class RepCounter extends StatefulWidget {\n  @override\n  State<RepCounter> createState() => _RepState();\n}\nclass _RepState extends State<RepCounter> {\n  int count = 0;\n  void increment() => setState(() => count++);\n  void reset() => setState(() => count = 0);\n  @override\n  Widget build(BuildContext context) => Text('Reps: $count');\n}`,
            solutionExplanation: 'Keeps UI synchronized with state mutations cleanly.'
          },
          mcqs: [
            { q: 'Why does `setState(() async { data = await fetch(); })` fail loudly at runtime?', opts: ['Async unsupported in Dart', '`setState` callbacks MUST be synchronous (`Future` return triggers Flutter assertion—await BEFORE calling `setState`)', 'Missing Scaffold', 'Wrong Dart SDK'], ans: 1, exp: 'Run `final res = await fetch(); if (!mounted) return; setState(() => data = res);`!' },
            { q: 'If `CounterScreen` lives in the tree while its parent rebuilds with a new `title` prop, what happens to `_CounterScreenState.count`?', opts: ['Resets to initial value', 'Survives! Element reuses the existing `_CounterScreenState` while updating `state.widget` cleanly', 'Throws StateError', 'Garbage collected'], ans: 1, exp: '`State` persists across parent rebuilds as long as runtimeType and Key match.' },
            { q: 'Why NEVER invoke `setState()` inside `Widget build()`?', opts: ['Too slow compile', 'Triggers another `build()` on every frame infinitely, pinning CPU at 100%', 'Clears Theme', 'Breaks ListView'], ans: 1, exp: 'Reserve `setState` strictly for event callbacks, listeners, and resolved async responses.' },
            { q: 'How does `_MyState` access `title` defined on `class MyWidget extends StatefulWidget`?', opts: ['`this.title`', '`widget.title` cleanly inside `State<MyWidget>`', '`context.title`', 'Global var'], ans: 1, exp: '`State.widget` always references the latest configuration instance.' },
            { q: 'Why prefix state classes with `_` (`_CounterScreenState`)?', opts: ['Faster JIT', 'Library-private naming prevents external files from reaching into private widget internals', 'Required by Dart VM', 'Enables const'], ans: 1, exp: 'Publicly expose the `StatefulWidget`, keep `State` private.' }
          ]
        },
        {
          id: 'fl-container-padding-margin',
          title: 'Container, Padding, Margin, DecoratedBox & SizedBox',
          chapterTitle: 'Chapter 2: Stateful & Core Layouts',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-wallet',
          subtopics: ['BoxDecoration radius, borders & shadows', 'Padding vs Container margin', 'const SizedBox spacing optimization', 'BoxConstraints clamping'],
          shortSummary: 'Style cards, borders, spacing, and shadows cleanly using `Container`, `Padding`, `EdgeInsets`, and lightweight `const SizedBox`.',
          whyImportant: 'Understanding Flutter’s single-pass constraint protocol ("Constraints go down, Sizes go up, Parent sets position") prevents 90% of overflow errors.',
          realWorldUse: 'Dashboard cards, pill badges, vertical spacers, and responsive sheets.',
          explanation: [
            '`Container` is a convenience composite wrapping `Padding`, `DecoratedBox`, `Align`, and `ConstrainedBox`. When you only need spacing or empty gaps, prefer lightweight `const Padding` or `const SizedBox`.',
            'Use `EdgeInsets.symmetric(horizontal: 16, vertical: 12)` and `BorderRadius.circular(16)` inside `BoxDecoration` (note: cannot pass both `color` on `Container` AND inside `BoxDecoration`!).'
          ],
          howItWorks: 'Parents pass `BoxConstraints(min/max width/height)` downward; each child picks a size within those constraints.',
          syntax: `Container(\n  padding: const EdgeInsets.all(16),\n  decoration: BoxDecoration(color: Colors.white, borderRadius: BorderRadius.circular(14)),\n  child: const Text('Card'),\n)`,
          keyRules: ['Never specify `Container(color: ..., decoration: BoxDecoration(...))` simultaneously—put `color` inside `BoxDecoration`.', 'Prefer `const SizedBox(height: 12)` and `Padding` over bare `Container` for spacing.'],
          commonMistakes: ['Passing both `color` and `decoration` to `Container` throws an immediate runtime assertion!', 'Wrapping `Container(width: 900)` without checking parent constraints triggers overflow warnings on narrow phones.'],
          terminology: [
            { term: 'EdgeInsets', definition: 'Immutable padding/margin offsets via `.all()`, `.symmetric()`, or `.only()` / `.directional()`.' },
            { term: 'BoxConstraints', definition: 'Min/max width & height rules passed top-down from parent RenderObject to child.' }
          ],
          code: `class PromoCard extends StatelessWidget {\n  const PromoCard({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return Padding(\n      padding: const EdgeInsets.all(16),\n      child: Container(\n        padding: const EdgeInsets.all(14),\n        decoration: BoxDecoration(\n          color: Colors.blue.shade50,\n          borderRadius: BorderRadius.circular(16),\n        ),\n        child: const Text('Flutter Box Model'),\n      ),\n    );\n  }\n}`,
          expectedOutput: 'Flutter BoxDecoration Card rendered on Mobile Screen',
          lineByLine: [
            { line: 'Padding(padding: const EdgeInsets.all(16), ...)', explanation: 'Applies outer gap cleanly with `const EdgeInsets`.' },
            { line: 'BoxDecoration(color: ..., borderRadius: ...)', explanation: 'Styles background color and rounded corners together.' }
          ],
          exercise: {
            title: 'Rounded Card Spacer',
            question: 'Write a widget returning `Padding(padding: const EdgeInsets.symmetric(horizontal: 16), child: DecoratedBox(...))` with `BorderRadius.circular(12)`.',
            requirements: ['Use `EdgeInsets.symmetric` and `BoxDecoration(borderRadius: BorderRadius.circular(12))` cleanly'],
            starterCode: `class BadgeBox extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Combine `Padding` with `Container(decoration: BoxDecoration(borderRadius: BorderRadius.circular(12)), child: const Text("Ready"))`.',
            testCases: [{ input: '', expectedOutput: 'Flutter BoxDecoration Card rendered on Mobile Screen' }],
            solutionCode: `class BadgeBox extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return Padding(\n      padding: const EdgeInsets.symmetric(horizontal: 16),\n      child: Container(\n        padding: const EdgeInsets.all(12),\n        decoration: BoxDecoration(borderRadius: BorderRadius.circular(12)),\n        child: const Text('Ready'),\n      ),\n    );\n  }\n}`,
            solutionExplanation: 'Maintains clean BoxDecoration separation with `const` padding.'
          },
          mcqs: [
            { q: 'Why does `Container(color: Colors.blue, decoration: BoxDecoration(borderRadius: BorderRadius.circular(12)))` throw an assertion?', opts: ['No radius allowed', 'You cannot provide BOTH `Container.color` and `BoxDecoration`—put `color:` inside `BoxDecoration`!', 'Colors.blue is async', 'Missing `width`'], ans: 1, exp: '`Container.color` is shorthand that builds its own `BoxDecoration`.' },
            { q: 'Which lightweight widget beats `Container(height: 12)` for vertical gaps inside a `Column`?', opts: ['`Spacer()`', '`const SizedBox(height: 12)`—minimal single-purpose const RenderObject without decoration overhead!', '`Positioned`', '`Scaffold`'], ans: 1, exp: '`const SizedBox` is idiomatic for fixed spacing.' },
            { q: 'In Flutter RTL localization (Arabic/Hebrew), what padding helper adapts start/end sides automatically?', opts: ['`EdgeInsets.only(left: 16)`', '`EdgeInsetsDirectional.only(start: 16)`!', '`EdgeInsets.all(0)`', '`Margin.left`'], ans: 1, exp: 'Directional insets flip `start`/`end` automatically for RTL locales.' },
            { q: 'Why does wrapping an un-constrained `Container(width: 200)` directly inside `Scaffold.body` sometimes still stretch full-screen?', opts: ['Bug', 'Tight parent constraints from root/Center/Align override child size unless wrapped in `Align`/`Center`!', 'Dart 3 change', 'Missing const'], ans: 1, exp: 'Constraints go down cleanly first!' },
            { q: 'Flutter golden rule of box layout?', opts: ['Sizes go down', 'Constraints go down. Sizes go up. Parent sets position.', 'Pixels go first', 'Parent ignores child'], ans: 1, exp: 'Core RenderObject layout contract.' }
          ]
        },
        {
          id: 'fl-layout-wallet',
          title: 'Row, Column, Expanded & Flexible — Wallet Dashboard',
          chapterTitle: 'Chapter 2: Stateful & Core Layouts',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-wallet',
          subtopics: ['MainAxisAlignment vs CrossAxisAlignment', 'Expanded (FlexFit.tight) vs Flexible (FlexFit.loose)', 'Preventing RenderFlex overflow errors', 'Wallet Dashboard screen live'],
          shortSummary: 'Build multi-axis mobile dashboards using `Row`, `Column`, `Expanded`, and `Flexible`, eliminating horizontal yellow/black stripe overflow errors.',
          whyImportant: 'Almost every mobile screen combines `Row` + `Column`; putting a long `Text` or `ListView` inside a `Row`/`Column` without `Expanded` triggers RenderFlex overflow immediately.',
          realWorldUse: 'Fintech wallet headers, dual CTA footers, KPI stat rows, and chat bars.',
          explanation: [
            'Inside `Row` (`mainAxis`: horizontal) and `Column` (`mainAxis`: vertical), children run with unbounded main-axis constraints by default unless wrapped in `Expanded` or `Flexible`.',
            '`Expanded(flex: 1, child: ...)` forces exact remaining proportion allocation (`FlexFit.tight`), letting long `Text` wrap/ellipsize cleanly instead of overflowing!'
          ],
          howItWorks: '`Flex` lays out non-flex children first, then divides remaining space across `Expanded` / `Flexible` children proportionally by `flex`.',
          syntax: `Row(children: [Expanded(flex: 2, child: Text(title, overflow: TextOverflow.ellipsis)), const SizedBox(width: 8), Text('\\\\$4,820')])`,
          keyRules: ['Wrap long `Text` or nested `ListView` inside `Expanded` when placed inside `Row`/`Column`.', 'Use `Spacer()` cleanly to push trailing badges or icons to the far edge.'],
          commonMistakes: ['Putting `Expanded` inside a `ScrollView` / unbounded `ListView` throws "RenderFlex children have non-zero flex but incoming height constraints are unbounded"!', 'Putting long dynamic strings directly in `Row` without `Expanded` causes yellow/black overflow stripes on narrow phones.'],
          terminology: [
            { term: 'Expanded', definition: 'Shorthand `Flexible(fit: FlexFit.tight)` forcing its child to fill allocated flex space.' },
            { term: 'RenderFlex Overflow', definition: 'Debug yellow/black striped error indicating children exceed available `Row` width or `Column` height.' }
          ],
          code: `class WalletDashboard extends StatelessWidget {\n  final String balance = '\\\\$4,820.00';\n  final String account = 'Main Business';\n\n  @override\n  Widget build(BuildContext context) {\n    return Column(\n      children: [\n        Text(account),\n        Text(balance),\n        Row(\n          children: [\n            Expanded(child: FilledButton(onPressed: () {}, child: Text('Send'))),\n            SizedBox(width: 8),\n            Expanded(child: OutlinedButton(onPressed: () {}, child: Text('Request'))),\n          ],\n        ),\n      ],\n    );\n  }\n}`,
          expectedOutput: 'Flutter Wallet Dashboard rendered on Mobile Screen',
          lineByLine: [
            { line: 'Expanded(child: FilledButton(...))', explanation: 'Shares 50/50 horizontal width cleanly without overflowing narrow phones.' }
          ],
          exercise: {
            title: 'Overflow-Safe Header Row',
            question: 'Wrap a long `title` inside `Expanded` beside a fixed `trailing` price inside a `Row`.',
            requirements: ['Use `Row`, `Expanded`, `TextOverflow.ellipsis` cleanly'],
            starterCode: `class PriceRow extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Put `Expanded(child: Text(title, overflow: TextOverflow.ellipsis))` before `Text("\\$99")`.',
            testCases: [{ input: '', expectedOutput: 'Flutter Wallet Dashboard rendered on Mobile Screen' }],
            solutionCode: `class PriceRow extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return Row(\n      children: const [\n        Expanded(child: Text('Annual Enterprise Track Plan', overflow: TextOverflow.ellipsis)),\n        SizedBox(width: 8),\n        Text('\\\\$99'),\n      ],\n    );\n  }\n}`,
            solutionExplanation: 'Prevents narrow-device horizontal overflow using `Expanded` + ellipsis.'
          },
          mcqs: [
            { q: 'Which error occurs when wrapping a `ListView` inside a `Column` WITHOUT `Expanded`?', opts: ['Works automatically', 'Unbounded height exception (`Vertical viewport was given unbounded height`)!', 'Horizontal overflow only', 'Slow build'], ans: 1, exp: 'Wrap `ListView` inside `Expanded` (or use `CustomScrollView` slivers) so it knows viewport bounds.' },
            { q: 'Difference between `Expanded` and `Flexible` inside a `Row`?', opts: ['Identical', '`Expanded` (`FlexFit.tight`) forces child to fill all allocated flex space; `Flexible` (`FlexFit.loose`) allows shrinking smaller if child needs less!', '`Flexible` ignores `flex`', '`Expanded` scrolls'], ans: 1, exp: 'Use `Flexible` when wrapping chips/text that should fit tightly OR cap max width cleanly.' },
            { q: 'Why NEVER nest `Expanded` directly inside `SingleChildScrollView -> Column`?', opts: ['Slow FPS', '`SingleChildScrollView` gives `Column` infinite height, making fractional `Expanded` height impossible—crashes at runtime!', 'Breaks hot reload', 'Hides buttons'], ans: 1, exp: 'Only use `Expanded` under bounded ancestors.' },
            { q: 'What alignment enum spreads `Row` children evenly with flush outer edges?', opts: ['`MainAxisAlignment.center`', '`MainAxisAlignment.spaceBetween`!', '`CrossAxisAlignment.stretch`', '`MainAxisSize.min`'], ans: 1, exp: '`spaceBetween` puts leading child left, trailing child right, and splits gaps cleanly.' },
            { q: 'What property shrinks a `Row` to tightly hug its children rather than stretching full parent width?', opts: ['`mainAxisSize: MainAxisSize.min`', '`crossAxisAlignment: CrossAxisAlignment.start`', '`flex: 0`', '`clipBehavior`'], ans: 0, exp: 'Super useful inside dialogs, pill badges, and tooltips!' }
          ]
        },
        {
          id: 'fl-stack-positioned',
          title: 'Stack, Positioned & Alignment Overlays',
          chapterTitle: 'Chapter 2: Stateful & Core Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-profile',
          subtopics: ['Stack z-order painting', 'Positioned offsets & Positioned.fill', 'Alignment.topRight overlays', 'clipBehavior & hit testing outside bounds'],
          shortSummary: 'Layer badges, avatars, gradient overlays, and floating controls accurately using `Stack`, `Positioned`, and `Align`.',
          whyImportant: 'Avatar online dots, notification count pills, video play buttons, and hero image gradients all rely on `Stack`.',
          realWorldUse: 'Online presence dots, unread bell badges, dark scrims over cover images, floating map buttons.',
          explanation: [
            '`Stack` paints children bottom-to-top in list order; use non-positioned widgets to define base size, and `Positioned(top: 8, right: 8, ...)` to pin overlays.',
            'Remember: Flutter’s hit-test clips pointer taps outside the `Stack` bounding box cleanly unless parent padding gives space—don’t push clickable badges far outside negative offsets!'
          ],
          howItWorks: 'Non-positioned children size the `Stack` via `BoxConstraints`; `Positioned` children anchor against edges (`left/right/top/bottom`).',
          syntax: `Stack(\n  children: [Avatar(), Positioned(right: 0, bottom: 0, child: OnlineDot())],\n)`,
          keyRules: ['Include at least one non-positioned child (or explicit `SizedBox` wrapper) so `Stack` has non-zero bounds.', 'Avoid relying on clicks outside `Stack` bounds with negative `Positioned` coordinates (`clipBehavior: Clip.none` draws visually, NOT hit-tested outside!).'],
          commonMistakes: ['Putting ONLY `Positioned` children inside an unconstrained `Stack` throws zero-size layout bugs.', 'Adding negative `top: -12` on interactive delete buttons where half the tap area falls outside `Stack` bounds and refuses taps!'],
          terminology: [
            { term: 'Positioned', definition: 'Stack child pinning coordinates relative to parent edges (`top`, `right`, `bottom`, `left`).' },
            { term: 'Positioned.fill', definition: 'Shorthand pinning all 4 edges to `0`, perfect for full-card gradient scrims.' }
          ],
          code: `class AvatarBadge extends StatelessWidget {\n  const AvatarBadge({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return const Stack(\n      children: [\n        CircleAvatar(radius: 28, child: Text('CP')),\n        Positioned(right: 0, bottom: 0, child: Icon(Icons.verified, size: 18)),\n      ],\n    );\n  }\n}`,
          expectedOutput: 'Flutter Stack Avatar Badge rendered on Mobile Screen',
          lineByLine: [
            { line: 'CircleAvatar(radius: 28, ...)', explanation: 'Non-positioned base child defining the Stack dimensions.' },
            { line: 'Positioned(right: 0, bottom: 0, ...)', explanation: 'Pins verification badge to bottom-right corner cleanly.' }
          ],
          exercise: {
            title: 'Notification Bell Count Overlay',
            question: 'Layer an `Icon(Icons.notifications)` with a top-right `Positioned(right: 0, top: 0, child: Text("3"))` cleanly in a `Stack`.',
            requirements: ['Use `Stack` with base `Icon` + `Positioned` count'],
            starterCode: `class BellBadge extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Stack base `Icon(Icons.notifications, size: 32)` + `Positioned(right: 0, top: 0, child: Text("3"))`.',
            testCases: [{ input: '', expectedOutput: 'Flutter Stack Avatar Badge rendered on Mobile Screen' }],
            solutionCode: `class BellBadge extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return const Stack(\n      children: [\n        Icon(Icons.notifications, size: 32),\n        Positioned(right: 0, top: 0, child: Text('3')),\n      ],\n    );\n  }\n}`,
            solutionExplanation: 'Layers unread counter badge over the base bell icon cleanly.'
          },
          mcqs: [
            { q: 'Why does a `Stack` containing ONLY `Positioned` widgets fail or collapse when un-sized?', opts: ['Missing alignment', '`Stack` computes its intrinsic size from non-positioned children unless wrapped in fixed `SizedBox`!', 'Needs ListView', 'Forbidden in Material 3'], ans: 1, exp: 'Provide a non-positioned child or wrap `Stack` inside `SizedBox(width, height)`.' },
            { q: 'What subtle bug happens when a close `IconButton` uses `Positioned(top: -16, right: -16)` with `clipBehavior: Clip.none`?', opts: ['Visual disappears', 'The overhanging half of the button renders visually BUT pointer hit-tests stop at `Stack`’s clip bounds—taps silently miss!', 'Crash on Android', 'Double taps'], ans: 1, exp: 'Pad the outer `Stack` container rather than pushing buttons outside bounds.' },
            { q: 'Cleanest widget to stretch a translucent black scrim across an entire hero photo inside `Stack`?', opts: ['Manual `double.infinity` padding', '`Positioned.fill(child: DecoratedBox(...))`!', '`Spacer`', '`Wrap`'], ans: 1, exp: '`Positioned.fill` matches parent Stack bounds cleanly.' },
            { q: 'In what order does `Stack(children: [A, B, C])` paint widgets on screen?', opts: ['C bottom -> A top', 'A bottom -> B middle -> C on top!', 'Sorted by size', 'Random'], ans: 1, exp: 'Last child in list renders topmost in z-order.' },
            { q: 'Which `Stack` widget anchors a single child cleanly WITHOUT needing exact pixel `top/left` offsets?', opts: ['`Align(alignment: Alignment.topRight, child: ...)`', '`Margin`', '`Expanded`', '`Spacer`'], ans: 0, exp: '`Align` supports proportional alignments effortlessly inside `Stack`.' }
          ]
        },
        {
          id: 'fl-listview-tasks',
          title: 'ListView.builder, GridView & SingleChildScrollView',
          chapterTitle: 'Chapter 2: Stateful & Core Layouts',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-list',
          subtopics: ['Lazy ListView.builder vs eager ListView', 'GridView.builder & SliverGridDelegate', 'SingleChildScrollView for non-list forms', 'ObjectKey / ValueKey performance'],
          shortSummary: 'Build silky 120fps scrolling feeds and responsive grids using `ListView.builder`, `ListView.separated`, and `GridView.builder` cleanly on Mobile Screen.',
          whyImportant: 'Using eager `ListView(children: items.map(...))` or `SingleChildScrollView -> Column` for 5,000 rows eagerly builds every widget upfront and drains phone RAM.',
          realWorldUse: 'Chat feeds, photo galleries, catalog grids, notification centers, and scrollable forms.',
          explanation: [
            '`ListView.builder(itemCount: items.length, itemBuilder: ...)` instantiates ONLY items near the visible viewport plus cacheExtent (~250px buffer).',
            'Use `SingleChildScrollView` strictly for small bounded pages like settings or signup forms—never for potentially huge dynamic feeds!'
          ],
          howItWorks: 'Slivers track viewport scroll offsets and recycle off-screen Element subtrees outside the viewport.',
          syntax: `ListView.builder(itemCount: tasks.length, itemBuilder: (ctx, i) => ListTile(key: ValueKey(tasks[i].id), title: Text(tasks[i].title)))`,
          keyRules: ['Use `ListView.builder` or `GridView.builder` whenever item count can grow dynamically.', 'Set stable `ValueKey(item.id)` on interactive/reorderable list tiles.'],
          commonMistakes: ['Setting `shrinkWrap: true` on large nested `ListView.builder`s disables lazy sliver virtualization, building ALL 1,000 rows eagerly (use `CustomScrollView` + `SliverList` instead!).', 'Omitting `itemCount` creates infinite empty rows beyond array bounds.'],
          terminology: [
            { term: 'Lazy Sliver Virtualization', definition: 'Building and rendering strictly items inside or near the visible viewport while recycling off-screen nodes.' },
            { term: 'shrinkWrap Hazard', definition: 'Forcing a scrollable box to measure EVERY item eagerly to know its total height—breaking O(visible) performance.' }
          ],
          code: `class TaskFeedScreen extends StatefulWidget {\n  final List<String> tasks = ['Build UI', 'Connect API', 'Ship Release'];\n\n  @override\n  Widget build(BuildContext context) {\n    return ListView.builder(\n      itemCount: tasks.length,\n      itemBuilder: (ctx, i) => ListTile(title: Text(tasks[i])),\n    );\n  }\n}`,
          expectedOutput: 'Interactive ListView.builder rendered on Mobile Screen',
          lineByLine: [
            { line: 'itemCount: tasks.length,', explanation: 'Prevents index out-of-bounds cleanly.' },
            { line: 'itemBuilder: (ctx, i) => ...', explanation: 'Invoked lazily strictly for rows approaching viewport.' }
          ],
          exercise: {
            title: 'Lazy GridView Builder Tile',
            question: 'Write a `GridView.builder` using `SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2)` rendering 4 items cleanly.',
            requirements: ['Use `GridView.builder` with `itemCount: 4` and 2 columns'],
            starterCode: `class BadgeGrid extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Pass `gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2)` and `itemCount: 4`.',
            testCases: [{ input: '', expectedOutput: 'Interactive ListView.builder rendered on Mobile Screen' }],
            solutionCode: `class BadgeGrid extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return GridView.builder(\n      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 2),\n      itemCount: 4,\n      itemBuilder: (ctx, i) => Card(child: Text('Item $i')),\n    );\n  }\n}`,
            solutionExplanation: 'Virtualizes responsive multi-column tiles efficiently.'
          },
          mcqs: [
            { q: 'Why does nesting `ListView.builder(shrinkWrap: true, physics: NeverScrollableScrollPhysics())` inside a `SingleChildScrollView` degrade frame times on large feeds?', opts: ['Throws syntax error', '`shrinkWrap: true` forces Flutter to size and build EVERY child upfront instead of virtualizing lazily—use `CustomScrollView` + `SliverList`!', 'Hides scrollbars', 'Disables touch'], ans: 1, exp: '`SliverList` inside `CustomScrollView` keeps scrolling + multi-section headers 100% virtualized!' },
            { q: 'What happens if you omit `itemCount` on `ListView.builder`?', opts: ['Builds 0 items', 'Builds infinitely—crashing with `RangeError` right as you index `tasks[i]` past list length!', 'Auto-infers count', 'Stops at 10'], ans: 1, exp: 'Always supply `itemCount: items.length` for finite datasets.' },
            { q: 'Cleanest constructor to insert thin `Divider()` separators between rows without polluting `itemBuilder` index math?', opts: ['`ListView.builder` with `% 2`', '`ListView.separated(separatorBuilder: (_, __) => const Divider(), ...)`!', '`Column`', '`Wrap`'], ans: 1, exp: '`ListView.separated` handles N-1 dividers automatically.' },
            { q: 'When is `SingleChildScrollView(child: Column(...))` appropriate?', opts: ['10,000-item feed', 'Short fixed-count UI like settings screens or login forms so keyboards never trigger vertical overflow!', 'Chat logs', 'Infinite grids'], ans: 1, exp: 'Fixes small-screen/keyboard overflows on bounded screens cleanly.' },
            { q: 'Why add `key: ValueKey(item.id)` on stateful list rows (checkboxes/timers) inside `ListView.builder`?', opts: ['Better colors', 'Ensures deleting row #0 does not swap child `State` onto row #1!', 'Speeds network', 'Enables Grid'], ans: 1, exp: 'Preserves per-item Element/State identity across inserts/deletes.' }
          ]
        },
        {
          id: 'fl-images-icons-media',
          title: 'Images, SVG/Icons, Caching & Responsive Media Constraints',
          chapterTitle: 'Chapter 2: Stateful & Core Layouts',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-profile',
          subtopics: ['Image.asset vs Image.network', 'fit: BoxFit.cover & AspectRatio', 'errorBuilder & loadingBuilder safety', 'Icons, CupertinoIcons & semanticLabel'],
          shortSummary: 'Render crisp assets and network images with `BoxFit`, `AspectRatio`, fallback `errorBuilder`s, and semantic icons without memory bloat or broken aspect ratios.',
          whyImportant: 'Unbounded full-resolution 4000px camera photos decoded directly into thumbnails without `cacheWidth` quickly trigger out-of-memory crashes on mid-range Android devices.',
          realWorldUse: 'Product thumbnails, user avatars, onboarding hero artwork, and responsive galleries.',
          explanation: [
            'Always wrap variable network images in fixed `AspectRatio(aspectRatio: 16 / 9)` or explicit width/height with `fit: BoxFit.cover` and provide `errorBuilder` so offline thumbnails don’t crash UI layouts.',
            'Pass `cacheWidth: 400` on large thumbnails (`Image.network(..., cacheWidth: ...)`) so Skia/Impeller resizes images cleanly at decode time!'
          ],
          howItWorks: 'Passing `cacheWidth` instructs Flutter’s image codec to decode directly into a smaller raster buffer, cutting GPU texture RAM dramatically.',
          syntax: `Image.network(url, cacheWidth: 400, fit: BoxFit.cover, errorBuilder: (_, __, ___) => const Icon(Icons.broken_image))`,
          keyRules: ['Provide `errorBuilder` on network images to handle offline errors gracefully.', 'Add `semanticLabel:` onto standalone informative `Icon`/`Image` widgets.'],
          commonMistakes: ['Decoding huge 12MP images into 64×64 circular avatar slots without `cacheWidth` wastes megabytes per list row!', 'Distorting images by passing both width + height without `fit: BoxFit.cover`.'],
          terminology: [
            { term: 'cacheWidth', definition: 'Decode-time raster target width reducing decoded image memory drastically in feeds and thumbnails.' },
            { term: 'BoxFit.cover', definition: 'Scales image uniformly to fill container bounds completely while preserving aspect ratio (cropping excess edges).' }
          ],
          code: `class MediaCard extends StatelessWidget {\n  const MediaCard({super.key});\n  @override\n  Widget build(BuildContext context) {\n    return const Row(\n      children: [\n        Icon(Icons.photo_camera, semanticLabel: 'Course Thumbnail'),\n        SizedBox(width: 8),\n        Text('Asset + BoxFit.cover Ready'),\n      ],\n    );\n  }\n}`,
          expectedOutput: 'Flutter Media Icon & Asset Widget rendered on Mobile Screen',
          lineByLine: [
            { line: 'semanticLabel: ...', explanation: 'Gives TalkBack/VoiceOver users clear spoken description of the icon.' }
          ],
          exercise: {
            title: 'Fallback-Safe Icon & Label Widget',
            question: 'Create an `AvatarFallback` widget displaying `CircleAvatar` with an accessible `Icon(Icons.person, semanticLabel: "User")`.',
            requirements: ['Use `Icon` with `semanticLabel` cleanly inside `CircleAvatar`'],
            starterCode: `class AvatarFallback extends StatelessWidget {\n  // TODO\n}`,
            hint: 'Return `const CircleAvatar(child: Icon(Icons.person, semanticLabel: "User"))`.',
            testCases: [{ input: '', expectedOutput: 'Flutter Media Icon & Asset Widget rendered on Mobile Screen' }],
            solutionCode: `class AvatarFallback extends StatelessWidget {\n  @override\n  Widget build(BuildContext context) {\n    return const CircleAvatar(child: Icon(Icons.person, semanticLabel: 'User'));\n  }\n}`,
            solutionExplanation: 'Provides accessible vector fallback graphics.'
          },
          mcqs: [
            { q: 'Why pass `cacheWidth: 300` onto `Image.network()` for a 100dp product thumbnail inside `ListView.builder`?', opts: ['Sharper SVG', 'Avoids allocating huge uncompressed 4K RGBA bitmaps in RAM—preventing Android OOM crashes!', 'Faster DNS', 'Enables dark mode'], ans: 1, exp: 'Downscaling during decode saves up to 90% texture RAM.' },
            { q: 'What happens if `Image.network(url)` receives an HTTP 404 or user goes offline WITHOUT an `errorBuilder`?', opts: ['Shows grey box', 'Logs uncaught `NetworkImageLoadException` errors cleanly caught ONLY if `errorBuilder` returns fallback UI!', 'Retries forever', 'App closes'], ans: 1, exp: 'Always include `errorBuilder` for graceful offline fallback UI.' },
            { q: 'Which `BoxFit` fills a square avatar card cleanly without stretching faces?', opts: ['`BoxFit.fill`', '`BoxFit.cover`!', '`BoxFit.none`', '`BoxFit.scaleDown`'], ans: 1, exp: '`BoxFit.fill` stretches proportions; `BoxFit.cover` preserves aspect cleanly.' },
            { q: 'Where should PNG/SVG assets be placed and declared before calling `Image.asset("assets/logo.png")`?', opts: ['`/src/logo.png`', 'Declared inside `flutter: assets:` of `pubspec.yaml`!', '`android/res` only', 'In `Text` widget'], ans: 1, exp: 'Flutter asset bundling reads paths from `pubspec.yaml`.' },
            { q: 'Why specify `AspectRatio(aspectRatio: 16 / 9)` around remote feed banners?', opts: ['Brighter pixels', 'Reserves stable card height immediately before the network image arrives—zero scroll jump!', 'Enables zoom', 'Reduces HTTP size'], ans: 1, exp: 'Eliminates layout shift during scrolling.' }
          ]
        }
      ]
    },
    {
      id: 'fl-m3-forms-nav-state',
      title: 'Module 3: Forms, Navigation, Modals & State Management (Provider/Riverpod/BLoC)',
      description: 'Build validated Sign-In screens, NavigationBar/GoRouter navigation, Dialogs/BottomSheets, Themes, BLoC/Cubit, and Provider/Riverpod state.',
      topics: [
        {
          id: 'fl-form-login',
          title: 'TextFormField & Validation — Sign-In Screen',
          chapterTitle: 'Chapter 3: Forms, Navigation & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-login',
          subtopics: ['GlobalKey<FormState>', 'TextEditingController lifecycle & dispose()', 'validator functions & AutovalidateMode', 'Keyboard actions & obscureText'],
          shortSummary: 'Build validated authentication screens using `Form`, `GlobalKey<FormState>`, `TextFormField`, and `TextEditingController` cleanly on Mobile Screen.',
          whyImportant: 'Unvalidated submits waste server round-trips, and forgetting to `dispose()` `TextEditingController`s causes silent native text-input memory leaks.',
          realWorldUse: 'Login, signup, OTP entry, checkout addresses, and profile settings.',
          explanation: [
            'Attach `GlobalKey<FormState>` onto `Form`, implement `validator: (v) => ...` returning error messages or `null`, and trigger `_formKey.currentState!.validate()` on submit.',
            'Whenever creating `TextEditingController` or `FocusNode` inside `State<T>`, ALWAYS dispose it inside `dispose()` cleanly!'
          ],
          howItWorks: '`FormState.validate()` traverses all descendant `FormField` states, displays error texts inline, and returns `true` only if every field returns `null`.',
          syntax: `if (_formKey.currentState?.validate() ?? false) submit();`,
          keyRules: ['Dispose every `TextEditingController` and `FocusNode` in `State.dispose()`.', 'Use `AutovalidateMode.onUserInteraction` after initial submit attempt instead of showing red errors on launch.'],
          commonMistakes: ['Instantiating `TextEditingController()` inside `build()` resets typed cursor/text every frame!', 'Forgetting `keyboardType: TextInputType.emailAddress` and `obscureText: true` on passwords.'],
          terminology: [
            { term: 'GlobalKey<FormState>', definition: 'Key granting imperative access to trigger validation across all descendant `TextFormField` widgets.' },
            { term: 'TextEditingController', definition: 'Controller holding editable string/selection state—must be created once in `State` and disposed in `dispose()`.' }
          ],
          code: `class LoginScreen extends StatefulWidget {\n  final String heading = 'Sign In to Workspace';\n\n  @override\n  Widget build(BuildContext context) {\n    return Form(\n      child: Column(\n        children: [\n          Text(heading),\n          TextFormField(decoration: InputDecoration(labelText: 'Email')),\n          ElevatedButton(onPressed: () {}, child: Text('Sign In')),\n        ],\n      ),\n    );\n  }\n}`,
          expectedOutput: 'Interactive Flutter Login Form rendered on Mobile Screen',
          lineByLine: [
            { line: 'TextFormField(decoration: InputDecoration(labelText: \'Email\'))', explanation: 'Participates automatically in parent `Form.validate()`.' }
          ],
          exercise: {
            title: 'Email Format Form Validator',
            question: 'Write a Flutter validator helper `String? validateEmail(String? v)` returning `"Enter valid email"` unless trimmed value contains `"@"` else `null`.',
            requirements: ['Return `"Enter valid email"` when null or missing `@`, else `null`'],
            starterCode: `String? validateEmail(String? v) {\n  // TODO\n}\nvoid main() {\n  print(validateEmail('bad') ?? 'OK');\n  print(validateEmail('ada@dev.io') ?? 'OK');\n}`,
            hint: 'Return `(v == null || !v.trim().contains("@")) ? "Enter valid email" : null;`.',
            testCases: [{ input: '', expectedOutput: 'Enter valid email\nOK' }],
            solutionCode: `String? validateEmail(String? v) {\n  if (v == null || !v.trim().contains('@')) return 'Enter valid email';\n  return null;\n}\nvoid main() {\n  print(validateEmail('bad') ?? 'OK');\n  print(validateEmail('ada@dev.io') ?? 'OK');\n}`,
            solutionExplanation: 'Standard `TextFormField.validator` signature returning `null` on valid input.'
          },
          mcqs: [
            { q: 'Why NEVER initialize `final ctrl = TextEditingController();` inside `Widget build()`?', opts: ['Slow FPS', 'Every parent rebuild creates a brand-new controller, wiping cursor position & typed text—init in `State` and clean up in `dispose()`!', 'Disables validator', 'Throws compile error'], ans: 1, exp: 'Instantiate controllers on `State` field / `initState`, and `dispose()` them!' },
            { q: 'What does `validator` return when a `TextFormField` input is VALID?', opts: ['`true`', '`null` (returning a non-empty `String` indicates an error message!)', `'""'` , '`0`'], ans: 1, exp: '`String?` returning `null` passes validation.' },
            { q: 'Why wrap long form screens in `SingleChildScrollView` inside `Scaffold(resizeToAvoidBottomInset: true)`?', opts: ['Better font', 'When the soft keyboard slides up, non-scrollable Columns throw bottom overflow errors!', 'Auto-submits', 'Enables autofocus'], ans: 1, exp: 'Soft keyboard shrinks viewport height dramatically.' },
            { q: 'What `TextInputAction` puts a Next arrow on mobile keyboards moving focus smoothly to the password field?', opts: ['`TextInputAction.done`', '`TextInputAction.next` paired with `onFieldSubmitted`!', '`TextInputAction.none`', '`TextInputAction.go`'], ans: 1, exp: 'Improves mobile form UX considerably.' },
            { q: 'What happens if you ignore `ctrl.dispose()` when leaving a screen?', opts: ['Auto-freed always', 'Retains attached text listener references in memory—leak grows with every screen visit!', 'Logs error only', 'Breaks Dart'], ans: 1, exp: 'Always pair controller creation with `dispose()`.' }
          ]
        },
        {
          id: 'fl-tabs-nav',
          title: 'NavigationBar, Drawer, TabBar & GoRouter',
          chapterTitle: 'Chapter 3: Forms, Navigation & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-tabs',
          subtopics: ['Navigator.push / pop & typed routes', 'NavigationBar + IndexedStack scroll preservation', 'Drawer & TabBar + TabBarView', 'GoRouter declarative deep links'],
          shortSummary: 'Coordinate multi-screen mobile tabs, `Drawer`s, `TabBar`s, and declarative `GoRouter` deep-link routes while preserving tab scroll states cleanly on Mobile Screen.',
          whyImportant: 'Losing scroll position on every bottom-tab tap or failing deep links / Android system Back gestures breaks native app feel immediately.',
          realWorldUse: 'Bottom navigation shells, deep-link track pages (`/tracks/:id`), and auth route guards.',
          explanation: [
            'Swapping `screens[index]` directly inside `Scaffold.body` unmounts inactive tab trees and loses scroll positions—wrap tabs inside `IndexedStack(index: _index, children: screens)` or GoRouter `StatefulShellRoute.indexedStack`!',
            'Use declarative `GoRouter` for URL deep linking, auth redirect guards, and consistent web/Android/iOS history stacks.'
          ],
          howItWorks: '`IndexedStack` renders only the `index` child visibly while keeping inactive tabs’ Elements and ScrollControllers alive in memory.',
          syntax: `Scaffold(\n  body: IndexedStack(index: index, children: tabs),\n  bottomNavigationBar: NavigationBar(selectedIndex: index, onDestinationSelected: (i) => setState(() => index = i), destinations: items),\n)`,
          keyRules: ['Use `IndexedStack` / `StatefulShellRoute` to keep per-tab navigation and scroll state intact.', 'Use GoRouter `redirect:` cleanly for auth guards rather than ad-hoc `Navigator.pushReplacement` races.'],
          commonMistakes: ['Calling `Navigator.pop(context)` inside root `Scaffold` when no back route exists exits into a black screen!', 'Building a custom `TabController` without `SingleTickerProviderStateMixin` and `dispose()`.'],
          terminology: [
            { term: 'IndexedStack', definition: 'Stack painting solely the child at `index` while preserving off-screen sibling `State` and scroll offsets.' },
            { term: 'GoRouter', definition: 'Official Flutter declarative Router API handling URL deep links, params, nested shells, and auth redirects.' }
          ],
          code: `class AppShell extends StatefulWidget {\n  @override\n  State<AppShell> createState() => _AppShellState();\n}\n\nclass _AppShellState extends State<AppShell> {\n  int index = 0;\n\n  @override\n  Widget build(BuildContext context) {\n    return Scaffold(\n      body: screens[index],\n      bottomNavigationBar: NavigationBar(\n        selectedIndex: index,\n        onDestinationSelected: (i) => setState(() => index = i),\n      ),\n    );\n  }\n}`,
          expectedOutput: 'Interactive NavigationBar Shell on Mobile Screen',
          lineByLine: [
            { line: 'selectedIndex: index,', explanation: 'Highlights active Material 3 navigation destination cleanly.' },
            { line: 'onDestinationSelected: (i) => setState(() => index = i)', explanation: 'Switches visible tab atomically.' }
          ],
          exercise: {
            title: 'Tab Index Guarded Switcher',
            question: 'Write `int clampTab(int next, int count)` in Dart clamping negative or out-of-range tab indexes cleanly into `[0, count - 1]`.',
            requirements: ['Handle out-of-bounds cleanly using `.clamp(0, count - 1)`', 'Print clamped outputs for `-1` and `5` on `count = 3`'],
            starterCode: `int clampTab(int next, int count) {\n  // TODO\n  return 0;\n}\nvoid main() {\n  print('\${clampTab(-1, 3)} \${clampTab(5, 3)}');\n}`,
            hint: 'Return `next.clamp(0, count - 1)`.',
            testCases: [{ input: '', expectedOutput: '0 2' }],
            solutionCode: `int clampTab(int next, int count) {\n  return next.clamp(0, count - 1);\n}\nvoid main() {\n  print('\${clampTab(-1, 3)} \${clampTab(5, 3)}');\n}`,
            solutionExplanation: 'Prevents `RangeError` when invalid deep-link tab indexes arrive.'
          },
          mcqs: [
            { q: 'Why does tapping Tab 2 then returning to Tab 1 reset your `ListView` scroll to top unless `IndexedStack` (or `PageStorageKey`) is used?', opts: ['ListView bug', 'Replacing `body: screens[index]` unmounts Tab 1’s Element & ScrollController completely!', 'Needs `MaterialApp`', 'Missing `const`'], ans: 1, exp: '`IndexedStack` preserves alive State across tab switches.' },
            { q: 'Difference between `context.go("/tracks/dsa")` and `context.push("/tracks/dsa")` in GoRouter?', opts: ['Identical', '`.go()` replaces navigation stack declaratively matching URL hierarchy; `.push()` stacks on top unconditionally!', '`.push()` fails on iOS', '`.go()` only clears cookies'], ans: 1, exp: 'Use `.push()` for modal/stack sheets where Back should return; `.go()` for tab/top-level navigation.' },
            { q: 'Why prefer `Navigator.canPop(context)` before invoking `Navigator.pop(context)` on deep-linked screens?', opts: ['Faster pop', 'Prevents popping the final route into a solid black screen when launched via external link!', 'Clears state', 'Required by Drawer'], ans: 1, exp: 'Check `canPop()` or fall back home cleanly!' },
            { q: 'Mixin needed on `State` when creating an explicit `TabController(length: 3, vsync: this)` manually?', opts: ['`WidgetsBindingObserver`', '`SingleTickerProviderStateMixin` (or use `DefaultTabController` cleanly without manual disposal!)', '`ChangeNotifier`', '`AutomaticKeepAliveClientMixin`'], ans: 1, exp: '`DefaultTabController` handles creation + disposal cleanly for simple TabBars.' },
            { q: 'What happens if `showModalBottomSheet` is dismissed WITHOUT passing a return value?', opts: ['Throws', 'Future completes cleanly with `null`!', 'Freezes UI', 'Reloads page'], ans: 1, exp: 'Always type `await showModalBottomSheet<String?>(...)` cleanly.' }
          ]
        },
        {
          id: 'fl-dialogs-sheets',
          title: 'Dialogs, Modal Bottom Sheets & SnackBars',
          chapterTitle: 'Chapter 3: Forms, Navigation & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-wallet',
          subtopics: ['showDialog + AlertDialog confirm flows', 'showModalBottomSheet & isScrollControlled', 'ScaffoldMessenger SnackBars cleanly', 'Async mounted safety across overlays'],
          shortSummary: 'Build accessible confirmation dialogs, scrollable modal bottom sheets (`isScrollControlled: true`), and non-blocking `SnackBar`s safely without context crashes.',
          whyImportant: 'Forgotten `Navigator.of(dialogContext).pop(true)` or calling `ScaffoldMessenger.of(context)` after an unmounted route causes production crashes.',
          realWorldUse: 'Delete confirmations, filter bottom sheets, toast notifications, and share menus.',
          explanation: [
            'Always return typed results (`Navigator.pop(ctx, true)`) from `AlertDialog` and guard post-`await` UI updates with `if (!mounted) return;` (`context.mounted`).',
            'When rendering forms inside `showModalBottomSheet`, pass `isScrollControlled: true` AND apply `MediaQuery.viewInsetsOf(context).bottom` padding so soft keyboards never cover inputs!'
          ],
          howItWorks: 'Dialogs and bottom sheets push modal routes onto the nearest `Navigator` overlay, resolving the returned `Future<T?>` upon pop.',
          syntax: `final ok = await showDialog<bool>(context: context, builder: (ctx) => AlertDialog(...));`,
          keyRules: ['Pass `isScrollControlled: true` and `viewInsets.bottom` padding on sheets containing inputs.', 'Guard `context.mounted` cleanly after awaiting any `showDialog` / `showModalBottomSheet`.'],
          commonMistakes: ['Using stale outer `BuildContext` to pop or read `MediaQuery` unnecessarily triggering unwanted sheet rebuilds.', 'Dismissing sheets cleanly without checking `mounted` before calling `setState`.'],
          terminology: [
            { term: 'isScrollControlled', definition: 'BottomSheet flag allowing tall custom heights and smooth upward expansion above soft keyboards.' },
            { term: 'context.mounted', definition: 'Flutter 3.7+ guard verifying a `BuildContext`’s Element is still live before calling `ScaffoldMessenger` or `Navigator`.' }
          ],
          code: `Future<bool> confirmDelete(bool userConfirmed) async {\n  return userConfirmed;\n}\nFuture<void> main() async {\n  final ok = await confirmDelete(true);\n  print('Confirmed delete: $ok');\n}`,
          expectedOutput: 'Confirmed delete: true',
          lineByLine: [
            { line: 'await confirmDelete(true)', explanation: 'Models awaiting typed `Future<bool?>` result from `AlertDialog`.' }
          ],
          exercise: {
            title: 'Typed Confirmation Result Handler',
            question: 'Write `String handleDialogResult(bool? confirmed)` treating `true` as `"DELETED"` and `false`/`null` as `"CANCELLED"`.',
            requirements: ['Handle backdrop-tap `null` safely as cancelled'],
            starterCode: `String handleDialogResult(bool? confirmed) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${handleDialogResult(null)} \${handleDialogResult(true)}');\n}`,
            hint: 'Return `confirmed == true ? "DELETED" : "CANCELLED"`.',
            testCases: [{ input: '', expectedOutput: 'CANCELLED DELETED' }],
            solutionCode: `String handleDialogResult(bool? confirmed) {\n  return confirmed == true ? 'DELETED' : 'CANCELLED';\n}\nvoid main() {\n  print('\${handleDialogResult(null)} \${handleDialogResult(true)}');\n}`,
            solutionExplanation: 'Safely handles `null` when users dismiss dialogs by tapping outside barrier.'
          },
          mcqs: [
            { q: 'What value resolves from `await showDialog<bool>(...)` if the user presses Android’s Back button or taps outside the modal?', opts: ['`false`', '`null`—always compare `if (result == true)` safely instead of casting `!`!', 'Throws', 'Loops'], ans: 1, exp: 'Backdrop dismissals return `null` cleanly.' },
            { q: 'Why does a `TextField` inside `showModalBottomSheet` get hidden under the keyboard unless configured carefully?', opts: ['Bug', 'Needs `isScrollControlled: true` AND bottom padding from `MediaQuery.viewInsetsOf(ctx).bottom`!', 'Needs ListView only', 'Needs Stack'], ans: 1, exp: 'View insets push sheet contents above the soft keyboard.' },
            { q: 'Why call `ScaffoldMessenger.of(context).clearSnackBars()` before showing a rapid feedback toast?', opts: ['Fixes theme', 'Prevents queuing 5 delayed toast messages sequentially when users tap rapidly!', 'Clears Drawer', 'Resets state'], ans: 1, exp: 'Makes instant feedback snappy.' },
            { q: 'Inside `showDialog(builder: (dialogCtx) => ...)`, which context should dismiss the dialog via `Navigator.pop(...)`?', opts: ['`root` always', '`dialogCtx` cleanly (or `rootNavigator: false` matching the pushed modal route)!', '`Theme`', '`null`'], ans: 1, exp: 'Using `dialogCtx` ensures the modal itself pops cleanly.' },
            { q: 'Required check right AFTER `await showModalBottomSheet(...)` before calling `ScaffoldMessenger.of(context)`?', opts: ['`context != null`', '`if (!context.mounted) return;`!', '`context.widget`', 'No check needed'], ans: 1, exp: 'Prevents "Looking up a deactivated widget’s ancestor is unsafe" errors.' }
          ]
        },
        {
          id: 'fl-bloc-state',
          title: 'BLoC & Cubit State Management',
          chapterTitle: 'Chapter 3: Forms, Navigation & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-bloc',
          subtopics: ['Cubit methods vs Bloc<Event, State>', 'Immutable state emission', 'BlocBuilder vs BlocListener vs BlocConsumer', 'Unit testing blocs cleanly'],
          shortSummary: 'Decouple business logic from widgets cleanly using `Cubit` and `BLoC`, emitting immutable states tested interactively on Mobile Screen.',
          whyImportant: 'Large teams favor BLoC/Cubit for predictable unidirectional event-to-state streams, trivial unit tests (`blocTest`), and clean navigation side effects via `BlocListener`.',
          realWorldUse: 'Fintech order books, multi-step onboarding, search debouncing, and cart flows.',
          explanation: [
            '`Cubit<State>` exposes plain methods (`addItem()`) that `emit(newState)`—while `Bloc<Event, State>` maps typed Events through `on<Event>((event, emit) ...)` transformers (`restartable()`, `droppable()`).',
            'Use `BlocBuilder` purely for rebuilding UI, `BlocListener` for one-shot navigation or SnackBars, and never mutate existing state objects in place before `emit`!'
          ],
          howItWorks: '`BlocBuilder` listens to the state stream and runs `builder` only when `previous != current` (via Equatable/freezed value equality).',
          syntax: `class OrderCubit extends Cubit<int> {\n  OrderCubit() : super(0);\n  void addItem() => emit(state + 1);\n}`,
          keyRules: ['Keep `BlocBuilder` side-effect free; put navigation/toasts inside `BlocListener`.', 'Always emit brand-new immutable state instances (`Equatable` / `copyWith`).'],
          commonMistakes: ['Mutating `state.items.add(x); emit(state);` fails equality diff checks because `prev == next` reference is identical!', 'Calling `Navigator.push()` directly inside `BlocBuilder` runs navigation mid-build!'],
          terminology: [
            { term: 'BlocListener', definition: 'One-shot side-effect listener triggered per state change for navigation, dialogs, and SnackBars.' },
            { term: 'Droppable Transformer', definition: 'BLoC event concurrency rule ignoring duplicate tap events while an async submit is in flight.' }
          ],
          code: `class OrderCubit extends Cubit<int> {\n  OrderCubit() : super(0);\n\n  void addItem() => emit(state + 1);\n  void reset() => emit(0);\n}\n\n// In UI: BlocBuilder<OrderCubit, int>(\n//   builder: (ctx, count) => Text('Orders: $count'),\n// )`,
          expectedOutput: 'Interactive Flutter BLoC / Cubit screen active on Mobile',
          lineByLine: [
            { line: 'emit(state + 1)', explanation: 'Produces fresh immutable count state cleanly without touching UI.' }
          ],
          exercise: {
            title: 'Immutable Cubit Counter Transition',
            question: 'Write a plain Dart `CounterCubit` class with `int state = 0`, `increment()`, and `reset()`, printing `1` then `0`.',
            requirements: ['Produce immutable replacements cleanly via methods'],
            starterCode: `class CounterCubit {\n  int state = 0;\n  // TODO\n}\nvoid main() {\n  final c = CounterCubit();\n  c.increment();\n  print(c.state);\n  c.reset();\n  print(c.state);\n}`,
            hint: 'Set `state = state + 1` in `increment()` and `state = 0` in `reset()`.',
            testCases: [{ input: '', expectedOutput: '1\n0' }],
            solutionCode: `class CounterCubit {\n  int state = 0;\n  void increment() { state = state + 1; }\n  void reset() { state = 0; }\n}\nvoid main() {\n  final c = CounterCubit();\n  c.increment();\n  print(c.state);\n  c.reset();\n  print(c.state);\n}`,
            solutionExplanation: 'Models exact unidirectional Cubit state transitions cleanly.'
          },
          mcqs: [
            { q: 'Why does `state.list.add("item"); emit(state);` fail to rebuild `BlocBuilder`?', opts: ['BLoC skips Strings', 'Same object identity passes `previous == current` equality check, so `BlocBuilder` skips rebuilding!', 'Requires `setState()`', 'Wrong widget'], ans: 1, exp: 'Emit a fresh copy: `emit(state.copyWith(list: [...state.list, "item"]))`.' },
            { q: 'Which widget belongs around a screen when you need to show a `SnackBar` ONLY once on an `ErrorState` without rebuilding the form?', opts: ['`BlocBuilder`', '`BlocListener` (fires once per transition cleanly outside `build()`)!', '`FutureBuilder`', '`StreamBuilder`'], ans: 1, exp: 'Keep `BlocBuilder` pure UI and `BlocListener` for one-shot effects.' },
            { q: 'When choose full `Bloc<Event, State>` instead of simpler `Cubit<State>`?', opts: ['Always', 'When you want event-level concurrency (`restartable()` typeahead or `droppable()` double-tap guards) & event trace logs!', 'Never', 'For static text only'], ans: 1, exp: '`Cubit` fits simple flows; `Bloc` shines on concurrent event streams.' },
            { q: 'Purpose of `buildWhen: (prev, curr) => prev.count != curr.count` on `BlocBuilder`?', opts: ['Clears history', 'Prevents this widget from rebuilding unnecessarily when unrelated state properties change!', 'Disposes Cubit', 'Sorts list'], ans: 1, exp: 'Granular rebuild filtering boosts UI smoothness.' },
            { q: 'Where should `context.read<OrderCubit>().addItem()` be called vs `context.watch<OrderCubit>()`?', opts: ['`read` inside `build()`', '`.read()` in event callbacks (`onPressed`), `.watch()` / `BlocBuilder` inside `build()` to subscribe!', 'Same everywhere', '`.watch()` in `initState()`'], ans: 1, exp: 'Calling `.watch()` inside button handlers causes Provider assertions!' }
          ]
        },
        {
          id: 'fl-cart-prod',
          title: 'Provider, Riverpod & Production Cart Architecture',
          chapterTitle: 'Chapter 3: Forms, Navigation & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-cart',
          subtopics: ['ChangeNotifier & Provider watch/select', 'Riverpod compile-safe @riverpod & AsyncNotifier', 'Derived totals (never duplicate state)', 'Production Cart Screen live'],
          shortSummary: 'Build scalable cart state controllers with `ChangeNotifier`/Provider and compile-safe Riverpod (`ref.watch`, `ref.select`), computing derived totals cleanly on Mobile Screen.',
          whyImportant: 'Storing redundant `totalPrice` alongside `items` leads to out-of-sync checkout totals—and watching whole providers rebuilds entire pages needlessly unless using `select`.',
          realWorldUse: 'E-commerce carts, global auth providers, dark-mode theme stores, and pagination controllers.',
          explanation: [
            '`Provider` reads up the `BuildContext` tree via `ChangeNotifierProvider`, while **Riverpod** lifts state out of `BuildContext` completely—eliminating `ProviderNotFoundException` at compile time and supporting `autoDispose` cleanly!',
            'Use `context.select<CartController, int>((c) => c.qty)` / `ref.watch(cartProvider.select((c) => c.total))` so changing `qty` only rebuilds the subtotal text, not unrelated banners.'
          ],
          howItWorks: '`notifyListeners()` triggers dependents cleanly; Riverpod builds a lazy directed dependency graph auto-disposing unused providers.',
          syntax: `final count = ref.watch(cartProvider.select((c) => c.totalItems));`,
          keyRules: ['Derive subtotals/discounts dynamically (`get total => ...`) instead of storing duplicate copies.', 'Use `.select(...)` to avoid full-screen rebuilds on unrelated field changes.'],
          commonMistakes: ['Calling `context.watch()` inside `initState()` or `onPressed` (throws `listen: true` outside build error!).', 'Mutating lists directly without `notifyListeners()` / new immutable Riverpod state.'],
          terminology: [
            { term: 'Derived Getter', definition: 'Computed property like `int get total` guaranteed never to drift from underlying `items` state.' },
            { term: 'Provider `.select()`', definition: 'Subscription filter rebuilding a widget strictly when the selected slice value actually changes.' }
          ],
          code: `class CartController extends ChangeNotifier {\n  final items = {'Pro Keyboard': 89, 'USB-C Hub': 45};\n  int qty = 1;\n\n  int get total => (89 * qty) + 45;\n  void add() {\n    qty++;\n    notifyListeners();\n  }\n}`,
          expectedOutput: 'Interactive Production Flutter Cart on Mobile Screen',
          lineByLine: [
            { line: 'int get total => (89 * qty) + 45;', explanation: 'Computes derived checkout total cleanly on every read.' },
            { line: 'notifyListeners();', explanation: 'Notifies listening Provider widgets cleanly.' }
          ],
          exercise: {
            title: 'Derived Cart Subtotal Engine',
            question: 'Write a `Cart` class holding `price = 49` and `qty = 2`, returning `get subtotal => price * qty`, incrementing `qty` to 3 and printing `147`.',
            requirements: ['Derive `subtotal` cleanly via getter instead of stored duplicate field'],
            starterCode: `class Cart {\n  int price = 49;\n  int qty = 2;\n  // TODO: add get subtotal & increment()\n}\nvoid main() {\n  final c = Cart();\n  c.increment();\n  print(c.subtotal);\n}`,
            hint: 'Add `int get subtotal => price * qty;` and `void increment() => qty++;`.',
            testCases: [{ input: '', expectedOutput: '147' }],
            solutionCode: `class Cart {\n  int price = 49;\n  int qty = 2;\n  int get subtotal => price * qty;\n  void increment() => qty++;\n}\nvoid main() {\n  final c = Cart();\n  c.increment();\n  print(c.subtotal);\n}`,
            solutionExplanation: 'Prevents stale checkout totals via single-source derived state.'
          },
          mcqs: [
            { q: 'Why does Riverpod eliminate runtime `ProviderNotFoundException` crashes common in `package:provider`?', opts: ['Uses XML', 'Providers are global typed declarations keyed independently of `BuildContext` nesting!', 'Ignores errors', 'Disables rebuilds'], ans: 1, exp: 'Any `ConsumerWidget` reads any provider via `ref.watch` regardless of Navigator routes.' },
            { q: 'Why use `context.select((Cart c) => c.itemCount)` on an AppBar badge icon instead of `context.watch<Cart>()`?', opts: ['Faster DNS', 'Badge rebuilds ONLY when `itemCount` changes—ignoring coupon code edits or shipping notes!', 'Disposes Cart', 'Validates JSON'], ans: 1, exp: 'Narrow selection avoids wasteful widget rebuilds.' },
            { q: 'What happens if you call `context.watch<Cart>()` inside an `ElevatedButton.onPressed` callback?', opts: ['Works fine', 'Throws `Tried to listen to a value exposed with provider outside of the widget tree`—use `.read()` in callbacks!', 'Deletes items', 'Reloads app'], ans: 1, exp: 'Always `.read()` inside imperative event callbacks.' },
            { q: 'Why keep `get total` as a computed Dart getter rather than saving `int total` alongside `items`?', opts: ['Smaller JSON', 'Eliminates out-of-sync bugs where adding/removing an item forgets to recalculate `total`!', 'Needed for `const`', 'Faster SQL'], ans: 1, exp: 'Single source of truth guarantees consistency.' },
            { q: 'What does `.autoDispose` in Riverpod accomplish automatically when a screen closes?', opts: ['Deletes user data', 'Cleans up timers, streams, and memory caches once the last watching screen unmounts!', 'Reloads app', 'Kills Firebase'], ans: 1, exp: 'Prevents long-lived cache memory leaks.' }
          ]
        },
        {
          id: 'fl-lifecycle',
          title: 'Widget Lifecycle (initState, didUpdateWidget, dispose)',
          chapterTitle: 'Chapter 3: Forms, Navigation & State',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-counter',
          subtopics: ['initState() & didChangeDependencies()', 'didUpdateWidget(oldWidget)', 'deactivate() & dispose() cleanup', 'AppLifecycleListener background/foreground'],
          shortSummary: 'Wire controllers, streams, and background pause observers into `State<T>`’s exact lifecycle hooks (`initState`, `didUpdateWidget`, `dispose`) cleanly without leaks.',
          whyImportant: 'Calling `Theme.of(context)` inside `initState()`, skipping `StreamSubscription.cancel()` in `dispose()`, or forgetting `didUpdateWidget` prop changes causes elusive UI bugs.',
          realWorldUse: 'Media player pause on backgrounding, scroll listeners, WebSocket streams, and search controllers.',
          explanation: [
            '`initState()` runs ONCE when the State joins the tree (safe for creating controllers/subscriptions, unsafe for `InheritedWidget` lookups like `Theme.of(context)`). `didChangeDependencies()` runs right after and whenever inherited dependencies update.',
            'Cancel every `StreamSubscription`, timer, and `AnimationController` inside `dispose()` BEFORE calling `super.dispose()`!'
          ],
          howItWorks: 'Element drives State transitions sequentially: `createState -> initState -> didChangeDependencies -> build -> [didUpdateWidget / setState -> build] -> dispose`.',
          syntax: `@override void dispose() { _sub.cancel(); _ctrl.dispose(); super.dispose(); }`,
          keyRules: ['Call `super.initState()` first in `initState()`; call `super.dispose()` LAST in `dispose()`.', 'Compare `if (widget.id != oldWidget.id)` inside `didUpdateWidget` when widget inputs drive subscriptions/animations.'],
          commonMistakes: ['Reading `Theme.of(context)` or `MediaQuery.of(context)` inside `initState()` throws an assertion—use `didChangeDependencies()` or `build()`!', 'Forgetting `if (mounted)` after async calls inside `initState()`.'],
          terminology: [
            { term: 'didUpdateWidget', definition: 'Lifecycle hook invoked when parent passes a fresh widget configuration (`oldWidget` vs `widget`) onto the same `State`.' },
            { term: 'AppLifecycleListener', definition: 'Flutter 3.13+ observer handling app pause/resume/detach transitions cleanly without manual mixins.' }
          ],
          code: `class LifecycleDemo extends StatefulWidget {\n  @override\n  State<LifecycleDemo> createState() => _LifecycleDemoState();\n}\nclass _LifecycleDemoState extends State<LifecycleDemo> {\n  late final String label;\n  @override\n  void initState() {\n    super.initState();\n    label = 'Initialized Once';\n  }\n  @override\n  void dispose() {\n    super.dispose();\n  }\n  @override\n  Widget build(BuildContext context) => Text(label);\n}`,
          expectedOutput: 'Flutter State Lifecycle active on Mobile Screen',
          lineByLine: [
            { line: 'super.initState();', explanation: 'Required first step initializing `State` lifecycle cleanly.' },
            { line: 'super.dispose();', explanation: 'Required last step tearing down Element hooks safely.' }
          ],
          exercise: {
            title: 'Lifecycle Event Trace Checker',
            question: 'Write `void main()` printing exact Flutter State mount-to-unmount sequence `"initState -> didChangeDependencies -> build -> dispose"`.',
            requirements: ['Print exact Flutter State lifecycle order cleanly'],
            starterCode: `void main() {\n  // TODO\n}`,
            hint: 'Use `print("initState -> didChangeDependencies -> build -> dispose");`.',
            testCases: [{ input: '', expectedOutput: 'initState -> didChangeDependencies -> build -> dispose' }],
            solutionCode: `void main() {\n  print('initState -> didChangeDependencies -> build -> dispose');\n}`,
            solutionExplanation: 'Captures the deterministic Flutter `State<T>` execution sequence.'
          },
          mcqs: [
            { q: 'Why does calling `MediaQuery.of(context)` inside `initState()` fail at runtime?', opts: ['Deprecated', 'The widget is NOT yet hooked into inherited ancestor subscriptions—move lookup to `didChangeDependencies()` or `build()`!', 'Slow RAM', 'Wrong types'], ans: 1, exp: 'Only `mounted` basic properties exist during `initState()`.' },
            { q: 'Which hook runs when a parent widget rebuilds and passes a DIFFERENT `userId` prop to the existing `State`?', opts: ['`initState()` runs again', '`didUpdateWidget(oldWidget)` runs so you can compare `widget.userId != oldWidget.userId`!', '`dispose()`', '`createState()`'], ans: 1, exp: '`initState()` runs only once; `didUpdateWidget` handles prop transitions.' },
            { q: 'Order of `super` calls in `initState` vs `dispose`?', opts: ['Both last', '`super.initState()` FIRST in `initState`; `super.dispose()` LAST in `dispose()`!', 'Both first', 'Order doesn’t matter'], ans: 1, exp: 'Free custom controllers before dismantling Flutter `State`.' },
            { q: 'What happens if an async `initState` fetch completes AFTER the user already pressed Back and popped the page?', opts: ['No problem', '`setState()` crashes with "setState() called after dispose()" unless checked with `if (!mounted) return;`!', 'Auto-cancels', 'Clears Navigator'], ans: 1, exp: 'Always guard async returns with `mounted`.' },
            { q: 'Modern Flutter 3.13+ API to pause video/timers when user switches apps?', opts: ['`AppLifecycleListener(onPause: ..., onResume: ...)`!', '`StatelessWidget`', '`GlobalKey`', '`FutureBuilder`'], ans: 0, exp: 'Replaces verbose `WidgetsBindingObserver` overrides cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'fl-m4-api-storage-native',
      title: 'Module 4: REST APIs, Animations, Persistence, Device & Release',
      description: 'Connect REST APIs & Firebase/SQLite, build Implicit/Explicit animations & Responsive UIs, call Platform Channels, profile DevTools, and ship stores.',
      topics: [
        {
          id: 'fl-rest-api',
          title: 'REST API, http/Dio & FutureBuilder',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-rest-api',
          subtopics: ['http.get / Dio timeouts & retries', 'Typed fromJson factory models', 'Caching Future outside build()', 'Loading / Error / Data UI states'],
          shortSummary: 'Fetch JSON REST APIs cleanly with `package:http`/`Dio`, parse into strongly-typed `fromJson` Dart models, and render Loading/Error/Success states via `FutureBuilder` live on Mobile Screen.',
          whyImportant: 'Writing `FutureBuilder(future: fetchUsers(), ...)` re-creates a brand-new HTTP request on EVERY widget rebuild—always cache the `Future` inside `initState()` or a controller!',
          realWorldUse: 'Feed loading, infinite pagination, user profiles, and search endpoints.',
          explanation: [
            'Check `res.statusCode >= 200 && res.statusCode < 300`, parse in an isolate (`compute`) for multi-megabyte JSON, and convert maps via `User.fromJson(item)` constructors.',
            'Assign `_usersFuture = fetchUsers()` inside `initState()` (NOT inside `build()`!), or manage state cleanly via Cubit/Riverpod `AsyncValue`!'
          ],
          howItWorks: '`FutureBuilder` subscribes once to the passed `Future` identity and invokes `builder` on state transition (`waiting` -> `done` with `data` or `error`).',
          syntax: `late final Future<List<String>> _future = fetchUsers();\nFutureBuilder(future: _future, builder: (ctx, snap) => ...)`,
          keyRules: ['NEVER create a new `Future` inline inside `FutureBuilder(future: fetchApi())` during `build()`.', 'Check HTTP status codes explicitly (`http.get` does NOT throw on 404/500!).'],
          commonMistakes: ['Triggering infinite API call storms by instantiating futures inside `build()`.', 'Assuming `jsonDecode` automatically validates missing keys without null-safe `fromJson`.'],
          terminology: [
            { term: 'Cached Future Identity', definition: 'Saving the `Future` field inside `State.initState` so `FutureBuilder` does not re-fetch on animations or keyboard open.' },
            { term: 'fromJson Factory', definition: 'Named factory converting decoded dynamic JSON maps into checked typed Dart models.' }
          ],
          code: `Future<List<String>> fetchUsers() async {\n  final res = await http.get(Uri.parse('https://api.app.dev/users'));\n  if (res.statusCode != 200) throw Exception('HTTP error');\n  final List data = jsonDecode(res.body);\n  return data.map((u) => u['name'].toString()).toList();\n}\n\n// FutureBuilder(future: fetchUsers(), builder: (ctx, snap) => ...)`,
          expectedOutput: 'Interactive REST API FutureBuilder screen active on Mobile',
          lineByLine: [
            { line: 'if (res.statusCode != 200) throw ...', explanation: 'Prevents trying to parse HTML 404/500 error bodies as JSON lists.' },
            { line: "data.map((u) => u['name'].toString()).toList()", explanation: 'Maps raw decoded objects cleanly into typed `List<String>`.' }
          ],
          exercise: {
            title: 'Safe JSON Status & Name Extractor',
            question: 'Write Dart `parseApiResponse(int status, List<Map<String, String>> body)` throwing/returning `"HTTP_ERR"` on non-200 else joining names with `","`.',
            requirements: ['Validate `status == 200` cleanly before reading body'],
            starterCode: `String parseApiResponse(int status, List<Map<String, String>> body) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print(parseApiResponse(500, []));\n  print(parseApiResponse(200, [{'name': 'Ada'}, {'name': 'Linus'}]));\n}`,
            hint: 'Check `if (status != 200) return "HTTP_ERR"; return body.map((x) => x["name"]).join(",");`.',
            testCases: [{ input: '', expectedOutput: 'HTTP_ERR\nAda,Linus' }],
            solutionCode: `String parseApiResponse(int status, List<Map<String, String>> body) {\n  if (status != 200) return 'HTTP_ERR';\n  return body.map((x) => x['name'] ?? '').join(',');\n}\nvoid main() {\n  print(parseApiResponse(500, []));\n  print(parseApiResponse(200, [{'name': 'Ada'}, {'name': 'Linus'}]));\n}`,
            solutionExplanation: 'Enforces status validation prior to model extraction.'
          },
          mcqs: [
            { q: 'Why does `FutureBuilder(future: api.getTracks(), ...)` re-fire HTTP requests every time the user types or opens a modal?', opts: ['Dart bug', '`build()` runs again on every state update and calls `api.getTracks()` anew—store the `Future` in `initState()` or Cubit/Riverpod!', 'FutureBuilder leaks', 'HTTP cache disabled'], ans: 1, exp: 'Pass a stable cached `Future` reference to `FutureBuilder`!' },
            { q: 'Does `await http.get(url)` throw an exception automatically when an API returns `404` or `500`?', opts: ['Yes', 'No! It returns a normal `Response` with `statusCode: 404/500`—you must check `res.statusCode` explicitly!', 'Only 500 throws', 'Only on iOS'], ans: 1, exp: 'Only Dio throws `DioException` on 4xx/5xx by default; `package:http` requires checking `statusCode`.' },
            { q: 'Best practice for parsing a 5MB JSON list without dropping UI frames during scroll?', opts: ['Parse inside `build()`', 'Offload `jsonDecode` onto a background worker via `Isolate.run(...)` (`compute`)!', 'Use `StringBuffer`', 'Ignore types'], ans: 1, exp: 'Keeps the main UI isolate under the 8ms/16ms frame budget.' },
            { q: 'Why pass a `timeout` on every `http.get(...)` or `Dio` `connectTimeout`?', opts: ['Larger payloads', 'Prevents endless spinning loaders on flaky cellular train tunnels!', 'Skips SSL', 'Faster JSON'], ans: 1, exp: 'Fail gracefully into a visible Retry state within bounded seconds.' },
            { q: 'Cleanest state wrapper modeling Loading / Error / Data without fragile boolean combinations (`isLoading && error == null`)?', opts: ['Nested booleans', 'Exhaustive Dart 3 `sealed class AsyncUiState` (`Loading`, `Error`, `Loaded`) or Riverpod `AsyncValue`!', 'Global strings', 'Try/catch in UI'], ans: 1, exp: 'Compiler guarantees every UI branch is handled cleanly.' }
          ]
        },
        {
          id: 'fl-themes-animations',
          title: 'Themes, Dark Mode, Responsive UI & Animations',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-counter',
          subtopics: ['ThemeData ColorScheme & darkTheme', 'MediaQuery.sizeOf & LayoutBuilder responsive UI', 'Implicit Animations (AnimatedContainer, AnimatedOpacity)', 'Explicit AnimationController + vsync + dispose'],
          shortSummary: 'Support Material 3 light/dark themes, responsive breakpoints via `LayoutBuilder`, and silky 120fps Implicit & Explicit animations cleanly.',
          whyImportant: 'Calling `MediaQuery.of(context).size` rebuilds your widget whenever the keyboard animates every frame—use targeted `MediaQuery.sizeOf(context)` and `LayoutBuilder` instead!',
          realWorldUse: 'Adaptive phone/tablet layouts, dark mode theming, micro-interactions, and Hero transitions.',
          explanation: [
            'Define `theme:` and `darkTheme:` cleanly using `ColorScheme.fromSeed(...)` on `MaterialApp`, switching cleanly via `ThemeMode.system`, `light`, or `dark`.',
            'Start with zero-controller **Implicit Animations** (`AnimatedContainer`, `AnimatedOpacity`)—reach for explicit `AnimationController` + `SingleTickerProviderStateMixin` only for looping/scrubbed/choreographed animations (and always `dispose()`!).'
          ],
          howItWorks: 'Implicit animation widgets smoothly interpolate property changes across frames automatically when `duration` and `curve` are passed.',
          syntax: `AnimatedContainer(duration: const Duration(milliseconds: 250), curve: Curves.easeOut, width: wide ? 220 : 120)`,
          keyRules: ['Use `MediaQuery.sizeOf(context)` instead of `MediaQuery.of(context).size` to avoid keyboard-open rebuilds.', 'Dispose explicit `AnimationController`s cleanly inside `dispose()`.'],
          commonMistakes: ['Hardcoding `Colors.black`/`Colors.white` directly breaks Dark Mode readability—use `Theme.of(context).colorScheme.surface` / `onSurface`!', 'Animating opacity/scale via manual `setState` timers instead of Flutter GPU-composited transitions.'],
          terminology: [
            { term: 'Implicit Animation', definition: 'Built-in `Animated*` widgets automatically tweening property transitions without managing tickers.' },
            { term: 'MediaQuery.sizeOf', definition: 'Targeted inherited lookup subscribing strictly to viewport dimension changes—ignoring soft-keyboard `viewInsets` ticks.' }
          ],
          code: `class ThemeToggleDemo extends StatelessWidget {\n  const ThemeToggleDemo({super.key});\n  @override\n  Widget build(BuildContext context) {\n    final isDark = Theme.of(context).brightness == Brightness.dark;\n    return AnimatedContainer(\n      duration: const Duration(milliseconds: 250),\n      color: isDark ? Colors.slate : Colors.blue.shade50,\n      child: const Text('Smooth Theme & Motion'),\n    );\n  }\n}`,
          expectedOutput: 'Flutter Themes & Animation active on Mobile Screen',
          lineByLine: [
            { line: 'AnimatedContainer(duration: ...)', explanation: 'Smoothly animates color/dimensions automatically on state changes.' }
          ],
          exercise: {
            title: 'Responsive Breakpoint Layout Helper',
            question: 'Write `int gridColumnsForWidth(double w)` returning `1` for `w < 600`, `2` for `w < 900`, else `3` (`400`, `720`, `1100`).',
            requirements: ['Use tablet/desktop breakpoints cleanly (`600`, `900`)'],
            starterCode: `int gridColumnsForWidth(double w) {\n  // TODO\n  return 1;\n}\nvoid main() {\n  print('\${gridColumnsForWidth(400)} \${gridColumnsForWidth(720)} \${gridColumnsForWidth(1100)}');\n}`,
            hint: 'Check `if (w < 600) return 1; if (w < 900) return 2; return 3;`.',
            testCases: [{ input: '', expectedOutput: '1 2 3' }],
            solutionCode: `int gridColumnsForWidth(double w) {\n  if (w < 600) return 1;\n  if (w < 900) return 2;\n  return 3;\n}\nvoid main() {\n  print('\${gridColumnsForWidth(400)} \${gridColumnsForWidth(720)} \${gridColumnsForWidth(1100)}');\n}`,
            solutionExplanation: 'Maps phone, tablet, and desktop widths to responsive Material grid counts.'
          },
          mcqs: [
            { q: 'Why prefer `MediaQuery.sizeOf(context)` over `MediaQuery.of(context).size` in Flutter 3.10+?', opts: ['Shorter string', 'Rebuilds ONLY when screen size changes—not 60 times/sec as the soft keyboard animates `viewInsets`!', 'Includes status bar height', 'Supports web only'], ans: 1, exp: 'Granular aspect-based lookups keep animations silky smooth.' },
            { q: 'Difference between Implicit (`AnimatedContainer`) and Explicit (`AnimationController`) animations?', opts: ['None', 'Implicit handles target tweening & ticker disposal automatically; Explicit enables custom repeats, reverses, & gesture scrubbing!', 'Explicit skips frames', 'Implicit is iOS-only'], ans: 1, exp: 'Use Implicit by default; reserve Explicit for looping or gesture-linked timelines.' },
            { q: 'Why NEVER hardcode `Colors.black` on card body copy if your app provides `darkTheme`?', opts: ['Too slow', 'Black text becomes completely invisible against dark-mode charcoal surfaces—always read `colorScheme.onSurface`!', 'Wrong brightness', 'Breaks Material 3'], ans: 1, exp: 'Semantic theme tokens invert cleanly across themes.' },
            { q: 'Best widget to measure exact *local* parent container width rather than full device screen width?', opts: ['`MediaQuery`', '`LayoutBuilder(builder: (ctx, constraints) => ...)`!', '`Stack`', '`InheritedWidget`'], ans: 1, exp: '`LayoutBuilder` inspects tight parent constraints cleanly for reusable split cards.' },
            { q: 'What happens if `AnimationController` is NOT disposed in `State.dispose()`?', opts: ['Auto-stops silently', 'Throws a loud `Ticker` leak assertion crashing or hanging frame callbacks!', 'Clears theme', 'Zero impact'], ans: 1, exp: 'Always call `_ctrl.dispose()` before `super.dispose()`.' }
          ]
        },
        {
          id: 'fl-custom-adaptive-widgets',
          title: 'Custom Reusable Widgets & Adaptive Material/Cupertino UI',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-tabs',
          subtopics: ['Why extract Widget classes instead of helper methods', 'Adaptive Switch.adaptive & AlertDialog.adaptive', 'Builder callbacks & slots', 'Platform.isIOS vs defaultTargetPlatform'],
          shortSummary: 'Refactor large `build()` trees cleanly into composable custom `StatelessWidget` classes (never giant `_buildCard()` methods!) and adopt platform-adaptive iOS/Android UI.',
          whyImportant: 'Returning subtrees from `_buildItem()` helper methods instead of separate `Widget` classes prevents Flutter’s Element tree from scoping `setState` rebuilds and `const` caching properly!',
          realWorldUse: 'Design system buttons, adaptive iOS/Android dialogs, loading wrappers, and form fields.',
          explanation: [
            'Extract UI sections into dedicated `class TrackTile extends StatelessWidget` widgets with `const` constructors instead of `_buildTile()` functions so Flutter scopes dirty rebuilds narrowly and preserves Keys!',
            'Use `.adaptive` widgets (`Switch.adaptive`, `AlertDialog.adaptive`, `CircularProgressIndicator.adaptive`) and `defaultTargetPlatform` (Web-safe!) for native iOS vs Android feel.'
          ],
          howItWorks: 'Separate `Widget` classes own distinct `Element` boundaries, isolating rebuild propagation and unlocking `const` optimizations.',
          syntax: `Switch.adaptive(value: dark, onChanged: onToggle)`,
          keyRules: ['Extract `class MySubWidget extends StatelessWidget` instead of `Widget _buildSubWidget()` helper methods.', 'Prefer `Theme.of(context).platform` / `defaultTargetPlatform` over `dart:io` `Platform.isIOS` so code compiles cleanly on Web too.'],
          commonMistakes: ['Importing `dart:io` `Platform.isIOS` crashes Flutter Web builds (`Unsupported operation: Platform._operatingSystem`)!', 'Using giant 400-line `build()` methods without composable widget classes slows rebuilds and tests.'],
          terminology: [
            { term: 'Widget Class vs Helper Method', definition: 'Separate `Widget` subclasses create clean `Element` boundaries enabling `const` skipping and isolated rebuilds; helper methods dump all nodes into parent `build()`.' },
            { term: 'defaultTargetPlatform', definition: 'Foundation getter identifying iOS/Android/Desktop cleanly across both native and Web targets.' }
          ],
          code: `String pickPlatformDialog(String platform) {\n  return platform == 'iOS' ? 'CupertinoAlertDialog' : 'MaterialAlertDialog';\n}\nvoid main() {\n  print(pickPlatformDialog('iOS'));\n  print(pickPlatformDialog('Android'));\n}`,
          expectedOutput: 'CupertinoAlertDialog\nMaterialAlertDialog',
          lineByLine: [
            { line: "platform == 'iOS' ? 'CupertinoAlertDialog' : 'MaterialAlertDialog'", explanation: 'Models `AlertDialog.adaptive` picking Cupertino on iOS/macOS and Material elsewhere.' }
          ],
          exercise: {
            title: 'Adaptive Target Platform Selector',
            question: 'Write `adaptiveControl(String target)` returning `"CupertinoSwitch"` for `"iOS"` or `"macOS"`, else `"MaterialSwitch"`.',
            requirements: ['Handle Apple vs Android/Web platforms cleanly'],
            starterCode: `String adaptiveControl(String target) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${adaptiveControl("iOS")} \${adaptiveControl("Android")}');\n}`,
            hint: 'Check `target == "iOS" || target == "macOS"`.',
            testCases: [{ input: '', expectedOutput: 'CupertinoSwitch MaterialSwitch' }],
            solutionCode: `String adaptiveControl(String target) {\n  return (target == 'iOS' || target == 'macOS') ? 'CupertinoSwitch' : 'MaterialSwitch';\n}\nvoid main() {\n  print('\${adaptiveControl("iOS")} \${adaptiveControl("Android")}');\n}`,
            solutionExplanation: 'Matches Flutter `Switch.adaptive` platform behavior cleanly.'
          },
          mcqs: [
            { q: 'Why does the Flutter team strongly advise separate `StatelessWidget` classes over `Widget _buildHeader()` helper functions?', opts: ['Smaller font', 'Classes get own `Element` boundary, support `const`, work cleanly with `BuildContext` themes & `Key`s, and narrow rebuild scopes!', 'Helper methods fail Dart 3', 'Classes prevent hot reload'], ans: 1, exp: 'Separate widget classes make Flutter’s tree diffing faster and cleaner.' },
            { q: 'Why does calling `Platform.isIOS` from `dart:io` fail if your app targets Flutter Web or tests run cleanly on desktop?', opts: ['Wrong colors', '`dart:io` is unavailable on Web—use `Theme.of(context).platform` or `defaultTargetPlatform`!', 'Needs async', 'Slow startup'], ans: 1, exp: '`defaultTargetPlatform` works seamlessly everywhere.' },
            { q: 'Built-in Flutter Material 3 button constructor that automatically swaps to native iOS style on Apple devices?', opts: ['`AlertDialog.adaptive` / `Switch.adaptive`', '`BoxDecoration.adaptive`', '`Column.adaptive`', '`Text.adaptive`'], ans: 0, exp: '`.adaptive` constructors handle iOS Cupertino conventions automatically.' },
            { q: 'When extracting a reusable `AppButton`, why avoid taking arbitrary `Color?` overrides that bypass `Theme` tokens?', opts: ['Breaks dark mode consistency & design tokens unless falling back to `Theme.of(context).colorScheme`!', 'Compile error', 'Breaks Navigator', 'Costs 10MB'], ans: 0, exp: 'Drive button themes centrally through `ThemeData` / `ColorScheme`.' },
            { q: 'How can a small reusable `BannerWidget` read updated parent `InheritedWidget` without rebuilding its entire parent `Scaffold`?', opts: ['Global variable', 'Wrapping the small subtree inside `Builder` or extracting a standalone `Widget` so `.of(context)` registers ONLY on the child Element!', 'Use `main()`', 'Call `setState()` in parent'], ans: 1, exp: 'Scoped `BuildContext` prevents huge root rebuilds.' }
          ]
        },
        {
          id: 'fl-firebase-auth-firestore',
          title: 'Firebase Integration, Auth Streams & Firestore Security',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['FirebaseAuth.authStateChanges() StreamBuilder', 'Cloud Firestore collections, pagination & queries', 'Composite indexes & write batching', 'Never trust client role/Firestore rules'],
          shortSummary: 'Integrate Firebase Auth persistence and Cloud Firestore real-time streams cleanly while enforcing strict server Security Rules against unauthorized edits.',
          whyImportant: 'Shipping a Flutter app with wide-open `allow read, write: if true;` Firestore test rules exposes every user’s database to the public internet.',
          realWorldUse: 'Real-time chats, cloud progress sync, OAuth login gates, and live leaderboards.',
          explanation: [
            'Drive your root auth router straight from `FirebaseAuth.instance.authStateChanges()` rather than manual shared-prefs booleans—Firebase refreshes ID tokens and session persistence automatically.',
            'Enforce user ownership inside `firestore.rules` (`allow read, write: if request.auth != null && request.auth.uid == userId;`) and always pass `limit(20)` on collection streams!'
          ],
          howItWorks: 'Firestore maintains a local SQLite offline cache automatically and streams live deltas cleanly over persistent connections.',
          syntax: `FirebaseFirestore.instance.collection('users').doc(uid).collection('bookmarks').limit(25).snapshots()`,
          keyRules: ['Bind root auth gate to `authStateChanges()` cleanly.', 'Lock every Firestore path with `request.auth.uid == userId` rules and paginate with `.limit()`.'],
          commonMistakes: ['Leaving Firebase "Test Mode" expired or open rules in production!', 'Listening to unbounded `.snapshots()` on a 100,000-document collection without `.limit()` drains user mobile data and Firestore read quotas!'],
          terminology: [
            { term: 'authStateChanges()', definition: 'Broadcast Stream emitting the current signed-in `User?` across launches, logins, token refreshes, and sign-outs.' },
            { term: 'Firestore Security Rule', definition: 'Server-side declarative access policy enforced before any client read or write executes.' }
          ],
          code: `String evalFirestoreRule(String authUid, String docOwnerUid) {\n  if (authUid.isEmpty) return '401_DENY';\n  return authUid == docOwnerUid ? '200_ALLOW' : '403_FORBIDDEN';\n}\nvoid main() {\n  print(evalFirestoreRule('u1', 'u2'));\n  print(evalFirestoreRule('u1', 'u1'));\n}`,
          expectedOutput: '403_FORBIDDEN\n200_ALLOW',
          lineByLine: [
            { line: 'authUid == docOwnerUid', explanation: 'Models server-side `request.auth.uid == userId` ownership enforcement.' }
          ],
          exercise: {
            title: 'Firestore Rule & Bounded Query Checker',
            question: 'Write `bool canListen(String uid, String owner, int limit)` returning `true` only when `uid == owner` and `limit > 0 && limit <= 50`.',
            requirements: ['Enforce ownership AND positive bounded pagination cap `<= 50`'],
            starterCode: `bool canListen(String uid, String owner, int limit) {\n  // TODO\n  return false;\n}\nvoid main() {\n  print('\${canListen("u1", "u1", 25)} \${canListen("u1", "u1", 500)}');\n}`,
            hint: 'Return `uid.isNotEmpty && uid == owner && limit > 0 && limit <= 50;`.',
            testCases: [{ input: '', expectedOutput: 'true false' }],
            solutionCode: `bool canListen(String uid, String owner, int limit) {\n  return uid.isNotEmpty && uid == owner && limit > 0 && limit <= 50;\n}\nvoid main() {\n  print('\${canListen("u1", "u1", 25)} \${canListen("u1", "u1", 500)}');\n}`,
            solutionExplanation: 'Prevents unbounded read-quota bombs and cross-user access.'
          },
          mcqs: [
            { q: 'Why NEVER rely on UI route hiding alone without writing strict `firestore.rules`?', opts: ['Slow UI', 'Anyone can call your public Firebase project API key directly via curl/Postman unless Firestore rules block unauthorized `request.auth.uid`!', 'Rules cost extra', 'Breaks iOS'], ans: 1, exp: 'Client code is never a security boundary—always lock Firebase Rules!' },
            { q: 'Why pass `.limit(20)` on Firestore list queries synced into Flutter `StreamBuilder`?', opts: ['Shorter Dart code', 'Caps initial download latency and prevents paying for 50,000 document reads per screen open!', 'Required by Google', 'Enables offline mode'], ans: 1, exp: 'Combine `.limit()` with `startAfterDocument()` cursor pagination.' },
            { q: 'Correct root auth listener for switching cleanly between LoginScreen and HomeShell?', opts: ['Checking `SharedPreferences` boolean on boot', 'Listening to `FirebaseAuth.instance.authStateChanges()`!', 'Polling API every 2s', 'Using `late String uid`'], ans: 1, exp: '`authStateChanges()` stays synced automatically with signed tokens.' },
            { q: 'What throws `FAILED_PRECONDITION: The query requires an index` in Cloud Firestore?', opts: ['No internet', 'Filtering/ordering across multiple different fields simultaneously without deploying the composite index link!', 'Full disk', 'Empty collection'], ans: 1, exp: 'Click the generated console URL in debug logs cleanly to create composite indexes.' },
            { q: 'Which Firebase service avoids embedding secret third-party API keys inside Flutter Dart code?', opts: ['Cloud Functions / App Check server endpoints!', 'Plain `.env` bundled into assets', '`pubspec.yaml`', '`Text` widgets'], ans: 1, exp: 'Client-bundled assets/env files can always be reverse-engineered from APKs/IPAs.' }
          ]
        },
        {
          id: 'fl-sqlite-testing',
          title: 'SQLite Persistence, SecureStorage, Widget Testing & Performance',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['sqflite parameterized queries & migrations', 'flutter_secure_storage vs SharedPreferences', 'testWidgets, pumpAndSettle & Finder', 'Flutter DevTools frame & memory profiling'],
          shortSummary: 'Persist structured data locally in SQLite (`sqflite` / `drift`), guard auth tokens in encrypted Keychain/Keystore, write `testWidgets` specs, and profile performance cleanly.',
          whyImportant: 'Storing JWTs in plain `SharedPreferences` leaves tokens readable on rooted/backed-up devices, and untested widget refactors break quietly before Play Store/App Store rollouts.',
          realWorldUse: 'Offline notes/expenses, encrypted session tokens, CI widget regression suites, and smooth scrolling.',
          explanation: [
            'Never save access/refresh tokens in `SharedPreferences` (plain XML/plist)—use `flutter_secure_storage` (iOS Keychain + Android EncryptedSharedPreferences/Keystore) and use parameterized `?` SQL inside `sqflite`.',
            'Automate critical journeys with `testWidgets` (`await tester.tap(find.byIcon(Icons.add)); await tester.pump(); expect(find.text("1"), findsOneWidget);`).'
          ],
          howItWorks: '`WidgetTester` drives Flutter’s layout/frame engine headlessly in ~50ms without launching emulators, verifying real rendered widget semantics.',
          syntax: `await db.rawQuery('SELECT * FROM notes WHERE id = ?', [id]);`,
          keyRules: ['Store auth secrets strictly in `flutter_secure_storage`, never `SharedPreferences`.', 'Write `onUpgrade(db, oldVersion, newVersion)` SQLite schema migrations safely cleanly.'],
          commonMistakes: ['String-interpolating variables into `rawQuery("... WHERE id = $id")` opens SQL injection holes locally!', 'Calling `pumpAndSettle()` on screens with infinite loading spinners times out (`pumpAndSettle timed out`)—use finite `pump(Duration(...))`!'],
          terminology: [
            { term: 'pump() vs pumpAndSettle()', definition: '`pump()` advances one single frame; `pumpAndSettle()` loops until every scheduled animation stops.' },
            { term: 'Secure Storage', definition: 'OS Keychain/Keystore encrypted storage isolating sensitive tokens safely from plain preference files.' }
          ],
          code: `void main() {\n  const version = 2;\n  final migrated = version >= 2 ? 'MIGRATED_OK' : 'OLD_SCHEMA';\n  print(migrated);\n}`,
          expectedOutput: 'MIGRATED_OK',
          lineByLine: [
            { line: 'version >= 2 ? ...', explanation: 'Models incremental `sqflite` schema `onUpgrade` check cleanly.' }
          ],
          exercise: {
            title: 'Storage Tier Security Classifier',
            question: 'Write `String pickStorage(String kind)` returning `"SecureStorage"` for `"jwt"`/`"refreshToken"`, `"SQLite"` for `"records"`, else `"SharedPreferences"`.',
            requirements: ['Isolate auth secrets into SecureStorage cleanly'],
            starterCode: `String pickStorage(String kind) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${pickStorage("jwt")} \${pickStorage("records")} \${pickStorage("theme")}');\n}`,
            hint: 'Return `"SecureStorage"` for `"jwt"` or `"refreshToken"`, `"SQLite"` for `"records"`, else `"SharedPreferences"`.',
            testCases: [{ input: '', expectedOutput: 'SecureStorage SQLite SharedPreferences' }],
            solutionCode: `String pickStorage(String kind) {\n  if (kind == 'jwt' || kind == 'refreshToken') return 'SecureStorage';\n  if (kind == 'records') return 'SQLite';\n  return 'SharedPreferences';\n}\nvoid main() {\n  print('\${pickStorage("jwt")} \${pickStorage("records")} \${pickStorage("theme")}');\n}`,
            solutionExplanation: 'Routes tokens, structured rows, and UI flags into the safest storage tier.'
          },
          mcqs: [
            { q: 'Why NEVER store refresh tokens or API keys inside `SharedPreferences`?', opts: ['Too slow', 'Stored as plain unencrypted XML/plist easily read on backups/rooted devices—use `flutter_secure_storage`!', '10-char limit', 'Fails on release'], ans: 1, exp: 'Encrypt secrets via iOS Keychain and Android Keystore.' },
            { q: 'Why does `await tester.pumpAndSettle()` hang & fail on a loading screen showing `CircularProgressIndicator`?', opts: ['No scaffold', 'Infinite spinning animations never "settle"—use `await tester.pump(const Duration(milliseconds: 100))` instead!', 'Disabled in debug', 'Missing keys'], ans: 1, exp: '`pump()` advances finite time even during repeating spinners.' },
            { q: 'Why test performance in `--profile` mode on a real phone rather than Debug mode?', opts: ['Darker UI', 'Debug mode disables compiler optimization and adds checked-mode assertions—ONLY Profile/Release runs real AOT frame times!', 'Requires Xcode', 'Saves battery'], ans: 1, exp: 'Never diagnose jank in Debug mode.' },
            { q: 'What happens to users’ existing data if you change a `sqflite` table schema and increment `version: 2` WITHOUT writing `onUpgrade`?', opts: ['Auto-adds columns', 'Existing users retain the old schema and crash on `SELECT new_col`!', 'Wipes phone', 'Updates silently'], ans: 1, exp: 'Always run incremental `ALTER TABLE` statements cleanly inside `onUpgrade`.' },
            { q: 'Best practice keeping `sqflite` parameterized queries safe?', opts: ['`"... = \'$x\'"`', '`db.query("notes", where: "id = ?", whereArgs: [id])`!', '`dynamic` map', 'No indexes'], ans: 1, exp: 'Positional `?` arguments bind inputs safely.' }
          ]
        },
        {
          id: 'fl-permissions-channels-release',
          title: 'Permissions, Camera, Notifications, Platform Channels & Release',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Runtime permissions & permanentlyDenied Settings prompt', 'Camera, Push Notifications (FCM/APNs) & Maps', 'MethodChannel native Kotlin/Swift interop', 'Signing, obfuscation & Play Store / App Store release'],
          shortSummary: 'Handle runtime camera/location permissions gracefully, wire `MethodChannel` bridges to Swift/Kotlin, and configure signed App Bundles & App Store release builds.',
          whyImportant: 'Shipping apps missing iOS `Info.plist` usage descriptions crash immediately on permission dialog open—and App Store/Play Store reject unsigned or un-obfuscated secrets!',
          realWorldUse: 'Camera uploads, push notifications, biometric native APIs, and store deployments.',
          explanation: [
            'Always explain WHY before requesting permissions, handle `PermissionStatus.permanentlyDenied` cleanly by offering `openAppSettings()`, and register usage strings in `Info.plist` + `AndroidManifest.xml`.',
            'For custom native SDKs not covered by plugins, invoke `MethodChannel("com.app/native")` with `try / on PlatformException`, and compile signed releases with `flutter build appbundle --obfuscate --split-debug-info=build/symbols`.'
          ],
          howItWorks: '`MethodChannel` serializes lightweight message envelopes asynchronously across Dart and Swift/Kotlin without blocking UI threads.',
          syntax: `flutter build appbundle --obfuscate --split-debug-info=build/symbols`,
          keyRules: ['Handle `permanentlyDenied` gracefully by guiding users cleanly to OS App Settings.', 'Upload ProGuard/dSYM/Dart `--split-debug-info` symbols cleanly for readable Crashlytics stack traces.'],
          commonMistakes: ['Calling camera/microphone APIs without adding `NSCameraUsageDescription` to `ios/Runner/Info.plist` immediately crashes iOS apps!', 'Committing Android `upload-keystore.jks` / `key.properties` passwords into Git!'],
          terminology: [
            { term: 'MethodChannel', definition: 'Named asynchronous bidirectional Flutter bridge calling Swift/Kotlin native APIs safely.' },
            { term: 'App Bundle (.aab)', definition: 'Google Play dynamic delivery format serving optimized device-specific APKs.' }
          ],
          code: `String handlePermStatus(String status) {\n  if (status == 'granted') return 'OPEN_CAMERA';\n  if (status == 'permanentlyDenied') return 'PROMPT_APP_SETTINGS';\n  return 'SHOW_RATIONALE';\n}\nvoid main() {\n  print(handlePermStatus('granted'));\n  print(handlePermStatus('permanentlyDenied'));\n}`,
          expectedOutput: 'OPEN_CAMERA\nPROMPT_APP_SETTINGS',
          lineByLine: [
            { line: "status == 'permanentlyDenied'", explanation: 'Stops endlessly re-calling dead permission popups and prompts Settings.' }
          ],
          exercise: {
            title: 'Store Release Readiness Gate',
            question: 'Write `String checkRelease(bool hasSigningKey, bool hasPlistDesc, bool strippedDebug)` returning `"READY_TO_UPLOAD"` only if all 3 are `true`, else `"BLOCKED"`.',
            requirements: ['Verify signing config, iOS `Info.plist` descriptions, and release symbol mode'],
            starterCode: `String checkRelease(bool hasSigningKey, bool hasPlistDesc, bool strippedDebug) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${checkRelease(true, false, true)} \${checkRelease(true, true, true)}');\n}`,
            hint: 'Return `(hasSigningKey && hasPlistDesc && strippedDebug) ? "READY_TO_UPLOAD" : "BLOCKED"`.',
            testCases: [{ input: '', expectedOutput: 'BLOCKED READY_TO_UPLOAD' }],
            solutionCode: `String checkRelease(bool hasSigningKey, bool hasPlistDesc, bool strippedDebug) {\n  return (hasSigningKey && hasPlistDesc && strippedDebug) ? 'READY_TO_UPLOAD' : 'BLOCKED';\n}\nvoid main() {\n  print('\${checkRelease(true, false, true)} \${checkRelease(true, true, true)}');\n}`,
            solutionExplanation: 'Prevents common App Store rejections and store crashes before build upload.'
          },
          mcqs: [
            { q: 'What happens immediately on iOS when triggering camera picker if `NSCameraUsageDescription` is missing from `Info.plist`?', opts: ['Shows blank', 'iOS OS kills the app instantly with a crash!', 'Prompts English default', 'Disabled only'], ans: 1, exp: 'Every sensitive iOS permission requires explicit Info.plist rationale strings.' },
            { q: 'How should UI behave when OS permission returns `permanentlyDenied`?', opts: ['Call `.request()` in a loop', 'Show a clear UI dialog with a button calling `openAppSettings()`!', 'Uninstall app', 'Crash'], ans: 1, exp: 'Android & iOS silence further `.request()` dialogs after permanent denial.' },
            { q: 'Why keep `--split-debug-info` symbols saved per release tag when using `--obfuscate`?', opts: ['Faster app', 'Allows Crashlytics/Sentry to symbolicate obfuscated crash traces back into exact Dart lines!', 'Reduces APK colors', 'Required by Dartpad'], ans: 1, exp: 'Otherwise production crash logs contain unreadable obfuscated frames.' },
            { q: 'When invoking a Kotlin/Swift feature via `MethodChannel`, what exception class should Dart catch safely?', opts: ['`FormatException`', '`PlatformException` (returned cleanly when native Swift/Kotlin rejects `result.error(...)`)!', '`RangeError`', '`StateError`'], ans: 1, exp: 'Always catch `PlatformException` around native channel calls.' },
            { q: 'Why ship Google Play `.aab` bundles rather than giant universal `.apk`s?', opts: ['Skips signing', 'Play Store strips unused ABI/density assets per user phone—shrinking download size substantially!', 'Skips permissions', 'Works on iOS'], ans: 1, exp: 'Required format for Google Play releases.' }
          ]
        },
        {
          id: 'fl-streams-isolates-devtools',
          title: 'Streams, StreamBuilder, Isolates & Flutter DevTools Profiling',
          chapterTitle: 'Chapter 4: APIs, Storage & Native',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Single-subscription vs broadcast Stream', 'StreamBuilder & canceling StreamSubscriptions', 'Isolate.run() for heavy JSON/crypto parsing', 'DevTools Rebuild Tracker & Memory Leaks'],
          shortSummary: 'Consume live WebSocket/sensor updates cleanly via `StreamBuilder`, offload CPU-heavy work via `Isolate.run()`, and catch widget leaks with Flutter DevTools.',
          whyImportant: 'Decoding a 10MB API response on the main UI isolate freezes 120Hz animations—and leaving a `StreamSubscription` un-canceled leaks screens forever!',
          realWorldUse: 'Real-time tickers, Bluetooth telemetry, large JSON import pipelines, and leak hunting.',
          explanation: [
            'Always store `.listen(...)` inside a `StreamSubscription` and cancel it cleanly inside `dispose()`, or bind cached streams via `StreamBuilder(stream: _stream, ...)`!',
            'Wrap CPU-intensive loops, image resizes, or multi-MB `jsonDecode` calls cleanly inside `await Isolate.run(() => decodeLarge(raw))` so the UI isolate stays under `8.3ms` per frame.'
          ],
          howItWorks: 'Dart Isolates run completely isolated memory heaps communicating via message passing—eliminating shared-memory locks while keeping UI frames unblocked.',
          syntax: `final parsed = await Isolate.run(() => jsonDecode(hugeJsonString));`,
          keyRules: ['Cancel every manual `StreamSubscription` cleanly inside `State.dispose()`.', 'Move heavy CPU/JSON parsing onto `Isolate.run()` instead of running it inside `build()` or `initState()`.'],
          commonMistakes: ['Attempting to listen twice on a single-subscription Stream throws `Bad state: Stream has already been listened to` (use `.asBroadcastStream()` when sharing!).', 'Passing un-sendable Flutter `BuildContext` objects into `Isolate.run()`.'],
          terminology: [
            { term: 'Isolate.run()', definition: 'Dart 2.19+ concise helper spawning a short-lived worker isolate and returning computed results asynchronously.' },
            { term: 'Broadcast Stream', definition: 'Stream allowing multiple independent UI listeners cleanly without throwing already-listened errors.' }
          ],
          code: `Future<void> main() async {\n  final events = Stream<int>.fromIterable([10, 20, 30]);\n  final total = await events.fold<int>(0, (s, n) => s + n);\n  print('Stream sum: $total');\n}`,
          expectedOutput: 'Stream sum: 60',
          lineByLine: [
            { line: 'Stream<int>.fromIterable([10, 20, 30])', explanation: 'Emits ordered integer events asynchronously.' },
            { line: 'await events.fold<int>(...)', explanation: 'Consumes stream safely to completion.' }
          ],
          exercise: {
            title: 'Isolate & Stream Rule Checker',
            question: 'Return `"ISOLATE_RUN"` for `"heavyJson"`, `"DISPOSE_CANCEL"` for `"streamLeak"`, else `"BROADCAST"` in Dart.',
            requirements: ['Map Dart concurrency scenarios cleanly to exact primitives'],
            starterCode: `String dartConcurrencyPick(String task) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${dartConcurrencyPick("heavyJson")}|\${dartConcurrencyPick("streamLeak")}');\n}`,
            hint: 'Return `task == "heavyJson" ? "ISOLATE_RUN" : (task == "streamLeak" ? "DISPOSE_CANCEL" : "BROADCAST")`.',
            testCases: [{ input: '', expectedOutput: 'ISOLATE_RUN|DISPOSE_CANCEL' }],
            solutionCode: `String dartConcurrencyPick(String task) {\n  if (task == 'heavyJson') return 'ISOLATE_RUN';\n  if (task == 'streamLeak') return 'DISPOSE_CANCEL';\n  return 'BROADCAST';\n}\nvoid main() {\n  print('\${dartConcurrencyPick("heavyJson")}|\${dartConcurrencyPick("streamLeak")}');\n}`,
            solutionExplanation: 'Routes heavy compute to isolates and prevents un-canceled stream leaks.'
          },
          mcqs: [
            { q: 'Why does `Isolate.run(() => parseHugeCatalog(raw))` stop UI animation stutter when decoding 8MB JSON?', opts: ['Compresses HTTP', 'Executes CPU work on a separate OS thread/heap isolate, freeing the UI isolate to draw 60/120fps smoothly!', 'Skips Dart types', 'Disables GC'], ans: 1, exp: 'UI isolate remains solely responsible for crisp rendering frames.' },
            { q: 'Error thrown if TWO different `StreamBuilder` widgets listen to the same default single-subscription `Stream`?', opts: ['Silent zero', '`Bad state: Stream has already been listened to`—use `.asBroadcastStream()` cleanly!', 'Works on iOS', 'Drops events'], ans: 1, exp: 'Broadcast streams multiplex events safely across multiple subscribers.' },
            { q: 'What MUST you NEVER pass across an `Isolate.run()` boundary?', opts: ['`String`', 'Active UI handles like `BuildContext`, `Widgets`, or open sockets!', '`List<int>`', 'Immutable DTOs'], ans: 1, exp: 'Only send serializable primitives/messages into worker isolates.' },
            { q: 'How cleanly cancel a `StreamController` subscription created in `initState()`?', opts: ['Set variable to `null`', 'Save `StreamSubscription sub = stream.listen(...)` and call `sub.cancel()` inside `dispose()`!', 'Only ignore it', 'Use `GlobalKey`'], ans: 1, exp: 'Frees native timers and listener closures cleanly.' },
            { q: 'Tool inside Flutter DevTools highlighting which widgets rebuild unnecessarily on every frame tick?', opts: ['Pubspec Editor', '**Track Widget Rebuilds** (Performance / Inspector overlay)!', 'Xcode Assets', 'AndroidManifest'], ans: 1, exp: 'Helps pinpoint missing `const` or overly broad listeners immediately.' }
          ]
        }
      ]
    },
    {
      id: 'fl-m5-projects-interview',
      title: 'Module 5: Projects & Senior Flutter Interview Prep',
      description: 'Master senior Flutter/Dart interview scenarios plus Beginner, Intermediate, and Capstone real-world Flutter projects.',
      topics: [
        {
          id: 'fl-interview-prep',
          title: 'Top Flutter Interview Questions (Trees, Keys, Lifecycle, Async, Jank)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Widget vs Element vs RenderObject', 'Why GlobalKey vs ValueKey', 'Eliminating shader/build jank', 'InheritedWidget / Provider / Riverpod / BLoC'],
          shortSummary: 'Synthesize complete senior Flutter mastery cleanly across Widget/Element/RenderObject trees, key reconciliation, lifecycle context timing, and state management trade-offs.',
          whyImportant: 'Mobile interviews test practical Flutter internals—knowing why keys preserve state, why `const` short-circuits rebuilds, and why `build()` must stay pure separates strong Flutter engineers.',
          realWorldUse: 'Senior Flutter/Mobile technical interviews and production app architecture reviews.',
          explanation: [
            'Contrast the Three Trees cleanly (`Widget` = immutable config, `Element` = tree node holding `State` & `BuildContext`, `RenderObject` = layout/paint geometry), explain `ValueKey` list shuffling vs `GlobalKey` cost, and guard async `context.mounted`.',
            'Diagnose jank cleanly in `--profile` mode DevTools: move `const` boundaries lower, isolate rapid animations in `RepaintBoundary`, and keep heavy JSON decoding in `Isolate.run()`.'
          ],
          howItWorks: 'Clean state isolation, narrow `Consumer`/`BlocBuilder` scopes, and key stability keep frame times comfortably under 8ms/16ms budgets.',
          syntax: `// Interview Golden Rule: Widget (immutable) -> Element (State/Context) -> RenderObject (Layout/Paint)`,
          keyRules: ['Reserve `GlobalKey` strictly for `FormState` or cross-tree reparenting; use `ValueKey` on lists.', 'Profile UI frame times ONLY in `--profile` or `--release` modes on real devices.'],
          commonMistakes: ['Explaining `Widget` as mutable DOM nodes rather than disposable immutable descriptions.', 'Rebuilding full `Scaffold` trees on timer ticks instead of isolating a leaf counter/animation widget.'],
          terminology: [
            { term: 'RepaintBoundary', definition: 'Widget creating a separate GPU display-list layer so rapid spinner/progress ticks do not repaint calm siblings.' },
            { term: 'ValueKey', definition: 'Cheap local key comparing element values within a parent children list during reorder/delete.' }
          ],
          code: `String answerKeyQuestion(String scenario) {\n  if (scenario == 'reorderList') return 'ValueKey(item.id)';\n  if (scenario == 'validateForm') return 'GlobalKey<FormState>';\n  return 'const Widget + narrow Builder';\n}\nvoid main() {\n  print(answerKeyQuestion('reorderList'));\n  print(answerKeyQuestion('validateForm'));\n}`,
          expectedOutput: 'ValueKey(item.id)\nGlobalKey<FormState>',
          lineByLine: [
            { line: "'ValueKey(item.id)'", explanation: 'Preserves Element/State identities cheaply across list reorders.' }
          ],
          exercise: {
            title: 'Flutter Performance Diagnosis Selector',
            question: 'Write `String fixFlutterBug(String bug)` returning `"moveFutureToInit"` for `"buildRefetch"`, `"valueKey"` for `"swappedCheckboxes"`, and `"checkMounted"` for `"disposedSetState"`.',
            requirements: ['Map each real-world Flutter bug to its exact idiomatic fix'],
            starterCode: `String fixFlutterBug(String bug) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${fixFlutterBug("buildRefetch")}|\${fixFlutterBug("swappedCheckboxes")}|\${fixFlutterBug("disposedSetState")}');\n}`,
            hint: 'Match `"buildRefetch"`, `"swappedCheckboxes"`, `"disposedSetState"`.',
            testCases: [{ input: '', expectedOutput: 'moveFutureToInit|valueKey|checkMounted' }],
            solutionCode: `String fixFlutterBug(String bug) {\n  if (bug == 'buildRefetch') return 'moveFutureToInit';\n  if (bug == 'swappedCheckboxes') return 'valueKey';\n  if (bug == 'disposedSetState') return 'checkMounted';\n  return 'profileInDevTools';\n}\nvoid main() {\n  print('\${fixFlutterBug("buildRefetch")}|\${fixFlutterBug("swappedCheckboxes")}|\${fixFlutterBug("disposedSetState")}');\n}`,
            solutionExplanation: 'Directly resolves the 3 most frequent Flutter production & interview bugs.'
          },
          mcqs: [
            { q: 'Why do checkboxes visually swap onto the wrong task items when deleting item #0 from a `ListView.builder` without keys?', opts: ['Random bug', 'Flutter matches Elements by index/runtimeType (`0` -> `0`) unless given `ValueKey(task.id)`!', 'Missing `const`', 'Wrong Scaffold'], ans: 1, exp: 'Adding `ValueKey(task.id)` binds `State` to item identity, not list index.' },
            { q: 'Why avoid attaching `GlobalKey` to every item inside a 500-row list?', opts: ['No effect', '`GlobalKey` maintains global hash registrations and prevents lightweight disposal/recreation!', 'Breaks Material 3', 'Android only'], ans: 1, exp: 'Use `ValueKey`/`ObjectKey` for lists; save `GlobalKey` for `FormState`.' },
            { q: 'Single fastest fix if a progress ticker in `AppBar` causes an entire complex screen to repaint every frame?', opts: ['Remove MaterialApp', 'Wrap the ticker inside `RepaintBoundary` and isolate its state into a tiny leaf `StatefulWidget`!', 'Use `GlobalKey`', 'Add `async`'], ans: 1, exp: 'Keeps repaint dirty regions tiny.' },
            { q: 'Why can `BuildContext` NEVER be safely used synchronously inside `initState()` for `Theme.of(context)`?', opts: ['Syntax restriction', 'Element dependency registrations aren’t active until `didChangeDependencies()` / `build()`!', 'Theme is async', 'Dark mode only'], ans: 1, exp: 'Read `Theme.of(context)` cleanly inside `didChangeDependencies()` or `build()`.' },
            { q: 'Which build mode (`debug`, `profile`, `release`) should ALWAYS verify scrolling smoothness?', opts: ['`debug`', '`profile` (on a real device)!', 'Emulated debug only', 'All identical'], ans: 1, exp: 'Profile runs true AOT compilation with DevTools timeline hooks.' }
          ]
        },
        {
          id: 'fl-project-beginner',
          title: 'Project 1 (Beginner): Material 3 Expense Ledger Screen',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-wallet',
          subtopics: ['Stateless/Stateful card architecture', 'Filtering categories & totals', 'ListView.builder rows', 'Zero overflow Row layout'],
          shortSummary: 'Build Project 1: an interactive Material 3 Expense Ledger combining category filters, computed totals, and overflow-safe Row cards cleanly on Mobile Screen.',
          whyImportant: 'Unifies Modules 1–2 (`StatefulWidget`, `Row`/`Expanded`, `ListView.builder`, derived totals) into one clean real mobile app screen.',
          realWorldUse: 'Personal finance apps, receipt trackers, and budget screens.',
          explanation: ['Store expense items immutably inside State, derive the sum dynamically via `.fold(0, ...)`, and render responsive rows cleanly.'],
          howItWorks: 'Single source list drives both the summary card header and the virtualized list rows atomically.',
          syntax: `final total = items.fold<int>(0, (sum, e) => sum + e.amount);`,
          keyRules: ['Derive total cleanly instead of tracking a redundant counter.', 'Wrap long expense titles inside `Expanded`.'],
          commonMistakes: ['Forgetting `setState()` when inserting an item or changing active category filter.'],
          terminology: [{ term: 'fold()', definition: 'Dart Iterable reducer accumulating initial seed + item steps cleanly into totals.' }],
          code: 'int sumCategory(List<int> amounts) => amounts.fold(0, (a, b) => a + b);\nvoid main() {\n  print(\'Ledger Total: \\$${sumCategory([12, 45, 18])}\');\n}',
          expectedOutput: 'Ledger Total: $75',
          lineByLine: [{ line: 'amounts.fold(0, (a, b) => a + b)', explanation: 'Accumulates ledger expense items reliably.' }],
          exercise: {
            title: 'Expense Filter Sum',
            question: 'Return `sum` of `[20, 35, 15]` plus `5` fee -> `75` in Dart.',
            requirements: ['Use `.fold` cleanly cleanly'],
            starterCode: `void main() {\n  final items = [20, 35, 15];\n  // TODO: print total + 5\n}`,
            hint: 'Use `print(items.fold<int>(5, (a, b) => a + b));`.',
            testCases: [{ input: '', expectedOutput: '75' }],
            solutionCode: `void main() {\n  final items = [20, 35, 15];\n  print(items.fold<int>(5, (a, b) => a + b));\n}`,
            solutionExplanation: 'Computes clean derived aggregate without mutable side totals.'
          },
          mcqs: [
            { q: 'Why derive ledger total with `.fold()` instead of maintaining a separate `double total` field?', opts: ['Shorter UI', 'Deleting/editing an entry never drifts `total` out of sync with `items`!', 'Faster compile', 'Required by SQLite'], ans: 1, exp: 'Zero state synchronization bugs.' },
            { q: 'Which layout widget inside each expense tile stops long merchant names from overflowing horizontally?', opts: ['`Spacer`', '`Expanded(child: Text(merchant, overflow: TextOverflow.ellipsis))`!', '`Stack`', '`SizedBox`'], ans: 1, exp: 'Allocates exact safe space alongside price.' },
            { q: 'Why pass `ValueKey(expense.id)` onto rows supporting swipe-to-delete?', opts: ['Darker color', 'Prevents remaining animation states from snapping onto wrong items!', 'Skips validation', 'Bigger icon'], ans: 1, exp: 'Preserves per-row key identity.' },
            { q: 'Best Flutter button for primary "+ Add Expense" overlay on a Ledger screen?', opts: ['`TextButton`', '`FloatingActionButton.extended`!', '`Icon`', '`Drawer`'], ans: 1, exp: 'Standard Material primary action slot.' },
            { q: 'Where should `CurrencyFormatter` formatting logic live?', opts: ['Inside `main()`', 'Pure reusable utility or extension (`int get asUsd`) tested outside widgets!', 'In `pubspec.yaml`', 'Inside `dispose()`'], ans: 1, exp: 'Keeps widget build trees concise and testable.' }
          ]
        },
        {
          id: 'fl-project-intermediate',
          title: 'Project 2 (Intermediate): Multi-Tab Habit Tracker with BLoC/Cubit',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-bloc',
          subtopics: ['IndexedStack NavigationBar shell', 'Immutable HabitCubit state', 'Form dialog adding validated habits', 'BlocListener feedback SnackBar'],
          shortSummary: 'Build Project 2: a multi-tab Habit & Rep Tracker powered by `Cubit` immutable state, validated `AlertDialog` creation, and `IndexedStack` tab preservation live on Mobile Screen.',
          whyImportant: 'Demonstrates clean multi-screen architecture separating business state transitions (`Cubit`) from Material UI views.',
          realWorldUse: 'Productivity trackers, study streaks, and fitness apps.',
          explanation: ['Manage `HabitState` immutably inside `HabitCubit`, show validated creation dialogs cleanly, and emit SnackBar feedback via `BlocListener`.'],
          howItWorks: 'Tabs stay warm via `IndexedStack` while Cubit emits fresh immutable habit snapshots on toggle/add.',
          syntax: `emit(HabitState(habits: [...state.habits, newHabit]));`,
          keyRules: ['Keep habit list mutations immutable so `BlocBuilder` rebuilds reliably.', 'Trigger SnackBars cleanly inside `BlocListener`.'],
          commonMistakes: ['Mutating `state.habits.add(...)` in place fails state equality checks.'],
          terminology: [{ term: 'HabitState Snapshot', definition: 'Immutable value state comparing cleanly to drive minimal widget rebuilds.' }],
          code: `class HabitCubit {\n  List<String> done = [];\n  void complete(String name) {\n    if (!done.contains(name)) done = [...done, name];\n  }\n}\nvoid main() {\n  final h = HabitCubit();\n  h.complete('Dart');\n  h.complete('Dart');\n  print('Completed count: \${h.done.length}');\n}`,
          expectedOutput: 'Completed count: 1',
          lineByLine: [{ line: 'done = [...done, name]', explanation: 'Creates fresh immutable list copy rather than mutating existing state.' }],
          exercise: {
            title: 'Idempotent Habit Completion Guard',
            question: 'Write `int toggleRep(List<String> done, String id)` adding `id` if absent or removing if present, printing final count (`["a"]`, `"b"` -> `2`).',
            requirements: ['Produce immutable copy rather than modifying caller list'],
            starterCode: `int toggleRep(List<String> done, String id) {\n  // TODO\n  return 0;\n}\nvoid main() {\n  print(toggleRep(['a'], 'b'));\n}`,
            hint: 'Return `(done.contains(id) ? done.where((x) => x != id) : [...done, id]).length`.',
            testCases: [{ input: '', expectedOutput: '2' }],
            solutionCode: `int toggleRep(List<String> done, String id) {\n  final next = done.contains(id) ? done.where((x) => x != id).toList() : [...done, id];\n  return next.length;\n}\nvoid main() {\n  print(toggleRep(['a'], 'b'));\n}`,
            solutionExplanation: 'Enforces immutable Cubit state semantics cleanly.'
          },
          mcqs: [
            { q: 'Why allocate `[...done, name]` inside `HabitCubit` instead of calling `done.add(name)`?', opts: ['Shorter word', 'New list identity passes state diff checks cleanly so `BlocBuilder` updates UI immediately!', 'Faster RAM', 'Required by Text'], ans: 1, exp: 'Never mutate previous state instances in BLoC/Cubit.' },
            { q: 'Best place to fire `"Habit Saved!"` `SnackBar` cleanly upon state emission?', opts: ['Inside `build()`', '`BlocListener`!', '`dispose()`', '`main()`'], ans: 1, exp: 'Prevents calling imperative overlay calls mid-build.' },
            { q: 'How do 2 bottom-nav tabs preserve independent scroll offsets seamlessly?', opts: ['`Navigator.pop()`', '`IndexedStack` / `StatefulShellRoute`!', '`GlobalKey<FormState>`', '`http.get`'], ans: 1, exp: 'Keeps tab Element trees mounted off-screen.' },
            { q: 'Why validate habit names inside an `AlertDialog` BEFORE calling `cubit.addHabit()`?', opts: ['Faster disk', 'Catches blank strings inline using `TextFormField.validator` before emitting state changes!', 'Avoids JSON', 'Saves CPU'], ans: 1, exp: 'Forms guard invalid domain states cleanly.' },
            { q: 'Why write unit tests directly against `HabitCubit` without UI widgets?', opts: ['No tests needed', 'Pure Dart logic runs in milliseconds verifying every state sequence cleanly!', 'Requires device', 'Skips Dart SDK'], ans: 1, exp: 'Business logic separation makes unit testing trivial.' }
          ]
        },
        {
          id: 'fl-project-capstone',
          title: 'Project 3 (Capstone): Production Offline-First E-Commerce + API Client',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-cart',
          subtopics: ['Authenticated REST + SecureStorage tokens', 'Derived Cart state + optimistic rollback', 'SQLite offline queue sync', 'Mounted-safe overlays + AppStore release readiness'],
          shortSummary: 'Combine secure token auth, REST product fetch, derived Cart pricing, SQLite offline resilience, and release verification into a Capstone Flutter application live on Mobile Screen.',
          whyImportant: 'Production mobile apps handle offline launches, 401 token refreshes, derived checkout state, and safe release signing seamlessly end-to-end.',
          realWorldUse: 'Real production consumer and SaaS Flutter apps shipped to iOS App Store and Google Play.',
          explanation: ['Combine clean layered architecture: UI Widgets -> Cubit/Controller -> Repository -> REST API + SQLite cache + SecureStorage tokens.'],
          howItWorks: 'Stale local SQLite cache renders immediately on boot while fresh REST responses update state cleanly if mounted and valid.',
          syntax: `// Repository: Local SQLite Cache -> Remote API Sync -> Typed State Emission`,
          keyRules: ['Keep tokens in `flutter_secure_storage`, structured records in SQLite, and derived totals on controllers.', 'Guard every async UI edge with `mounted` checks, HTTP timeouts, and clear retry actions.'],
          commonMistakes: ['Dropping offline mutations or crashing unmounted pages after checkout network latency.'],
          terminology: [{ term: 'Offline-First Repository', definition: 'Layer returning local SQLite rows immediately while reconciling remote API updates smoothly.' }],
          code: `String runCheckout(bool hasToken, int itemsCount, bool online) {\n  if (!hasToken) return '401_LOGIN';\n  if (itemsCount <= 0) return 'EMPTY_CART';\n  return online ? '200_ORDER_PLACED' : 'QUEUED_OFFLINE';\n}\nvoid main() {\n  print(runCheckout(true, 2, true));\n  print(runCheckout(true, 2, false));\n}`,
          expectedOutput: '200_ORDER_PLACED\nQUEUED_OFFLINE',
          lineByLine: [{ line: "online ? '200_ORDER_PLACED' : 'QUEUED_OFFLINE'", explanation: 'Handles both live API orders and resilient SQLite offline queuing cleanly.' }],
          exercise: {
            title: 'End-to-End Checkout Dispatcher',
            question: 'Write `String processOrder(bool authed, int totalCents, bool isMounted)` returning `"UNAUTH"` if `!authed`, `"EMPTY"` if `totalCents <= 0`, `"SKIP_UI"` if `!isMounted`, else `"PAID:" + totalCents`.',
            requirements: ['Enforce auth, positive total, and mounted guard cleanly'],
            starterCode: `String processOrder(bool authed, int totalCents, bool isMounted) {\n  // TODO\n  return '';\n}\nvoid main() {\n  print('\${processOrder(true, 0, true)} \${processOrder(true, 4900, true)}');\n}`,
            hint: 'Return `"UNAUTH"` -> `"EMPTY"` -> `"SKIP_UI"` -> `"PAID:$totalCents"`.',
            testCases: [{ input: '', expectedOutput: 'EMPTY PAID:4900' }],
            solutionCode: `String processOrder(bool authed, int totalCents, bool isMounted) {\n  if (!authed) return 'UNAUTH';\n  if (totalCents <= 0) return 'EMPTY';\n  if (!isMounted) return 'SKIP_UI';\n  return 'PAID:$totalCents';\n}\nvoid main() {\n  print('\${processOrder(true, 0, true)} \${processOrder(true, 4900, true)}');\n}`,
            solutionExplanation: 'Models complete production Flutter checkout safeguards.'
          },
          mcqs: [
            { q: 'Which architectural order safely routes a token from login to future API requests in production Flutter?', opts: ['Store in static Map', 'Receive JWT from HTTPS login -> persist in `flutter_secure_storage` -> attach in Dio/HTTP interceptor!', 'Write to `TextField`', 'Save in `SharedPreferences`'], ans: 1, exp: 'Encrypted Keychain/Keystore keeps tokens protected.' },
            { q: 'Why show cached SQLite items immediately on launch before the remote HTTP request resolves?', opts: ['Uses less CSS', 'Users see instant interactive content in <100ms even on slow cellular subways!', 'Skips SSL', 'Avoids `StatefulWidget`'], ans: 1, exp: 'Instant perceived speed and real offline support.' },
            { q: 'What safeguards double-taps on a Pay Now button during slow API checkout latency?', opts: ['Faster Wi-Fi', 'Disable button (`onPressed: loading ? null : submit`) / `droppable()` BLoC transformer!', 'Add `ListView`', 'Remove validator'], ans: 1, exp: 'Eliminates duplicate charge orders.' },
            { q: 'Why run `flutter build appbundle --obfuscate --split-debug-info=symbols` for Play Store launch?', opts: ['Turns on Dark Mode', 'Builds optimized split `.aab`, protects Dart names, and retains symbol maps for crash diagnostics!', 'Disables Impeller', 'Adds debug banner'], ans: 1, exp: 'Standard Play Store production pipeline.' },
            { q: 'How verify your entire Cart + API + Navigation flow safely on CI without needing physical iPhones?', opts: ['Manual taps only', 'Fast mocked-repository `testWidgets` suites + unit tests covering Cubits and Repositories!', 'Run `flutter clean`', 'Print logs'], ans: 1, exp: 'Fast deterministic CI suites prevent regressions.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'fl-proj-expense',
      title: 'Material 3 Expense Tracker & Derived Balance Card',
      difficulty: 'Beginner',
      overview: 'Build an interactive Material 3 Expense Ledger deriving totals dynamically from immutable State entries with overflow-safe Row cards.',
      objectives: ['Manage state immutably with `setState()`', 'Prevent horizontal overflow with `Expanded` + `TextOverflow.ellipsis`'],
      requiredConcepts: ['StatefulWidget', 'ListView.builder', 'Expanded', 'EdgeInsets'],
      steps: ['Create `Expense` immutable class.', 'Render category filter chips + summary card.', 'Derive total cleanly via `.fold()`.'],
      sourceCode: 'int calcTotal(List<int> items) => items.fold(0, (s, x) => s + x);\nvoid main() {\n  print(\'Expense Total: \\$${calcTotal([45, 89, 16])}\');\n}',
      expectedResult: 'Expense Total: $150',
      explanation: 'Single-source derived totals ensure ledger accuracy.',
      extensions: ['Persist records to local `sqflite`.', 'Add dark mode `ThemeData` support.'],
      languageLabel: 'Dart'
    },
    {
      id: 'fl-proj-habit-bloc',
      title: 'Multi-Tab Habit Tracker with Cubit & Validated Dialogs',
      difficulty: 'Intermediate',
      overview: 'Build a two-tab Habit Tracker combining `IndexedStack` scroll preservation, `HabitCubit` immutable emissions, and validated form modal creation.',
      objectives: ['Emit immutable `HabitState` snapshots', 'Keep tabs alive with `IndexedStack`', 'Isolate toasts in `BlocListener`'],
      requiredConcepts: ['Cubit', 'BlocListener', 'IndexedStack', 'GlobalKey<FormState>'],
      steps: ['Model `HabitCubit` emitting immutable list updates.', 'Guard modal additions via `TextFormField.validator`.', 'Wire `BlocListener` SnackBars cleanly.'],
      sourceCode: `List<String> addHabit(List<String> cur, String title) => title.trim().isEmpty ? cur : [...cur, title.trim()];\nvoid main() {\n  print(addHabit(['Dart'], 'Flutter').length);\n}`,
      expectedResult: '2',
      explanation: 'Clean unidirectional architecture tested independently from UI.',
      extensions: ['Add daily streak counter badges.', 'Cover Cubit transitions with unit tests.'],
      languageLabel: 'Dart'
    },
    {
      id: 'fl-proj-offline-pos',
      title: 'Offline-First E-Commerce Storefront + Secure Checkout',
      difficulty: 'Advanced',
      overview: 'Architect a production storefront using cached SQLite reads, REST product sync, `flutter_secure_storage` tokens, and double-tap-safe checkout.',
      objectives: ['Protect tokens in OS Keychain/Keystore', 'Handle 401/offline retries safely', 'Prepare signed obfuscated release artifacts'],
      requiredConcepts: ['REST APIs', 'SQLite', 'SecureStorage', 'Context.mounted', 'Release Signing'],
      steps: ['Read SQLite cache immediately -> refresh via REST.', 'Guard async checkout with `mounted` checks & disabled Submit states.', 'Export obfuscated App Bundle + symbol files cleanly.'],
      sourceCode: `String shipStatus(bool authed, bool offline, int count) => !authed ? '401' : (count == 0 ? 'EMPTY' : (offline ? 'QUEUED' : 'PAID'));\nvoid main() {\n  print(shipStatus(true, false, 3));\n}`,
      expectedResult: 'PAID',
      explanation: 'Production-grade offline resilience and secure checkout lifecycle.',
      extensions: ['Add Firestore cloud order history rules.', 'Profile frame timelines in `--profile` DevTools.'],
      languageLabel: 'Dart'
    }
  ]
};
