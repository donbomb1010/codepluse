import type { Track } from '../types/curriculum';

export const flutterAndRnTracks: Track[] = [
  {
    id: 'flutter',
    name: 'Flutter & Dart',
    shortName: 'Flutter',
    tagline:
      'Complete Flutter & Dart: Null Safety, Stateless, Stateful, Layouts, Forms, Navigation, BLoC, and REST APIs with live Mobile UI screens.',
    category: 'mobile',
    badge: '12 Lessons • Live UI',
    description:
      'Master Flutter from Dart basics through StatelessWidget, StatefulWidget, Row/Column layouts, ListView.builder, TextFormField validation, NavigationBar, BLoC/Cubit state management, REST API integration, and a production Cart app—rendered live on interactive Mobile UI screens.',
    highlights: ['Stateless & Stateful', 'BLoC & REST API', 'Pre-Built Live Screens'],
    modules: [
      {
        id: 'fl-dart-core',
        title: 'Module 1: Dart Language Fundamentals',
        description: 'Null safety, collections, classes, mixins, and async Futures in Dart.',
        lessons: [
          {
            id: 'fl-dart-hello',
            stepNumber: 1,
            title: 'Dart Hello World & Sound Null Safety',
            shortSummary: 'Write null-safe Dart variables with final, const, and String?.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Dart powers Flutter apps by compiling ahead-of-time to native ARM machine code.',
              'With sound null safety, String cannot hold null unless explicitly marked String?, and ?? provides a clean fallback.'
            ],
            keyTakeaways: [
              'final assigns once at runtime; const is compile-time constant.',
              'Use $var or ${expr} for string interpolation.'
            ],
            realWorldUse: 'Every Flutter widget constructor and domain model.',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `void main() {
  const app = 'CodePulse';
  String? nickname;
  final user = nickname ?? 'Developer';
  print('Hello $user from $app!');
}`,
            expectedOutput: `Hello Developer from CodePulse!`
          },
          {
            id: 'fl-dart-collections',
            stepNumber: 2,
            title: 'Dart Lists, Maps & Collection-if',
            shortSummary: 'Build reactive lists and maps using Dart spread (...) and collection-if.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Dart supports inline if and for inside list literals—a signature idiom used directly inside Flutter Column and ListView children lists.'
            ],
            keyTakeaways: [
              '[if (isPro) "Badge"] conditionally includes items.',
              'Map<String, int> maps keys to typed values.'
            ],
            realWorldUse: 'Conditional Flutter widget trees and API JSON parsing.',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `void main() {
  const isPro = true;
  final features = [
    'Home',
    if (isPro) 'Analytics',
    'Settings',
  ];
  print(features);
}`,
            expectedOutput: `[Home, Analytics, Settings]`
          },
          {
            id: 'fl-dart-async',
            stepNumber: 3,
            title: 'Classes, Named Params & Future Async',
            shortSummary: 'Model immutable Dart classes and await asynchronous Future results.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Flutter models use required named constructor parameters and Future<T> with async/await for API calls.'
            ],
            keyTakeaways: [
              'const constructors enable widget tree caching.',
              'Future<T> represents an async network or DB operation.'
            ],
            realWorldUse: 'Repository classes, REST API models, local storage.',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class User {
  final String name;
  const User({required this.name});
}

Future<void> main() async {
  final u = await Future.value(const User(name: 'Aarav'));
  print('Loaded: \${u.name}');
}`,
            expectedOutput: `Loaded: Aarav`
          }
        ]
      },
      {
        id: 'fl-widgets-ui',
        title: 'Module 2: Stateless, Stateful, Layouts, Lists & Forms (Live UI)',
        description: 'Build interactive Material UI screens rendered live on the Mobile Screen.',
        lessons: [
          {
            id: 'fl-stateless-profile',
            stepNumber: 4,
            title: 'StatelessWidget — Profile Card Screen',
            shortSummary: 'Build an immutable StatelessWidget UI that renders cleanly from constructor props.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'A StatelessWidget describes UI that depends only on its configuration props. Whenever parent props change, Flutter rebuilds the widget efficiently.',
              'Edit name or role in the code and watch the pre-built Mobile Screen update live!'
            ],
            keyTakeaways: [
              'Extend StatelessWidget and override Widget build(BuildContext context).',
              'Use const constructors wherever fields are final.'
            ],
            realWorldUse: 'Badges, profile cards, headers, reusable buttons.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-profile',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class ProfileCard extends StatelessWidget {
  final String name = 'Aarav Sharma';
  final String role = 'Senior Flutter Dev';

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Card(
        child: ListTile(
          title: Text(name),
          subtitle: Text(role),
          trailing: Icon(Icons.verified),
        ),
      ),
    );
  }
}`,
            expectedOutput: `Flutter StatelessWidget rendered on Mobile Screen`
          },
          {
            id: 'fl-stateful-counter',
            stepNumber: 5,
            title: 'StatefulWidget — Interactive Counter Screen',
            shortSummary: 'Manage mutable local widget state and trigger rebuilds with setState().',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            detailedExplanation: [
              'A StatefulWidget splits into two classes: the immutable Widget and a persistent State<T> object.',
              'Calling setState(() { count++; }) marks the widget dirty so Flutter re-runs build() with the new count. Tap + setState() directly on the Mobile Screen!'
            ],
            keyTakeaways: [
              'Mutate state inside setState(() { ... }) so the UI updates.',
              'State survives widget rebuilds across frames.'
            ],
            realWorldUse: 'Counters, toggles, tab bars, animated controls.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-counter',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class CounterScreen extends StatefulWidget {
  @override
  State<CounterScreen> createState() => _CounterScreenState();
}

class _CounterScreenState extends State<CounterScreen> {
  int count = 1;
  final String title = 'Daily Practice Reps';

  void increment() => setState(() => count++);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(title)),
      body: Center(child: Text('Count: $count')),
      floatingActionButton: FloatingActionButton(onPressed: increment),
    );
  }
}`,
            expectedOutput: `Interactive StatefulWidget active on Mobile Screen`
          },
          {
            id: 'fl-layout-wallet',
            stepNumber: 6,
            title: 'Row, Column & Cards — Wallet Dashboard',
            shortSummary: 'Compose multi-axis mobile dashboards with Column, Row, and Expanded.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Column stacks children vertically and Row arranges them horizontally. MainAxisAlignment and CrossAxisAlignment control alignment.',
              'Tap Send or Request directly on the Mobile Screen dashboard!'
            ],
            keyTakeaways: [
              'Use SizedBox(height: 12) for clean vertical spacing.',
              'Expanded fills remaining flexible space inside Row/Column.'
            ],
            realWorldUse: 'Fintech dashboards, analytics cards, stats headers.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-wallet',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class WalletDashboard extends StatelessWidget {
  final String balance = '$4,820.00';
  final String account = 'Main Business';

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Text(account),
        Text(balance),
        Row(
          children: [Text('Send'), Text('Request')],
        ),
      ],
    );
  }
}`,
            expectedOutput: `Flutter Wallet Dashboard rendered on Mobile Screen`
          },
          {
            id: 'fl-listview-tasks',
            stepNumber: 7,
            title: 'ListView.builder — Dynamic Task Feed',
            shortSummary: 'Render scrollable lists lazily with ListView.builder and itemCount.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'ListView.builder builds only the items currently visible on screen, maintaining smooth 60/120fps scrolling even with 10,000 items.'
            ],
            keyTakeaways: [
              'Always pass itemCount and itemBuilder: (context, index) => ...',
              'Use CheckboxListTile for interactive task rows.'
            ],
            realWorldUse: 'Chat feeds, notifications, todo lists, catalogs.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-list',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class TaskFeedScreen extends StatefulWidget {
  final List<String> tasks = ['Build UI', 'Connect API', 'Ship Release'];

  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      itemCount: tasks.length,
      itemBuilder: (ctx, i) => ListTile(title: Text(tasks[i])),
    );
  }
}`,
            expectedOutput: `Interactive ListView.builder rendered on Mobile Screen`
          },
          {
            id: 'fl-form-login',
            stepNumber: 8,
            title: 'TextFormField & Validation — Sign-In Screen',
            shortSummary: 'Capture user input with TextEditingController and validate on submit.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Flutter Form + GlobalKey<FormState> validates all TextFormField inputs together before calling your auth API.'
            ],
            keyTakeaways: [
              'obscureText: true masks password fields.',
              'FormState.validate() triggers all field validators.'
            ],
            realWorldUse: 'Authentication flows, onboarding forms, checkout.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-login',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class LoginScreen extends StatefulWidget {
  final String heading = 'Sign In to Workspace';

  @override
  Widget build(BuildContext context) {
    return Form(
      child: Column(
        children: [
          Text(heading),
          TextFormField(decoration: InputDecoration(labelText: 'Email')),
          ElevatedButton(onPressed: () {}, child: Text('Sign In')),
        ],
      ),
    );
  }
}`,
            expectedOutput: `Interactive Flutter Login Form rendered on Mobile Screen`
          }
        ]
      },
      {
        id: 'fl-architecture',
        title: 'Module 3: Navigation, BLoC, REST API & Production Cart',
        description: 'Multi-screen shells, BLoC/Cubit state management, HTTP REST APIs, and production cart architecture.',
        lessons: [
          {
            id: 'fl-tabs-nav',
            stepNumber: 9,
            title: 'NavigationBar — Multi-Screen Shell',
            shortSummary: 'Switch cleanly between Home, Modules, and Profile screens.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Production mobile apps use a persistent Scaffold with NavigationBar indexed by selectedIndex inside StatefulWidget.'
            ],
            keyTakeaways: [
              'IndexedStack preserves scroll position across tab switches.',
              'onDestinationSelected updates selectedIndex via setState.'
            ],
            realWorldUse: 'Every multi-tab iOS/Android Flutter app.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-tabs',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class AppShell extends StatefulWidget {
  @override
  State<AppShell> createState() => _AppShellState();
}

class _AppShellState extends State<AppShell> {
  int index = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: screens[index],
      bottomNavigationBar: NavigationBar(
        selectedIndex: index,
        onDestinationSelected: (i) => setState(() => index = i),
      ),
    );
  }
}`,
            expectedOutput: `Interactive NavigationBar Shell on Mobile Screen`
          },
          {
            id: 'fl-bloc-state',
            stepNumber: 10,
            title: 'BLoC & Cubit State Management',
            shortSummary: 'Emit immutable Loading, Success, and Counter states cleanly with Cubit/BLoC.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            detailedExplanation: [
              'BLoC (Business Logic Component) separates UI from business logic: UI dispatches Events (or calls Cubit methods) and BlocBuilder rebuilds strictly when new State objects are emitted.',
              'Test Dispatch Events (Increment, Sync API, Reset) directly on the interactive BLoC Mobile Screen!'
            ],
            keyTakeaways: [
              'emit(newState) pushes immutable state snapshots to BlocBuilder.',
              'Zero setState inside UI widgets — logic stays 100% unit-testable.'
            ],
            realWorldUse: 'Enterprise Flutter apps, fintech & e-commerce state pipelines.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-bloc',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class OrderCubit extends Cubit<int> {
  OrderCubit() : super(0);

  void addItem() => emit(state + 1);
  void reset() => emit(0);
}

// In UI: BlocBuilder<OrderCubit, int>(
//   builder: (ctx, count) => Text('Orders: $count'),
// )`,
            expectedOutput: `Interactive Flutter BLoC / Cubit screen active on Mobile`
          },
          {
            id: 'fl-rest-api',
            stepNumber: 11,
            title: 'REST API & FutureBuilder (http.get)',
            shortSummary: 'Fetch JSON from a REST API, decode models, and handle Loading/Data/Error UI.',
            difficulty: 'Advanced',
            estimatedMinutes: 6,
            detailedExplanation: [
              'Flutter apps fetch REST APIs asynchronously using package:http or Dio, decode JSON with jsonDecode(), and map records into strongly-typed Dart models.',
              'FutureBuilder inspects snapshot.connectionState and snapshot.hasError to render loading spinners, error retry buttons, or data lists. Tap Fetch API on the Mobile Screen!'
            ],
            keyTakeaways: [
              'Always check response.statusCode == 200 before decoding JSON.',
              'Handle ConnectionState.waiting, hasError, and empty states explicitly.'
            ],
            realWorldUse: 'Connecting mobile screens to Node/Go/Python/Spring REST APIs.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-rest-api',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `Future<List<String>> fetchUsers() async {
  final res = await http.get(Uri.parse('https://api.app.dev/users'));
  if (res.statusCode != 200) throw Exception('HTTP error');
  final List data = jsonDecode(res.body);
  return data.map((u) => u['name'].toString()).toList();
}

// FutureBuilder(future: fetchUsers(), builder: (ctx, snap) => ...)`,
            expectedOutput: `Interactive REST API FutureBuilder screen active on Mobile`
          },
          {
            id: 'fl-cart-prod',
            stepNumber: 12,
            title: 'Production Cart App (ChangeNotifier / Provider)',
            shortSummary: 'Compute derived totals and update item quantities in real time.',
            difficulty: 'Advanced',
            estimatedMinutes: 6,
            detailedExplanation: [
              'In production Flutter apps, ChangeNotifier controllers hold cart items and call notifyListeners() while UI derives subtotals cleanly.'
            ],
            keyTakeaways: [
              'Separate state controller logic from Widget build() trees.',
              'Derive subtotal/tax instead of storing duplicate totals.'
            ],
            realWorldUse: 'E-commerce apps, food delivery, SaaS billing.',
            previewKind: 'mobile-flutter',
            mobileTemplate: 'flutter-cart',
            languageLabel: 'Dart',
            runnerKind: 'flutter',
            code: `class CartController extends ChangeNotifier {
  final items = {'Pro Keyboard': 89, 'USB-C Hub': 45};
  int qty = 1;

  int get total => (89 * qty) + 45;
  void add() {
    qty++;
    notifyListeners();
  }
}`,
            expectedOutput: `Interactive Production Flutter Cart on Mobile Screen`
          }
        ]
      }
    ]
  },
  {
    id: 'react-native',
    name: 'React Native',
    shortName: 'React Native',
    tagline:
      'Build native iOS & Android apps with View, StyleSheet, useState, FlatList, REST APIs, and live mobile UI screens.',
    category: 'mobile',
    badge: '7 Lessons • Live UI',
    description:
      'Complete React Native track from View & Text Hello World through Flexbox StyleSheet, useState interactive controls, FlatList feeds, TextInput forms, REST API fetching, and production cart screens rendered live on Mobile.',
    highlights: ['View, Text & StyleSheet', 'FlatList & REST API', 'Pre-Built Live Screens'],
    modules: [
      {
        id: 'rn-core',
        title: 'Module 1: Core Components & Interactive State',
        description: 'View, Text, StyleSheet Flexbox, and useState controls.',
        lessons: [
          {
            id: 'rn-hello',
            stepNumber: 1,
            title: 'Hello React Native (View & Text)',
            shortSummary: 'Render native mobile text inside SafeAreaView and View containers.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'React Native maps <View> to native UIView/ViewGroup and <Text> to native text controls—no HTML tags like <div> or <p>.'
            ],
            keyTakeaways: [
              'All text must be wrapped inside <Text>.',
              'SafeAreaView avoids iOS notches and home indicators.'
            ],
            realWorldUse: 'Cross-platform iOS & Android mobile apps.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'rn-hello',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { SafeAreaView, Text, View } from 'react-native';

export default function App() {
  const title = 'Hello, React Native!';
  return (
    <SafeAreaView>
      <View>
        <Text>{title}</Text>
      </View>
    </SafeAreaView>
  );
}`,
            expectedOutput: `React Native View & Text rendered on Mobile Screen`
          },
          {
            id: 'rn-stylesheet',
            stepNumber: 2,
            title: 'StyleSheet & Flexbox Profile Card',
            shortSummary: 'Style native cards using StyleSheet.create and column-first Flexbox.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'In React Native, flexDirection defaults to column (vertical) instead of row. StyleSheet.create validates and optimizes style objects.'
            ],
            keyTakeaways: [
              'StyleSheet.create catches invalid style keys early.',
              'Numbers represent density-independent pixels (dp).'
            ],
            realWorldUse: 'Profile headers, dashboard cards, custom buttons.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'rn-profile',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { StyleSheet, Text, View } from 'react-native';

export default function ProfileCard() {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>Maya Verma</Text>
      <Text style={styles.role}>React Native Engineer</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 16, borderRadius: 14, backgroundColor: '#fff' },
  name: { fontSize: 18, fontWeight: '700' },
  role: { color: '#0284c7', marginTop: 4 }
});`,
            expectedOutput: `React Native Profile Card rendered on Mobile Screen`
          },
          {
            id: 'rn-usestate',
            stepNumber: 3,
            title: 'useState & Pressable — Interactive Counter',
            shortSummary: 'Respond to native touch events with Pressable and useState.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Pressable is React Native’s modern touch component with onPress and pressed feedback states.'
            ],
            keyTakeaways: [
              'Use Pressable or TouchableOpacity for tappable buttons.',
              'Update state functionally: setCount(c => c + 1).'
            ],
            realWorldUse: 'Like buttons, steppers, toggles, modal triggers.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'rn-counter',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function CounterApp() {
  const [count, setCount] = useState(1);
  return (
    <View>
      <Text>Streak: {count} days</Text>
      <Pressable onPress={() => setCount((c) => c + 1)}>
        <Text>Add Day</Text>
      </Pressable>
    </View>
  );
}`,
            expectedOutput: `Interactive React Native Counter on Mobile Screen`
          }
        ]
      },
      {
        id: 'rn-production',
        title: 'Module 2: FlatList, Forms, REST API & Production Cart',
        description: 'Virtualized lists, forms, REST API states, and shopping cart.',
        lessons: [
          {
            id: 'rn-flatlist',
            stepNumber: 4,
            title: 'FlatList — Virtualized Feed Screen',
            shortSummary: 'Scroll thousands of items smoothly using FlatList and keyExtractor.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'FlatList virtualizes off-screen rows so memory stays low and scrolling stays fluid.'
            ],
            keyTakeaways: [
              'Always provide a stable keyExtractor={(item) => item.id}.',
              'Use ItemSeparatorComponent for clean row dividers.'
            ],
            realWorldUse: 'Social feeds, order histories, search lists.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'rn-flatlist',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { FlatList, Text, View } from 'react-native';

const DATA = [
  { id: '1', title: 'Deploy API v2' },
  { id: '2', title: 'Optimize FlatList' },
  { id: '3', title: 'Ship iOS Build' }
];

export default function FeedScreen() {
  return (
    <FlatList
      data={DATA}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <Text>{item.title}</Text>}
    />
  );
}`,
            expectedOutput: `Interactive FlatList Feed on Mobile Screen`
          },
          {
            id: 'rn-login',
            stepNumber: 5,
            title: 'TextInput & Auth Form Screen',
            shortSummary: 'Build mobile sign-in forms with keyboardType and secureTextEntry.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'TextInput supports mobile-specific props like autoCapitalize="none", keyboardType="email-address", and secureTextEntry.'
            ],
            keyTakeaways: [
              'Bind value and onChangeText for controlled inputs.',
              'Disable submit button while validating or loading.'
            ],
            realWorldUse: 'Mobile login, OTP verification, profile settings.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'rn-login',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

export default function AuthScreen() {
  const [email, setEmail] = useState('');
  return (
    <View>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="dev@company.com"
        keyboardType="email-address"
      />
      <Pressable><Text>Sign In</Text></Pressable>
    </View>
  );
}`,
            expectedOutput: `Interactive React Native Auth Form on Mobile Screen`
          },
          {
            id: 'rn-rest-api',
            stepNumber: 6,
            title: 'useEffect & fetch() — Live REST API Screen',
            shortSummary: 'Fetch JSON from a REST API with loading spinner and retry handling.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Production React Native screens load API data in useEffect (or React Query) while showing ActivityIndicator during pending requests.'
            ],
            keyTakeaways: [
              'Track loading, data, and error states cleanly.',
              'Handle network failures with a visible Retry button.'
            ],
            realWorldUse: 'User directories, live feeds, mobile dashboards.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'flutter-rest-api',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

export default function UsersScreen() {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://api.app.dev/users')
      .then((r) => r.json())
      .then((d) => { setUsers(d); setLoading(false); });
  }, []);

  if (loading) return <ActivityIndicator />;
  return <View><Text>Users: {users.length}</Text></View>;
}`,
            expectedOutput: `Interactive React Native REST API Screen on Mobile`
          },
          {
            id: 'rn-cart-prod',
            stepNumber: 7,
            title: 'Production Cart & Checkout Screen (Pro)',
            shortSummary: 'Manage cart quantities and compute derived checkout totals.',
            difficulty: 'Advanced',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Production e-commerce screens derive item count and subtotal directly from the items state array and support instant quantity steppers.'
            ],
            keyTakeaways: [
              'Never store derived total separately from items.',
              'Disable checkout when cart is empty.'
            ],
            realWorldUse: 'Retail apps, food delivery, ticketing checkout.',
            previewKind: 'mobile-rn',
            mobileTemplate: 'rn-cart',
            languageLabel: 'JavaScript',
            runnerKind: 'rn',
            code: `import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function CartScreen() {
  const [qty, setQty] = useState(2);
  const price = 49;
  return (
    <View>
      <Text>Wireless Mouse x{qty}</Text>
      <Text>Total: \${qty * price}</Text>
      <Pressable onPress={() => setQty((q) => q + 1)}>
        <Text>+ Add</Text>
      </Pressable>
    </View>
  );
}`,
            expectedOutput: `Interactive React Native Cart on Mobile Screen`
          }
        ]
      }
    ]
  }
];
