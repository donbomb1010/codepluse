import type { Track } from '../../types/curriculum';
import { flutterAndRnTracks } from '../flutterAndRn';

const existingFlutter = flutterAndRnTracks.find((t) => t.id === 'flutter')!;

// Enrich Flutter modules with Lifecycle, Animations/Themes, and Testing/Build while preserving all interactive mobile screens
const expandedFlutter: Track = {
  ...existingFlutter,
  courseTitle: 'Complete Flutter Cross-Platform Mobile Engineering',
  badge: '15 Lessons • Live Mobile UI',
  description:
    'Master Flutter architecture (Widget/Element/RenderObject trees), StatelessWidget, StatefulWidget & lifecycle, layouts, ListView/GridView, forms, navigation, themes/animations, Provider/Riverpod/BLoC, REST APIs, Firebase/SQLite, and release optimization—with pre-built interactive Mobile Screens.',
  modules: [
    ...existingFlutter.modules,
    {
      id: 'fl-lifecycle-ui',
      title: 'Module 4: Widget Lifecycle, Themes, Animations & Local Storage',
      description: 'Master State lifecycle hooks, dark mode theming, implicit animations, and testing/release builds.',
      chapterTest: [
        {
          id: 'fl-m4-test-1',
          question: 'Which StatefulWidget State method runs exactly once when the State object is inserted into the tree?',
          options: ['build()', 'initState()', 'didUpdateWidget()', 'dispose()'],
          correctIndex: 1,
          explanation: 'initState() runs once at insertion—ideal for initializing controllers and starting streams.'
        },
        {
          id: 'fl-m4-test-2',
          question: 'Where should TextEditingController and AnimationController be disposed to avoid memory leaks?',
          options: ['build()', 'initState()', 'dispose()', 'main()'],
          correctIndex: 2,
          explanation: 'Always call controller.dispose() inside override void dispose() before super.dispose().'
        }
      ],
      lessons: [
        {
          id: 'fl-lifecycle',
          stepNumber: 13,
          title: 'Widget Lifecycle (initState, build, dispose)',
          chapterTitle: 'Chapter 13: Flutter State Lifecycle',
          subtopics: ['createState()', 'initState()', 'didChangeDependencies()', 'didUpdateWidget()', 'dispose()'],
          shortSummary: 'Initialize controllers in initState() and release listeners cleanly in dispose().',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          published: true,
          detailedExplanation: [
            'Flutter separates immutable Widget descriptors from long-lived State objects. When a StatefulWidget mounts, createState() creates the State, then initState() runs once.',
            'Never initialize network calls or controllers inside build() because build() executes on every setState and animation frame.'
          ],
          keyTakeaways: [
            'initState() calls super.initState() first; dispose() calls super.dispose() last.',
            'Always check `if (!mounted) return;` after await before calling setState().'
          ],
          realWorldUse: 'Video players, scroll/text controllers, WebSocket subscriptions.',
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-counter',
          languageLabel: 'Dart',
          runnerKind: 'flutter',
          code: `class TimerWidget extends StatefulWidget {
  @override
  State<TimerWidget> createState() => _TimerWidgetState();
}

class _TimerWidgetState extends State<TimerWidget> {
  final controller = TextEditingController();

  @override
  void initState() {
    super.initState();
  }

  @override
  void dispose() {
    controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => TextField(controller: controller);
}`,
          expectedOutput: `Lifecycle-safe StatefulWidget with initState & dispose`,
          assessments: {
            mcqs: [
              {
                id: 'fl-lc-mcq-1',
                question: 'Why should you avoid calling an HTTP fetch directly inside build()?',
                options: ['build() is async', 'build() runs repeatedly on every frame/rebuild, firing duplicate API calls', 'HTTP is banned in build()', 'Causes syntax error'],
                correctIndex: 1,
                explanation: 'build() must stay pure and fast; trigger one-time fetches in initState().'
              },
              {
                id: 'fl-lc-mcq-2',
                question: 'What guard prevents "setState() called after dispose()" after an async gap?',
                options: ['if (mounted)', 'if (context != null)', 'if (widget.key != null)', 'try/finally'],
                correctIndex: 0,
                explanation: 'Checking if (mounted) ensures the State object is still in the widget tree.'
              },
              {
                id: 'fl-lc-mcq-3',
                question: 'Which tree does Flutter reuse to preserve State across widget rebuilds?',
                options: ['DOM Tree', 'Element Tree', 'RenderBox Tree', 'Isolate Tree'],
                correctIndex: 1,
                explanation: 'The Element tree links immutable Widgets to persistent State and RenderObjects.'
              },
              {
                id: 'fl-lc-mcq-4',
                question: 'What are Keys (ValueKey, ObjectKey) used for in Flutter lists?',
                options: ['Encrypting state', 'Preserving widget state when list items reorder or are removed', 'Styling borders', 'Running isolates'],
                correctIndex: 1,
                explanation: 'Keys help Flutter match Elements to the right Widgets when item positions change.'
              },
              {
                id: 'fl-lc-mcq-5',
                question: 'Which command builds a release Android App Bundle for Google Play?',
                options: ['flutter run', 'flutter build appbundle', 'flutter doctor', 'flutter pub get'],
                correctIndex: 1,
                explanation: 'flutter build appbundle compiles AOT release artifacts for Play Store upload.'
              }
            ],
            outputPredictions: [
              {
                id: 'fl-lc-op-1',
                code: `// Order on mount: createState -> initState -> build\nprint('Mounted cleanly');`,
                expectedOutput: 'Mounted cleanly',
                explanation: 'createState runs first, followed by initState once, then build.'
              },
              {
                id: 'fl-lc-op-2',
                code: `// Calling setState() schedules build() on next frame\nprint('Scheduled rebuild');`,
                expectedOutput: 'Scheduled rebuild',
                explanation: 'setState marks the Element dirty for the next vsync frame.'
              },
              {
                id: 'fl-lc-op-3',
                code: `// Removing widget from tree triggers deactivate() -> dispose()\nprint('Disposed resources');`,
                expectedOutput: 'Disposed resources',
                explanation: 'dispose() permanently frees controllers and listeners.'
              }
            ],
            findErrors: [
              {
                id: 'fl-lc-err-1',
                buggyCode: `Future<void> load() async {\n  final data = await api.get();\n  setState(() => items = data);\n}`,
                errorDescription: 'Missing `if (!mounted) return;` check after await before setState().',
                fixedCode: `Future<void> load() async {\n  final data = await api.get();\n  if (!mounted) return;\n  setState(() => items = data);\n}`
              },
              {
                id: 'fl-lc-err-2',
                buggyCode: `@override void dispose() { super.dispose(); ctrl.dispose(); }`,
                errorDescription: 'ctrl.dispose() should run before super.dispose().',
                fixedCode: `@override void dispose() { ctrl.dispose(); super.dispose(); }`
              }
            ],
            shortAnswers: [
              {
                question: 'Explain the three trees in Flutter architecture.',
                sampleAnswer: 'Widget Tree (immutable config), Element Tree (lifecycle & state manager), and RenderObject Tree (layout, constraints, and GPU painting).'
              }
            ],
            interviewQuestions: [
              {
                question: 'Explain Flutter layout constraint rule: "Constraints go down. Sizes go up. Parent sets position."',
                answer: 'Parents pass min/max width/height BoxConstraints down to children; children pick a size within those constraints and return it up; parents position children.'
              }
            ]
          }
        },
        {
          id: 'fl-themes-animations',
          stepNumber: 14,
          title: 'Themes, Dark Mode & Implicit Animations',
          chapterTitle: 'Chapter 14: Theming & Motion',
          subtopics: ['ThemeData & ColorScheme', 'AnimatedContainer', 'Hero transitions', 'MediaQuery responsive UI'],
          shortSummary: 'Support Material 3 light/dark ThemeData and smooth 60fps AnimatedContainer transitions.',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          published: true,
          detailedExplanation: [
            'MaterialApp supports theme, darkTheme, and themeMode so apps adapt cleanly to OS dark mode.',
            'Implicit animation widgets like AnimatedContainer and AnimatedOpacity automatically interpolate property changes over a Duration without writing AnimationController boilerplate.'
          ],
          keyTakeaways: [
            'Use ColorScheme.fromSeed(seedColor: Colors.lightBlue) for cohesive Material 3 palettes.',
            'AnimatedContainer interpolates size, padding, borderRadius, and color smoothly.'
          ],
          realWorldUse: 'Design systems, onboarding transitions, expandable cards.',
          previewKind: 'mobile-flutter',
          mobileTemplate: 'flutter-counter',
          languageLabel: 'Dart',
          runnerKind: 'flutter',
          code: `AnimatedContainer(
  duration: const Duration(milliseconds: 300),
  curve: Curves.easeOut,
  padding: const EdgeInsets.all(16),
  decoration: BoxDecoration(
    color: isActive ? Colors.lightBlue.shade50 : Colors.white,
    borderRadius: BorderRadius.circular(16),
  ),
  child: const Text('Smooth Animated Card'),
);`,
          expectedOutput: `Implicit AnimatedContainer transitions smoothly`
        },
        {
          id: 'fl-sqlite-testing',
          stepNumber: 15,
          title: 'SQLite Persistence, Widget Testing & Performance',
          chapterTitle: 'Chapter 15: Offline Storage, Tests & Release',
          subtopics: ['sqflite / SharedPreferences', 'testWidgets() & WidgetTester', 'const widgets optimization', 'flutter build'],
          shortSummary: 'Persist offline records in SQLite, write widget tests with WidgetTester, and optimize rebuilds.',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          published: true,
          detailedExplanation: [
            'Offline-first mobile apps store structured records in local SQLite (sqflite/drift) and simple flags in SharedPreferences.',
            'Widget tests pump UI into a headless test harness with tester.pumpWidget(), tap buttons via tester.tap(), and assert rendered Text with expect(find.text(...), findsOneWidget).'
          ],
          keyTakeaways: [
            'Mark static leaf widgets const so Flutter skips rebuilding them.',
            'Use ListView.builder instead of Column + SingleChildScrollView for long lists.'
          ],
          realWorldUse: 'Offline-capable field apps, CI automated widget regression suites.',
          languageLabel: 'Dart',
          runnerKind: 'flutter',
          code: `testWidgets('Counter increments', (WidgetTester tester) async {
  await tester.pumpWidget(const MyApp());
  expect(find.text('1'), findsOneWidget);
  await tester.tap(find.byIcon(Icons.add));
  await tester.pump();
  expect(find.text('2'), findsOneWidget);
});`,
          expectedOutput: `00:01 +1: Counter increments (All tests passed!)`
        }
      ]
    }
  ]
};

const dartTrack: Track = {
  id: 'dart',
  name: 'Dart',
  shortName: 'Dart',
  courseTitle: 'Complete Dart 3 Language & Async Concurrency',
  tagline: 'Sound null safety, records, pattern matching, mixins, extensions, Futures, Streams, and Isolates.',
  category: 'mobile',
  badge: 'Comprehensive Track',
  description:
    'Master Dart 3 from null safety and named parameters to mixins, abstract interfaces, extension methods, generics, Futures, Streams, Isolates, JSON serialization, and unit testing.',
  highlights: ['Sound Null Safety', 'Mixins & Extensions', 'Futures, Streams & Isolates'],
  modules: [
    {
      id: 'dart-m1-core',
      title: 'Module 1: Dart 3 Core, OOP, Mixins & Concurrency',
      description: 'Null safety, mixins, extension methods, Futures, Streams, and Isolates.',
      lessons: [
        {
          id: 'dart-hello',
          stepNumber: 1,
          title: 'Sound Null Safety, Named Params & Collections',
          chapterTitle: 'Chapter 1: Dart Basics & Null Safety',
          subtopics: ['final vs const', 'Nullable T? & ??', 'required named params', 'Spread & collection-if'],
          shortSummary: 'Eliminate null crashes at compile time using sound null safety and required parameters.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          published: true,
          detailedExplanation: [
            'Dart distinguishes non-nullable types (String) from nullable types (String?) statically at compile time.',
            'Named parameters wrapped in {required this.name} make constructor calls self-documenting.'
          ],
          keyTakeaways: [
            'a ?? b returns b if a is null.',
            'const objects are canonicalized at compile time.'
          ],
          realWorldUse: 'Flutter widgets, Dart Frog backend servers, CLI tools.',
          languageLabel: 'Dart',
          runnerKind: 'flutter',
          code: `String formatUser({required String name, String? role}) {
  return '$name (\${role ?? "Member"})';
}
void main() {
  print(formatUser(name: 'Aarav'));
}`,
          expectedOutput: `Aarav (Member)`,
          assessments: {
            mcqs: [
              {
                id: 'dart-null-mcq-1',
                question: 'What is the difference between `final` and `const` in Dart?',
                options: ['No difference', 'final is set once at runtime; const is compile-time constant', 'const can be reassigned', 'final is only for ints'],
                correctIndex: 1,
                explanation: 'final bindings are assigned once at runtime (e.g. DateTime.now()), while const values must be known at compile time.'
              },
              {
                id: 'dart-null-mcq-2',
                question: 'What does `x ??= 10` do in Dart?',
                options: ['Always sets x to 10', 'Assigns 10 to x only if x is currently null', 'Checks equality', 'Throws if null'],
                correctIndex: 1,
                explanation: '??= is the null-aware assignment operator.'
              },
              {
                id: 'dart-null-mcq-3',
                question: 'What does `user?.name` evaluate to when `user` is null?',
                options: ['Throws NullError', 'null', '""', '0'],
                correctIndex: 1,
                explanation: '?. short-circuits member access and evaluates to null if the receiver is null.'
              },
              {
                id: 'dart-null-mcq-4',
                question: 'Which keyword shares reusable method behavior across unrelated Dart classes without single inheritance limits?',
                options: ['extends', 'mixin', 'static', 'typedef'],
                correctIndex: 1,
                explanation: 'Mixins (`mixin Logger { ... }` applied with `with Logger`) compose reusable behavior cleanly.'
              },
              {
                id: 'dart-null-mcq-5',
                question: 'How does Dart achieve parallel CPU execution without shared-memory data races?',
                options: ['Shared mutex threads', 'Isolates with independent memory heaps communicating via SendPort', 'Global locks', 'Coroutines only'],
                correctIndex: 1,
                explanation: 'Dart Isolates each own an isolated heap and communicate via asynchronous message passing.'
              }
            ],
            outputPredictions: [
              {
                id: 'dart-null-op-1',
                code: `String? s; print(s ?? "Guest");`,
                expectedOutput: 'Guest',
                explanation: 's is null so ?? evaluates to "Guest".'
              },
              {
                id: 'dart-null-op-2',
                code: `final xs = [1, if (false) 2, 3]; print(xs);`,
                expectedOutput: '[1, 3]',
                explanation: 'Collection-if omits 2 when condition is false.'
              },
              {
                id: 'dart-null-op-3',
                code: `extension Cap on String { String shout() => toUpperCase(); }\nprint("hi".shout());`,
                expectedOutput: 'HI',
                explanation: 'Extension methods add new helpers directly onto existing types like String.'
              }
            ],
            findErrors: [
              {
                id: 'dart-null-err-1',
                buggyCode: `String name = null;`,
                errorDescription: 'Null cannot be assigned to a non-nullable String type.',
                fixedCode: `String? name = null;`
              },
              {
                id: 'dart-null-err-2',
                buggyCode: `const now = DateTime.now();`,
                errorDescription: 'DateTime.now() is a runtime value, not a compile-time constant.',
                fixedCode: `final now = DateTime.now();`
              }
            ],
            shortAnswers: [
              {
                question: 'Contrast Future<T> and Stream<T> in Dart.',
                sampleAnswer: 'A Future<T> resolves asynchronously to a single value or error, whereas a Stream<T> emits zero, one, or many asynchronous events over time.'
              }
            ],
            interviewQuestions: [
              {
                question: 'When should you use `Isolate.run()` in Flutter/Dart?',
                answer: 'When running CPU-heavy tasks (e.g., parsing huge JSON, image compression, encryption) so the main UI Isolate stays free to render 60/120fps frames.'
              }
            ]
          }
        },
        {
          id: 'dart-mixins-streams',
          stepNumber: 2,
          title: 'Mixins, Extensions, Futures & Streams',
          chapterTitle: 'Chapter 2: OOP Composition & Reactive Streams',
          subtopics: ['mixin & with', 'extension methods', 'async* & yield Streams', 'Isolate.run'],
          shortSummary: 'Compose behavior with mixins/extensions and emit asynchronous sequences via Streams.',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          published: true,
          detailedExplanation: [
            'Mixins let classes reuse methods via `with`, and extension methods add clean utilities onto SDK classes like String or DateTime.',
            'async* functions yield values into a Stream<T> consumed with await for or StreamBuilder in Flutter.'
          ],
          keyTakeaways: [
            'Use `with MixinName` for horizontal code reuse.',
            'async* + yield produces reactive Streams; async + return produces Futures.'
          ],
          realWorldUse: 'Real-time Firebase snapshots, WebSocket feeds, BLoC streams.',
          languageLabel: 'Dart',
          runnerKind: 'flutter',
          code: `mixin Timestamped {
  String tag(String msg) => '[LOG] $msg';
}
class Logger with Timestamped {}

void main() {
  print(Logger().tag('Stream active'));
}`,
          expectedOutput: `[LOG] Stream active`
        }
      ]
    }
  ]
};

export const dartAndFlutterTracks: Track[] = [expandedFlutter, dartTrack];
