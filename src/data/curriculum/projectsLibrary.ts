import type { ProjectItem } from '../../types/curriculum';

export const PROJECTS_BY_TRACK: Record<string, ProjectItem[]> = {
  c: [
    {
      id: 'c-proj-calc',
      title: 'CLI Scientific & Bitwise Calculator',
      difficulty: 'Beginner',
      overview: 'Build a menu-driven C calculator supporting arithmetic, modulo, and bitwise operations with divide-by-zero guards.',
      objectives: ['Use switch-case dispatch', 'Pass operands cleanly to functions', 'Validate division divisors'],
      requiredConcepts: ['Functions', 'Switch-Case', 'Operators'],
      steps: [
        'Define separate add, sub, mul, and safe_div functions.',
        'Read operator symbol and two operands cleanly.',
        'Return non-zero error guard when divisor == 0.'
      ],
      sourceCode: `#include <stdio.h>

double safe_div(double a, double b, int *ok) {
  if (b == 0) { *ok = 0; return 0; }
  *ok = 1;
  return a / b;
}

int main(void) {
  int ok = 0;
  double res = safe_div(42.0, 6.0, &ok);
  if (ok) printf("Result: %.2f\\n", res);
  return 0;
}`,
      expectedResult: 'Result: 7.00',
      explanation: 'Separating ok status pointer from numeric output avoids magic sentinel return values.',
      extensions: ['Add history log saved to calc.txt via fopen', 'Add bitwise AND/OR/XOR mode'],
      languageLabel: 'C'
    },
    {
      id: 'c-proj-student-mgmt',
      title: 'Student Record Manager (Structs & File I/O)',
      difficulty: 'Intermediate',
      overview: 'Store and search student records in memory using structs and persist records to disk.',
      objectives: ['Model Student struct', 'Search array by roll ID', 'Compute class GPA average'],
      requiredConcepts: ['Structs', 'Arrays', 'Pointers'],
      steps: [
        'Define typedef struct { int id; char name[32]; double gpa; } Student;',
        'Populate an array of Student structs and find top GPA.',
        'Persist binary or CSV records using fprintf/fwrite.'
      ],
      sourceCode: `#include <stdio.h>
typedef struct { int id; const char *name; double gpa; } Student;

int main(void) {
  Student cls[] = {{101, "Aarav", 3.8}, {102, "Maya", 3.95}};
  Student *best = &cls[0];
  for (int i = 1; i < 2; i++) if (cls[i].gpa > best->gpa) best = &cls[i];
  printf("Top Student: %s (%.2f)\\n", best->name, best->gpa);
  return 0;
}`,
      expectedResult: 'Top Student: Maya (3.95)',
      explanation: 'Tracking a Student* pointer avoids copying structs on each comparison.',
      extensions: ['Add binary search after sorting by ID', 'Save/load records from students.db'],
      languageLabel: 'C'
    }
  ],
  cpp: [
    {
      id: 'cpp-proj-bank',
      title: 'Bank Ledger System (OOP & Smart Pointers)',
      difficulty: 'Intermediate',
      overview: 'Model accounts with encapsulated balances, transaction logs, and unique_ptr ownership.',
      objectives: ['Enforce invariant deposit/withdraw checks', 'Store ledger entries in std::vector'],
      requiredConcepts: ['Classes', 'std::vector', 'unique_ptr'],
      steps: ['Create Account class with private balance.', 'Record each deposit/withdraw in history vector.', 'Reject overdrafts cleanly.'],
      sourceCode: `#include <iostream>
#include <memory>
#include <vector>

class Account {
  double bal = 0;
public:
  void deposit(double amt) { if (amt > 0) bal += amt; }
  bool withdraw(double amt) { if (amt > bal) return false; bal -= amt; return true; }
  double balance() const { return bal; }
};

int main() {
  auto acc = std::make_unique<Account>();
  acc->deposit(500);
  acc->withdraw(175);
  std::cout << "Balance: $" << acc->balance() << std::endl;
  return 0;
}`,
      expectedResult: 'Balance: $325',
      explanation: 'Encapsulating balance ensures external code cannot bypass overdraft validation.',
      extensions: ['Add transfer(Account& to, double amt)', 'Persist transactions to CSV'],
      languageLabel: 'C++'
    }
  ],
  java: [
    {
      id: 'java-proj-library',
      title: 'Library Inventory & Borrow System',
      difficulty: 'Intermediate',
      overview: 'Manage books, availability status, and member checkouts using Java Records and HashMap.',
      objectives: ['Track books by ISBN in HashMap', 'Filter available titles with Streams'],
      requiredConcepts: ['HashMap', 'Streams API', 'Classes'],
      steps: ['Store Book objects keyed by ISBN.', 'Implement borrow/return state transitions.', 'List available titles cleanly.'],
      sourceCode: `import java.util.*;

public class Main {
  record Book(String isbn, String title, boolean available) {}
  public static void main(String[] args) {
    var books = List.of(new Book("978-1", "Clean Code", true), new Book("978-2", "CLRS", false));
    books.stream().filter(Book::available).forEach(b -> System.out.println("Available: " + b.title()));
  }
}`,
      expectedResult: 'Available: Clean Code',
      explanation: 'Method reference Book::available keeps Stream filtering concise and readable.',
      extensions: ['Persist catalog via JDBC SQLite', 'Add overdue fine calculation'],
      languageLabel: 'Java'
    }
  ],
  python: [
    {
      id: 'py-proj-expense',
      title: 'CLI Expense Tracker & Category Summary',
      difficulty: 'Intermediate',
      overview: 'Track expenses with dataclasses and compute category-wise totals via dictionaries.',
      objectives: ['Group totals by category using dict.get()', 'Filter expenses above threshold'],
      requiredConcepts: ['Dataclasses', 'Dictionaries', 'Comprehensions'],
      steps: ['Define Expense dataclass.', 'Aggregate totals per category.', 'Print sorted category summary.'],
      sourceCode: `from dataclasses import dataclass

@dataclass
class Expense:
    category: str
    amount: float

items = [Expense("Food", 12.5), Expense("Cloud", 45.0), Expense("Food", 7.5)]
summary = {}
for item in items:
    summary[item.category] = summary.get(item.category, 0.0) + item.amount
print(summary)`,
      expectedResult: `{'Food': 20.0, 'Cloud': 45.0}`,
      explanation: 'Single-pass O(n) aggregation produces clean per-category spend totals.',
      extensions: ['Export summary to JSON/CSV', 'Add monthly budget alert threshold'],
      languageLabel: 'Python'
    }
  ],
  javascript: [
    {
      id: 'js-proj-expense-dash',
      title: 'Interactive Expense & Budget Calculator',
      difficulty: 'Intermediate',
      overview: 'Compute net balance, category breakdown, and budget warnings cleanly in JavaScript.',
      objectives: ['Use reduce() for totals', 'Derive budget status without mutating input'],
      requiredConcepts: ['Arrays', 'map/filter/reduce', 'Objects'],
      steps: ['Represent transactions with type ("income" | "expense").', 'Sum income vs expense via reduce.', 'Report net balance and status.'],
      sourceCode: `const txns = [
  { title: "Salary", kind: "income", amount: 3000 },
  { title: "Rent", kind: "expense", amount: 1100 },
  { title: "Servers", kind: "expense", amount: 120 }
];
const net = txns.reduce((sum, t) => sum + (t.kind === "income" ? t.amount : -t.amount), 0);
console.log("Net Balance:", net);`,
      expectedResult: 'Net Balance: 1780',
      explanation: 'Single reduce pass computes signed net balance cleanly.',
      extensions: ['Add localStorage persistence', 'Render live HTML bar breakdown'],
      languageLabel: 'JavaScript'
    }
  ],
  flutter: [
    {
      id: 'fl-proj-expense',
      title: 'Flutter Expense Tracker & Todo Shell',
      difficulty: 'Intermediate',
      overview: 'Build a multi-tab Flutter app combining a Stateful expense tracker, ListView feed, and ChangeNotifier totals.',
      objectives: ['Combine StatefulWidget + ListView.builder', 'Derive live budget totals'],
      requiredConcepts: ['StatefulWidget', 'ListView.builder', 'ChangeNotifier'],
      steps: ['Maintain List<Expense> inside State or ChangeNotifier.', 'Render items lazily via ListView.builder.', 'Display derived total in AppBar/Footer card.'],
      sourceCode: `class ExpenseTrackerModel extends ChangeNotifier {
  final List<int> amounts = [12, 45, 18];
  int get total => amounts.fold(0, (a, b) => a + b);
  void add(int amt) { amounts.add(amt); notifyListeners(); }
}`,
      expectedResult: 'Derived Flutter expense total: $75',
      explanation: 'Deriving total via fold ensures UI never goes out of sync with the items list.',
      extensions: ['Persist rows in sqflite', 'Add category filter chips'],
      languageLabel: 'Dart'
    }
  ]
};
