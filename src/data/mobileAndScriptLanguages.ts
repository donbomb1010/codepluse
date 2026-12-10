import type { Track } from '../types/curriculum';

export const mobileAndScriptLanguages: Track[] = [
  {
    id: 'swift',
    name: 'Swift',
    shortName: 'Swift',
    tagline: 'Apple ecosystem language from Hello World to optionals, structs, and async/await.',
    category: 'mobile',
    badge: '4 Lessons',
    description:
      'Practice Swift from print("Hello, World!") through optionals with guard let, value-type structs, and modern Swift concurrency.',
    highlights: ['Hello World -> Pro', 'Optionals & Guard', 'Value Structs'],
    modules: [
      {
        id: 'swift-m1',
        title: 'Module 1: Swift Basics to Concurrency',
        description: 'Variables, safe optionals, structs, and async functions.',
        lessons: [
          {
            id: 'swift-hello',
            stepNumber: 1,
            title: 'Hello World & Constants',
            shortSummary: 'Declare immutable let bindings and print interpolated strings.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Swift prefers let for immutable constants and var only when mutation is needed.'
            ],
            keyTakeaways: [
              'Use \\(var) for string interpolation.',
              'Prefer let over var by default.'
            ],
            realWorldUse: 'iOS, macOS, and SwiftUI apps.',
            languageLabel: 'Swift',
            runnerKind: 'simulated',
            code: `let platform = "iOS"
print("Hello, World from \\(platform)!")`,
            expectedOutput: `Hello, World from iOS!`
          },
          {
            id: 'swift-guard',
            stepNumber: 2,
            title: 'Optionals & guard let',
            shortSummary: 'Safely unwrap nullable values with early-exit guard statements.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'guard let unwraps an Optional and exits early if nil, keeping the main logic flat.'
            ],
            keyTakeaways: [
              'Eliminates nested if-let pyramids.',
              'Prevents null crashes at compile time.'
            ],
            realWorldUse: 'Form validation, API response decoding.',
            languageLabel: 'Swift',
            runnerKind: 'simulated',
            code: `func greet(_ name: String?) {
  guard let valid = name else {
    print("Guest")
    return
  }
  print("Welcome, \\(valid)")
}
greet("Maya")`,
            expectedOutput: `Welcome, Maya`
          },
          {
            id: 'swift-struct-prod',
            stepNumber: 3,
            title: 'Structs & Protocol Models (Pro)',
            shortSummary: 'Model immutable Codable state structs for SwiftUI apps.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Swift favors value-type structs conforming to protocols like Codable and Identifiable.'
            ],
            keyTakeaways: [
              'Structs are copied by value, preventing shared mutable state bugs.',
              'Extensions organize protocol conformances cleanly.'
            ],
            realWorldUse: 'SwiftUI views, JSON Codable models.',
            languageLabel: 'Swift',
            runnerKind: 'simulated',
            code: `struct Article {
  let id: Int
  let title: String
}

let item = Article(id: 1, title: "SwiftUI State")
print("#\\(item.id): \\(item.title)")`,
            expectedOutput: `#1: SwiftUI State`
          }
        ]
      }
    ]
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    shortName: 'Kotlin',
    tagline: 'Android & JVM language from Hello World to null safety, data classes, and flows.',
    category: 'mobile',
    badge: '4 Lessons',
    description:
      'Practice Kotlin from main() Hello World through null-safety operators, when expressions, data classes, and sealed UI state.',
    highlights: ['Hello World -> Pro', 'Null Safety ?:', 'Sealed State'],
    modules: [
      {
        id: 'kt-m1',
        title: 'Module 1: Kotlin Core to Android State Models',
        description: 'Null safety, data classes, and sealed UI states.',
        lessons: [
          {
            id: 'kt-hello',
            stepNumber: 1,
            title: 'Hello World & val',
            shortSummary: 'Write a concise Kotlin main function with string templates.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Kotlin top-level fun main() runs without needing a surrounding class.'
            ],
            keyTakeaways: [
              'val is read-only; var is mutable.',
              '$name embeds variables inside strings.'
            ],
            realWorldUse: 'Android Jetpack Compose, Ktor backends.',
            languageLabel: 'Kotlin',
            runnerKind: 'simulated',
            code: `fun main() {
  val target = "Android"
  println("Hello, $target!")
}`,
            expectedOutput: `Hello, Android!`
          },
          {
            id: 'kt-null-safety',
            stepNumber: 2,
            title: 'Null Safety & Elvis Operator ?:',
            shortSummary: 'Handle nullable strings safely without NullPointerException.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'Non-null String cannot hold null; String? can. Use ?: to supply a clean fallback.'
            ],
            keyTakeaways: [
              'Type system distinguishes nullable vs non-null.',
              '?. safely chains calls on nullable objects.'
            ],
            realWorldUse: 'Intent extras, network DTOs, Compose UI state.',
            languageLabel: 'Kotlin',
            runnerKind: 'simulated',
            code: `fun main() {
  val bio: String? = null
  val display = bio ?: "No bio provided"
  println(display)
}`,
            expectedOutput: `No bio provided`
          },
          {
            id: 'kt-sealed-prod',
            stepNumber: 3,
            title: 'Data & Sealed Classes (Pro)',
            shortSummary: 'Model exhaustive Android ViewModel UI states safely.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Sealed interfaces/classes restrict subclasses so when(state) is verified exhaustive by the compiler.'
            ],
            keyTakeaways: [
              'data class auto-generates equals, hashCode, and copy().',
              'sealed state powers MVI / Jetpack Compose.'
            ],
            realWorldUse: 'Android ViewModels, repository result wrappers.',
            languageLabel: 'Kotlin',
            runnerKind: 'simulated',
            code: `sealed interface UiState {
  data object Loading : UiState
  data class Ready(val count: Int) : UiState
}

fun render(s: UiState) = when (s) {
  UiState.Loading -> "Loading..."
  is UiState.Ready -> "Items: \${s.count}"
}

fun main() { println(render(UiState.Ready(12))) }`,
            expectedOutput: `Items: 12`
          }
        ]
      }
    ]
  },
  {
    id: 'dart',
    name: 'Dart',
    shortName: 'Dart',
    tagline: 'Null-safe language powering Flutter cross-platform iOS, Android, and web apps.',
    category: 'mobile',
    badge: '4 Lessons',
    description:
      'Learn Dart from Hello World through null safety, lists, classes, and async Futures used in production Flutter apps.',
    highlights: ['Hello World -> Pro', 'Flutter Core', 'Async Futures'],
    modules: [
      {
        id: 'dart-m1',
        title: 'Module 1: Dart & Flutter Foundations',
        description: 'Sound null safety, collections, and async Futures.',
        lessons: [
          {
            id: 'dart-hello',
            stepNumber: 1,
            title: 'Hello World & Null Safety',
            shortSummary: 'Run sound null-safe Dart code from void main().',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Dart compiles to fast native ARM machine code for Flutter mobile apps.'
            ],
            keyTakeaways: [
              'final assigns once at runtime.',
              'Sound null safety eliminates null crashes.'
            ],
            realWorldUse: 'Flutter cross-platform mobile and desktop apps.',
            languageLabel: 'Dart',
            runnerKind: 'simulated',
            code: `void main() {
  final framework = 'Flutter';
  print('Hello, $framework!');
}`,
            expectedOutput: `Hello, Flutter!`
          },
          {
            id: 'dart-classes-async',
            stepNumber: 2,
            title: 'Immutable Models & Future Async (Pro)',
            shortSummary: 'Build const widget/model classes and await Futures cleanly.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Flutter apps combine immutable const models with Future<T> async repositories.'
            ],
            keyTakeaways: [
              'Future<T> represents an async value.',
              'required named parameters make constructors self-documenting.'
            ],
            realWorldUse: 'Flutter BLoC / Riverpod repositories.',
            languageLabel: 'Dart',
            runnerKind: 'simulated',
            code: `class Profile {
  final String name;
  const Profile({required this.name});
}

Future<void> main() async {
  final user = await Future.value(const Profile(name: 'Riya'));
  print('Loaded: \${user.name}');
}`,
            expectedOutput: `Loaded: Riya`
          }
        ]
      }
    ]
  },
  {
    id: 'php',
    name: 'PHP',
    shortName: 'PHP',
    tagline: 'Modern typed PHP 8 from echo Hello World to associative arrays and REST responses.',
    category: 'web',
    badge: '4 Lessons',
    description:
      'Learn PHP 8 from echo Hello World through scalar type hints, array pipelines, classes, and JSON API controllers.',
    highlights: ['Hello World -> Pro', 'PHP 8 Type Hints', 'JSON APIs'],
    modules: [
      {
        id: 'php-m1',
        title: 'Module 1: Modern PHP 8',
        description: 'Echo, typed functions, associative arrays, and JSON encoding.',
        lessons: [
          {
            id: 'php-hello',
            stepNumber: 1,
            title: 'Hello World & Echo',
            shortSummary: 'Output strings using standard PHP tags and variables.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'PHP variables always start with $ and double-quoted strings expand variables automatically.'
            ],
            keyTakeaways: [
              'Statements end with semicolons.',
              '<?php opens PHP execution.'
            ],
            realWorldUse: 'Laravel backends, WordPress, server-rendered apps.',
            languageLabel: 'PHP',
            runnerKind: 'simulated',
            code: `<?php
$lang = "PHP 8";
echo "Hello, World from $lang!";`,
            expectedOutput: `Hello, World from PHP 8!`
          },
          {
            id: 'php-typed-json',
            stepNumber: 2,
            title: 'Typed Functions & JSON API (Pro)',
            shortSummary: 'Return structured associative arrays serialized with json_encode.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Modern PHP 8 APIs use strict parameter/return types and json_encode() for clean REST responses.'
            ],
            keyTakeaways: [
              'declare(strict_types=1) enforces strict scalar types.',
              'Associative arrays map cleanly to JSON objects.'
            ],
            realWorldUse: 'Laravel API resources, webhooks, microservices.',
            languageLabel: 'PHP',
            runnerKind: 'simulated',
            code: `<?php
function buildResponse(string $status, int $count): string {
  return json_encode(["status" => $status, "count" => $count]);
}
echo buildResponse("ok", 5);`,
            expectedOutput: `{"status":"ok","count":5}`
          }
        ]
      }
    ]
  },
  {
    id: 'ruby',
    name: 'Ruby',
    shortName: 'Ruby',
    tagline: 'Expressive developer-friendly language from puts Hello World to blocks and service classes.',
    category: 'web',
    badge: '4 Lessons',
    description:
      'Practice Ruby from puts Hello World through enumerable blocks (.select/.map), symbols, and clean service classes.',
    highlights: ['Hello World -> Pro', 'Blocks & Enumerable', 'Rails Idioms'],
    modules: [
      {
        id: 'rb-m1',
        title: 'Module 1: Ruby Idioms & Blocks',
        description: 'Strings, symbols, enumerable blocks, and service objects.',
        lessons: [
          {
            id: 'rb-hello',
            stepNumber: 1,
            title: 'Hello World & puts',
            shortSummary: 'Write expressive Ruby with puts and string interpolation.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Ruby optimizes for developer happiness with minimal punctuation and #{...} interpolation.'
            ],
            keyTakeaways: [
              'puts prints with a trailing newline.',
              'Symbols (:ok) are lightweight immutable identifiers.'
            ],
            realWorldUse: 'Ruby on Rails APIs, Homebrew, Shopify services.',
            languageLabel: 'Ruby',
            runnerKind: 'simulated',
            code: `lang = "Ruby"
puts "Hello, #{lang}!"`,
            expectedOutput: `Hello, Ruby!`
          },
          {
            id: 'rb-blocks-service',
            stepNumber: 2,
            title: 'Enumerable Blocks & Service Class (Pro)',
            shortSummary: 'Chain .select and .sum inside clean Ruby service objects.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Rails applications encapsulate business actions inside single-responsibility service classes with a .call method.'
            ],
            keyTakeaways: [
              'Blocks { |x| ... } pass inline behavior cleanly.',
              'Service objects keep controllers thin.'
            ],
            realWorldUse: 'Rails billing services, background job processors.',
            languageLabel: 'Ruby',
            runnerKind: 'simulated',
            code: `class InvoiceTotal
  def self.call(amounts)
    amounts.select { |a| a > 0 }.sum
  end
end

puts InvoiceTotal.call([25, -5, 75])`,
            expectedOutput: `100`
          }
        ]
      }
    ]
  }
];
