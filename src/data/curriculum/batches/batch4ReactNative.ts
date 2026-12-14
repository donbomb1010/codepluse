import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch4ReactNativeCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('React Native', 'rn', [
    {
      id: 'rn-m1-foundations',
      title: 'Module 1: React Native Architecture, Core Primitives & Styling',
      description: 'Understand New Architecture (JSI/Fabric/TurboModules), Expo vs CLI workflow, SafeAreaView/View/Text, StyleSheet Flexbox, and interactive controls.',
      topics: [
        {
          id: 'rn-architecture-setup',
          title: 'New Architecture (JSI, Fabric, Hermes) & Expo Workflow',
          chapterTitle: 'Chapter 1: Core Architecture & Setup',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-hello',
          subtopics: ['No DOM: Native UIView & ViewGroup', 'Old JSON Bridge vs JSI Synchronous Interop', 'Hermes bytecode startup speed', 'Expo Managed vs Bare/CLI workflow'],
          shortSummary: 'Understand how React Native renders genuine iOS UIKit and Android Views via Fabric + JSI + Hermes bytecode, and choose Expo cleanly for modern mobile delivery.',
          whyImportant: 'Knowing why React Native skips HTML WebViews explains `<Text>` wrapping requirements, Hermes instant startup, and JSI native module speeds.',
          realWorldUse: 'Every production cross-platform iOS & Android app built in React Native.',
          explanation: [
            'Unlike Cordova/WebViews, React Native mounts real platform `UIView`/`TextView` elements through the C++ **Fabric** renderer and synchronous **JSI** without async JSON bridge bottlenecks.',
            '**Hermes** compiles JS into bytecode ahead-of-time during builds for faster Time-to-Interactive (TTI) and lower RAM consumption.'
          ],
          howItWorks: 'React reconciles Fiber trees in JS/Hermes -> Fabric calculates layout via Yoga Flexbox -> Native Shadow Tree commits platform views at 60/120fps.',
          syntax: `// app.json (Expo): { "expo": { "jsEngine": "hermes", "newArchEnabled": true } }`,
          keyRules: ['Start greenfield React Native apps with Expo (EAS + Expo SDK + prebuild native access).', 'Enable Hermes bytecode + New Architecture (`newArchEnabled: true`) cleanly.'],
          commonMistakes: ['Assuming Expo locks you out of custom Swift/Kotlin native code (`expo prebuild` + Development Builds support ANY native module!).', 'Trying to write HTML `<div>` or CSS stylesheets directly inside `.tsx` mobile screens.'],
          terminology: [
            { term: 'JSI (JavaScript Interface)', definition: 'C++ direct layer letting Hermes hold native host references without slow JSON bridge serialization.' },
            { term: 'Yoga Layout Engine', definition: 'Cross-platform C++ Flexbox engine translating RN styles to native OS coordinates.' }
          ],
          code: `import { Text, View } from 'react-native';\n\nexport default function BootInfo() {\n  return (\n    <View>\n      <Text>Hermes + Fabric Ready</Text>\n    </View>\n  );\n}`,
          expectedOutput: 'React Native View & Text rendered on Mobile Screen',
          lineByLine: [
            { line: '<View><Text>Hermes + Fabric Ready</Text></View>', explanation: 'Compiles directly into native OS container + text views cleanly.' }
          ],
          exercise: {
            title: 'Architecture Config Check',
            question: 'Write an RN `<View><Text>Expo NewArch</Text></View>` component cleanly.',
            requirements: ['Use native `<View>` and `<Text>` primitives cleanly'],
            starterCode: `import { Text, View } from 'react-native';\nexport default function App() {\n  // TODO\n}`,
            hint: 'Return `<View><Text>Expo NewArch</Text></View>`.',
            testCases: [{ input: '', expectedOutput: 'React Native View & Text rendered on Mobile Screen' }],
            solutionCode: `import { Text, View } from 'react-native';\nexport default function App() {\n  return <View><Text>Expo NewArch</Text></View>;\n}`,
            solutionExplanation: 'Maps React component directly to native platform primitives.'
          },
          mcqs: [
            { q: 'Major latency win of React Native New Architecture (JSI + Fabric) over the legacy bridge?', opts: ['Uses WebViews', 'JSI allows synchronous direct C++ native calls instead of async JSON-stringified bridge batching!', 'Disables TypeScript', 'Runs on PHP'], ans: 1, exp: 'Enables smooth synchronous gesture layout and faster list scrolling.' },
            { q: 'Why does React Native bundle the **Hermes** JS engine cleanly in production builds?', opts: ['Formats CSS', 'Precompiles JS to compact bytecode—slashing cold app startup time and memory usage!', 'Required by Metro', 'Draws SVG shadows'], ans: 1, exp: 'Bytecode skips parsing/compiling giant JS strings on phone boot.' },
            { q: 'True statement about modern Expo vs bare React Native CLI?', opts: ['Expo cannot run camera/native modules', 'Expo Development Builds + `npx expo prebuild` support custom Swift/Kotlin native modules with zero compromise!', 'Bare CLI skips Xcode', 'Expo runs HTML'], ans: 1, exp: 'Even Meta’s official React Native docs recommend frameworks like Expo.' },
            { q: 'What layout engine translates `flexDirection`, `gap`, and `padding` into native coordinates across iOS & Android?', opts: ['Blink', 'Yoga (C++ cross-platform Flexbox)!', 'Gecko', 'Canvas'], ans: 1, exp: 'Same Flexbox rules everywhere with column-default direction.' },
            { q: 'What crash happens immediately if you render raw string `"Hi"` inside `<View>` without `<Text>`?', opts: ['Silent blank', 'Invariant Violation: `Text strings must be rendered within a <Text> component`!', 'Auto-wraps in Span', 'Warning only'], ans: 1, exp: 'Always wrap visible strings and interpolated `{val}` expressions inside `<Text>`!' }
          ]
        },
        {
          id: 'rn-hello',
          title: 'Hello React Native (SafeAreaView, View & Text)',
          chapterTitle: 'Chapter 1: Core Architecture & Setup',
          difficulty: 'Beginner',
          estimatedMinutes: 14,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-hello',
          subtopics: ['SafeAreaView & notch insets', '<View> vs <div>', '<Text> inheritance rules', 'numberOfLines & ellipsizeMode'],
          shortSummary: 'Render native text and safe-area containers cleanly using `SafeAreaView`, `View`, and `Text` live on Mobile Screen.',
          whyImportant: 'Forgetting `SafeAreaView` (or `react-native-safe-area-context`) pushes headers under Dynamic Island notches and overlaps home swipe bars.',
          realWorldUse: 'Every iOS and Android root screen wrapper, card header, and badge.',
          explanation: [
            'React Native does NOT have CSS style inheritance globally—fonts and colors placed on `<View>` do NOT cascade into child `<Text>`, though nested `<Text>` spans DO inherit parent `<Text>` styling!',
            'Prefer `useSafeAreaInsets()` from `react-native-safe-area-context` for consistent edge padding across both iOS notches and Android edge-to-edge system bars.'
          ],
          howItWorks: '`SafeAreaView` reads device hardware cutout metrics and applies top/bottom insets automatically before rendering `<View>` children.',
          syntax: `<SafeAreaView style={{ flex: 1 }}><View><Text numberOfLines={2}>Hello</Text></View></SafeAreaView>`,
          keyRules: ['Wrap every displayed string cleanly inside `<Text>`.', 'Put typography colors/fontSizes on `<Text>`, never expecting `<View>` inheritance.'],
          commonMistakes: ['Writing `{count && <Text>...</Text>}` inside `<View>` crashes in React Native when `count === 0` (`Text strings must be rendered within a <Text>`!)—use `{count > 0 ? <Text>...</Text> : null}`!', 'Using React Native’s built-in `SafeAreaView` on Android expects `react-native-safe-area-context` for consistent insets.'],
          terminology: [
            { term: 'Text Crash on 0', definition: 'React Native runtime crash triggered by `{0 && <Text/>}` rendering naked numeric `0` straight inside `<View>`.' },
            { term: 'Edge-to-Edge Insets', definition: 'Dynamic top notch/Dynamic Island and bottom gesture bar paddings supplied via safe-area providers.' }
          ],
          code: `import { SafeAreaView, Text, View } from 'react-native';\n\nexport default function App() {\n  const title = 'Hello, React Native!';\n  return (\n    <SafeAreaView>\n      <View>\n        <Text>{title}</Text>\n      </View>\n    </SafeAreaView>\n  );\n}`,
          expectedOutput: 'React Native View & Text rendered on Mobile Screen',
          lineByLine: [
            { line: '<SafeAreaView>', explanation: 'Protects text safely below device status bar / notch cutouts.' },
            { line: '<Text>{title}</Text>', explanation: 'Wraps string value in native platform text element.' }
          ],
          exercise: {
            title: 'Truncated SafeArea Headline',
            question: 'Wrap `<Text numberOfLines={1}>Welcome CodePulse</Text>` inside `<SafeAreaView><View>...</View></SafeAreaView>`.',
            requirements: ['Wrap string in `<Text numberOfLines={1}>` inside `<SafeAreaView>`'],
            starterCode: `import { SafeAreaView, Text, View } from 'react-native';\nexport default function Banner() {\n  // TODO\n}`,
            hint: 'Return `<SafeAreaView><View><Text numberOfLines={1}>Welcome CodePulse</Text></View></SafeAreaView>`.',
            testCases: [{ input: '', expectedOutput: 'React Native View & Text rendered on Mobile Screen' }],
            solutionCode: `import { SafeAreaView, Text, View } from 'react-native';\nexport default function Banner() {\n  return <SafeAreaView><View><Text numberOfLines={1}>Welcome CodePulse</Text></View></SafeAreaView>;\n}`,
            solutionExplanation: 'Safe clipping and notch avoidance out of the box.'
          },
          mcqs: [
            { q: 'Why does `{items.length && <Badge />}` CRASH React Native apps when `items` is empty (`0`)?', opts: ['Array bug', 'JS short-circuits to bare number `0`, which native `<View>` rejects outside `<Text>`—write `{items.length > 0 ? <Badge /> : null}`!', 'Fails Android build', 'Ignores null'], ans: 1, exp: 'Use explicit booleans or ternaries returning `null`!' },
            { q: 'Does setting `color: "#fff"` on a parent `<View>` make child `<Text>` white?', opts: ['Yes like CSS', 'No! Styles on `<View>` do NOT cascade into `<Text>`—apply color directly on `<Text>` (or a custom `<AppText>` component)!', 'Only on iOS', 'Only with StyleSheet'], ans: 1, exp: 'Only nested `<Text><Text>` inherits text styles.' },
            { q: 'Best cross-platform replacement for stock `SafeAreaView` across iOS Dynamic Island and Android 15 edge-to-edge bars?', opts: ['Hardcoded `marginTop: 40`', '`SafeAreaProvider` + `useSafeAreaInsets()` from `react-native-safe-area-context`!', '`StatusBar.hidden`', '`ScrollView`'], ans: 1, exp: 'Adapts accurately across tablets, foldables, and notches.' },
            { q: 'Which prop prevents a 50-word subtitle inside a list tile from overflowing vertically past 2 lines?', opts: ['`overflow: "hidden"`', '`numberOfLines={2}`!', '`maxLength={2}`', '`clamp`'], ans: 1, exp: 'Automatically appends ellipsis cleanly.' },
            { q: 'Can `<Text>` safely accept an `onPress` inline link callback inside a paragraph?', opts: ['No, requires `<View>`', 'Yes! Nested `<Text style={link} onPress={open}>Terms</Text>` makes inline clickable spans accessible natively!', 'iOS only', 'Requires WebView'], ans: 1, exp: 'Nested clickable `<Text>` wraps natively with typography.' }
          ]
        },
        {
          id: 'rn-stylesheet',
          title: 'StyleSheet & Flexbox Profile Card',
          chapterTitle: 'Chapter 1: Core Architecture & Setup',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-profile',
          subtopics: ['StyleSheet.create validation', 'Column-default flexDirection', 'Unitless density-independent pixels (dp)', 'gap, paddingHorizontal, elevation & shadows'],
          shortSummary: 'Build clean cross-platform card UIs with `StyleSheet.create`, unitless dp metrics, and column-first Flexbox live on Mobile Screen.',
          whyImportant: 'React Native Flexbox defaults to `flexDirection: "column"` (opposite web CSS `"row"`!) and splits shadows (`shadow*` on iOS vs `elevation` on Android).',
          realWorldUse: 'Profile cards, metric grids, badges, and responsive buttons.',
          explanation: [
            '`StyleSheet.create({...})` moves static styles cleanly out of `render()`, catches invalid CSS properties (`"16px"` instead of `16`!), and merges overrides cleanly via array notation (`[styles.btn, disabled && styles.disabled]`).',
            'Remember: shadows require `shadowColor`/`shadowOffset`/`shadowOpacity`/`shadowRadius` for iOS AND `elevation: 4` for Android!'
          ],
          howItWorks: 'Yoga computes layout from unitless dp/pt numbers without needing string `"px"` or `"rem"` units.',
          syntax: `const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 12 } });`,
          keyRules: ['Use unitless numbers for dimensions/padding; only percentages use quoted strings (`"50%"`).', 'Keep `StyleSheet.create(...)` at module scope—not inside functional components.'],
          commonMistakes: ['Writing `padding: "16px"` throws native style parsing warnings (`px` is invalid CSS in RN!).', 'Applying `shadowOpacity` cleanly without `elevation` makes Android cards appear completely flat!'],
          terminology: [
            { term: 'dp (Density-Independent Pixel)', definition: 'Unitless scale metric ensuring crisp physical sizing across 1x, 2x, and 3x screens.' },
            { term: 'Elevation', definition: 'Android Material shadow depth integer generating subtle layered shadows automatically.' }
          ],
          code: `import { StyleSheet, Text, View } from 'react-native';\n\nexport default function ProfileCard() {\n  return (\n    <View style={styles.card}>\n      <Text style={styles.name}>Maya Verma</Text>\n      <Text style={styles.role}>React Native Engineer</Text>\n    </View>\n  );\n}\n\nconst styles = StyleSheet.create({\n  card: { padding: 16, borderRadius: 14, backgroundColor: '#fff' },\n  name: { fontSize: 18, fontWeight: '700' },\n  role: { color: '#0284c7', marginTop: 4 }\n});`,
          expectedOutput: 'React Native Profile Card rendered on Mobile Screen',
          lineByLine: [
            { line: 'StyleSheet.create({ card: ... })', explanation: 'Creates validated unitless native style definitions cleanly outside render.' }
          ],
          exercise: {
            title: 'Horizontal Badge Row StyleSheet',
            question: 'Define `styles.row` using `StyleSheet.create` with `flexDirection: "row"`, `alignItems: "center"`, and `gap: 8`.',
            requirements: ['Use `StyleSheet.create` with `"row"` and unitless `gap`'],
            starterCode: `import { StyleSheet, Text, View } from 'react-native';\nexport default function TagRow() {\n  return <View style={styles.row}><Text>iOS</Text><Text>Android</Text></View>;\n}\n// TODO: define styles`,
            hint: 'Add `const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "center", gap: 8 } });`.',
            testCases: [{ input: '', expectedOutput: 'React Native Profile Card rendered on Mobile Screen' }],
            solutionCode: `import { StyleSheet, Text, View } from 'react-native';\nexport default function TagRow() {\n  return <View style={styles.row}><Text>iOS</Text><Text>Android</Text></View>;\n}\nconst styles = StyleSheet.create({\n  row: { flexDirection: 'row', alignItems: 'center', gap: 8 }\n});`,
            solutionExplanation: 'Explicitly overrides column default into horizontal Yoga flex alignment.'
          },
          mcqs: [
            { q: 'Default `flexDirection` in React Native `<View>` compared to web CSS `display: flex`?', opts: ['Both `row`', 'React Native defaults to `column` (vertical); Web CSS defaults to `row`!', 'Both `column`', 'Random'], ans: 1, exp: 'Remember to write `flexDirection: "row"` explicitly for horizontal pills.' },
            { q: 'What happens if a card uses iOS `shadowOpacity: 0.1` + `shadowRadius: 8` WITHOUT `elevation`?', opts: ['Same on Android', 'Shows soft drop shadow on iOS ONLY—Android cards stay completely flat without `elevation`!', 'Throws syntax error', 'Disables touch'], ans: 1, exp: 'Always include both iOS shadow properties and Android `elevation` (requires `backgroundColor` set!).' },
            { q: 'Valid width value for half-width button in React Native `StyleSheet`?', opts: ['`width: "50px"`', '`width: "50%"` or numeric `width: 180` (`"px"` strings crash style validators!)', '`width: "12rem"`', '`width: auto px`'], ans: 1, exp: 'Numbers = dp; quoted `%` = percentage.' },
            { q: 'How merge base styles conditionally with an error style cleanly in JSX?', opts: ['`style={styles.a + styles.b}`', '`style={[styles.base, hasError && styles.errBorder]}`!', '`className=`', '`styles.merge()`'], ans: 1, exp: 'Array style syntax skips falsy items cleanly.' },
            { q: 'Why does `flex: 1` on a root wrapper fail to make a screen fill vertically if a parent scroll wrapper lacks `flexGrow: 1`?', opts: ['Yoga bug', '`ScrollView` uses `contentContainerStyle={{ flexGrow: 1 }}` cleanly instead of locking viewport height with `flex: 1`!', 'Needs height 100vh', 'Unsupported on iOS'], ans: 1, exp: '`contentContainerStyle` controls inner scroll space.' }
          ]
        },
        {
          id: 'rn-usestate',
          title: 'useState, Pressable & Touch Feedback — Interactive Counter',
          chapterTitle: 'Chapter 1: Core Architecture & Setup',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-counter',
          subtopics: ['Pressable vs legacy TouchableOpacity', 'pressed state style callback', 'hitSlop for accessible 44dp targets', 'Functional useState updates'],
          shortSummary: 'Handle native touch gestures with modern `Pressable`, `hitSlop` target expansion, pressed visual feedback, and functional `useState` live on Mobile Screen.',
          whyImportant: 'Tiny 20×20 icon buttons frustrate thumbs; `Pressable` + `hitSlop={12}` widens tappable hit regions cleanly without distorting layout geometry!',
          realWorldUse: 'Steppers, like/bookmark icons, action sheets, and interactive cards.',
          explanation: [
            'Prefer **`Pressable`** over older `TouchableOpacity`—it accepts function styles (`style={({ pressed }) => [styles.btn, pressed && styles.pressed]}`), Android ripple config (`android_ripple`), and generous `hitSlop`.',
            'Meet mobile touch-target accessibility guidelines (`>= 44×44` iOS pt / `>= 48×48` Android dp) and include `accessibilityRole="button"` + `accessibilityLabel`!'
          ],
          howItWorks: 'Platform gesture recognizers route tap bounds through `hitSlop`-expanded frames and invoke `onPress` asynchronously on finger lift.',
          syntax: `<Pressable hitSlop={10} accessibilityRole="button" onPress={inc} style={({ pressed }) => [styles.btn, pressed && { opacity: 0.7 }]} />`,
          keyRules: ['Use `Pressable` with visual pressed feedback AND `hitSlop` for small icon targets.', 'Always pass functional updates `setCount((c) => c + 1)` when depending on prior state.'],
          commonMistakes: ['Putting `onPress` directly onto `<View>` (native `<View>` lacks `onPress`—wrap in `<Pressable>`!).', 'Forgetting `accessibilityRole="button"` leaves custom Pressables unannounced to VoiceOver/TalkBack!'],
          terminology: [
            { term: 'hitSlop', definition: 'Invisible outward touch-padding widening finger hit targets without changing visual layout size.' },
            { term: 'android_ripple', definition: 'Material ink-ripple feedback object rendered natively on Android `Pressable` buttons.' }
          ],
          code: `import { useState } from 'react';\nimport { Pressable, Text, View } from 'react-native';\n\nexport default function CounterApp() {\n  const [count, setCount] = useState(1);\n  return (\n    <View>\n      <Text>Streak: {count} days</Text>\n      <Pressable onPress={() => setCount((c) => c + 1)}>\n        <Text>Add Day</Text>\n      </Pressable>\n    </View>\n  );\n}`,
          expectedOutput: 'Interactive React Native Counter on Mobile Screen',
          lineByLine: [
            { line: 'onPress={() => setCount((c) => c + 1)}', explanation: 'Safely increments streak count cleanly via functional React update.' }
          ],
          exercise: {
            title: 'Accessible HitSlop Icon Pressable',
            question: 'Create a `<Pressable>` bookmark toggle using `useState(false)`, `hitSlop={12}`, and `accessibilityRole="button"`.',
            requirements: ['Use `Pressable` + `hitSlop` + `accessibilityRole="button"` cleanly'],
            starterCode: `import { useState } from 'react';\nimport { Pressable, Text } from 'react-native';\nexport default function BookmarkBtn() {\n  // TODO\n}`,
            hint: 'Return `<Pressable hitSlop={12} accessibilityRole="button" onPress={() => setSaved((s) => !s)}><Text>{saved ? "Saved" : "Save"}</Text></Pressable>`.',
            testCases: [{ input: '', expectedOutput: 'Interactive React Native Counter on Mobile Screen' }],
            solutionCode: `import { useState } from 'react';\nimport { Pressable, Text } from 'react-native';\nexport default function BookmarkBtn() {\n  const [saved, setSaved] = useState(false);\n  return (\n    <Pressable hitSlop={12} accessibilityRole="button" onPress={() => setSaved((s) => !s)}>\n      <Text>{saved ? 'Saved' : 'Save'}</Text>\n    </Pressable>\n  );\n}`,
            solutionExplanation: 'Accessible touch target expansion with zero layout growth.'
          },
          mcqs: [
            { q: 'How make a tiny 20×20 close `"X"` icon easy to tap cleanly without shifting nearby card spacing?', opts: ['Scale text 4x', 'Add `hitSlop={12}` directly onto `<Pressable>`!', 'Wrap in 5 Views', 'Disable Flex'], ans: 1, exp: 'Expands finger target comfortably to 44×44+!' },
            { q: 'What happens if you attach `onPress={handleTap}` directly on `<View>`?', opts: ['Works like `<div>`', 'Ignored—native `<View>` does NOT handle `onPress`; wrap with `<Pressable>`!', 'Crashes iOS', 'Submits form'], ans: 1, exp: 'Always use `<Pressable>` for interactive touch surfaces.' },
            { q: 'Why include `accessibilityRole="button"` on custom `<Pressable>` buttons?', opts: ['Better font', 'VoiceOver/TalkBack announces `"Button"` and double-tap instructions clearly to blind users!', 'Faster Fabric render', 'Adds ripple'], ans: 1, exp: 'Essential mobile screen-reader ergonomics.' },
            { q: 'Advantage of `Pressable` over `TouchableOpacity` in modern React Native?', opts: ['Supports `pressed` callback styles, hover/focus states, `hitSlop`, and Material `android_ripple` natively!', 'Smaller bundle only', 'Runs in PHP', 'Removes state'], ans: 0, exp: '`Pressable` is Meta’s modern standard touch wrapper.' },
            { q: 'Why pass `setCount((c) => c + 1)` rather than `setCount(count + 1)` inside rapid double-tap handlers?', opts: ['Shorter', 'Avoids reading stale closures if two state updates batch in the same React render frame!', 'Required by Hermes', 'Faster Flexbox'], ans: 1, exp: 'Functional updates always consume the latest queued count.' }
          ]
        },
        {
          id: 'rn-images-icons-platform',
          title: 'Images, Icons, Platform.select & Responsive Dimensions',
          chapterTitle: 'Chapter 1: Core Architecture & Setup',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-profile',
          subtopics: ['Local static require() vs network URI sizes', 'resizeMode: "cover" & borderRadius', 'Platform.OS & Platform.select', 'useWindowDimensions vs static Dimensions'],
          shortSummary: 'Render local static assets and explicit-sized network `<Image>`s safely, adapt UI cleanly via `Platform.select`, and respond to screen rotations with `useWindowDimensions`.',
          whyImportant: 'Remote `<Image source={{ uri }} />` renders **0×0 invisible pixels** if you omit explicit `width` and `height`!',
          realWorldUse: 'Avatars, banner thumbnails, foldables/iPad split layouts, and OS styling tweaks.',
          explanation: [
            'Bundled static images (`require("./logo.png")`) know dimensions at bundle time, whereas remote `{ uri }` images MUST define explicit `width`/`height` or `aspectRatio` to show up!',
            'Always prefer the reactive hook `useWindowDimensions()` over static `Dimensions.get("window")` so split-screen tablets and landscape rotations update immediately.'
          ],
          howItWorks: 'Static `require()` arguments must be static string literals so Metro bundler can package them ahead-of-time.',
          syntax: `<Image source={{ uri: avatarUrl }} style={{ width: 64, height: 64, borderRadius: 32 }} resizeMode="cover" />`,
          keyRules: ['Always give remote `<Image source={{ uri }} />` explicit `width`/`height` or `aspectRatio`.', 'Never dynamically compute `require("./" + name + ".png")` — Metro requires static asset literals.'],
          commonMistakes: ['Trying `require(dynamicPath)` throws Metro bundler compilation errors.', 'Reading `Dimensions.get("window").width` once at module load breaks tablet rotation layouts!'],
          terminology: [
            { term: 'useWindowDimensions', definition: 'Reactive React Native hook re-rendering cleanly on device orientation or split-window resize.' },
            { term: 'Platform.select', definition: 'Declarative OS lookup picking `{ ios: ..., android: ..., default: ... }` values cleanly.' }
          ],
          code: `import { Image, Platform, Text, View } from 'react-native';\n\nexport default function AvatarMedia() {\n  const pad = Platform.select({ ios: 12, android: 14, default: 10 });\n  return (\n    <View style={{ padding: pad }}>\n      <Image source={{ uri: 'https://picsum.photos/100' }} style={{ width: 64, height: 64, borderRadius: 32 }} />\n      <Text>Explicit URI Size Ready</Text>\n    </View>\n  );\n}`,
          expectedOutput: 'React Native Media Avatar rendered on Mobile Screen',
          lineByLine: [
            { line: 'style={{ width: 64, height: 64, borderRadius: 32 }}', explanation: 'Remote network URIs require explicit non-zero dimensions in RN.' }
          ],
          exercise: {
            title: 'Platform-Specific Padding & Media Card',
            question: 'Write an RN snippet computing `shadow = Platform.select({ ios: 8, android: 4, default: 2 })` and rendering an explicit `80x80` remote `<Image>`.',
            requirements: ['Use `Platform.select` and explicit `width: 80, height: 80` cleanly'],
            starterCode: `import { Image, Platform, View } from 'react-native';\nexport default function MediaTile() {\n  // TODO\n}`,
            hint: 'Add `const d = Platform.select({ ios: 8, android: 4, default: 2 });` and `<Image source={{ uri: "https://picsum.photos/80" }} style={{ width: 80, height: 80 }} />`.',
            testCases: [{ input: '', expectedOutput: 'React Native Media Avatar rendered on Mobile Screen' }],
            solutionCode: `import { Image, Platform, View } from 'react-native';\nexport default function MediaTile() {\n  const d = Platform.select({ ios: 8, android: 4, default: 2 });\n  return <View style={{ padding: d }}><Image source={{ uri: 'https://picsum.photos/80' }} style={{ width: 80, height: 80 }} /></View>;\n}`,
            solutionExplanation: 'Combines OS tuning and safe remote Image sizing.'
          },
          mcqs: [
            { q: 'Why does `<Image source={{ uri: "https://..." }} />` display COMPLETELY BLANK (0 pixels) when `style` omits dimensions?', opts: ['CORS blocked', 'Unlike local static `require()`, RN cannot know remote dimensions ahead of fetch—requiring explicit `width`/`height` or `aspectRatio`!', 'HTTPS only', 'Needs FlashList'], ans: 1, exp: 'Always size remote network images explicitly.' },
            { q: 'Why does `require("./icons/" + iconName + ".png")` FAIL Metro bundling?', opts: ['Wrong path', 'Metro resolves `require()` strings statically at bundle time—map icon names explicitly inside a static object literal!', 'PNG unsupported', 'Slow Hermes'], ans: 1, exp: 'Keep a static lookup `{ dart: require("./dart.png") }`.' },
            { q: 'Why prefer `useWindowDimensions()` over module-level `const { width } = Dimensions.get("window")`?', opts: ['No reason', 'Reacts dynamically to landscape rotation, iPad split-screen, and Android foldables!', 'Higher FPS', 'Fixes SafeArea'], ans: 1, exp: 'Module constants turn stale the moment window size changes.' },
            { q: 'Which platform styling file convention loads automatically on iOS vs Android in Metro?', opts: ['`Button.ios.tsx` and `Button.android.tsx`!', '`Button_ios.tsx`', '`Button@ios.tsx`', 'Only JSON'], ans: 0, exp: 'Platform-specific extensions work seamlessly alongside `Platform.select`.' },
            { q: 'What `Image` prop masks sharp photos smoothly inside circular profile avatars?', opts: ['`borderRadius: width / 2` with `resizeMode="cover"`!', '`clip: circle`', '`overflow: scroll`', '`rounded: true`'], ans: 0, exp: '`expo-image` adds disk caching and blurhash placeholders cleanly too.' }
          ]
        }
      ]
    },
    {
      id: 'rn-m2-lists-forms-nav',
      title: 'Module 2: Virtualized Lists, Keyboard Forms, Navigation & Themes',
      description: 'Master FlatList/SectionList virtualization, TextInput & KeyboardAvoidingView, React Navigation Stack/Tabs, Modals, and Responsive Dark Mode.',
      topics: [
        {
          id: 'rn-flatlist',
          title: 'FlatList, SectionList & Performance — Virtualized Feed Screen',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-flatlist',
          subtopics: ['FlatList windowing & keyExtractor', 'getItemLayout & React.memo rows', 'Pull-to-refresh & onEndReached pagination', 'FlashList vs ScrollView trap'],
          shortSummary: 'Stream 10,000-row mobile feeds smoothly at 60/120fps using `FlatList`, stable `keyExtractor`, memoized row items, and `RefreshControl` live on Mobile Screen.',
          whyImportant: 'Mapping 1,000 items inside `ScrollView` renders all nodes into native memory at boot—causing lag spikes and out-of-memory kills!',
          realWorldUse: 'Social timelines, catalog feeds, transaction ledgers, and chat history.',
          explanation: [
            '`FlatList` mounts only rows near the visible viewport (`windowSize`), unloading far-away off-screen rows cleanly to preserve memory.',
            'Pass stable `keyExtractor={(item) => item.id}` (never `index.toString()`!), avoid inline object/callback reallocations in `renderItem`, and wrap row components in `React.memo`.'
          ],
          howItWorks: 'VirtualizedList tracks scroll offset and renders an active buffer window above and below visible bounds.',
          syntax: `<FlatList data={rows} keyExtractor={(i) => i.id} renderItem={renderRow} initialNumToRender={10} />`,
          keyRules: ['Use `FlatList` / `FlashList` for dynamic collections; never `.map()` inside `ScrollView`.', 'Never pass `index` as `keyExtractor` on reorderable/filterable lists.'],
          commonMistakes: ['Nesting a vertical `FlatList` inside a vertical `ScrollView` triggers warnings and disables virtualization completely (use `ListHeaderComponent` + `ListFooterComponent` instead!).', 'Creating new inline functions in `renderItem` every keystroke degrades scrolling smoothness.'],
          terminology: [
            { term: 'ListHeaderComponent', definition: 'FlatList prop rendering scrollable headers directly inside the single virtualized scroll view cleanly.' },
            { term: 'getItemLayout', definition: 'Fixed-height optimizer letting `FlatList.scrollToIndex` jump immediately without measuring preceding rows.' }
          ],
          code: `import { FlatList, Text } from 'react-native';\n\nconst DATA = [\n  { id: '1', title: 'Deploy API v2' },\n  { id: '2', title: 'Optimize FlatList' },\n  { id: '3', title: 'Ship iOS Build' }\n];\n\nexport default function FeedScreen() {\n  return (\n    <FlatList\n      data={DATA}\n      keyExtractor={(item) => item.id}\n      renderItem={({ item }) => <Text>{item.title}</Text>}\n    />\n  );\n}`,
          expectedOutput: 'Interactive FlatList Feed on Mobile Screen',
          lineByLine: [
            { line: 'keyExtractor={(item) => item.id}', explanation: 'Pins each row Element stably to database ID cleanly.' },
            { line: 'renderItem={({ item }) => ...}', explanation: 'Renders rows lazily only when entering viewport window.' }
          ],
          exercise: {
            title: 'Empty-State Virtualized Feed',
            question: 'Write `<FlatList>` with `data={rows}`, `keyExtractor={(r) => r.id}`, and `ListEmptyComponent={<Text>No feeds</Text>}` cleanly.',
            requirements: ['Include stable `keyExtractor` and `ListEmptyComponent` cleanly'],
            starterCode: `import { FlatList, Text } from 'react-native';\nexport default function SafeFeed({ rows = [] }) {\n  // TODO\n}`,
            hint: 'Pass `ListEmptyComponent={<Text>No feeds</Text>}` alongside `data` and `keyExtractor`.',
            testCases: [{ input: '', expectedOutput: 'Interactive FlatList Feed on Mobile Screen' }],
            solutionCode: `import { FlatList, Text } from 'react-native';\nexport default function SafeFeed({ rows = [] }) {\n  return (\n    <FlatList\n      data={rows}\n      keyExtractor={(r) => r.id}\n      renderItem={({ item }) => <Text>{item.title}</Text>}\n      ListEmptyComponent={<Text>No feeds</Text>}\n    />\n  );\n}`,
            solutionExplanation: 'Handles zero-item UX directly inside FlatList cleanly.'
          },
          mcqs: [
            { q: 'Why does React Native warn `"VirtualizedLists should never be nested inside plain ScrollViews"`?', opts: ['Visual border bug', 'Outer `ScrollView` strips inner `FlatList` virtualization, building ALL items eagerly—move headers into `ListHeaderComponent`!', 'Breaks iOS notch', 'Slows Metro'], ans: 1, exp: 'Single virtualized list with `ListHeaderComponent` keeps full scrolling + performance!' },
            { q: 'Why NEVER use `keyExtractor={(_, idx) => String(idx)}` on chat messages or deletable feeds?', opts: ['Index unsupported', 'Prepending/deleting rows shifts indexes, mixing up child state & images!', 'Too slow', 'Disables touch'], ans: 1, exp: 'Key strictly by immutable item `.id`.' },
            { q: 'Two props enabling smooth native pull-to-refresh on `FlatList`?', opts: ['`refreshing` boolean and `onRefresh` callback!', '`reload` and `timer`', '`scrollTop` and `flex`', '`snapToInterval`'], ans: 0, exp: 'Renders native UIRefreshControl / SwipeRefreshLayout automatically.' },
            { q: 'Drop-in Recycler-backed Shopify alternative improving heavy 120fps feeds dramatically?', opts: ['`DivList`', '`FlashList` (recycles native views instead of destroying/recreating them)!', '`GridBox`', '`TableScroll`'], ans: 1, exp: '`@shopify/flash-list` eliminates blank white fast-scroll flashes.' },
            { q: 'What optimization skips re-evaluating unchanged off-window rows when parent search state updates?', opts: ['Wrap row component in `React.memo` and stabilize callbacks with `useCallback`!', 'Set `flex: 0`', 'Remove `keyExtractor`', 'Use `var`'], ans: 0, exp: 'Prevents re-rendering visible sibling rows unnecessarily.' }
          ]
        },
        {
          id: 'rn-login',
          title: 'TextInput, Validation & KeyboardAvoidingView — Auth Screen',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-login',
          subtopics: ['TextInput value + onChangeText', 'keyboardType, autoCapitalize & secureTextEntry', 'KeyboardAvoidingView platform behavior', 'Focus chaining via ref.current.focus()'],
          shortSummary: 'Build frustration-free mobile sign-in forms with controlled `TextInput`, password masking, `KeyboardAvoidingView`, and Submit focus chaining live on Mobile Screen.',
          whyImportant: 'Leaving `autoCapitalize` ON on email fields or letting the soft keyboard cover the Submit button ruins mobile signup conversion!',
          realWorldUse: 'Login, signup, OTP boxes, search bars, and billing forms.',
          explanation: [
            'On iOS `KeyboardAvoidingView` needs `behavior="padding"`, whereas Android typically works cleanly with `"height"` or native `adjustResize` (`Platform.OS === "ios" ? "padding" : "height"`).',
            'Configure email fields with `keyboardType="email-address"`, `autoCapitalize="none"`, `autoCorrect={false}`, and `returnKeyType="next"`!'
          ],
          howItWorks: 'Controlled `TextInput` syncs native platform `UITextField`/`EditText` changes via `onChangeText(str)` without needing `e.target.value`.',
          syntax: `<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>`,
          keyRules: ['Set `autoCapitalize="none"` & `autoCorrect={false}` on email/username inputs.', 'Wrap tall mobile forms with `KeyboardAvoidingView` + scrollable `<ScrollView keyboardShouldPersistTaps="handled">`.'],
          commonMistakes: ['Omitting `keyboardShouldPersistTaps="handled"` inside ScrollViews forces users to tap Sign In TWICE (tap 1 hides keyboard, tap 2 finally clicks button)!', 'Forgetting `secureTextEntry` on password fields!'],
          terminology: [
            { term: 'keyboardShouldPersistTaps="handled"', definition: 'ScrollView rule ensuring tapping a Submit button directly submits instead of merely dismissing the keyboard first.' },
            { term: 'KeyboardAvoidingView', definition: 'Wrapper padding content dynamically upward above active iOS/Android soft keyboards.' }
          ],
          code: `import { useState } from 'react';\nimport { Pressable, Text, TextInput, View } from 'react-native';\n\nexport default function AuthScreen() {\n  const [email, setEmail] = useState('');\n  return (\n    <View>\n      <TextInput\n        value={email}\n        onChangeText={setEmail}\n        placeholder="dev@company.com"\n        keyboardType="email-address"\n      />\n      <Pressable><Text>Sign In</Text></Pressable>\n    </View>\n  );\n}`,
          expectedOutput: 'Interactive React Native Auth Form on Mobile Screen',
          lineByLine: [
            { line: 'onChangeText={setEmail}', explanation: 'Passes string value directly rather than synthetic web DOM events.' }
          ],
          exercise: {
            title: 'Keyboard-Safe Password Form Wrapper',
            question: 'Write a `<KeyboardAvoidingView>` choosing `"padding"` on `"ios"` and `"height"` otherwise, wrapping a `secureTextEntry` `<TextInput>`.',
            requirements: ['Handle platform keyboard behavior and `secureTextEntry` cleanly'],
            starterCode: `import { KeyboardAvoidingView, Platform, TextInput } from 'react-native';\nexport default function PassBox({ pass, onPass }) {\n  // TODO\n}`,
            hint: 'Use `behavior={Platform.OS === "ios" ? "padding" : "height"}` and `<TextInput value={pass} onChangeText={onPass} secureTextEntry />`.',
            testCases: [{ input: '', expectedOutput: 'Interactive React Native Auth Form on Mobile Screen' }],
            solutionCode: `import { KeyboardAvoidingView, Platform, TextInput } from 'react-native';\nexport default function PassBox({ pass, onPass }) {\n  return (\n    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>\n      <TextInput value={pass} onChangeText={onPass} secureTextEntry />\n    </KeyboardAvoidingView>\n  );\n}`,
            solutionExplanation: 'Prevents password fields from getting trapped behind iOS/Android soft keyboards.'
          },
          mcqs: [
            { q: 'Why does tapping the "Sign In" button inside a `<ScrollView>` sometimes ONLY dismiss the keyboard without firing `onPress`?', opts: ['Disabled button', 'Default `keyboardShouldPersistTaps="never"` swallows the first tap to dismiss the keyboard—pass `"handled"`!', 'Metro bug', 'Missing SafeArea'], ans: 1, exp: 'Saves every user a confusing extra tap!' },
            { q: 'Difference between web `<input onChange={e => ...}>` and React Native `<TextInput>`?', opts: ['Identical', 'Use `onChangeText={(text) => ...}` receiving the clean String directly!', 'Needs ref', 'Use `onInput`'], ans: 1, exp: 'Clean direct string callback.' },
            { q: 'Two props EVERY email `<TextInput>` should set alongside `keyboardType="email-address"`?', opts: ['`multiline` and `editable`', '`autoCapitalize="none"` and `autoCorrect={false}`!', '`secureTextEntry`', '`numberOfLines={3}`'], ans: 1, exp: 'Stops autocorrect from capitalizing first letters or mangling domains.' },
            { q: 'Why wrap bottom buttons cleanly with `KeyboardAvoidingView` setting `behavior={Platform.OS === "ios" ? "padding" : "height"}`?', opts: ['Adds shadows', 'iOS requires explicit padding adjustment whereas Android typically adjusts layout height!', 'Enables dark mode', 'Compiles faster'], ans: 1, exp: 'Keeps mobile form actions visible above keyboards on both OSes.' },
            { q: 'How programmatically focus the Password field right when the user presses "Next" on the Email keyboard?', opts: ['Set `autoFocus` on both', 'Use `returnKeyType="next"` and `onSubmitEditing={() => passRef.current?.focus()}`!', 'Wrap in FlatList', 'Use `StyleSheet`'], ans: 1, exp: 'Smooth multi-field keyboard traversal.' }
          ]
        },
        {
          id: 'rn-navigation-stack-tabs',
          title: 'React Navigation & Expo Router (Stack, Tabs & Deep Links)',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-flatlist',
          subtopics: ['Native Stack (@react-navigation/native-stack)', 'Bottom Tab Navigator & Nested Stacks', 'Typed route params & URL deep linking', 'Auth flow conditional screens vs .reset()'],
          shortSummary: 'Wire native iOS/Android slide animations, Bottom Tabs + nested Stacks, typed route parameters, and deep-link protected routes cleanly using React Navigation / Expo Router.',
          whyImportant: 'Manually swapping screens with React state breaks hardware Android Back buttons, iOS swipe-back gestures, and universal URL deep links.',
          realWorldUse: 'Every multi-screen mobile app with tabs, detail routes (`/tracks/[slug]`), and auth gates.',
          explanation: [
            'Use **`@react-navigation/native-stack`** (true OS UINavigationController / Fragment transitions!) or **Expo Router** file-based routing (`app/(tabs)/tracks.tsx`) with `<Stack>` and `<Tabs>`.',
            'Model signed-in vs signed-out flows declaratively: render Login routes ONLY when `!user` and App routes ONLY when `user` exists—Navigation clears back-history automatically so Back cannot return to Login!'
          ],
          howItWorks: 'Native Stack drives GPU-accelerated native OS navigation headers and edge-swipe-back gestures asynchronously on platform UI threads.',
          syntax: `{isAuthed ? <Stack.Screen name="Home" component={Tabs} /> : <Stack.Screen name="Login" component={LoginScreen} />}`,
          keyRules: ['Keep `route.params` small serializable primitives (`trackId: string`), NOT giant objects or class callbacks.', 'Switch Auth vs App routes conditionally instead of calling `navigation.reset()` imperatively.'],
          commonMistakes: ['Passing non-serializable callbacks inside `navigation.navigate("Detail", { onSave: fn })` breaks state persistence and deep linking!', 'Using heavy JS `@react-navigation/stack` when native `@react-navigation/native-stack` runs smoothly at 120fps.'],
          terminology: [
            { term: 'Native Stack', definition: 'Wrapper delegating transitions directly to OS native `UINavigationController` and Android Fragments.' },
            { term: 'Declarative Auth Stack', definition: 'Rendering Login vs Main tabs conditionally inside `<Stack.Navigator>` so React handles logout resets cleanly.' }
          ],
          code: `function routeScreen(isSignedIn, targetPath) {\n  if (!isSignedIn && targetPath.startsWith('/dashboard')) return 'REDIRECT_LOGIN';\n  return 'OPEN_' + targetPath;\n}\nconsole.log(routeScreen(false, '/dashboard'));\nconsole.log(routeScreen(true, '/tracks/rn'));`,
          expectedOutput: 'REDIRECT_LOGIN\nOPEN_/tracks/rn',
          lineByLine: [
            { line: "targetPath.startsWith('/dashboard')", explanation: 'Models declarative protected navigation redirect cleanly.' }
          ],
          exercise: {
            title: 'Deep Link Route & Auth Gate',
            question: 'Write JS `resolveMobileRoute(authed, slug)` returning `"LOGIN"` if `!authed`, `"404"` if `!slug`, else `"TRACK:" + slug` (`stdin`: `true|rn`).',
            requirements: ['Guard missing auth cleanly before validating deep-link slug'],
            starterCode: `function resolveMobileRoute(authed, slug) {\n  // TODO\n}\nconst [a, s = ''] = (stdin || 'true|rn').trim().split('|');\nconsole.log(resolveMobileRoute(a === 'true', s));`,
            hint: 'Return `!authed ? "LOGIN" : (!slug ? "404" : "TRACK:" + slug)`.',
            testCases: [
              { input: 'false|rn', expectedOutput: 'LOGIN' },
              { input: 'true|rn', expectedOutput: 'TRACK:rn' }
            ],
            solutionCode: `function resolveMobileRoute(authed, slug) {\n  if (!authed) return 'LOGIN';\n  if (!slug) return '404';\n  return 'TRACK:' + slug;\n}\nconst [a, s = ''] = (stdin || 'true|rn').trim().split('|');\nconsole.log(resolveMobileRoute(a === 'true', s));`,
            solutionExplanation: 'Prevents unauthenticated deep links from landing inside protected stacks.'
          },
          mcqs: [
            { q: 'Best practice in React Navigation after logging in so tapping Android Back NEVER returns to the Login screen?', opts: ['Hide Back icon only', 'Conditionally render Login vs App `<Stack.Screen>` groups based on auth state!', 'Disable hardware back', 'Add `useRef`'], ans: 1, exp: 'React Navigation automatically drops Login routes from the tree cleanly.' },
            { q: 'Why avoid passing complex functions/instances via `navigation.navigate("Edit", { item, onDone })`?', opts: ['Breaks Flexbox', 'Params should remain small serializable IDs (`{ id }`) compatible with universal URL deep links & state restore!', 'Slows Metro', 'Disables dark mode'], ans: 1, exp: 'Re-read data in the target screen via query cache / store by `id`.' },
            { q: 'Why prefer `@react-navigation/native-stack` over JS-driven `@react-navigation/stack`?', opts: ['No headers', 'Delegates swipe-back gestures and transitions directly to native OS views at 120fps!', 'Simpler CSS', 'iOS-only'], ans: 1, exp: 'True native transitions and hardware Back integration.' },
            { q: 'What happens if each tab in a Bottom Tab Navigator holds its own nested Stack?', opts: ['Disallowed', 'Users drill down smoothly inside one tab without losing their active stack on another tab!', 'Clears state', 'Memory leak'], ans: 1, exp: 'Standard iOS/Android multi-tab App Store pattern.' },
            { q: 'What URL scheme enables tapping `https://codepulse.dev/tracks/flutter` inside Mail/SMS to launch straight into your React Native screen?', opts: ['CORS', 'Universal Links (iOS `apple-app-site-association`) & Android App Links (`assetlinks.json`)!', 'DNS A record', 'Cookies'], ans: 1, exp: 'Verified HTTPS domain ownership maps cleanly into Expo Router / Navigation linking config.' }
          ]
        },
        {
          id: 'rn-modals-sheets-toasts',
          title: 'Modals, Bottom Sheets, StatusBar & Hardware BackHandler',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-login',
          subtopics: ['Native <Modal> transparent & animationType', 'Gorhom @gorhom/bottom-sheet snapPoints', 'StatusBar barStyle across Light/Dark themes', 'Android BackHandler listener & cleanup'],
          shortSummary: 'Present crisp native `<Modal>` overlays, gesture-driven Bottom Sheets, theme-synced `StatusBar` styles, and clean Android hardware `BackHandler` hooks.',
          whyImportant: 'Un-cleaned `BackHandler.addEventListener` listeners hijack Android Back buttons globally across screens, and wrong `StatusBar` barStyles turn battery icons invisible!',
          realWorldUse: 'Filter drawers, confirmation dialogs, country pickers, and dark-mode header bars.',
          explanation: [
            'Inside `<Modal onRequestClose={close}>`, ALWAYS wire `onRequestClose` (required for Android hardware Back button dismissal!) and clean up custom `BackHandler` subscriptions via `.remove()`.',
            'Sync `<StatusBar barStyle={isDark ? "light-content" : "dark-content"} />` cleanly with your app theme so white system icons never vanish against white headers!'
          ],
          howItWorks: '`Modal` renders into a top-level native Window/Dialog overlay above active navigators while delegating back events to `onRequestClose`.',
          syntax: `<Modal visible={open} transparent animationType="slide" onRequestClose={() => setOpen(false)}>`,
          keyRules: ['Always implement `onRequestClose` on `<Modal>` so Android Back closes it cleanly.', 'Clean up `BackHandler.addEventListener(...).remove()` inside `useEffect` return cleanup.'],
          commonMistakes: ['Omitting `onRequestClose` on Android leaves `<Modal>` completely stuck when users tap Back!', 'Using dark text `dark-content` on a black modal background hiding time & signal icons.'],
          terminology: [
            { term: 'onRequestClose', definition: 'Android mandatory `<Modal>` prop fired when pressing the system hardware Back button.' },
            { term: 'StatusBar barStyle', definition: 'Switches OS top status icons cleanly between `"dark-content"` (black icons) and `"light-content"` (white icons).' }
          ],
          code: `function pickBarStyle(theme) {\n  return theme === 'dark' ? 'light-content' : 'dark-content';\n}\nconsole.log(pickBarStyle('light'));\nconsole.log(pickBarStyle('dark'));`,
          expectedOutput: 'dark-content\nlight-content',
          lineByLine: [
            { line: "theme === 'dark' ? 'light-content' : 'dark-content'", explanation: 'Ensures crisp top OS icon contrast regardless of theme mode.' }
          ],
          exercise: {
            title: 'Modal Close & BarStyle Helper',
            question: 'Write JS `resolveOverlay(isDark, backPressed)` returning `"dark-content:OPEN"`/`"light-content:CLOSED"` (`stdin`: `true|true`).',
            requirements: ['Contrast StatusBar style against theme AND close modal on `backPressed`'],
            starterCode: `function resolveOverlay(isDark, backPressed) {\n  // TODO\n}\nconst [d, b] = (stdin || 'true|true').trim().split('|');\nconsole.log(resolveOverlay(d === 'true', b === 'true'));`,
            hint: 'Combine `(isDark ? "light-content" : "dark-content") + ":" + (backPressed ? "CLOSED" : "OPEN")`.',
            testCases: [
              { input: 'true|true', expectedOutput: 'light-content:CLOSED' },
              { input: 'false|false', expectedOutput: 'dark-content:OPEN' }
            ],
            solutionCode: `function resolveOverlay(isDark, backPressed) {\n  const bar = isDark ? 'light-content' : 'dark-content';\n  return bar + ':' + (backPressed ? 'CLOSED' : 'OPEN');\n}\nconst [d, b] = (stdin || 'true|true').trim().split('|');\nconsole.log(resolveOverlay(d === 'true', b === 'true'));`,
            solutionExplanation: 'Coordinates high-contrast StatusBar styling and Android Back closing.'
          },
          mcqs: [
            { q: 'Which prop on `<Modal>` prevents users on Android from getting trapped when tapping the system Back button?', opts: ['`cancelable`', '`onRequestClose={() => setVisible(false)}`!', '`transparent`', '`hardwareAccelerated`'], ans: 1, exp: 'Mandatory Android contract on React Native Modals.' },
            { q: 'If your header background is dark navy (`#0f172a`), what MUST `<StatusBar barStyle>` be set to?', opts: ['`"dark-content"`', '`"light-content"` (white clock/battery icons so they stay legible on dark backgrounds!)', '`"hidden"`', '`"default"`'], ans: 1, exp: '`light-content` draws white OS status icons.' },
            { q: 'Why prefer React Navigation modal screens (`presentation: "modal"`) or `@gorhom/bottom-sheet` over raw nested `<Modal>`s?', opts: ['Better font', 'Clean swipe-to-dismiss gestures, smooth UI-thread snap points, and unified back-stack routing!', 'Requires less RAM only', 'Android only'], ans: 1, exp: 'Handles keyboard + scroll sheet conflicts effortlessly.' },
            { q: 'Memory & navigation bug if you register `BackHandler.addEventListener("hardwareBackPress", fn)` inside `useEffect` without returning `() => sub.remove()`?', opts: ['No impact', 'Stale listener intercepts Back presses globally forever even after navigating away!', 'Crash on boot', 'Breaks iOS'], ans: 1, exp: 'Always pair listener setup with `sub.remove()` cleanup (and scope with `useFocusEffect` inside tabs!).' },
            { q: 'Why set `StatusBar translucent` carefully on Android?', opts: ['No reason', 'Matches Android 15 edge-to-edge layout behind transparent system bars cleanly alongside safe-area padding!', 'Removes icons', 'Disables touch'], ans: 1, exp: 'Edge-to-edge UI relies on clean safe-area padding.' }
          ]
        },
        {
          id: 'rn-themes-dark-responsive',
          title: 'Dark Mode, Dynamic Type Accessibility & Responsive Layouts',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-profile',
          subtopics: ['useColorScheme() system theme sync', 'Semantic token palettes', 'Dynamic Type scaling & allowFontScaling', 'Foldables & iPad breakpoint grids'],
          shortSummary: 'Build responsive light/dark mobile themes reacting to `useColorScheme()`, preserve system Accessibility Dynamic Type font scaling, and adapt columns cleanly on tablets.',
          whyImportant: 'Disabled `allowFontScaling={false}` blocks visually impaired users from enlarging OS text, while un-bounded fixed-height buttons clip scaled text!',
          realWorldUse: 'Light/Dark toggles, WCAG-compliant native UI, and tablet/foldable layouts.',
          explanation: [
            'Combine `useColorScheme()` with persisted user preference inside ThemeContext, passing semantic `theme.surface`, `theme.text`, and `theme.primary` values instead of hardcoded hex strings.',
            'Keep `allowFontScaling={true}` (default) on body/labels and use `minHeight` (instead of rigid fixed `height`) + `maxFontSizeMultiplier={1.6}` on tight badges so text never truncates unreadably!'
          ],
          howItWorks: '`Appearance` listeners notify `useColorScheme()` immediately on OS Light/Dark toggles while `PixelRatio.getFontScale()` reflects OS text size settings.',
          syntax: `const colors = isDark ? DARK_TOKENS : LIGHT_TOKENS;\n<View style={{ minHeight: 48, backgroundColor: colors.card }}>`,
          keyRules: ['Use `minHeight` cleanly instead of rigid fixed `height` on cards containing scalable `<Text>`.', 'Respect OS font scaling cleanly while capping tiny headers safely via `maxFontSizeMultiplier`.'],
          commonMistakes: ['Setting `allowFontScaling={false}` everywhere violates accessibility!', 'Using `height: 44` on cards clips large OS accessibility text vertically!'],
          terminology: [
            { term: 'minHeight vs Fixed Height', definition: 'Allows interactive buttons and rows to stay >=44dp tall at default font while expanding smoothly when users increase OS font scale.' },
            { term: 'useColorScheme', definition: 'Reactive hook returning `"light"`, `"dark"`, or `null` from OS appearance settings.' }
          ],
          code: `function selectColumns(screenWidth) {\n  if (screenWidth >= 900) return 3;\n  if (screenWidth >= 600) return 2;\n  return 1;\n}\nconsole.log('phone:', selectColumns(390), 'tablet:', selectColumns(768));`,
          expectedOutput: 'phone: 1 tablet: 2',
          lineByLine: [
            { line: 'screenWidth >= 600 -> 2', explanation: 'Scales FlatList `numColumns` cleanly across phones and tablets.' }
          ],
          exercise: {
            title: 'Dynamic Theme & Responsive Columns',
            question: 'Return `"dark:2cols"` or `"light:1col"` from JS `layoutToken(scheme, width)` (`width >= 600` -> 2cols) (`stdin`: `dark|768`).',
            requirements: ['Compute OS theme token and column count cleanly'],
            starterCode: `function layoutToken(scheme, width) {\n  // TODO\n}\nconst [s, w] = (stdin || 'dark|768').trim().split('|');\nconsole.log(layoutToken(s, Number(w)));`,
            hint: 'Return `${scheme}:${Number(w) >= 600 ? "2cols" : "1col"}`.',
            testCases: [
              { input: 'dark|768', expectedOutput: 'dark:2cols' },
              { input: 'light|390', expectedOutput: 'light:1col' }
            ],
            solutionCode: `function layoutToken(scheme, width) {\n  return scheme + ':' + (width >= 600 ? '2cols' : '1col');\n}\nconst [s, w] = (stdin || 'dark|768').trim().split('|');\nconsole.log(layoutToken(s, Number(w)));`,
            solutionExplanation: 'Couples OS appearance with responsive viewport breakpoints cleanly.'
          },
          mcqs: [
            { q: 'Why does changing `numColumns` dynamically on a mounted `<FlatList>` throw a runtime invariant error?', opts: ['Wrong width', '`FlatList` requires `key={`grid-${numColumns}`}` whenever `numColumns` switches across orientation/tablet resizes!', 'Unsupported on iOS', 'Needs ScrollView'], ans: 1, exp: 'Keying by `numColumns` cleanly remounts column layout.' },
            { q: 'What breaks visually when buttons use `height: 44` instead of `minHeight: 44` for users with 150% OS Large Text enabled?', opts: ['No change', 'Enlarged text clips outside fixed `height` bounds—always use `minHeight`!', 'Resets dark mode', 'Breaks Pressable'], ans: 1, exp: 'Flexible heights support Accessibility Dynamic Type safely.' },
            { q: 'Why avoid blanket-setting `allowFontScaling={false}` across your app?', opts: ['Breaks Metro', 'Prevents low-vision users from reading text comfortably with OS system accessibility settings!', 'Changes font weight', 'Disables touch'], ans: 1, exp: 'Use `maxFontSizeMultiplier={1.5}` strictly on constrained nav bars if needed.' },
            { q: 'Native hook to mirror iOS/Android OS system Dark Mode toggles automatically?', opts: ['`useWindowDimensions()`', '`useColorScheme()`!', '`useRef()`', '`Platform.select`'], ans: 1, exp: 'Updates immediately when Control Center switches Light/Dark.' },
            { q: 'Why pair custom `<Pressable>` icons with `accessibilityState={{ selected: isActive }}` or `disabled`?', opts: ['Speeds JS', 'VoiceOver/TalkBack speaks `"Selected"` or `"Dimmed"` state naturally to screen reader users!', 'Adds border', 'Caches CSS'], ans: 1, exp: 'Semantic states complete accessible native interfaces.' }
          ]
        },
        {
          id: 'rn-scrollview-sectionlist',
          title: 'ScrollView, SectionList Sticky Headers & RefreshControl',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-flatlist',
          subtopics: ['When ScrollView is safe vs FlatList', 'SectionList grouped data with stickySectionHeadersEnabled', 'Pull-to-refresh RefreshControl', 'Horizontal carousels cleanly'],
          shortSummary: 'Group categorized mobile lists cleanly using `SectionList` sticky section headers and safe bounded `ScrollView` layouts with native pull-to-refresh.',
          whyImportant: 'Contact books, transaction dates ("Today / Yesterday"), and grouped menus need sticky headers without sacrificing virtualization.',
          realWorldUse: 'Grouped notifications, banking history by month, and categorized settings.',
          explanation: [
            '`SectionList` takes `sections={[{ title: "Today", data: [...] }]}` and `renderSectionHeader`, virtualizing rows seamlessly across categorized headings!',
            'Keep `ScrollView` strictly for short fixed layouts (`SettingsScreen`, `AuthForm`) and add `horizontal showsHorizontalScrollIndicator={false}` for horizontal pill carousels.'
          ],
          howItWorks: 'SectionList flattens heterogeneous header/item cells onto the same VirtualizedList engine cleanly.',
          syntax: `<SectionList sections={groups} keyExtractor={(i) => i.id} renderItem={renderRow} renderSectionHeader={({ section }) => <Text>{section.title}</Text>} />`,
          keyRules: ['Use `SectionList` for categorized feeds cleanly instead of nesting multiple `FlatList`s inside a `ScrollView`.', 'Set `stickySectionHeadersEnabled={true}` explicitly on Android if sticky category headers are desired.'],
          commonMistakes: ['Nesting vertical `FlatList` inside `ScrollView`—use `SectionList` or `ListHeaderComponent`!', 'Forgetting `.data` property name on `sections` items (`SectionList` requires `{ title, data: [...] }`).'],
          terminology: [
            { term: 'SectionList', definition: 'Virtualized RN list optimized for categorized sections with distinct `renderSectionHeader` headings.' },
            { term: 'stickySectionHeadersEnabled', definition: 'Pins active category banner cleanly to the top edge while scrolling items underneath.' }
          ],
          code: `import { SectionList, Text } from 'react-native';\n\nconst SECTIONS = [{ title: 'Today', data: [{ id: '1', label: 'Daily Quiz' }] }];\nexport default function GroupedFeed() {\n  return (\n    <SectionList\n      sections={SECTIONS}\n      keyExtractor={(i) => i.id}\n      renderSectionHeader={({ section }) => <Text>{section.title}</Text>}\n      renderItem={({ item }) => <Text>{item.label}</Text>}\n    />\n  );\n}`,
          expectedOutput: 'Interactive SectionList rendered on Mobile Screen',
          lineByLine: [
            { line: 'sections={[{ title: ..., data: [...] }]}', explanation: 'Follows mandatory `SectionList` section schema (`data` array).' }
          ],
          exercise: {
            title: 'SectionList Group Data Shape',
            question: 'Build a `SectionList` component rendering `[{ title: "Core", data: [{ id: "1", name: "Hooks" }] }]` with `renderSectionHeader`.',
            requirements: ['Use `SectionList` with `sections`, `keyExtractor`, `renderSectionHeader`, and `renderItem`'],
            starterCode: `import { SectionList, Text } from 'react-native';\nexport default function TrackSections() {\n  // TODO\n}`,
            hint: 'Provide `sections={[{ title: "Core", data: [{ id: "1", name: "Hooks" }] }]}`.',
            testCases: [{ input: '', expectedOutput: 'Interactive SectionList rendered on Mobile Screen' }],
            solutionCode: `import { SectionList, Text } from 'react-native';\nexport default function TrackSections() {\n  const sections = [{ title: 'Core', data: [{ id: '1', name: 'Hooks' }] }];\n  return (\n    <SectionList\n      sections={sections}\n      keyExtractor={(i) => i.id}\n      renderSectionHeader={({ section }) => <Text>{section.title}</Text>}\n      renderItem={({ item }) => <Text>{item.name}</Text>}\n    />\n  );\n}`,
            solutionExplanation: 'Virtualizes multi-category lists cleanly in native memory.'
          },
          mcqs: [
            { q: 'Mandatory array key inside each object of `SectionList` `sections` prop?', opts: ['`items`', '`data` (`{ title: "May", data: [...] }`)!', '`rows`', '`children`'], ans: 1, exp: '`SectionList` looks strictly for `.data` per section object.' },
            { q: 'How enable sticky category headers consistently on BOTH iOS and Android in `SectionList`?', opts: ['CSS `position: sticky`', 'Pass `stickySectionHeadersEnabled={true}` (Android defaults `false` vs iOS `true`)!', 'Wrap in Stack', 'Requires Modal'], ans: 1, exp: 'Platform defaults differ—set explicitly for parity!' },
            { q: 'Safe rule for using plain `<ScrollView>` vs `<FlatList>` / `<SectionList>`?', opts: ['Same everywhere', 'Use `ScrollView` solely for fixed bounded views (<~20 items); use `FlatList`/`SectionList` for dynamic lists!', 'Never use `ScrollView`', 'Android forbids `ScrollView`'], ans: 1, exp: 'Prevents unbounded DOM/native node inflation.' },
            { q: 'How prevent horizontal `<ScrollView horizontal>` cards from trapping vertical screen scrolls cleanly?', opts: ['Disable scroll', 'Use `showsHorizontalScrollIndicator={false}` and place cleanly as `ListHeaderComponent` inside outer `FlatList`!', 'Nest 2 vertical ScrollViews', 'Add `zIndex`'], ans: 1, exp: 'Horizontal ScrollViews inside vertical FlatLists work seamlessly together.' },
            { q: 'Component added inside `RefreshControl` on `ScrollView`/`FlatList` for custom brand spinner colors?', opts: ['`tintColor` (iOS) + `colors={["#0284c7"]}` (Android)!', '`spinnerColor`', '`loadingStyle`', '`borderColor`'], ans: 0, exp: '`RefreshControl` accepts platform-specific color props cleanly.' }
          ]
        },
        {
          id: 'rn-drawer-tabview-headers',
          title: 'Drawer Navigation, Header Actions & Swipeable Top Tabs',
          chapterTitle: 'Chapter 2: Lists, Forms & Navigation',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-profile',
          subtopics: ['Customizing Stack headerRight & navigation.setOptions', 'Drawer Navigator vs Bottom Tabs', 'react-native-tab-view Material top tabs', 'Safe header button hit targets'],
          shortSummary: 'Build accessible native headers (`headerRight`), side Drawer menus, and swipeable top `TabView` segments without gesture conflicts.',
          whyImportant: 'Updating `headerRight` actions cleanly with `useLayoutEffect` + `navigation.setOptions` prevents single-frame header flicker.',
          realWorldUse: 'Account side drawers, multi-tab topic details (`Learn | Examples | Practice`), and Save buttons in top bars.',
          explanation: [
            'Configure dynamic screen header buttons inside `useLayoutEffect(() => { navigation.setOptions({ headerRight: ... }); }, [navigation, saved])` so UI updates before paint without popping flashes!',
            'Keep interactive `<Pressable hitSlop={8}>` header buttons comfortably sized and labeled for accessibility.'
          ],
          howItWorks: 'Native Stack maps `headerRight` directly into iOS `UIBarButtonItem` / Android `Toolbar` overlays smoothly.',
          syntax: `useLayoutEffect(() => { navigation.setOptions({ title, headerRight: () => <BookmarkBtn /> }); }, [navigation, title]);`,
          keyRules: ['Set header options dynamically inside `useLayoutEffect` rather than mutating during render.', 'Test edge swipe-back gestures cleanly when adding Drawer or horizontal TabView swipes.'],
          commonMistakes: ['Calling `navigation.setOptions(...)` directly inside component body triggers React setState-during-render warnings!', 'Using bottom `Tabs` alongside left-edge Drawer swipes without configuring gesture edges causes accidental drawer opens when swiping Back!'],
          terminology: [
            { term: 'headerRight', definition: 'React Navigation option injecting interactive React Native action controls safely inside native navigation bars.' },
            { term: 'useLayoutEffect', definition: 'Synchronous React commit hook running header updates immediately before frame paint to prevent title flicker.' }
          ],
          code: `import { Pressable, Text } from 'react-native';\n\nexport default function HeaderSaveAction({ onSave }) {\n  return (\n    <Pressable hitSlop={8} accessibilityRole="button" onPress={onSave}>\n      <Text>Save</Text>\n    </Pressable>\n  );\n}`,
          expectedOutput: 'React Native Header Action rendered on Mobile Screen',
          lineByLine: [
            { line: 'hitSlop={8}', explanation: 'Keeps compact nav bar icon targets easy to tap comfortably.' }
          ],
          exercise: {
            title: 'Accessible Header Bookmark Action',
            question: 'Create `HeaderStar({ starred, onToggle })` rendering `<Pressable accessibilityRole="button" onPress={onToggle}><Text>{starred ? "Saved" : "Save"}</Text></Pressable>`.',
            requirements: ['Wire `accessibilityRole="button"` and `onPress` cleanly'],
            starterCode: `import { Pressable, Text } from 'react-native';\nexport default function HeaderStar({ starred, onToggle }) {\n  // TODO\n}`,
            hint: 'Render `<Pressable hitSlop={8} accessibilityRole="button" onPress={onToggle}><Text>{starred ? "Saved" : "Save"}</Text></Pressable>`.',
            testCases: [{ input: '', expectedOutput: 'React Native Header Action rendered on Mobile Screen' }],
            solutionCode: `import { Pressable, Text } from 'react-native';\nexport default function HeaderStar({ starred, onToggle }) {\n  return (\n    <Pressable hitSlop={8} accessibilityRole="button" onPress={onToggle}>\n      <Text>{starred ? 'Saved' : 'Save'}</Text>\n    </Pressable>\n  );\n}`,
            solutionExplanation: 'Clean accessible header slot button.'
          },
          mcqs: [
            { q: 'Why call `navigation.setOptions({ headerRight })` inside `useLayoutEffect` instead of directly inside component render body?', opts: ['Faster CSS', 'Updates header synchronously before paint AND eliminates React "Cannot update Header while rendering Screen" warnings!', 'Enables Drawer', 'Hides StatusBar'], ans: 1, exp: 'Standard React Navigation pattern for dynamic screen actions.' },
            { q: 'UX collision when putting a swipe-open left `Drawer` around an iOS `NativeStack` screen?', opts: ['No conflict', 'Left-edge horizontal swipe tries to BOTH pop back iOS stack AND open Drawer—disable `swipeEnabled` on detail screens!', 'Crash on Android', 'Resets state'], ans: 1, exp: 'Keep Drawer enabled strictly on top-level root tabs!' },
            { q: 'How disable system back header smoothly inside an onboarding screen in React Navigation?', opts: ['`headerShown: false`', '`options={{ headerBackVisible: false, gestureEnabled: false }}`!', '`StatusBar.hidden`', '`opacity: 0`'], ans: 1, exp: 'Locks step flows intentionally where needed.' },
            { q: 'Why include `hitSlop={10}` on top-right header icons in iOS/Android nav bars?', opts: ['Bigger font', 'Makes small toolbar icons hit cleanly within 44pt/48dp comfort zones!', 'Adds background blur', 'Saves Hermes RAM'], ans: 1, exp: 'Improves one-handed top-corner reach.' },
            { q: 'Component pattern for Android/Material swipeable top tabs (`Overview | Reviews`)?', opts: ['`BottomTabBar`', '`react-native-tab-view` (or `@react-navigation/material-top-tabs`)!', '`Picker`', '`Modal`'], ans: 1, exp: 'Provides smooth spring indicator swipes synced with pager views.' }
          ]
        }
      ]
    },
    {
      id: 'rn-m3-api-state-storage',
      title: 'Module 3: REST APIs, State Management, Secure Storage & SQLite',
      description: 'Build Abort-safe REST data screens, Zustand/TanStack Query state, MMKV/AsyncStorage/SecureStore tokens, SQLite offline sync, and Production Cart flows.',
      topics: [
        {
          id: 'rn-rest-api',
          title: 'useEffect, fetch() & AbortController — Live REST API Screen',
          chapterTitle: 'Chapter 3: Networking, State & Storage',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'flutter-rest-api',
          subtopics: ['fetch() + res.ok check', 'AbortController cleanup in useEffect', 'NetInfo offline banners & retry UI', 'React Query caching & pull-to-refresh'],
          shortSummary: 'Fetch JSON REST APIs safely inside React Native with `res.ok`, `AbortController` unmount cleanup, and clear Loading/Error/Retry screens live on Mobile Screen.',
          whyImportant: 'Un-aborted async fetches resolving after users swipe Back trigger race conditions and stale UI updates; omitting `res.ok` treats HTTP 500 HTML pages as JSON!',
          realWorldUse: 'User directories, news feeds, live search, and dashboard syncing.',
          explanation: [
            'Inside `useEffect`, create `const ac = new AbortController()`, pass `{ signal: ac.signal }` into `fetch`, validate `if (!res.ok) throw ...`, and return `() => ac.abort()`!',
            'Notice in Android Emulator debugging: `http://localhost:3000` points to the *phone itself*—use `http://10.0.2.2:3000` on Android AVD or your LAN IP / HTTPS tunnel!'
          ],
          howItWorks: '`AbortController.abort()` cancels in-flight HTTP calls safely on navigation back, ignoring intentional `AbortError` catches cleanly.',
          syntax: `useEffect(() => { const ac = new AbortController(); load(ac.signal); return () => ac.abort(); }, []);`,
          keyRules: ['Always check `res.ok` before `.json()` and cancel in-flight requests on unmount.', 'Use `TanStack Query` cleanly in production apps for caching, deduplication, and `refetch()`.'],
          commonMistakes: ['Calling `fetch("http://localhost:4000")` inside an Android Emulator fails silently (`Network request failed`)—localhost on Android Emulator is the phone, not your laptop (`10.0.2.2`)!', 'Plain `http://` URLs blocked by iOS ATS & Android Cleartext Security in release builds—always ship HTTPS!'],
          terminology: [
            { term: '10.0.2.2', definition: 'Android Emulator alias pointing cleanly back to the developer host machine’s `127.0.0.1`.' },
            { term: 'ATS (App Transport Security)', definition: 'iOS OS security policy blocking unencrypted `http://` network requests in production builds.' }
          ],
          code: `import { useEffect, useState } from 'react';\nimport { ActivityIndicator, Text, View } from 'react-native';\n\nexport default function UsersScreen() {\n  const [loading, setLoading] = useState(true);\n  const [users, setUsers] = useState([]);\n\n  useEffect(() => {\n    fetch('https://api.app.dev/users')\n      .then((r) => r.json())\n      .then((d) => { setUsers(d); setLoading(false); });\n  }, []);\n\n  if (loading) return <ActivityIndicator />;\n  return <View><Text>Users: {users.length}</Text></View>;\n}`,
          expectedOutput: 'Interactive React Native REST API Screen on Mobile',
          lineByLine: [
            { line: 'if (loading) return <ActivityIndicator />;', explanation: 'Shows native OS spinner (`UIActivityIndicatorView` / `ProgressBar`) while pending.' }
          ],
          exercise: {
            title: 'Abort & Status Safe Fetch Router',
            question: 'Write JS `resolveFetch(resOk, errName)` returning `"ABORTED"` for `"AbortError"`, `"HTTP_ERR"` if `!resOk`, else `"OK"` (`stdin`: `true|AbortError`).',
            requirements: ['Suppress `AbortError` cleanly without treating cancel as server failure'],
            starterCode: `function resolveFetch(resOk, errName) {\n  // TODO\n}\nconst [ok, err = ''] = (stdin || 'false|None').trim().split('|');\nconsole.log(resolveFetch(ok === 'true', err));`,
            hint: 'Return `errName === "AbortError" ? "ABORTED" : (!resOk ? "HTTP_ERR" : "OK")`.',
            testCases: [
              { input: 'true|AbortError', expectedOutput: 'ABORTED' },
              { input: 'false|None', expectedOutput: 'HTTP_ERR' },
              { input: 'true|None', expectedOutput: 'OK' }
            ],
            solutionCode: `function resolveFetch(resOk, errName) {\n  if (errName === 'AbortError') return 'ABORTED';\n  return resOk ? 'OK' : 'HTTP_ERR';\n}\nconst [ok, err = ''] = (stdin || 'false|None').trim().split('|');\nconsole.log(resolveFetch(ok === 'true', err));`,
            solutionExplanation: 'Prevents flashing scary errors when users swipe back mid-fetch.'
          },
          mcqs: [
            { q: 'Why does `fetch("http://localhost:3000/api")` fail immediately on Android Emulator when your Node API runs on port 3000?', opts: ['Blocked by Android CSS', 'Inside the emulator, `localhost` means the Android VM itself—use `http://10.0.2.2:3000` (or LAN IP)!', 'Android forbids JSON', 'Needs `Pressable`'], ans: 1, exp: '`10.0.2.2` routes to the host development machine cleanly.' },
            { q: 'Why do plain `http://` staging APIs suddenly break inside TestFlight / Play Internal release builds?', opts: ['Missing Metro', 'iOS App Transport Security (ATS) & Android Cleartext restrictions block non-HTTPS traffic in release builds!', 'Hermes removes fetch', 'Wrong headers'], ans: 1, exp: 'Serve all production/staging APIs over HTTPS cleanly.' },
            { q: 'Why check `err.name === "AbortError"` inside `fetch().catch()`?', opts: ['Logs faster', 'Prevents showing a fake red `"Network failed"` error screen when `AbortController.abort()` canceled cleanly on Back!', 'Retries POST', 'Saves battery'], ans: 1, exp: 'Distinguishes user cancel from true outage.' },
            { q: 'What problem does **TanStack Query (React Query)** solve better than raw `useEffect` fetches across 10 RN screens?', opts: ['Builds APK', 'Automatic request deduplication, stale-while-revalidate caching, foreground `AppState` refocus, & retry!', 'Replaces Yoga', 'Replaces JSX'], ans: 1, exp: 'Eliminates manual `loading/error/data` boilerplate.' },
            { q: 'Why call `if (!res.ok) throw new Error(...)` BEFORE `await res.json()`?', opts: ['Smaller object', 'Prevents `SyntaxError: Unexpected token <` crashing the app when a gateway emits an HTML 502/503 page!', 'Faster parse', 'Required by Expo'], ans: 1, exp: 'Always inspect HTTP status cleanly first.' }
          ]
        },
        {
          id: 'rn-cart-prod',
          title: 'Global State (Context/Zustand) & Production Cart Screen',
          chapterTitle: 'Chapter 3: Networking, State & Storage',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-cart',
          subtopics: ['Zustand atomic selectors vs wide Context re-renders', 'Derived cart quantity & totals', 'Idempotent quantity updates', 'Production Cart UI live'],
          shortSummary: 'Manage shared shopping cart & UI state cleanly with selector-based Zustand stores (or split React Context), computing derived totals cleanly live on Mobile Screen.',
          whyImportant: 'Putting fast-changing cart/theme values into one huge Context forces every subscribed screen in the navigation stack to re-render needlessly.',
          realWorldUse: 'E-commerce carts, offline favorite queues, auth user slices, and filter bars.',
          explanation: [
            'Subscribe strictly to atomic slices in Zustand (`const qty = useCartStore((s) => s.qty)`)—leaving components unaffected by unrelated store changes!',
            'Compute derived values (`total = items.reduce(...)`) directly inside selectors rather than storing duplicate totals.'
          ],
          howItWorks: 'Zustand stores live outside React component trees and notify ONLY components whose strict `selector(state)` result actually changed (`Object.is`).',
          syntax: `const total = useCart((s) => s.items.reduce((a, b) => a + b.price * b.qty, 0));`,
          keyRules: ['Use atomic selectors (`(s) => s.count`) so unrelated UI sections skip re-rendering.', 'Never track duplicate `totalPrice` state alongside `items`.'],
          commonMistakes: ['Destructuring `const { items, user } = useCartStore()` without a selector subscribes the component to EVERY store mutation!', 'Forgetting `useShallow` when selecting derived arrays/objects creates infinite loops in Zustand v5!'],
          terminology: [
            { term: 'Atomic Selector', definition: 'Narrow store accessor rebuilding a component strictly when its exact slice value changes.' },
            { term: 'useShallow', definition: 'Zustand helper shallow-comparing multi-field selector objects safely without needless re-renders.' }
          ],
          code: `import { useState } from 'react';\nimport { Pressable, Text, View } from 'react-native';\n\nexport default function CartScreen() {\n  const [qty, setQty] = useState(2);\n  const price = 49;\n  return (\n    <View>\n      <Text>Wireless Mouse x{qty}</Text>\n      <Text>Total: \${qty * price}</Text>\n      <Pressable onPress={() => setQty((q) => q + 1)}>\n        <Text>+ Add</Text>\n      </Pressable>\n    </View>\n  );\n}`,
          expectedOutput: 'Interactive React Native Cart on Mobile Screen',
          lineByLine: [
            { line: 'Total: ${qty * price}', explanation: 'Derives checkout subtotal directly cleanly from `qty`.' }
          ],
          exercise: {
            title: 'Derived Cart Subtotal & Count',
            question: 'Compute `{ qtySum, cents }` JSON cleanly from `"1000:2,500:3"` (`priceCents:qty` items) in `stdin`.',
            requirements: ['Derive sum cleanly via `.reduce` cleanly without duplicate state'],
            starterCode: `function calcCart(raw) {\n  // TODO\n}\nconsole.log(JSON.stringify(calcCart((stdin || '1000:2,500:3').trim())));`,
            hint: 'Split items by `,`, then `:` -> accumulate `qtySum` and `cents += p * q`.',
            testCases: [
              { input: '1000:2,500:3', expectedOutput: '{"qtySum":5,"cents":3500}' },
              { input: '2500:1', expectedOutput: '{"qtySum":1,"cents":2500}' }
            ],
            solutionCode: `function calcCart(raw) {\n  let qtySum = 0;\n  let cents = 0;\n  for (const part of raw.split(',')) {\n    const [p, q] = part.split(':').map(Number);\n    qtySum += q;\n    cents += p * q;\n  }\n  return { qtySum, cents };\n}\nconsole.log(JSON.stringify(calcCart((stdin || '1000:2,500:3').trim())));`,
            solutionExplanation: 'Computes exact item counts and integer-cent totals cleanly.'
          },
          mcqs: [
            { q: 'Why does `const state = useStore();` without a selector hurt performance in large RN screens?', opts: ['No effect', 'Subscribes the entire screen to EVERY field in the store—select narrowly via `useStore((s) => s.count)`!', 'Breaks Hermes', 'Throws ZustandError'], ans: 1, exp: 'Atomic selectors keep frame times crisp.' },
            { q: 'Why prefer Zustand (or split Contexts) over a giant root `AppContext` holding auth, cart, modals, and filters?', opts: ['Shorter JS', 'Toggling a modal in a monolithic Context needlessly re-renders deep background tab screens!', 'Unsupported on iOS', 'Uses SQL'], ans: 1, exp: 'Avoids global cascade renders across stacked screens.' },
            { q: 'In Zustand v5, what utility prevents `"Maximum update depth exceeded"` when returning `{ a, b }` from a selector?', opts: ['`useEffect`', '`useShallow((s) => ({ a: s.a, b: s.b }))`!', '`JSON.stringify`', '`useRef`'], ans: 1, exp: 'Returning fresh objects from plain selectors compares unequally unless wrapped in `useShallow`.' },
            { q: 'Why calculate money totals in integer **cents** (`4900`) rather than floating-point dollars (`49.00`)?', opts: ['Faster UI', 'Prevents `0.1 + 0.2 === 0.30000000000000004` IEEE-754 checkout rounding errors!', 'Smaller JSON', 'Required by Stripe only'], ans: 1, exp: 'Always keep currency arithmetic in integer minor units.' },
            { q: 'What ensures Zustand cart contents survive app cold restarts automatically?', opts: ['`useState`', '`persist` middleware backed by synchronous MMKV or `AsyncStorage`!', '`FlatList`', '`SafeAreaView`'], ans: 1, exp: 'Restores cart cleanly on launch (with hydration gate).' }
          ]
        },
        {
          id: 'rn-storage-secure-mmkv',
          title: 'AsyncStorage, Fast MMKV, SecureStore & SQLite Offline Data',
          chapterTitle: 'Chapter 3: Networking, State & Storage',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-login',
          subtopics: ['AsyncStorage async string limits', 'react-native-mmkv synchronous JSI storage', 'expo-secure-store Keychain/Keystore auth tokens', 'expo-sqlite & Drizzle relational local DB'],
          shortSummary: 'Choose the right mobile persistence tier cleanly: `expo-secure-store` for JWT secrets, `MMKV`/`AsyncStorage` for lightweight settings, and `expo-sqlite` for relational offline records.',
          whyImportant: 'Saving auth tokens in unencrypted `AsyncStorage` exposes user credentials in plain SQLite/RocksDB files on device backups!',
          realWorldUse: 'Encrypted session persistence, dark-mode flags, offline forms, and cached catalogs.',
          explanation: [
            'Follow strict security tiering: **tokens/secrets -> `expo-secure-store`** (iOS Keychain + Android Keystore); **preferences -> synchronous JSI `MMKV`** (or `AsyncStorage`); **large structured collections -> `expo-sqlite`**!',
            'Wait cleanly on async `AsyncStorage.getItem` / hydrated state before displaying protected screens so users never flash onto Login for 200ms (`SplashScreen.preventAutoHideAsync()`).'
          ],
          howItWorks: 'MMKV executes memory-mapped C++ reads synchronously via JSI without async Promise bridges, while SecureStore encrypts payloads using OS hardware keystores.',
          syntax: `await SecureStore.setItemAsync('refreshToken', token); // OS Keychain / EncryptedSharedPreferences`,
          keyRules: ['NEVER store auth tokens or secrets in `AsyncStorage` or unencrypted `MMKV`.', 'Hold `SplashScreen` cleanly until local auth/theme hydration resolves on cold boot.'],
          commonMistakes: ['Leaving `AsyncStorage` storing multi-megabyte image arrays or sensitive JWT secrets!', 'Assuming `expo-secure-store` holds huge objects (iOS/Android impose ~2KB size limits—store small tokens only!).'],
          terminology: [
            { term: 'expo-secure-store', definition: 'Hardware-backed Keychain (iOS) and EncryptedSharedPreferences (Android) API for sensitive small tokens.' },
            { term: 'MMKV', definition: 'JSI-backed C++ key-value store running up to ~30x faster than async `AsyncStorage`.' }
          ],
          code: `function routePersistenceTier(keyName) {\n  if (keyName === 'refreshToken' || keyName === 'pin') return 'SecureStore';\n  if (keyName === 'offlineOrders') return 'SQLite';\n  return 'MMKV';\n}\nconsole.log(routePersistenceTier('refreshToken'));\nconsole.log(routePersistenceTier('offlineOrders'));`,
          expectedOutput: 'SecureStore\nSQLite',
          lineByLine: [
            { line: "keyName === 'refreshToken' -> 'SecureStore'", explanation: 'Guards credentials cleanly in encrypted OS storage.' }
          ],
          exercise: {
            title: 'Mobile Storage Router',
            question: 'Write JS `pickRnStorage(kind)` mapping `"jwt"` -> `"SecureStore"`, `"notes"` -> `"SQLite"`, else `"MMKV"` (`stdin`).',
            requirements: ['Enforce hardware-backed protection on auth tokens'],
            starterCode: `function pickRnStorage(kind) {\n  // TODO\n}\nconsole.log(pickRnStorage((stdin || 'jwt').trim()));`,
            hint: 'Check `"jwt"` then `"notes"` cleanly.',
            testCases: [
              { input: 'jwt', expectedOutput: 'SecureStore' },
              { input: 'notes', expectedOutput: 'SQLite' },
              { input: 'theme', expectedOutput: 'MMKV' }
            ],
            solutionCode: `function pickRnStorage(kind) {\n  if (kind === 'jwt') return 'SecureStore';\n  if (kind === 'notes') return 'SQLite';\n  return 'MMKV';\n}\nconsole.log(pickRnStorage((stdin || 'jwt').trim()));`,
            solutionExplanation: 'Segregates secrets cleanly from UI flags and queryable local tables.'
          },
          mcqs: [
            { q: 'Why NEVER put a user’s OAuth `refreshToken` inside plain `AsyncStorage`?', opts: ['Async is slow', '`AsyncStorage` is completely unencrypted—use `expo-secure-store` / Keychain cleanly!', 'Limited to 10 chars', 'Deleted on reboot'], ans: 1, exp: 'Encrypt secrets natively on disk.' },
            { q: 'Why does `AsyncStorage` cause brief Login UI flashes on cold app boot unless handled?', opts: ['Broken UI', '`AsyncStorage.getItem` is asynchronous—keep Splash visible cleanly until `hydrated === true`!', 'Fails on iOS', 'Uses wrong font'], ans: 1, exp: 'Or read synchronously via `MMKV` / await `SplashScreen.hideAsync()`.' },
            { q: 'Practical size limit warning when storing large JSON blobs inside `expo-secure-store`?', opts: ['1GB limit', 'Intended strictly for small tokens/keys (~2KB safe limit)—store big models in SQLite!', 'Only integers', 'iOS-only'], ans: 1, exp: 'Never dump huge profiles into Keychain slots.' },
            { q: 'Why does **MMKV** outperform stock `AsyncStorage` dramatically for persisted Zustand stores?', opts: ['Uses SQL', 'Sync C++ memory-mapped JSI access without JSON async serialization latency!', 'Stores on server', 'Replaces JSX'], ans: 1, exp: 'Zero flicker synchronous state hydration.' },
            { q: 'Which library adds transactional relational querying (`JOIN`, `INDEX`) locally inside Expo apps?', opts: ['`SafeAreaView`', '`expo-sqlite` (optionally paired with Drizzle ORM)!', '`Pressable`', '`NetInfo`'], ans: 1, exp: 'Handles complex offline datasets reliably.' }
          ]
        },
        {
          id: 'rn-auth-biometrics-security',
          title: 'Mobile Authentication, OAuth PKCE, Biometrics & Token Refresh',
          chapterTitle: 'Chapter 3: Networking, State & Storage',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-login',
          subtopics: ['OAuth 2.0 PKCE + expo-auth-session (no clientSecret!)', 'Single-flight 401 token refresh interceptor', 'expo-local-authentication FaceID / Fingerprint', 'Hardened SSL & secret hygiene'],
          shortSummary: 'Implement secure mobile OAuth with PKCE (never storing OAuth client secrets inside bundles!), single-flight 401 token refreshes, and FaceID/Fingerprint prompts.',
          whyImportant: 'Any secret string bundled inside an `.ipa`/`.apk` can be extracted with `strings` or decompiled in seconds—mobile apps are **public clients**!',
          realWorldUse: 'Sign in with Google/Apple, banking biometric unlock, and automatic token rotation.',
          explanation: [
            'Never put an OAuth `client_secret` inside React Native JS code (`EXPO_PUBLIC_*` variables are shipped plaintext in the bundle!). Use **Authorization Code + PKCE** via OS system browsers (`ASWebAuthenticationSession` / Chrome Custom Tabs), NEVER embedded WebViews!',
            'Coalesce concurrent `401` refresh retries into a single-flight `refreshPromise` so launching 4 parallel screen API calls on boot doesn’t invalidate rotating refresh tokens.'
          ],
          howItWorks: 'System browser OAuth sessions share user password managers safely and isolate third-party cookies cleanly away from the app’s JS context.',
          syntax: `// Public Mobile Rule: EXPO_PUBLIC_* is bundled plaintext! Never ship secrets in mobile JS.`,
          keyRules: ['Use system browsers + PKCE (`expo-auth-session`), never embedded WebViews for Google/Apple login.', 'Never store API private secrets in `.env` `EXPO_PUBLIC_*` variables.'],
          commonMistakes: ['Google blocks OAuth completely inside embedded `WebView` components (`disallowed_useragent`)!', 'Putting Stripe secret keys (`sk_live_...`) inside `EXPO_PUBLIC_STRIPE_SECRET` exposes them to anyone unpacking the `.apk`!'],
          terminology: [
            { term: 'Public Client (PKCE)', definition: 'OAuth 2.0 flow proving dynamically generated code verifier possession cleanly without needing secret client credentials.' },
            { term: 'Biometric Bypass Guard', definition: 'Backing biometric unlock with Keychain hardware authentication rather than naive `if (bioOk) showScreen()` booleans.' }
          ],
          code: `function evalMobileEnv(keyName) {\n  if (keyName.includes('SECRET') || keyName.includes('PRIVATE')) return 'SERVER_ONLY_BLOCKED';\n  return 'SAFE_PUBLIC_URL';\n}\nconsole.log(evalMobileEnv('EXPO_PUBLIC_API_URL'));\nconsole.log(evalMobileEnv('EXPO_PUBLIC_STRIPE_SECRET'));`,
          expectedOutput: 'SAFE_PUBLIC_URL\nSERVER_ONLY_BLOCKED',
          lineByLine: [
            { line: "keyName.includes('SECRET')", explanation: 'Blocks secret credentials from ever entering client JS bundles.' }
          ],
          exercise: {
            title: 'Single-Flight Refresh Guard',
            question: 'Return `"REUSE_INFLIGHT"` if `refreshActive === true` else `"START_REFRESH"` from JS `nextRefresh(refreshActive, isRefreshUrl)` (return `"LOGOUT_401"` if `isRefreshUrl` itself hit 401!) (`stdin`).',
            requirements: ['Handle recursive `/refresh` 401 failure and single-flight coalescing cleanly'],
            starterCode: `function nextRefresh(refreshActive, isRefreshUrl) {\n  // TODO\n}\nconst [a, b] = (stdin || 'true|false').trim().split('|');\nconsole.log(nextRefresh(a === 'true', b === 'true'));`,
            hint: 'Return `isRefreshUrl ? "LOGOUT_401" : (refreshActive ? "REUSE_INFLIGHT" : "START_REFRESH")`.',
            testCases: [
              { input: 'false|true', expectedOutput: 'LOGOUT_401' },
              { input: 'true|false', expectedOutput: 'REUSE_INFLIGHT' },
              { input: 'false|false', expectedOutput: 'START_REFRESH' }
            ],
            solutionCode: `function nextRefresh(refreshActive, isRefreshUrl) {\n  if (isRefreshUrl) return 'LOGOUT_401';\n  return refreshActive ? 'REUSE_INFLIGHT' : 'START_REFRESH';\n}\nconst [a, b] = (stdin || 'true|false').trim().split('|');\nconsole.log(nextRefresh(a === 'true', b === 'true'));`,
            solutionExplanation: 'Prevents both infinite `/refresh` 401 loops and concurrent refresh collisions.'
          },
          mcqs: [
            { q: 'Why does `EXPO_PUBLIC_OPENAI_SECRET=...` inside `.env` create a critical security leak in mobile apps?', opts: ['No issue', 'Metro embeds ALL `EXPO_PUBLIC_*` values plaintext inside JS bundles readable from downloaded `.apk`/`.ipa` archives!', 'Crashes Android', 'Slows Hermes'], ans: 1, exp: 'Route secret third-party calls cleanly through your backend BFF server!' },
            { q: 'Why MUST OAuth login in React Native launch system browsers (`ASWebAuthenticationSession` / Custom Tabs) instead of `<WebView>`?', opts: ['Better colors', 'Google/Apple block embedded WebViews AND system browsers protect user passwords cleanly!', 'Faster Wi-Fi', 'Disables FaceID'], ans: 1, exp: 'RFC 8252 mandates system browser agents for native app OAuth.' },
            { q: 'What breaks App Store review on iOS if you offer `"Sign in with Google"` in your app?', opts: ['Nothing', 'Apple requires offering **"Sign in with Apple"** prominently alongside third-party social logins!', 'Google gets removed', 'Dark mode stops'], ans: 1, exp: 'App Store Guideline 4.8 mandates Sign in with Apple.' },
            { q: 'If 5 parallel API calls return `401` on launch simultaneously, what breaks if each triggers its own `/auth/refresh`?', opts: ['Slow FPS', 'Rotating refresh token reuse detection revokes the entire user session immediately—use single-flight Promise sharing!', 'Runs offline', 'Ignores HTTPS'], ans: 1, exp: 'Await one shared `refreshInFlight` promise across callers.' },
            { q: 'Why NEVER put `isRefreshEndpoint` through the same 401 auto-refresh retry interceptor?', opts: ['Extra bytes', 'Causes an infinite recursive 401 loop—force logout cleanly when `/refresh` itself fails!', 'Breaks JSON', 'Crashes Flexbox'], ans: 1, exp: 'Check `!url.endsWith("/refresh")` prior to retrying.' }
          ]
        },
        {
          id: 'rn-tanstack-query-offline',
          title: 'TanStack Query, Optimistic Mutations & AppState Refetching',
          chapterTitle: 'Chapter 3: Networking, State & Storage',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'flutter-rest-api',
          subtopics: ['useQuery caching & queryKey hierarchy', 'Wiring AppState focusManager + NetInfo onlineManager', 'Optimistic likes/bookmarks with rollback onError', 'Stale-while-revalidate instant UI'],
          shortSummary: 'Eliminate loading spinners on revisit and sync stale mobile screens automatically on foreground resume using TanStack Query (`focusManager` + `onlineManager`).',
          whyImportant: 'Mobile users background apps constantly—wiring `AppState` and `NetInfo` into TanStack Query automatically refreshes stale screens cleanly when connectivity returns!',
          realWorldUse: 'Offline-resilient likes/bookmarks, feed caching, and background resume syncing.',
          explanation: [
            'Configure `focusManager.setFocused(status === "active")` via `AppState.addEventListener("change", ...)` so stale queries refresh quietly whenever users switch back into your app!',
            'For instant likes/bookmarks, snapshot prior cache in `onMutate`, apply the optimistic value, and roll back cleanly in `onError` + invalidate in `onSettled`.'
          ],
          howItWorks: 'Query keys (`["tracks", slug]`) deduplicate simultaneous callers cleanly and manage background stale revalidation transparently.',
          syntax: `useMutation({ onMutate: async () => { await qc.cancelQueries(...); ... }, onError: rollback, onSettled: invalidate })`,
          keyRules: ['Bridge `AppState` and `NetInfo` listeners cleanly into TanStack Query `focusManager` / `onlineManager` in RN.', 'Always call `cancelQueries` inside optimistic `onMutate` and restore `previous` snapshot inside `onError`.'],
          commonMistakes: ['Assuming `window.focus` automatically refreshes React Query in React Native (RN lacks browser `window.focus` events—you MUST bind `AppState`!).', 'Forgetting `onError` rollback leaves UI falsely showing saved bookmarks after API 500 errors!'],
          terminology: [
            { term: 'focusManager', definition: 'TanStack Query adapter notified via `AppState` when iOS/Android users foreground the mobile app.' },
            { term: 'Optimistic Rollback', definition: 'Saving pre-mutation cached data in `onMutate` so `onError` reverts failed writes cleanly.' }
          ],
          code: `import { Text, View } from 'react-native';\n\nexport default function OptimisticBookmark({ saved, pending }) {\n  return (\n    <View>\n      <Text>{saved ? 'Bookmarked' : 'Save Topic'} {pending ? '(Syncing...)' : ''}</Text>\n    </View>\n  );\n}`,
          expectedOutput: 'Interactive Optimistic Query Card rendered on Mobile Screen',
          lineByLine: [
            { line: 'saved ? ... : ...', explanation: 'Renders instant optimistic UI state cleanly while syncing asynchronously.' }
          ],
          exercise: {
            title: 'Optimistic Mutation Status View',
            question: 'Create `BookmarkRow({ title, bookmarked })` displaying `<View><Text>{title}: {bookmarked ? "Saved" : "Idle"}</Text></View>`.',
            requirements: ['Render crisp stateful label cleanly'],
            starterCode: `import { Text, View } from 'react-native';\nexport default function BookmarkRow({ title, bookmarked }) {\n  // TODO\n}`,
            hint: 'Return `<View><Text>{title}: {bookmarked ? "Saved" : "Idle"}</Text></View>`.',
            testCases: [{ input: '', expectedOutput: 'Interactive Optimistic Query Card rendered on Mobile Screen' }],
            solutionCode: `import { Text, View } from 'react-native';\nexport default function BookmarkRow({ title, bookmarked }) {\n  return <View><Text>{title}: {bookmarked ? 'Saved' : 'Idle'}</Text></View>;\n}`,
            solutionExplanation: 'Presents optimistic bookmark toggle cleanly.'
          },
          mcqs: [
            { q: 'Why does TanStack Query `refetchOnWindowFocus` NOT trigger automatically in React Native without extra wiring?', opts: ['No Wi-Fi', 'Native mobile lacks browser `window.addEventListener("focus")`—bind `AppState.addEventListener` to `focusManager`!', 'Disabled on iOS', 'Only works with GraphQL'], ans: 1, exp: 'A ~5-line `focusManager` adapter enables native foreground refresh.' },
            { q: 'Why `await queryClient.cancelQueries({ queryKey })` inside optimistic `onMutate`?', opts: ['Clears cache', 'Stops an already in-flight GET response from overwriting your optimistic update moments later!', 'Logs errors', 'Deletes offline DB'], ans: 1, exp: 'Prevents stale GET races against optimistic writes.' },
            { q: 'What happens if `useMutation` fails cleanly and you returned `{ prev }` from `onMutate`?', opts: ['UI freezes', '`onError(err, vars, ctx)` restores `queryClient.setQueryData(key, ctx.prev)` immediately!', 'Deletes user', 'Retries 100x'], ans: 1, exp: 'Honest UI reverts seamlessly on network failures.' },
            { q: 'Why call `queryClient.clear()` cleanly during Logout?', opts: ['Faster Hermes', 'Prevents User B logging in next on the phone from seeing User A’s cached personalized queries!', 'Required by Apple', 'Cleans AsyncStorage'], ans: 1, exp: 'Critical shared-device privacy hygiene.' },
            { q: 'What does `onlineManager.setEventListener(...)` backed by `@react-native-community/netinfo` achieve automatically?', opts: ['Saves battery', 'Pauses queued fetches smoothly when offline in airplane mode and resumes automatically on reconnect!', 'Changes font', 'Builds OTA'], ans: 1, exp: 'First-class offline queue behavior in RN.' }
          ]
        },
        {
          id: 'rn-forms-rhf-zod',
          title: 'React Hook Form + Zod Schema Validation on Native Inputs',
          chapterTitle: 'Chapter 3: Networking, State & Storage',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-login',
          subtopics: ['Controller wrapping native TextInput', 'Zod client+server shared schemas', 'Zero re-render per keystroke', 'Inline accessible error announcements'],
          shortSummary: 'Build lag-free multi-field mobile forms using React Hook Form `<Controller>` and shared Zod schemas with instant inline error messages.',
          whyImportant: 'Re-rendering an entire heavy checkout form screen on every keystroke slows typing on budget Android devices—React Hook Form isolates input updates cleanly!',
          realWorldUse: 'Onboarding wizards, profile editors, shipping addresses, and password resets.',
          explanation: [
            'Because React Native `<TextInput>` lacks DOM `ref.value` HTML inputs, wrap fields cleanly in React Hook Form’s `<Controller name="email" control={control} render={({ field: { onChange, onBlur, value } }) => <TextInput ... />} />`.',
            'Pair `@hookform/resolvers/zod` with the exact same Zod schema rules enforced on your Node/Express API for zero validation mismatch!'
          ],
          howItWorks: '`Controller` tracks field registration and validation error messages without re-rendering unrelated sibling fields.',
          syntax: `<Controller control={control} name="email" render={({ field }) => <TextInput value={field.value} onChangeText={field.onChange} />} />`,
          keyRules: ['Use `<Controller>` for controlled native `<TextInput>`s rather than web `register(...)`.', 'Disable Submit while `isSubmitting` is true to stop double-tap form posts.'],
          commonMistakes: ['Spreading `...register("email")` directly onto React Native `<TextInput>` throws warnings/fails (`onChangeText` vs DOM `onChange`)!', 'Clearing error focus when `handleSubmit` rejects without displaying concise inline `errors.email.message` text.'],
          terminology: [
            { term: 'RHF Controller', definition: 'Wrapper bridging React Hook Form state onto non-DOM React Native `value` / `onChangeText` components.' },
            { term: 'Shared Zod Schema', definition: 'Validation contract reused identically on both mobile client and Express/Next API endpoints.' }
          ],
          code: `import { Text, TextInput, View } from 'react-native';\n\nexport default function ValidatedField({ value, error, onChange }) {\n  return (\n    <View>\n      <TextInput value={value} onChangeText={onChange} placeholder="Email" />\n      {error ? <Text>{error}</Text> : null}\n    </View>\n  );\n}`,
          expectedOutput: 'Interactive Validated Form Field rendered on Mobile Screen',
          lineByLine: [
            { line: '{error ? <Text>{error}</Text> : null}', explanation: 'Renders inline error safely avoiding `{0 && ...}` RN crashes.' }
          ],
          exercise: {
            title: 'Inline Validation Feedback Row',
            question: 'Create `FormInput({ label, value, errorText, onChange })` displaying label, `<TextInput>`, and optional error cleanly.',
            requirements: ['Guard `{errorText ? <Text>...</Text> : null}` cleanly without crashing on empty values'],
            starterCode: `import { Text, TextInput, View } from 'react-native';\nexport default function FormInput({ label, value, errorText, onChange }) {\n  // TODO\n}`,
            hint: 'Render `<Text>{label}</Text>`, `<TextInput value={value} onChangeText={onChange} />`, and `{errorText ? <Text>{errorText}</Text> : null}`.',
            testCases: [{ input: '', expectedOutput: 'Interactive Validated Form Field rendered on Mobile Screen' }],
            solutionCode: `import { Text, TextInput, View } from 'react-native';\nexport default function FormInput({ label, value, errorText, onChange }) {\n  return (\n    <View>\n      <Text>{label}</Text>\n      <TextInput value={value} onChangeText={onChange} />\n      {errorText ? <Text>{errorText}</Text> : null}\n    </View>\n  );\n}`,
            solutionExplanation: 'Standard accessible native form field building block.'
          },
          mcqs: [
            { q: 'Why does spreading `{...register("email")}` directly onto React Native `<TextInput>` NOT capture typing?', opts: ['Bug in Zod', '`register` emits web DOM `onChange(event)` instead of RN `onChangeText(string)`—wrap with RHF `<Controller>`!', 'TextInput requires FlatList', 'Slow Hermes'], ans: 1, exp: 'Use `<Controller>` with `onChangeText={field.onChange}` cleanly.' },
            { q: 'Primary UX win of React Hook Form over 8 separate `useState()` hooks on large checkout forms?', opts: ['Smaller bundle only', 'Typing in 1 field avoids re-rendering the other 7 fields + heavy headers on every single keystroke!', 'Disables autocorrect', 'Builds Android APK'], ans: 1, exp: 'Keeps typing instantaneous even on low-end phones.' },
            { q: 'Best practice keeping submit buttons safe against impatient double-taps during slow signup requests?', opts: ['Alert popup', 'Bind `disabled={isSubmitting}` + show inline loading indicator inside button!', 'Clear fields immediately', 'Remove validation'], ans: 1, exp: 'Stops duplicate account creation / payment calls.' },
            { q: 'Why mark error borders AND clear descriptive text together (`"Password must be >= 8 chars"`) rather than red borders alone?', opts: ['Nice padding', 'Red borders alone are unreadable for color-blind users and unannounced by VoiceOver/TalkBack!', 'Saves JS', 'Needed by Hermes'], ans: 1, exp: 'Explicit text error messages aid both accessibility and usability.' },
            { q: 'Benefit of defining Zod schemas once in a shared package across RN + Node/Express?', opts: ['No CSS needed', 'Server & mobile enforce identical length/email/enum constraints automatically with inferred TypeScript types!', 'Skips HTTPS', 'Auto-creates SQLite'], ans: 1, exp: 'Eliminates client/server validation drift.' }
          ]
        }
      ]
    },
    {
      id: 'rn-m4-animations-native-release',
      title: 'Module 4: Animations (Reanimated), Device APIs, Testing & Store Release',
      description: 'Master 120fps UI-thread Reanimated, Gesture Handler, Permissions/Notifications, TurboModules, Hermes profiling, and EAS / Play / App Store releases.',
      topics: [
        {
          id: 'rn-animations-reanimated',
          title: '120fps Reanimated Worklets & Gesture Handler',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-counter',
          subtopics: ['Animated.View useNativeDriver: true', 'Reanimated SharedValues & useAnimatedStyle', 'Worklets running strictly on UI thread', 'React Native Gesture Handler swipe/pan'],
          shortSummary: 'Deliver buttery 120fps gesture animations off the JS thread using `useNativeDriver: true` and Reanimated UI-thread worklets (`useSharedValue`, `useAnimatedStyle`).',
          whyImportant: 'Driving drag gestures or scroll parallax across the JS thread stalls animation frames whenever heavy API parsing or list updates occur!',
          realWorldUse: 'Swipe-to-delete rows, collapsible headers, bottom sheet drags, and spring micro-interactions.',
          explanation: [
            'Built-in `Animated.timing` supports only native-composited properties (`transform`, `opacity`) when `useNativeDriver: true`—animating `width` or `backgroundColor` forces slow JS frames!',
            '**React Native Reanimated** compiles tiny JS worklets (`"worklet";`) straight onto a dedicated synchronous UI runtime—letting `useSharedValue` + `Gesture.Pan()` mutate transforms and layout at 120fps cleanly!'
          ],
          howItWorks: 'Worklets execute inside an isolated synchronous UI Hermes/JS context right next to Fabric, driving frames without round-tripping to the main JS app thread.',
          syntax: `const offset = useSharedValue(0);\nconst animStyle = useAnimatedStyle(() => ({ transform: [{ translateX: offset.value }] }));`,
          keyRules: ['Always use `transform` and `opacity` instead of animating `top`/`left`/`width` during gestures.', 'Cancel or avoid reading un-memoized heavy state inside animation ticks.'],
          commonMistakes: ['Setting `useNativeDriver: true` on `Animated.timing` for `width` or `paddingTop` throws an immediate runtime exception!', 'Calling non-worklet `setState()` directly inside `useAnimatedStyle` crashes (`runOnJS` wraps JS callbacks when needed)!'],
          terminology: [
            { term: 'UI-Thread Worklet', definition: 'Small Reanimated function tagged automatically to execute synchronously on the native UI thread.' },
            { term: 'useSharedValue', definition: 'Mutable UI-sync animated state accessible from both JS and native UI worklets.' }
          ],
          code: `function canUseNativeDriver(propName) {\n  return propName === 'opacity' || propName === 'transform';\n}\nconsole.log('opacity:', canUseNativeDriver('opacity'));\nconsole.log('width:', canUseNativeDriver('width'));`,
          expectedOutput: 'opacity: true\nwidth: false',
          lineByLine: [
            { line: "propName === 'opacity' || propName === 'transform'", explanation: 'Built-in `useNativeDriver: true` exclusively drives GPU composite transforms/opacity.' }
          ],
          exercise: {
            title: 'Spring Clamp Animation Helper',
            question: 'Write JS `clampTranslate(dx, maxDrag)` keeping drag offset cleanly in `[-maxDrag, maxDrag]` (`stdin`: `-220|150` -> `-150`).',
            requirements: ['Clamp drag offsets symmetrically cleanly'],
            starterCode: `function clampTranslate(dx, maxDrag) {\n  // TODO\n}\nconst [d, m] = (stdin || '-220|150').trim().split('|').map(Number);\nconsole.log(clampTranslate(d, m));`,
            hint: 'Return `Math.max(-maxDrag, Math.min(maxDrag, dx))`.',
            testCases: [
              { input: '-220|150', expectedOutput: '-150' },
              { input: '80|150', expectedOutput: '80' }
            ],
            solutionCode: `function clampTranslate(dx, maxDrag) {\n  return Math.max(-maxDrag, Math.min(maxDrag, dx));\n}\nconst [d, m] = (stdin || '-220|150').trim().split('|').map(Number);\nconsole.log(clampTranslate(d, m));`,
            solutionExplanation: 'Constrains interactive gesture translations safely within card boundaries.'
          },
          mcqs: [
            { q: 'Why does `Animated.timing(anim, { toValue: 200, useNativeDriver: true })` THROW if animated on `style={{ height: anim }}`?', opts: ['Needs Reanimated always', 'Built-in `useNativeDriver` supports ONLY non-layout GPU properties (`transform` and `opacity`)!', 'Android doesn’t support height', 'Needs `Pressable`'], ans: 1, exp: 'Use `transform: [{ scaleY }]` or Reanimated layout transitions cleanly.' },
            { q: 'Why does Reanimated smooth out scroll-linked headers even while the JS thread fetches JSON?', opts: ['Skips JS', 'Reanimated worklets execute natively on the UI thread independently of JS thread business logic!', 'Disables FlatList', 'Cuts color depth'], ans: 1, exp: 'Zero JS-thread frame drops during concurrent JS work.' },
            { q: 'Mandatory Reanimated wrapper when invoking a normal React state function (`setState` / `navigation.pop`) at the end of a UI worklet gesture?', opts: ['`setTimeout`', '`runOnJS(callback)(arg)` (or `scheduleOnRN` in v4)!', '`Promise.resolve`', '`AsyncStorage`'], ans: 1, exp: 'Worklets cannot invoke JS-thread closures directly without bridging.' },
            { q: 'How respect users who enabled "Reduce Motion" in OS Accessibility settings?', opts: ['Ignore always', 'Use Reanimated `useReducedMotion()` (or `AccessibilityInfo.isReduceMotionEnabled()`) to disable bouncing slides!', 'Shorten FlatList', 'Use Dark Mode'], ans: 1, exp: 'Prevents vestibular discomfort for motion-sensitive users.' },
            { q: 'Why wrap Gesture Handler roots cleanly in `<GestureHandlerRootView style={{ flex: 1 }}>`?', opts: ['Better font', 'Required root native handler wrapper on Android so pan/swipe/long-press gestures fire reliably inside portals & sheets!', 'Adds shadows', 'Enables Hermes'], ans: 1, exp: 'Missing root wrapper silently disables gestures on Android.' }
          ]
        },
        {
          id: 'rn-device-permissions-push',
          title: 'Permissions, Camera, Location & Push Notifications (APNs / FCM)',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Explaining permission rationale before prompting', 'Opening Settings when OS permanently denies', 'Push tokens (FCM / APNs) registration & refresh', 'Background vs foreground notification taps'],
          shortSummary: 'Request camera, location, and notification permissions empathetically without OS crashes, handle `"neverAskAgain"` gracefully, and wire Push deep links.',
          whyImportant: 'Prompting 4 permissions on launch screen leads to massive rejection rates—and missing `Info.plist` usage descriptions crash iOS apps cleanly at submission.',
          realWorldUse: 'Order tracking push alerts, avatar photo uploads, QR scanning, and store locators.',
          explanation: [
            'Ask permissions just-in-time (`onTapUpload`) with friendly contextual rationale UI, and if `canAskAgain === false`, show `"Open Settings"` calling `Linking.openSettings()`!',
            'Register push tokens ONLY after login, send `{ token, platform }` cleanly to your backend, listen for `onTokenRefresh`, and navigate cleanly when users tap background push banners.'
          ],
          howItWorks: 'Expo/native push pipelines map Apple APNs and Firebase FCM device tokens onto unified event handlers across killed, background, and foreground app states.',
          syntax: `if (!res.granted && !res.canAskAgain) Linking.openSettings();`,
          keyRules: ['Add explicit `NSCameraUsageDescription` / `NSLocationWhenInUseUsageDescription` in iOS config before calling native hardware.', 'Remove user push device tokens on Logout cleanly so the next user doesn’t receive private notifications!'],
          commonMistakes: ['Deleting/ignoring `Linking.openSettings()` fallback leaves users permanently locked out after one accidental "Deny".', 'Leaving old push token associated with User A on shared devices after User B logs in!'],
          terminology: [
            { term: 'canAskAgain: false', definition: 'OS permission state indicating repeated OS dialogs are blocked cleanly until user enables permission in Settings.' },
            { term: 'Push Deep Link Routing', definition: 'Extracting `data.url` from a tapped notification payload and navigating into the corresponding screen after navigation readiness.' }
          ],
          code: `function nextPermissionUi(granted, canAskAgain) {\n  if (granted) return 'LAUNCH_CAMERA';\n  return canAskAgain ? 'SHOW_ALLOW_BUTTON' : 'OPEN_APP_SETTINGS';\n}\nconsole.log(nextPermissionUi(false, true));\nconsole.log(nextPermissionUi(false, false));`,
          expectedOutput: 'SHOW_ALLOW_BUTTON\nOPEN_APP_SETTINGS',
          lineByLine: [
            { line: 'canAskAgain ? ... : ...', explanation: 'Prevents dead-end buttons after permanent OS denial.' }
          ],
          exercise: {
            title: 'Notification Route & Auth Dispatch',
            question: 'Write JS `routePushTap(isSignedIn, path)` returning `"QUEUE_AFTER_LOGIN:" + path` if `!isSignedIn` else `"NAVIGATE:" + path` (`stdin`).',
            requirements: ['Protect deep navigation from unauthenticated notification payloads'],
            starterCode: `function routePushTap(isSignedIn, path) {\n  // TODO\n}\nconst [s, p] = (stdin || 'false|/orders/9').trim().split('|');\nconsole.log(routePushTap(s === 'true', p));`,
            hint: 'Return `${s ? "NAVIGATE:" : "QUEUE_AFTER_LOGIN:"}${p}`.',
            testCases: [
              { input: 'false|/orders/9', expectedOutput: 'QUEUE_AFTER_LOGIN:/orders/9' },
              { input: 'true|/orders/9', expectedOutput: 'NAVIGATE:/orders/9' }
            ],
            solutionCode: `function routePushTap(isSignedIn, path) {\n  return (isSignedIn ? 'NAVIGATE:' : 'QUEUE_AFTER_LOGIN:') + path;\n}\nconst [s, p] = (stdin || 'false|/orders/9').trim().split('|');\nconsole.log(routePushTap(s === 'true', p));`,
            solutionExplanation: 'Preserves target route cleanly across authentication redirects.'
          },
          mcqs: [
            { q: 'Security & privacy bug if your mobile app keeps sending User A’s push device token on backend WITHOUT clearing it on Logout?', opts: ['Slower boot', 'User B logging in on the same device receives User A’s private notifications!', 'Breaks Wi-Fi', 'iOS deletes app'], ans: 1, exp: 'Deregister device token cleanly inside Logout flow.' },
            { q: 'What MUST happen cleanly when `requestPermissionAsync()` returns `{ granted: false, canAskAgain: false }`?', opts: ['Call `.request()` in loop', 'Explain nicely and render a button calling `Linking.openSettings()`!', 'Throw Error', 'Fake granted'], ans: 1, exp: 'OS silences repeated prompt calls.' },
            { q: 'Why wait until Navigation / Root layout mounts (`isNavigationReady`) before executing deep-link jumps from cold-start push taps?', opts: ['Better colors', 'Navigating before Navigator mounts drops the route cleanly on cold launch!', 'Saves RAM', 'Required by SQLite'], ans: 1, exp: 'Store pending notification path until stack mounts.' },
            { q: 'Why NEVER request Push Notification + Camera + Contacts + Location all immediately on screen 1 before onboarding?', opts: ['Longer JS', 'Spikes denial rates & increases App Store push rejection—prompt contextually right at user intent!', 'Metro forbids it', 'Android crashes'], ans: 1, exp: 'Pre-prompt rationale boosts opt-in dramatically.' },
            { q: 'Which file holds iOS permission strings inside an Expo managed config (`app.config.ts`) cleanly?', opts: ['`package.json`', '`expo.ios.infoPlist` or the library’s Expo config plugin (`expo-camera` / `expo-notifications`)!', '`Metro.config.js`', '`tsconfig.json`'], ans: 1, exp: 'Config plugins inject native `Info.plist` and `AndroidManifest.xml` cleanly on prebuild.' }
          ]
        },
        {
          id: 'rn-native-modules-turbomodules',
          title: 'Native Modules, Expo Modules API (Swift/Kotlin) & TurboModules',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['When to drop down to Swift/Kotlin native APIs', 'Type-safe TurboModule Spec vs Expo Modules API', 'Synchronous JSI calls vs Async Promises', 'Avoiding UI thread blocks in native handlers'],
          shortSummary: 'Bridge custom iOS Swift and Android Kotlin native SDKs into React Native cleanly using JSI TurboModules or the ergonomic Expo Modules API.',
          whyImportant: 'Hardware biometrics, background audio, Bluetooth, or proprietary SDKs aren’t exposed to JS—native module specs let you ship them safely without UI jank.',
          realWorldUse: 'Custom video players, NFC/Bluetooth hardware scanners, and payments SDKs.',
          explanation: [
            '**TurboModules** generate type-safe C++ JSI interfaces straight from TypeScript `TurboModuleRegistry.getEnforcing` specs (`codegen`), enabling lazy on-demand loading at boot and fast synchronous methods!',
            '**Expo Modules API** exposes crisp ergonomic Swift (`Module` DSL) and Kotlin builders generating JSI bindings cleanly without writing manual C++ JNI glue.'
          ],
          howItWorks: 'Codegen reads TypeScript `Spec` interfaces during native build to emit iOS ObjC++/Swift and Android JNI/Kotlin stubs verified at compile time.',
          syntax: `// Expo Modules DSL cleanly bridges Swift + Kotlin directly onto Hermes JSI.`,
          keyRules: ['Lazy-load heavy native modules instead of initializing everything synchronously on cold startup.', 'Keep expensive native I/O off the OS UI/Main thread (`DispatchQueue.global()` / Kotlin `Dispatchers.IO`).'],
          commonMistakes: ['Executing heavy blocking cryptography or file reads directly inside an OS UI main thread native method freezes animations completely!', 'Forgetting `Development Build` rebuild (`npx expo run:ios/android`) after adding native code—Expo Go only contains bundled core modules!'],
          terminology: [
            { term: 'TurboModule', definition: 'Lazy-loaded JSI-backed native module parsed from strict TypeScript Codegen interface specs.' },
            { term: 'Development Build', definition: 'Custom compiled `.app`/`.apk` client running your app’s native modules + Metro hot reload cleanly.' }
          ],
          code: `function selectNativeBridge(need) {\n  if (need === 'stockCamera') return 'expo-camera (existing plugin)';\n  if (need === 'customSdkSwiftKotlin') return 'Expo Module / TurboModule Dev Build';\n  return 'Pure JS';\n}\nconsole.log(selectNativeBridge('customSdkSwiftKotlin'));`,
          expectedOutput: 'Expo Module / TurboModule Dev Build',
          lineByLine: [
            { line: "need === 'customSdkSwiftKotlin'", explanation: 'Identifies exact boundary requiring compiled native client rebuild.' }
          ],
          exercise: {
            title: 'Native Client Rebuild Detector',
            question: 'Write JS `needsNativeRebuild(changedFile)` returning `"REBUILD_NATIVE"` if `.swift`, `.kt`, or `app.json` changed, else `"JS_FAST_REFRESH"` (`stdin`).',
            requirements: ['Distinguish native compiled files cleanly from Metro JS reloads'],
            starterCode: `function needsNativeRebuild(changedFile) {\n  // TODO\n}\nconsole.log(needsNativeRebuild((stdin || 'MyModule.swift').trim()));`,
            hint: 'Check `.endsWith(".swift") || .endsWith(".kt") || changedFile === "app.json"`.',
            testCases: [
              { input: 'MyModule.swift', expectedOutput: 'REBUILD_NATIVE' },
              { input: 'CartScreen.tsx', expectedOutput: 'JS_FAST_REFRESH' }
            ],
            solutionCode: `function needsNativeRebuild(changedFile) {\n  if (changedFile.endsWith('.swift') || changedFile.endsWith('.kt') || changedFile === 'app.json') return 'REBUILD_NATIVE';\n  return 'JS_FAST_REFRESH';\n}\nconsole.log(needsNativeRebuild((stdin || 'MyModule.swift').trim()));`,
            solutionExplanation: 'Prevents confusion when adding native modules—native binaries must recompile.'
          },
          mcqs: [
            { q: 'Why does adding a third-party native Swift/Kotlin SDK crash inside standard **Expo Go**?', opts: ['No internet', 'Expo Go is a prebuilt sandbox binary lacking arbitrary third-party native code—build a **Development Build** (`eas build` / `expo run`)!', 'JavaScript error', 'Metro port closed'], ans: 1, exp: 'Custom native code requires compiling the native binary cleanly.' },
            { q: 'Two key architectural upgrades **TurboModules** bring over legacy Bridge NativeModules?', opts: ['Uses XML', 'Lazy initialization on first access (faster boot!) AND synchronous C++ JSI calls with Codegen type safety!', 'Skips Swift', 'Runs on Web only'], ans: 1, exp: 'Eliminates eager startup overhead and JSON serialization overhead.' },
            { q: 'Why dispatch heavy file compression inside a Swift/Kotlin native module onto background IO threads instead of the UI thread?', opts: ['Shorter Swift', 'Blocking OS UI threads freezes native navigation bars, keyboards, and Reanimated frames!', 'Prevents JS GC', 'Needed for JSX'], ans: 1, exp: 'Resolve the JS Promise cleanly back from the background thread.' },
            { q: 'Why keep a clean TypeScript fallback/mock wrapper cleanly around custom TurboModules?', opts: ['Faster CSS', 'Lets Jest unit tests and Web previews run smoothly without crashing when native binaries aren’t present!', 'Smaller IPA', 'Required by Play Store'], ans: 1, exp: 'Enables rapid automated CI unit/screen tests.' },
            { q: 'Tool used by React Native’s New Architecture to validate JS ↔ Swift/Kotlin signatures statically?', opts: ['Babel', 'React Native **Codegen**!', 'ESLint', 'Prettier'], ans: 1, exp: 'Generates native C++/ObjC/JNI boilerplate directly from TypeScript spec interfaces.' }
          ]
        },
        {
          id: 'rn-testing-debugging-perf',
          title: 'Testing (RNTL, Jest, Detox/Maestro) & Hermes Performance',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['React Native Testing Library (getByRole, fireEvent.press)', 'Maestro / Detox real E2E mobile testing', 'Disabling console.log & profiling release builds', 'Hermes memory & bundle size tuning'],
          shortSummary: 'Test interactive RN screens reliably with React Native Testing Library (`userEvent` / `fireEvent.press`) and Maestro E2E, and squeeze maximum Hermes FPS in Release mode.',
          whyImportant: 'Leaving synchronous `console.log()` calls inside hot `FlatList` scroll loops cripples release JS thread throughput—and Dev mode runs ~5x slower than Hermes Release builds!',
          realWorldUse: 'CI regression gates, Jest component specs, automated Maestro login flows, and DevTools profiling.',
          explanation: [
            'Write fast component integration tests using `@testing-library/react-native` (`screen.getByPlaceholderText(...)`, `fireEvent.press(...)`, `findByText(...)`) mocking native boundaries (`jest-expo`) cleanly.',
            'Always strip `console.*` noise in production Babel (`transform-remove-console`) and measure TTI / FPS strictly on **Release / Preview builds** on real mid-tier phones (never in Debug!).'
          ],
          howItWorks: 'RNTL renders React components against a lightweight host test tree in Node/Jest without emulators, verifying accessibility props and state flows in milliseconds.',
          syntax: `fireEvent.press(screen.getByRole('button', { name: 'Sign In' }));\nexpect(await screen.findByText('Dashboard')).toBeTruthy();`,
          keyRules: ['Verify mobile screens via `getByRole` / `getByText` / `getByPlaceholderText` (drives accessibility too!).', 'Profile app speed strictly in Release mode with JS Dev Mode OFF.'],
          commonMistakes: ['Testing `FlatList` frame smoothness on an iOS Simulator with JS Debug + `console.log` running (dramatically slower than real Release Hermes)!', 'Using brittle snapshot tests everywhere that fail on tiny label updates instead of asserting actual behavior.'],
          terminology: [
            { term: 'RNTL (React Native Testing Library)', definition: 'Testing toolkit asserting user-visible roles, text, and press interactions cleanly in Jest.' },
            { term: 'Maestro', definition: 'Declarative YAML end-to-end mobile test runner driving real iOS/Android simulators reliably.' }
          ],
          code: `function auditProdPerf(hasConsoleLogs, devMode, usesFlatList) {\n  if (devMode) return 'MEASURE_IN_RELEASE';\n  if (hasConsoleLogs || !usesFlatList) return 'OPTIMIZE_JS_THREAD';\n  return 'PERF_GREEN';\n}\nconsole.log(auditProdPerf(false, false, true));\nconsole.log(auditProdPerf(true, false, true));`,
          expectedOutput: 'PERF_GREEN\nOPTIMIZE_JS_THREAD',
          lineByLine: [
            { line: 'if (devMode) return ...', explanation: 'Enforces benchmarking strictly against compiled Hermes Release builds.' }
          ],
          exercise: {
            title: 'RN Perf & CI Readiness Evaluator',
            question: 'Write JS `checkPerfGate(devOff, stripLogs, hasRntl)` returning `"SHIP"` if all 3 true else `"FIX"` (`stdin`: `true|true|true`).',
            requirements: ['Verify release mode, stripped console logs, and RNTL suite'],
            starterCode: `function checkPerfGate(devOff, stripLogs, hasRntl) {\n  // TODO\n}\nconst [a, b, c] = (stdin || 'true|true|true').trim().split('|').map((x) => x === 'true');\nconsole.log(checkPerfGate(a, b, c));`,
            hint: 'Return `(devOff && stripLogs && hasRntl) ? "SHIP" : "FIX"`.',
            testCases: [
              { input: 'true|true|true', expectedOutput: 'SHIP' },
              { input: 'false|true|true', expectedOutput: 'FIX' }
            ],
            solutionCode: `function checkPerfGate(devOff, stripLogs, hasRntl) {\n  return (devOff && stripLogs && hasRntl) ? 'SHIP' : 'FIX';\n}\nconst [a, b, c] = (stdin || 'true|true|true').trim().split('|').map((x) => x === 'true');\nconsole.log(checkPerfGate(a, b, c));`,
            solutionExplanation: 'Enforces real performance and testing discipline before shipping.'
          },
          mcqs: [
            { q: 'Why does synchronous `console.log()` inside `onScroll` / `renderItem` tank React Native scrolling speed?', opts: ['No impact', 'Serializing large payloads to native loggers hundreds of times per scroll burns precious JS thread milliseconds!', 'Breaks StyleSheet', 'Kills Metro'], ans: 1, exp: 'Strip `console.log` cleanly in production Babel configs.' },
            { q: 'Best RNTL query method that ALSO verifies screen-reader accessibility automatically?', opts: ['`getByTestId` everywhere', '`getByRole("button", { name: "Save" })` / `getByText`!', '`container.firstChild`', '`shallowSnapshot`'], ans: 1, exp: 'Encourages writing accessible labels and roles cleanly.' },
            { q: 'Why NEVER diagnose RN bundle TTI or FlatList FPS inside Debug mode?', opts: ['Dark colors', 'Debug compiles unoptimized JS, runs DevTools hooks, & omits Hermes AOT bytecode optimizations!', 'Skipped styles', 'Only 1 screen'], ans: 1, exp: 'Profile strictly on Release builds (`--configuration Release` / `variant release`).' },
            { q: 'Why use `findByText("Loaded")` (`async/await`) instead of `getByText("Loaded")` after pressing an API submit button?', opts: ['Shorter name', '`findBy*` polls nicely until async state transitions settle cleanly instead of failing synchronously on tick 0!', 'Runs on Android', 'Skips timers'], ans: 1, exp: '`findBy*` simplifies async React UI assertions cleanly.' },
            { q: 'Modern low-flake YAML mobile E2E testing tool running against full compiled iOS/Android apps?', opts: ['Selenium', '**Maestro** (or **Detox**)!', 'Jasmine', 'Nightwatch'], ans: 1, exp: 'Tests deep navigation, keyboards, and real native flows cleanly.' }
          ]
        },
        {
          id: 'rn-build-ota-store-release',
          title: 'EAS Build, OTA Updates (expo-updates) & App/Play Store Release',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['App icons, adaptive icons & Splash Screen', 'EAS Build profiles (development / preview / production)', 'Safe OTA JS updates & runtimeVersion compatibility', 'App Store & Google Play Store privacy/review prep'],
          shortSummary: 'Package adaptive app icons & Splash screens, configure reproducible EAS cloud builds, ship compatible OTA hotfixes via `runtimeVersion`, and clear Store reviews cleanly.',
          whyImportant: 'Shipping an OTA JavaScript update referencing a newly added native module crashes old binaries on boot unless guarded cleanly by `runtimeVersion`!',
          realWorldUse: 'Weekly Play Store / App Store releases, instant bugfix OTA patches, and TestFlight.',
          explanation: [
            'Keep `runtimeVersion` aligned (`policy: "appVersion"` or `"fingerprint"`) so **OTA `eas update`** delivers hotfix JS bundles ONLY to app store binaries containing matching native SDKs!',
            'Configure Google Play `.aab` signing + Play Integrity/Permissions privacy forms, Apple TestFlight + App Privacy disclosures + Account Deletion links (required by Apple if users can create accounts!).'
          ],
          howItWorks: 'EAS Build runs reproducible Xcode & Gradle clouds while `expo-updates` hashes manifest runtime versions cleanly before downloading OTA patches.',
          syntax: `// eas.json + app.json: "runtimeVersion": { "policy": "appVersion" } prevents native-vs-JS OTA mismatches!`,
          keyRules: ['Gate OTA JS patches strictly with `runtimeVersion` matching compiled native SDKs.', 'Include an in-app **"Delete Account"** flow cleanly if your app supports user registration (mandatory for App Store!).'],
          commonMistakes: ['Pushing an OTA update importing a brand-new native package crashes already-installed store binaries with missing NativeModule errors!', 'Missing in-app Account Deletion triggers instant iOS App Store rejection!'],
          terminology: [
            { term: 'runtimeVersion', definition: 'Contract version pairing compatible native `.ipa`/`.aab` binaries with safe OTA JavaScript bundle updates.' },
            { term: 'Account Deletion Requirement', definition: 'Mandatory Apple App Store guideline requiring any app supporting account signup to provide straightforward account deletion inside the app.' }
          ],
          code: `function canApplyOta(binaryRuntime, updateRuntime, nativeChanged) {\n  if (nativeChanged) return 'STORE_BINARY_REQUIRED';\n  return binaryRuntime === updateRuntime ? 'OTA_SAFE_APPLY' : 'SKIP_VERSION_MISMATCH';\n}\nconsole.log(canApplyOta('1.2.0', '1.2.0', false));\nconsole.log(canApplyOta('1.2.0', '1.2.0', true));`,
          expectedOutput: 'OTA_SAFE_APPLY\nSTORE_BINARY_REQUIRED',
          lineByLine: [
            { line: "if (nativeChanged) return 'STORE_BINARY_REQUIRED';", explanation: 'Prevents pushing JS changes relying on uncompiled Swift/Kotlin native APIs over OTA!' }
          ],
          exercise: {
            title: 'App Store & OTA Gatekeeper',
            question: 'Write JS `checkStoreReady(hasDeleteAcct, hasPrivacyUrl, hasRuntimeVer)` returning `"APPROVED"` only if all 3 true else `"REJECTED"` (`stdin`).',
            requirements: ['Verify Apple/Google compliance checklist booleans cleanly'],
            starterCode: `function checkStoreReady(hasDeleteAcct, hasPrivacyUrl, hasRuntimeVer) {\n  // TODO\n}\nconst [a, b, c] = (stdin || 'true|true|false').trim().split('|').map((x) => x === 'true');\nconsole.log(checkStoreReady(a, b, c));`,
            hint: 'Return `(hasDeleteAcct && hasPrivacyUrl && hasRuntimeVer) ? "APPROVED" : "REJECTED"`.',
            testCases: [
              { input: 'true|true|true', expectedOutput: 'APPROVED' },
              { input: 'false|true|true', expectedOutput: 'REJECTED' }
            ],
            solutionCode: `function checkStoreReady(hasDeleteAcct, hasPrivacyUrl, hasRuntimeVer) {\n  return (hasDeleteAcct && hasPrivacyUrl && hasRuntimeVer) ? 'APPROVED' : 'REJECTED';\n}\nconst [a, b, c] = (stdin || 'true|true|false').trim().split('|').map((x) => x === 'true');\nconsole.log(checkStoreReady(a, b, c));`,
            solutionExplanation: 'Prevents avoidable App Store and Google Play Console rejections.'
          },
          mcqs: [
            { q: 'What guarantees an `expo-updates` OTA JS fix NEVER crashes older store builds missing a new native camera/biometric package?', opts: ['`package.json`', 'Incrementing/policied **`runtimeVersion`** whenever native code or dependencies change!', 'Clear Metro cache', 'Disable Hermes'], ans: 1, exp: 'OTA bundles download strictly onto binaries sharing the exact `runtimeVersion`.' },
            { q: 'Guaranteed Apple App Store rejection if your app offers "Sign Up" yet lacks this feature?', opts: ['Dark theme', 'An in-app **"Delete Account"** flow directly accessible without emailing support only!', 'Landscape tablet UI', 'Reanimated'], ans: 1, exp: 'Apple App Review Guideline 5.1.1(v) enforces easy in-app deletion.' },
            { q: 'Can you change Swift/Kotlin permissions or install a new native SDK purely via an OTA JavaScript update?', opts: ['Yes', 'No! Native code, icons, `Info.plist`, & permissions require compiling a brand-new binary for the App/Play Stores!', 'Android only', 'iOS only'], ans: 1, exp: 'OTA patches solely update JS/Hermes assets cleanly.' },
            { q: 'Why configure Android adaptive icons cleanly (`foregroundImage` inside safe circle zone + `backgroundColor`)?', opts: ['Faster boot', 'Samsung/Pixel/Xiaomi clip launcher icons into circles, squircles, and teardrops—safe-zone padding prevents cropped logos!', 'Reduces APK', 'Needed for JSX'], ans: 1, exp: 'Keep logo marks inside center ~66% safe area.' },
            { q: 'Why upload Android source maps / native debug symbols + iOS dSYMs to Sentry/Crashlytics per build?', opts: ['Saves battery', 'De-obfuscates minified Hermes bytecode & C++/Swift traces into readable TypeScript source lines!', 'Passes CORS', 'Clears SQLite'], ans: 1, exp: 'Essential observability for real production crash triage.' }
          ]
        },
        {
          id: 'rn-linking-share-media',
          title: 'Deep Linking (Linking API), Native Share & Media Hygiene',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Intermediate',
          estimatedMinutes: 15,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-profile',
          subtopics: ['Linking.openURL safety checks (canOpenURL)', 'Native Share.share({ message, url }) sheet', 'Photo compression before S3 upload', 'iOS LSApplicationQueriesSchemes limits'],
          shortSummary: 'Open verified external HTTPS links via `Linking.openURL`, launch OS share sheets cleanly via `Share.share()`, and downscale camera photos before uploading.',
          whyImportant: 'Passing unvalidated `javascript:`/`tel:` schemes into `Linking.openURL` opens phishing traps—and uploading raw 15MB 48MP photos drains user cellular data cleanly!',
          realWorldUse: 'Lesson sharing, privacy policy links, avatar photo pickers, and support mailto flows.',
          explanation: [
            'Validate external link protocols (`url.startsWith("https://")`) cleanly before calling `Linking.openURL(url)` and wrap calls in `try / catch` cleanly.',
            'Before sending user-picked `ImagePicker` photos to your backend or S3 presigned URL, resize & compress cleanly (`expo-image-manipulator` max 1280px, ~0.8 quality) AND keep total size well under server limits!'
          ],
          howItWorks: 'System `Linking` delegates URLs cleanly to OS handlers (Safari/Chrome/Phone) while `Share.share()` launches native `UIActivityViewController` / Android Intent Chooser.',
          syntax: `if (url.startsWith('https://')) await Linking.openURL(url);\nawait Share.share({ message: 'Learn Flutter on CodePulse', url });`,
          keyRules: ['Allow-list URL schemes (`https://`, `mailto:`) before passing user-supplied links to `Linking.openURL()`.', 'Resize and JPEG-compress camera uploads prior to S3/multipart HTTP requests.'],
          commonMistakes: ['Passing arbitrary backend links directly to `Linking.openURL` without checking `https://`!', 'Assuming `Linking.canOpenURL("whatsapp://")` works on iOS without declaring `"whatsapp"` inside `LSApplicationQueriesSchemes` in `Info.plist`!'],
          terminology: [
            { term: 'LSApplicationQueriesSchemes', definition: 'iOS `Info.plist` allow-list required before `Linking.canOpenURL` can query third-party URL schemes.' },
            { term: 'Pre-Upload Manipulation', definition: 'Resizing oversized multi-megapixel phone photos cleanly client-side before upload to slash failure rates.' }
          ],
          code: `import { Pressable, Share, Text } from 'react-native';\n\nexport default function ShareLessonBtn({ url }) {\n  const onShare = () => { if (url.startsWith('https://')) Share.share({ message: url, url }); };\n  return <Pressable onPress={onShare}><Text>Share Lesson</Text></Pressable>;\n}`,
          expectedOutput: 'Interactive Native Share Control rendered on Mobile Screen',
          lineByLine: [
            { line: "if (url.startsWith('https://'))", explanation: 'Restricts external link opening strictly to verified HTTPS destinations.' }
          ],
          exercise: {
            title: 'Safe External URL & Share Trigger',
            question: 'Create `SafeLinkBtn({ url, label })` checking `url.startsWith("https://")` inside `onPress` on `<Pressable><Text>{label}</Text></Pressable>`.',
            requirements: ['Validate `https://` protocol cleanly before invoking `Linking.openURL`'],
            starterCode: `import { Linking, Pressable, Text } from 'react-native';\nexport default function SafeLinkBtn({ url, label }) {\n  // TODO\n}`,
            hint: 'Return `<Pressable onPress={() => { if (url.startsWith("https://")) Linking.openURL(url); }}><Text>{label}</Text></Pressable>`.',
            testCases: [{ input: '', expectedOutput: 'Interactive Native Share Control rendered on Mobile Screen' }],
            solutionCode: `import { Linking, Pressable, Text } from 'react-native';\nexport default function SafeLinkBtn({ url, label }) {\n  return (\n    <Pressable onPress={() => { if (url.startsWith('https://')) Linking.openURL(url); }}>\n      <Text>{label}</Text>\n    </Pressable>\n  );\n}`,
            solutionExplanation: 'Prevents malicious or malformed URL schemes from launching unintended OS actions.'
          },
          mcqs: [
            { q: 'Why verify `url.startsWith("https://")` before calling `Linking.openURL(url)` on user-submitted profile links?', opts: ['Faster load', 'Blocks arbitrary `tel:`, `sms:`, `file://`, or custom app-scheme phishing attacks!', 'Fixes StatusBar', 'Enables Share'], ans: 1, exp: 'Strictly allow-list safe URL schemes!' },
            { q: 'Why does `Linking.canOpenURL("tg://...")` return `false` on iOS even when Telegram IS installed?', opts: ['Bug', 'iOS requires declaring queried non-HTTP schemes inside `Info.plist` `LSApplicationQueriesSchemes`!', 'Android only', 'Needs `Share.share`'], ans: 1, exp: 'Standard iOS privacy restriction limiting app enumeration.' },
            { q: 'Best practice before uploading a 14MB 48MP iPhone camera JPEG directly from React Native?', opts: ['Upload raw bitmap', 'Resize/compress client-side (e.g. max 1400px JPEG 80% -> ~300KB) via `expo-image-manipulator`!', 'Convert to PNG', 'Store in `AsyncStorage`'], ans: 1, exp: 'Slashes upload latency and timeout failures on mobile data.' },
            { q: 'What result indicates the user closed the iOS `Share.share()` sheet without picking an app?', opts: ['Throws TypeError', '`result.action === Share.dismissedAction`!', '`result === null`', 'Crashes app'], ans: 1, exp: 'Compare cleanly against `Share.sharedAction` and `Share.dismissedAction`.' },
            { q: 'How open the mobile OS Settings page directly for your app after denied permissions?', opts: ['`Linking.openURL("settings")`', '`Linking.openSettings()`!', '`Navigator.push("Settings")`', '`BackHandler`'], ans: 1, exp: 'Cross-platform built-in React Native helper.' }
          ]
        },
        {
          id: 'rn-env-variants-architecture',
          title: 'App Variants (Dev/Staging/Prod), Code Signing & Clean Folder Structure',
          chapterTitle: 'Chapter 4: Native, Performance & Shipping',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-hello',
          subtopics: ['Separate bundleIdentifier / package per Dev/Staging/Prod', 'Feature-sliced mobile folder architecture', 'Android upload keystore & iOS Provisioning', 'Preventing .env secret leaks cleanly'],
          shortSummary: 'Run Development, Staging, and Production app builds side-by-side on the same phone via distinct Bundle IDs and feature-sliced folder boundaries.',
          whyImportant: 'Sharing `com.codepulse.app` across Dev & Prod forces deleting your live App Store build every time you test locally—and loses push/storage state!',
          realWorldUse: 'Multi-environment mobile teams installing Dev + Prod side-by-side with clean codebases.',
          explanation: [
            'Use dynamic `app.config.ts` switching `bundleIdentifier` / `android.package` (`com.codepulse.app.dev` vs `.staging` vs `com.codepulse.app`) cleanly based on `APP_VARIANT` so Dev, Staging, and Prod coexist peacefully on one physical device!',
            'Group screens, hooks, API queries, and components by feature (`src/features/tracks/`, `src/shared/`) so scaling past 40 screens stays clean.'
          ],
          howItWorks: 'Distinct OS bundle identifiers assign isolated Keychain containers, SQLite sandboxes, and push notification topics per environment.',
          syntax: `const pkg = variant === 'prod' ? 'com.codepulse.app' : \`com.codepulse.app.\${variant}\`;`,
          keyRules: ['Assign distinct iOS `bundleIdentifier` & Android `applicationId` per Dev/Staging/Prod variant.', 'Store Android `upload-keystore.jks` safely in encrypted CI secrets / EAS Credentials—never commit keystores or passwords to Git!'],
          commonMistakes: ['Losing your Android upload keystore permanently locks you out of pushing updates to that Google Play app listing unless Play App Signing reset was enabled!', 'Keeping one flat `components/` directory of 180 unrelated files across auth, cart, and lessons.'],
          terminology: [
            { term: 'Side-by-Side Variants', definition: 'Unique Dev/Staging/Prod package names letting testers keep Production and Staging installed together on one phone.' },
            { term: 'Google Play App Signing', definition: 'Google-managed signing key safety layer allowing recovery if an upload keystore is lost or rotated.' }
          ],
          code: `import { Text, View } from 'react-native';\n\nexport default function EnvBadge({ variant = 'dev' }) {\n  const appId = variant === 'prod' ? 'com.codepulse.app' : 'com.codepulse.app.' + variant;\n  return <View><Text>{appId}</Text></View>;\n}`,
          expectedOutput: 'Variant Bundle ID Badge rendered on Mobile Screen',
          lineByLine: [
            { line: "variant === 'prod' ? ... : ...", explanation: 'Isolates OS Keychain & SQLite storage cleanly across environments.' }
          ],
          exercise: {
            title: 'Side-by-Side Bundle ID Config Badge',
            question: 'Write `AppIdTag({ env })` rendering `<View><Text>{env === "prod" ? "com.codepulse.app" : "com.codepulse.app." + env}</Text></View>`.',
            requirements: ['Keep production bundle identifier clean while suffixing dev/staging'],
            starterCode: `import { Text, View } from 'react-native';\nexport default function AppIdTag({ env }) {\n  // TODO\n}`,
            hint: 'Render `<View><Text>{env === "prod" ? "com.codepulse.app" : "com.codepulse.app." + env}</Text></View>`.',
            testCases: [{ input: '', expectedOutput: 'Variant Bundle ID Badge rendered on Mobile Screen' }],
            solutionCode: `import { Text, View } from 'react-native';\nexport default function AppIdTag({ env }) {\n  return <View><Text>{env === 'prod' ? 'com.codepulse.app' : 'com.codepulse.app.' + env}</Text></View>;\n}`,
            solutionExplanation: 'Prevents Dev/Staging sessions from colliding with Production storage.'
          },
          mcqs: [
            { q: 'Why assign unique bundle IDs (`com.app.dev`, `com.app.staging`, `com.app`) inside `app.config.ts`?', opts: ['Faster Hermes', 'Lets QA install Dev, Staging, & Play Store Production simultaneously with isolated Keychain/SQLite databases!', 'Needed by React Navigation', 'Skips code signing'], ans: 1, exp: 'Essential mobile team workflow hygiene.' },
            { q: 'Catastrophic consequence of losing your non-Play-App-Signing Android release `.jks` keystore without backup?', opts: ['Re-generate any key', 'Google Play permanently rejects all future updates for that package ID—forcing a new app listing!', 'Slower builds', 'Only breaks OTA'], ans: 1, exp: 'Use Google Play App Signing + secure EAS/CI credential vaults.' },
            { q: 'Why keep `src/features/tracks/` separate from `src/shared/ui/` as RN apps scale past 40 screens?', opts: ['Smaller binary', 'Co-locates domain hooks/APIs with their screens cleanly instead of dumping 200 files in global folders!', 'Required by Xcode', 'Enables Reanimated'], ans: 1, exp: 'Clear boundaries prevent accidental circular dependencies.' },
            { q: 'Why avoid static `config.prod.json` secrets committed in Git even for staging servers?', opts: ['Slow JSON', 'Private keys & credentials belong strictly in EAS Secrets / CI vaults, never Git history!', 'Fails `StyleSheet`', 'Metro ignores JSON'], ans: 1, exp: 'Keep repos clean of any secrets.' },
            { q: 'How dynamically change the displayed Springboard/Launcher app name alongside variant (`"CodePulse Dev"`)?', opts: ['Cannot change', 'Bind `name:` inside `app.config.ts` cleanly from `process.env.APP_VARIANT`!', 'Edit `Text` widget', 'Change Metro port'], ans: 1, exp: 'Visually distinguishes Dev vs Staging vs Prod icons on the home screen!' }
          ]
        }
      ]
    },
    {
      id: 'rn-m5-projects-interview',
      title: 'Module 5: Projects & Senior React Native Interview Prep',
      description: 'Synthesize senior React Native engineering interviews plus Beginner, Intermediate, and Capstone cross-platform mobile apps.',
      topics: [
        {
          id: 'rn-interview-prep',
          title: 'Top React Native Interview Questions (New Arch, FlatList, 0 Crash, Security)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 25,
          subtopics: ['Fabric/JSI/Hermes vs Legacy Bridge', '0-crash Text guard & FlatList memory', 'Public client OAuth PKCE & SecureStore', 'UI-thread Reanimated vs JS Animated'],
          shortSummary: 'Master high-frequency senior React Native interview patterns: New Architecture (JSI/Fabric/Hermes), `{0 && <View/>}` crashes, FlatList virtualization, and SecureStore/PKCE.',
          whyImportant: 'Senior mobile interviews test real debugging depth—catching bridge bottlenecks, un-keyed lists, Android localhost `10.0.2.2`, and token security immediately stands out.',
          realWorldUse: 'Senior React Native technical interviews and cross-platform architecture audits.',
          explanation: [
            'Contrast legacy JSON bridge vs New Architecture cleanly (`JSI` synchronous C++ access + `Fabric` renderer + `TurboModules` lazy specs + `Hermes` bytecode), defend `FlatList` / `FlashList` over `ScrollView`, and explain Android `10.0.2.2` + `onRequestClose`.',
            'Always explain why mobile apps are public clients requiring PKCE + `expo-secure-store` + server-side secrets.'
          ],
          howItWorks: 'Systematically pairs React Fiber hooks discipline with native iOS/Android platform realities cleanly.',
          syntax: `// RN Interview Pillars: Hermes Bytecode + JSI + Yoga Flex + FlatList + SecureStore`,
          keyRules: ['Wrap ALL dynamic text in `<Text>` and guard numeric falsy checks (`count > 0 ? ... : null`).', 'Keep secrets on your backend BFF; store tokens in `expo-secure-store`.'],
          commonMistakes: ['Explaining React Native as a "wrapped WebView" (false—it mounts native OS UIViews/Android Views!).'],
          terminology: [
            { term: 'Fabric Renderer', definition: 'C++ React Native New Architecture rendering system sharing synchronous layout & UI updates cleanly.' },
            { term: 'PKCE Auth', definition: 'Secure OAuth 2.0 flow protecting mobile apps without bundling static client secrets.' }
          ],
          code: `function rnInterviewAnswer(q) {\n  const map = {\n    zeroCrash: '{count > 0 ? <Badge/> : null}',\n    androidLocalhost: '10.0.2.2',\n    secureTokens: 'expo-secure-store'\n  };\n  return map[q] || 'JSI + Fabric + Hermes';\n}\nconsole.log(rnInterviewAnswer('zeroCrash'));\nconsole.log(rnInterviewAnswer('androidLocalhost'));`,
          expectedOutput: '{count > 0 ? <Badge/> : null}\n10.0.2.2',
          lineByLine: [
            { line: "'10.0.2.2'", explanation: 'Android AVD host loopback address hitting host machine local APIs.' }
          ],
          exercise: {
            title: 'React Native Bug Triage Matrix',
            question: 'Write JS `triageRnIssue(bug)` returning `"wrapInText"` for `"rawZero"`, `"addHitSlop"` for `"tinyIcon"`, and `"onRequestClose"` for `"stuckModal"` (`stdin`).',
            requirements: ['Map each common RN bug cleanly to its exact platform fix'],
            starterCode: `function triageRnIssue(bug) {\n  // TODO\n}\nconsole.log(triageRnIssue((stdin || 'rawZero').trim()));`,
            hint: 'Return `"wrapInText"`, `"addHitSlop"`, or `"onRequestClose"`.',
            testCases: [
              { input: 'rawZero', expectedOutput: 'wrapInText' },
              { input: 'tinyIcon', expectedOutput: 'addHitSlop' },
              { input: 'stuckModal', expectedOutput: 'onRequestClose' }
            ],
            solutionCode: `function triageRnIssue(bug) {\n  if (bug === 'rawZero') return 'wrapInText';\n  if (bug === 'tinyIcon') return 'addHitSlop';\n  if (bug === 'stuckModal') return 'onRequestClose';\n  return 'profileRelease';\n}\nconsole.log(triageRnIssue((stdin || 'rawZero').trim()));`,
            solutionExplanation: 'Solves top React Native UI, touch, and Android navigation pitfalls.'
          },
          mcqs: [
            { q: 'Why does React Native differ fundamentally from Ionic/Cordova hybrid apps?', opts: ['No CSS', 'Renders real native iOS `UIView` and Android `ViewGroup` controls via Fabric—not a browser WebView!', 'Needs Python', 'Slower animations'], ans: 1, exp: 'True native platform widgets driven by React reconciliation.' },
            { q: 'Immediate runtime error thrown by `<View>{unread && <Text>New</Text>}</View>` when `unread = 0`?', opts: ['Syntax error', '`Text strings must be rendered within a <Text> component`—always use `{unread > 0 ? ... : null}`!', 'Android reboot', 'Dark mode flicker'], ans: 1, exp: 'Falsy numbers render directly into `<View>` if using `&&`.' },
            { q: 'Why can’t an `.ipa` or `.apk` safely hide an OAuth `client_secret` or Stripe private key in `.env`?', opts: ['Bundler ignores `.env`', 'Any user can unzip/decompile the compiled binary and extract plaintext bundle strings!', 'Unsupported on iOS 18', 'Slows Hermes'], ans: 1, exp: 'Use PKCE + backend proxy APIs for all private secrets.' },
            { q: 'Which scrolling prop must be `"handled"` so tapping Sign In while the soft keyboard is up submits on the FIRST tap?', opts: ['`scrollEnabled`', '`keyboardShouldPersistTaps="handled"`!', '`bounces`', '`pagingEnabled`'], ans: 1, exp: 'Eliminates frustrating double-tap mobile form bugs.' },
            { q: 'Fastest way to make a 20×20 icon button hit comfortably on thumbs without bloating header layout?', opts: ['Scale font 3x', '`hitSlop={12}` on `<Pressable>`!', '`flex: 1`', '`marginTop: 50`'], ans: 1, exp: 'Clean invisible touch boundary expansion.' }
          ]
        },
        {
          id: 'rn-project-beginner',
          title: 'Project 1 (Beginner): StyleSheet Profile + Interactive Cart Stepper',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 25,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-cart',
          subtopics: ['SafeAreaView & StyleSheet tokens', 'Pressable steppers with hitSlop', 'Derived subtotal arithmetic', 'Accessible labels & states'],
          shortSummary: 'Build Project 1: an accessible native Product Cart Card using `StyleSheet.create`, `Pressable` quantity steppers, and exact derived integer totals on Mobile Screen.',
          whyImportant: 'Unifies Module 1 RN fundamentals (`SafeAreaView`, Yoga `flexDirection: "row"`, `StyleSheet`, functional state) into one real screen.',
          realWorldUse: 'Product cards, checkout summary sheets, and cart rows.',
          explanation: ['Derive line totals cleanly in integer cents, clamp minimum qty safely (`Math.max(1, q - 1)`), and add `hitSlop` onto `-` / `+` buttons.'],
          howItWorks: 'Single integer `qty` state updates derived summary display atomically.',
          syntax: `const totalCents = qty * unitPriceCents;`,
          keyRules: ['Clamp quantity >= 1 cleanly inside decrement handlers.', 'Give `-` and `+` buttons clear `accessibilityLabel`s ("Decrease quantity").'],
          commonMistakes: ['Allowing negative `-1` cart quantities or float rounding drift!'],
          terminology: [{ term: 'Integer-Cent Arithmetic', definition: 'Representing money in integer cents (`4900`) to avoid float rounding glitches (`0.1 + 0.2`).' }],
          code: `function stepCart(qty, delta, unitDollars) {\n  const nextQty = Math.max(0, qty + delta);\n  return { nextQty, total: nextQty * unitDollars };\n}\nconsole.log(JSON.stringify(stepCart(2, 1, 49)));`,
          expectedOutput: '{"nextQty":3,"total":147}',
          lineByLine: [{ line: 'Math.max(0, qty + delta)', explanation: 'Clamps quantity non-negative safely cleanly.' }],
          exercise: {
            title: 'Clamped Cart Stepper Reducer',
            question: 'Write JS `updateQty(cur, delta)` clamping cleanly between `1` and `10` (`stdin`: `1|-1` -> `1`, `9|5` -> `10`).',
            requirements: ['Clamp quantity safely into `[1, 10]`'],
            starterCode: `function updateQty(cur, delta) {\n  // TODO\n}\nconst [c, d] = (stdin || '1|-1').trim().split('|').map(Number);\nconsole.log(updateQty(c, d));`,
            hint: 'Return `Math.max(1, Math.min(10, cur + delta))`.',
            testCases: [
              { input: '1|-1', expectedOutput: '1' },
              { input: '9|5', expectedOutput: '10' }
            ],
            solutionCode: `function updateQty(cur, delta) {\n  return Math.max(1, Math.min(10, cur + delta));\n}\nconst [c, d] = (stdin || '1|-1').trim().split('|').map(Number);\nconsole.log(updateQty(c, d));`,
            solutionExplanation: 'Enforces cart quantity bounds reliably on rapid stepper presses.'
          },
          mcqs: [
            { q: 'Why clamp `Math.max(1, qty - 1)` inside decrement steppers rather than only disabling visuals?', opts: ['Faster Yoga', 'Guarantees rapid double-taps cannot drive negative cart quantities before disabled state renders!', 'Saves RAM', 'Required by Expo'], ans: 1, exp: 'Defensive reducer bounds protect business invariants.' },
            { q: 'Best button primitive for `+` / `-` cart controls needing large finger accuracy inside compact rows?', opts: ['`<View onPress>`', '`<Pressable hitSlop={10} accessibilityRole="button" ... />`!', '`<Text>`', '`<ScrollView>`'], ans: 1, exp: 'Provides crisp press styling + generous touch region.' },
            { q: 'How format integer-cent value `4950` for mobile display cleanly?', opts: ['Raw `4950`', '`Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(4950 / 100)`!', '`String(4950)`', '`parseFloat`'], ans: 1, exp: 'Keep math in cents, format currency ONLY in presentation UI.' },
            { q: 'Why add `accessibilityLabel="Increase Wireless Mouse quantity"` onto `+` buttons?', opts: ['Changes color', 'Screen readers otherwise merely read `"Plus button"` with no context!', 'Required by Android manifest', 'Builds APK'], ans: 1, exp: 'Makes multi-item carts usable cleanly by VoiceOver/TalkBack.' },
            { q: 'Where should static card border radius and padding rules live in production RN screens?', opts: ['Inside inline JSX objects recreated each render', 'Inside module-scope `StyleSheet.create({...})`!', 'In `app.json`', 'In `AsyncStorage`'], ans: 1, exp: 'Validates styles once and improves readability.' }
          ]
        },
        {
          id: 'rn-project-intermediate',
          title: 'Project 2 (Intermediate): Pull-to-Refresh FlatList + Search Feed',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 30,
          previewKind: 'mobile-rn',
          mobileTemplate: 'flutter-rest-api',
          subtopics: ['FlatList memoized rows & ListEmptyComponent', 'Abort-safe search API fetcher', 'Pull-to-refresh & Retry states', 'Keyboard-handled search header'],
          shortSummary: 'Build Project 2: a virtualized searchable Feed Screen combining `FlatList`, `RefreshControl`, `AbortController` fetch cancellation, and memoized cards live on Mobile Screen.',
          whyImportant: 'Pulls virtualized lists, REST error/abort handling, and search debouncing together cleanly into everyday mobile app architecture.',
          realWorldUse: 'Directory feeds, job boards, catalog search, and social news screens.',
          explanation: ['Cancel stale requests cleanly via `AbortController`, suppress `AbortError`, render `ListEmptyComponent` cleanly, and support pull-to-refresh.'],
          howItWorks: 'Filtered/fetched items stream into `FlatList` keyed stably by `.id` with memoized rows.',
          syntax: `<FlatList data={items} keyExtractor={(x) => x.id} refreshing={refreshing} onRefresh={reload} />`,
          keyRules: ['Keep `ListEmptyComponent` informative with Retry CTA on errors.', 'Abort in-flight search fetches on query change / unmount.'],
          commonMistakes: ['Putting `RefreshControl` outside scrollable lists or forgetting `res.ok` HTTP error checks.'],
          terminology: [{ term: 'ListEmptyComponent', definition: 'FlatList slot automatically displayed centered when `data` array length equals zero.' }],
          code: `function filterFeed(items, query) {\n  const q = query.trim().toLowerCase();\n  if (!q) return items;\n  return items.filter((x) => x.title.toLowerCase().includes(q));\n}\nconsole.log(filterFeed([{ id: '1', title: 'React Native' }, { id: '2', title: 'SwiftUI' }], 'native').length);`,
          expectedOutput: '1',
          lineByLine: [{ line: 'x.title.toLowerCase().includes(q)', explanation: 'Case-insensitive feed filtering cleanly before `FlatList` render.' }],
          exercise: {
            title: 'Feed Empty vs Error State Resolver',
            question: 'Return `"ERROR_RETRY"` if `hasErr`, `"LOADING"` if `loading`, `"EMPTY_SEARCH"` if `count === 0`, else `"SHOW_LIST"` (`stdin`: `false|false|0`).',
            requirements: ['Prioritize explicit error -> loading -> empty -> list UI states cleanly'],
            starterCode: `function feedUiState(hasErr, loading, count) {\n  // TODO\n}\nconst [e, l, c] = (stdin || 'false|false|0').trim().split('|');\nconsole.log(feedUiState(e === 'true', l === 'true', Number(c)));`,
            hint: 'Return `hasErr ? "ERROR_RETRY" : (loading ? "LOADING" : (count === 0 ? "EMPTY_SEARCH" : "SHOW_LIST"))`.',
            testCases: [
              { input: 'true|false|0', expectedOutput: 'ERROR_RETRY' },
              { input: 'false|false|0', expectedOutput: 'EMPTY_SEARCH' },
              { input: 'false|false|5', expectedOutput: 'SHOW_LIST' }
            ],
            solutionCode: `function feedUiState(hasErr, loading, count) {\n  if (hasErr) return 'ERROR_RETRY';\n  if (loading) return 'LOADING';\n  if (count === 0) return 'EMPTY_SEARCH';\n  return 'SHOW_LIST';\n}\nconst [e, l, c] = (stdin || 'false|false|0').trim().split('|');\nconsole.log(feedUiState(e === 'true', l === 'true', Number(c)));`,
            solutionExplanation: 'Covers every asynchronous feed state clearly without blank white panels.'
          },
          mcqs: [
            { q: 'Why render `<ListEmptyComponent>` inside `<FlatList>` rather than conditionally unmounting `<FlatList>` itself?', opts: ['Faster CSS', 'Preserves `ListHeaderComponent` (search bar!) and pull-to-refresh gesture cleanly even when 0 items match!', 'Fixes StatusBar', 'Required by Babel'], ans: 1, exp: 'Search inputs stay mounted and focused while results say "No matches".' },
            { q: 'Correct fix when typing fast `"r" -> "rn"` triggers out-of-order stale `"r"` search responses overwriting `"rn"`?', opts: ['Longer timeout', '`AbortController` canceling previous query fetch in `useEffect` cleanup!', 'Clear `FlatList` key', 'Use `ScrollView`'], ans: 1, exp: 'Latest query always wins cleanly.' },
            { q: 'Why memoize row components with `React.memo` on scrollable feeds?', opts: ['Better colors', 'Prevents unchanged rows from re-rendering whenever search input or header badges update!', 'Removes Hermes', 'Required by Expo'], ans: 1, exp: 'Preserves 60/120fps scroll performance.' },
            { q: 'Why pass `keyboardDismissMode="on-drag"` on searchable `<FlatList>`s?', opts: ['Submits form', 'Automatically hides the soft keyboard smoothly the instant users start scrolling results!', 'Hides StatusBar', 'Clears text'], ans: 1, exp: 'Delightful native search UX!' },
            { q: 'Which prop triggers infinite scroll loading when users scroll near the bottom of `FlatList`?', opts: ['`onRefresh`', '`onEndReached` paired with `onEndReachedThreshold={0.4}`!', '`onLayout`', '`ListFooter` only'], ans: 1, exp: 'Fetches next pagination cursor seamlessly.' }
          ]
        },
        {
          id: 'rn-project-capstone',
          title: 'Project 3 (Capstone): Production Authenticated Mobile App Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 35,
          previewKind: 'mobile-rn',
          mobileTemplate: 'rn-login',
          subtopics: ['SecureStore auth + declarative Navigation stack', 'MMKV/SQLite offline-ready store', 'Single-flight 401 refresh + OTA safety', 'Account deletion + store release hygiene'],
          shortSummary: 'Build Project 3 (Capstone): complete production React Native architecture unifying PKCE/SecureStore authentication, declarative Stack/Tabs routing, single-flight token refresh, MMKV/SQLite persistence, and OTA safety checks.',
          whyImportant: 'Integrates every critical architecture and store-compliance pillar needed to ship production cross-platform mobile apps reliably.',
          realWorldUse: 'Real-world App Store & Google Play shipped consumer & SaaS mobile applications.',
          explanation: ['Hold Splash until Keychain/MMKV hydrates cleanly, run single-flight 401 refresh retries, clear push/SecureStore tokens on Logout, and align `runtimeVersion` for safe OTA patches.'],
          howItWorks: 'Fail-closed session hydration drives declarative navigation branches safely without flashing protected or login screens.',
          syntax: `// Boot Gate: Splash -> Hydrate SecureStore + MMKV -> Auth Stack | Main Tabs`,
          keyRules: ['Keep tokens strictly in `expo-secure-store`; clear push & auth storage completely on Logout/Delete Account.', 'Never ship private secrets inside `EXPO_PUBLIC_*` variables.'],
          commonMistakes: ['Flashing Login UI before async token hydration finishes or pushing incompatible OTA bundles across native versions.'],
          terminology: [{ term: 'Boot Hydration Gate', definition: 'Holding native Splash screen cleanly until local tokens and theme preferences load.' }],
          code: `function bootMobileApp(hydrated, hasToken, offlineCached) {\n  if (!hydrated) return { screen: 'SPLASH', ready: false };\n  if (!hasToken) return { screen: 'AUTH_LOGIN', ready: true };\n  return { screen: 'MAIN_TABS', source: offlineCached ? 'LOCAL_CACHE_THEN_SYNC' : 'LIVE_API' };\n}\nconsole.log(JSON.stringify(bootMobileApp(true, true, true)));`,
          expectedOutput: '{"screen":"MAIN_TABS","source":"LOCAL_CACHE_THEN_SYNC"}',
          lineByLine: [{ line: "if (!hydrated) return { screen: 'SPLASH'", explanation: 'Prevents premature auth screen flash during SecureStore startup reads.' }],
          exercise: {
            title: 'Production Logout & Push Cleanup Dispatcher',
            question: 'Write JS `runLogoutFlow(clearedSecure, revokedPush)` returning `"LOGOUT_OK"` only when both `true`, else `"CLEANUP_INCOMPLETE"` (`stdin`: `true|true`).',
            requirements: ['Verify BOTH SecureStore token removal and backend push-token deregistration'],
            starterCode: `function runLogoutFlow(clearedSecure, revokedPush) {\n  // TODO\n}\nconst [a, b] = (stdin || 'true|true').trim().split('|').map((x) => x === 'true');\nconsole.log(runLogoutFlow(a, b));`,
            hint: 'Return `(clearedSecure && revokedPush) ? "LOGOUT_OK" : "CLEANUP_INCOMPLETE"`.',
            testCases: [
              { input: 'true|true', expectedOutput: 'LOGOUT_OK' },
              { input: 'true|false', expectedOutput: 'CLEANUP_INCOMPLETE' }
            ],
            solutionCode: `function runLogoutFlow(clearedSecure, revokedPush) {\n  return (clearedSecure && revokedPush) ? 'LOGOUT_OK' : 'CLEANUP_INCOMPLETE';\n}\nconst [a, b] = (stdin || 'true|true').trim().split('|').map((x) => x === 'true');\nconsole.log(runLogoutFlow(a, b));`,
            solutionExplanation: 'Ensures shared devices leak neither stale Keychain credentials nor push notifications.'
          },
          mcqs: [
            { q: 'Why keep `SplashScreen.preventAutoHideAsync()` active until BOTH `SecureStore` tokens and theme preferences load?', opts: ['Longer branding', 'Eliminates jarring 200ms Login screen flash for already-signed-in returning users!', 'Required by Android SDK', 'Speeds Wi-Fi'], ans: 1, exp: 'Smooth instant native transitions straight into `MAIN_TABS`.' },
            { q: 'Complete clean security checklist upon tapping **"Sign Out"** in a mobile app?', opts: ['`navigation.navigate("Login")` only', 'Clear `SecureStore` tokens + clear React Query/Zustand user cache + deregister backend push token cleanly!', 'Clear `TextInput` only', 'Close app'], ans: 1, exp: 'Prevents User B from seeing User A’s stale query cache or receiving push alerts.' },
            { q: 'Why include both React Native Testing Library specs AND Maestro E2E flows in mobile CI?', opts: ['Twice as slow', 'RNTL runs component logic in ms on PRs; Maestro verifies real compiled navigation, keyboards, and native modals on emulators!', 'Replaces TypeScript', 'Required by Expo Go'], ans: 1, exp: 'Complementary fast + realistic test layers.' },
            { q: 'Why MUST any React Native app with account registration provide in-app Account Deletion?', opts: ['Better SEO', 'Strict Apple App Store Review requirement (5.1.1(v))!', 'Faster Hermes', 'Saves SQLite'], ans: 1, exp: 'Verify Account Deletion flow before submitting to App Store Connect.' },
            { q: 'How guarantee safe zero-downtime JS hotfixes cleanly via `eas update`?', opts: ['Disable versions', 'Pin compatible native binary contracts with `runtimeVersion` and test Preview channels before Production rollout!', 'Commit `node_modules`', 'Remove `useEffect`'], ans: 1, exp: 'Predictable safe OTA patches without native crash regressions.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'react-native-proj-cart',
      title: 'Mobile Checkout Cart & Stepper Screen',
      difficulty: 'Beginner',
      overview: 'Build a responsive React Native checkout card using `StyleSheet.create`, accessible `Pressable` quantity steppers (`hitSlop`), and derived integer-cent subtotals.',
      objectives: ['Use Yoga Flexbox (`row`/`column`) cleanly', 'Clamp quantities & avoid floating-point money bugs'],
      requiredConcepts: ['SafeAreaView', 'StyleSheet', 'Pressable', 'useState'],
      steps: ['Style responsive card layout with `StyleSheet.create`.', 'Clamp `-`/`+` quantity handlers >= 1.', 'Format derived subtotal cleanly.'],
      sourceCode: `function calcCheckout(qty, cents) { return qty * cents; }\nconsole.log('Total cents:', calcCheckout(3, 4900));`,
      expectedResult: 'Total cents: 14700',
      explanation: 'Single-source integer arithmetic prevents checkout drift and float rounding errors.',
      extensions: ['Persist cart into fast JSI MMKV.', 'Add promo coupon code input with `KeyboardAvoidingView`.'],
      languageLabel: 'React Native'
    },
    {
      id: 'rn-proj-news-feed',
      title: 'Virtual Searchable REST Feed with Abort & RefreshControl',
      difficulty: 'Intermediate',
      overview: 'Create an infinite virtualized `FlatList` feed with pull-to-refresh, `AbortController` race cancellation, `ListEmptyComponent`, and `React.memo` cards.',
      objectives: ['Cancel stale searches with `AbortController`', 'Keep search headers mounted via `ListEmptyComponent`'],
      requiredConcepts: ['FlatList', 'useEffect', 'AbortController', 'React.memo'],
      steps: ['Wire `FlatList` with stable `.id` `keyExtractor`.', 'Cancel prior fetch requests cleanly inside `useEffect` cleanup.', 'Provide explicit Error/Retry + Empty components.'],
      sourceCode: `function feedCheck(ok, aborted) { return aborted ? 'ABORTED' : (ok ? 'OK' : 'RETRY'); }\nconsole.log(feedCheck(true, false));`,
      expectedResult: 'OK',
      explanation: 'Suppresses intentional abort errors while surfacing real network retry states.',
      extensions: ['Migrate row recycling to `@shopify/flash-list`.', 'Add offline NetInfo banner indicator.'],
      languageLabel: 'React Native'
    },
    {
      id: 'rn-proj-offline-app',
      title: 'Authenticated Offline-First App Shell (PKCE + SecureStore + OTA)',
      difficulty: 'Advanced',
      overview: 'Architect a production mobile shell holding Splash until SecureStore/MMKV hydration, driving declarative Login/Main stacks, single-flight 401 refresh, and `runtimeVersion`-safe OTA updates.',
      objectives: ['Protect tokens in OS Keychain/Keystore', 'Coalesce concurrent 401 refreshes', 'Verify store & OTA safety'],
      requiredConcepts: ['SecureStore', 'PKCE OAuth', 'Native Stack', 'MMKV', 'EAS runtimeVersion'],
      steps: ['Gate Splash hide behind `hydrated === true`.', 'Switch Login vs Main Tabs declaratively on token state.', 'Revoke SecureStore & backend push tokens atomically on Logout.'],
      sourceCode: `function checkBoot(hydrated, token) { return !hydrated ? 'SPLASH' : (token ? 'MAIN' : 'LOGIN'); }\nconsole.log(checkBoot(true, 'tok_1'));`,
      expectedResult: 'MAIN',
      explanation: 'Production fail-closed mobile shell eliminating auth flickers and token leaks.',
      extensions: ['Integrate FaceID/Biometric prompt before sensitive settings.', 'Add Maestro CI smoke suite + Account Deletion screen.'],
      languageLabel: 'React Native'
    }
  ]
};
