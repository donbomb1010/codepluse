import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'oop-m1-pillars-modeling',
    title: 'Module 1: OOP Core Pillars, Identity vs Value & Encapsulation',
    description: 'Master Classes vs Objects, Value Objects vs Entities, Encapsulation & Invariants, Abstraction, Inheritance hazards, and Runtime Polymorphism.',
    topics: [
      {
        id: 'oop-encapsulation',
        title: 'Encapsulation, Invariants & Preventing Anemic Domain Models',
        chapterTitle: 'Chapter 1: Core OOP Pillars',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Private fields (`#balance`) & getters', 'Protecting class invariants', 'Tell, Don’t Ask principle', 'Avoiding Anemic Get/Set structs'],
        shortSummary: 'Hide internal mutable state behind methods (`Tell, Don’t Ask`) so invalid object states (`negative balance`) become impossible.',
        whyImportant: 'Exposing public fields or bare `setBalance()` lets bugs scatter validation logic across 20 callers instead of enforcing invariants in ONE class!',
        realWorldUse: 'Bank accounts, Inventory stock reserves, and Domain-Driven Entities enforcing state rules internally.',
        explanation: [
          '**Encapsulation** is NOT wrapping every field blindly in `getFoo()`/`setFoo()` (`Anemic Model`!). True encapsulation hides private `#balance` state and exposes domain behaviors (`withdraw(amount)`) that **guarantee invariants**!',
          'Follow **Tell, Don’t Ask**: instead of querying `if (acct.getBalance() >= 50) acct.setBalance(...)` externally, tell the object `acct.withdraw(50)` so validation stays localized and atomic!'
        ],
        howItWorks: 'JS `#balance` private fields enforce strict runtime encapsulation (`SyntaxError` outside the class!), preventing arbitrary mutation.',
        syntax: 'class Account { #bal; withdraw(amt) { if (amt <= 0 || amt > this.#bal) throw ...; this.#bal -= amt; } }',
        keyRules: ['Validate invariants directly in constructors & mutating domain methods', 'Favor behavioral methods (`order.ship()`) over blind public setters (`order.setStatus("SHIPPED")`)', 'Return defensive copies/immutable snapshots when exposing internal arrays (`[...this.#items]`)!'],
        commonMistakes: ['Returning `return this.#items` directly so callers run `cart.getItems().push(...)` bypassing total calculations!', 'Generating mechanical getter/setter pairs for every single private field'],
        terminology: [
          { term: 'Class Invariant', definition: 'Condition (`balance >= 0`) guaranteed true before & after every public method execution.' },
          { term: 'Tell, Don’t Ask', definition: 'OOP principle delegating decision/state updates directly to the object owning that data.' }
        ],
        code: `class Wallet {
  #cents;
  constructor(initial) { if (initial < 0) throw new Error('Neg init'); this.#cents = initial; }
  withdraw(amt) {
    if (amt <= 0 || amt > this.#cents) return false;
    this.#cents -= amt;
    return true;
  }
  get balance() { return this.#cents; }
}
const w = new Wallet(100);
console.log(w.withdraw(40), w.withdraw(90), 'Bal:', w.balance);`,
        expectedOutput: `true false Bal: 60`,
        lineByLine: [{ line: 'if (amt <= 0 || amt > this.#cents) return false;', explanation: 'Enforces `balance >= 0` invariant centrally inside `Wallet.withdraw` cleanly!' }],
        exercise: {
          title: 'Defensive Array Copy Encapsulation',
          question: 'Protect internal `#tags = ["js"]` inside `Course` so mutating `c.tags.push("hack")` externally leaves `c.tags` strictly `["js"]` -> `"js"`.',
          requirements: ['Return shallow copy `[...this.#tags]` from getter'],
          starterCode: `class Course { #tags = ['js']; get tags() { /* defensive copy! */ } }\nconst c = new Course(); c.tags.push('hack'); console.log(c.tags.join(','));`,
          hint: 'Write `return [...this.#tags];` inside `get tags()`.',
          testCases: [{ input: '', expectedOutput: 'js' }],
          solutionCode: `class Course { #tags = ['js']; get tags() { return [...this.#tags]; } }\nconst c = new Course(); c.tags.push('hack'); console.log(c.tags.join(','));`,
          solutionExplanation: 'Prevents callers from silently mutating private array state behind the class’s back.'
        },
        mcqs: [
          { q: 'Why do senior OOP engineers criticize generating mechanical `getX()` / `setX()` methods for every field?', opts: ['Too slow', 'Exposes raw state (**Anemic Domain Model**), allowing external callers to violate invariants without central control — prefer **`Tell, Don’t Ask`** behaviors!', 'Syntax deprecated', 'Breaks JSON'], ans: 1, exp: 'State + invariant-enforcing behavior belong together inside the class.' },
          { q: 'Subtle encapsulation leak when writing `getItems() { return this.#items; }` returning an internal array?', opts: ['Memory leak', 'Caller runs `obj.getItems().push(fake)` **mutating private `#items` directly** — return `[...this.#items]`!', 'Sorts array', 'Fails equality'], ans: 1, exp: 'Return defensive copies or read-only views for mutable internal collections.' },
          { q: 'Exact role of a **Class Invariant** (e.g. `0 <= speed <= maxSpeed`)?', opts: ['Constant global var', 'Condition validated on construction and preserved across **every** public method call!', 'Only checked in tests', 'Private variable name'], ans: 1, exp: 'Guarantees objects never drift into corrupt impossible states.' },
          { q: 'JavaScript `#balance` private field vs legacy `_balance` underscore naming?', opts: ['Identical', '`#balance` is **engine-enforced private** (`SyntaxError` outside class); `_balance` is purely convention!', '`_balance` is faster', '`#balance` inherits everywhere'], ans: 1, exp: 'True hard privacy prevents accidental external coupling.' },
          { q: 'Which principle says `invoice.applyDiscount(coupon)` beats `if (coupon.valid) invoice.setTotal(invoice.getTotal() * 0.9)`?', opts: ['Singleton', '**Tell, Don’t Ask**', 'Liskov Substitution', 'Builder'], ans: 1, exp: 'Keep logic co-located with the state it governs.' }
        ]
      },
      {
        id: 'oop-abstraction-polymorphism',
        title: 'Abstraction, Interfaces & Runtime Polymorphism (Dynamic Dispatch)',
        chapterTitle: 'Chapter 1: Core OOP Pillars',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Interface contracts vs concrete implementations', 'Polymorphism eliminating switch/if chains', 'Vtable / Prototype dynamic dispatch', 'Duck typing vs Nominal typing'],
        shortSummary: 'Eliminate brittle `if (type === "stripe") ... else if ("paypal")` conditionals using **Interfaces & Runtime Polymorphism**.',
        whyImportant: 'Adding a 4th payment gateway should only mean writing 1 new class implementing `pay()` — ZERO edits to existing checkout loops!',
        realWorldUse: 'Plugin drivers, payment gateways, storage adapters (`S3` / `LocalFS` / `Memory`), and UI widget renderers.',
        explanation: [
          '**Abstraction** exposes WHAT an operation does (`Storage.save(key, bytes)`) while hiding messy concrete transport details.',
          '**Polymorphism** lets callers loop `[s3, localDisk, memCache].forEach(s => s.save(...))` via **Dynamic Dispatch (`vtable` / prototype chain)**: exact runtime class resolves `save()` cleanly without `switch(provider.type)` conditionals!'
        ],
        howItWorks: 'At runtime, objects look up method slots via hidden class / vtable pointers (`O(1)` indirect jump!).',
        syntax: 'function processAll(gateways, amt) { return gateways.map(g => g.charge(amt)); } // 0 if/else switches!',
        keyRules: ['Program strictly to an **Interface/Contract**, not concrete classes', 'Replace repeating `switch (obj.kind)` branches cleanly with Polymorphic method dispatch', 'Keep interfaces crisp & focused rather than bloated catch-all methods'],
        commonMistakes: ['Writing `if (item instanceof Dog) item.bark(); else if (item instanceof Cat) item.meow();` instead of calling polymorphic `item.speak()`!', 'Leaking implementation details (`sqlConnection`) inside abstract interface method signatures'],
        terminology: [
          { term: 'Dynamic Dispatch (Vtable)', definition: 'Runtime lookup resolving polymorphic method calls (`shape.area()`) to the concrete subclass implementation.' },
          { term: 'Duck Typing', definition: 'Structural polymorphism accepting any object exposing required methods (`"if it quacks..."`) without shared base classes.' }
        ],
        code: `class CardPay { charge(a) { return 'Card:' + a; } }
class UpiPay { charge(a) { return 'UPI:' + a; } }
const checkout = (provider, amt) => provider.charge(amt);
console.log(checkout(new CardPay(), 500), '|', checkout(new UpiPay(), 250));`,
        expectedOutput: `Card:500 | UPI:250`,
        lineByLine: [{ line: 'const checkout = (provider, amt) => provider.charge(amt);', explanation: 'Zero `if/else` provider checks — Polymorphism dispatches cleanly at runtime!' }],
        exercise: {
          title: 'Polymorphic Storage Driver Sum',
          question: 'Implement `Shape` classes `Rect(3, 4)` (`12`) and `Tri(6, 5)` (`0.5 * 6 * 5 = 15`), and sum polymorphic `.area()` calls cleanly -> `27`.',
          requirements: ['Use `shapes.reduce((s, sh) => s + sh.area(), 0)` with zero `instanceof`/`type` checks'],
          starterCode: `class Rect { constructor(w,h){this.w=w;this.h=h;} area(){return this.w*this.h;} }\n// add Tri(b,h) and sum polymorphic .area()`,
          hint: '`Tri.area()` returns `0.5 * this.b * this.h`.',
          testCases: [{ input: '', expectedOutput: '27' }],
          solutionCode: `class Rect { constructor(w,h){this.w=w;this.h=h;} area(){return this.w*this.h;} }\nclass Tri { constructor(b,h){this.b=b;this.h=h;} area(){return 0.5*this.b*this.h;} }\nconsole.log([new Rect(3,4), new Tri(6,5)].reduce((s,x)=>s+x.area(), 0));`,
          solutionExplanation: 'Computes `12 + 15 = 27` through uniform polymorphic interface dispatch.'
        },
        mcqs: [
          { q: 'Classic code smell indicating missed **Polymorphism**?', opts: ['Short methods', 'Repeated **`switch (entity.type)` / `if (x instanceof A) ... else if (x instanceof B)`** scattered across files!', 'Constructor validation', 'Private fields'], ans: 1, exp: 'Every new variant forces editing every `switch` block!' },
          { q: 'How do compiled OOP languages (**C++ / Java**) execute `shape.area()` dynamically at runtime?', opts: ['Parses source text', 'Indirect lookup through the object’s **Virtual Method Table (`vtable`)** pointer!', 'Binary search', 'Hash Map per call'], ans: 1, exp: 'Single fast pointer dereference per polymorphic call.' },
          { q: 'Difference between **Compile-Time Overloading** vs **Runtime Overriding** Polymorphism?', opts: ['Identical', 'Overloading selects signature (`fn(int)` vs `fn(str)`) at **compile time**; Overriding dispatches subclass behavior at **runtime**!', 'Overloading uses vtables', 'Overriding requires static'], ans: 1, exp: 'Static vs Dynamic dispatch.' },
          { q: 'Key advantage of **Duck Typing** (Python/Go interfaces/TS structural types) over strict nominal Java classes?', opts: ['Faster math', 'Any object implementing matching methods satisfies the contract **without modifying third-party source code** to add `implements`!', 'No runtime errors', 'Requires inheritance'], ans: 1, exp: 'Extremely clean for adapters and testing doubles.' },
          { q: 'Why does leaking `saveToPostgres(pgPool)` in a `UserRepo` interface violate **Abstraction**?', opts: ['No SQL syntax', 'Exposes concrete PostgreSQL transport directly to callers, coupling tests/business logic to Postgres instead of `save(user)`!', 'Breaks polymorphism', 'Slower'], ans: 1, exp: 'Keep interfaces domain-focused and storage-agnostic.' }
        ]
      },
      {
        id: 'oop-comp-vs-inh',
        title: 'Composition Over Inheritance & Fragile Base Class Pitfalls',
        chapterTitle: 'Chapter 1: Core OOP Pillars',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Is-A vs Has-A modeling trap', 'Fragile Base Class & Gorilla/Banana problem', 'Deep hierarchy rigidity vs Composable mixins/behaviors', 'Runtime behavior swapping'],
        shortSummary: 'Avoid deep inheritance trees and Fragile Base Classes by favoring **Composition (`Has-A` delegates)** over `extends` (`Is-A`).',
        whyImportant: 'Inheriting `Square extends Rectangle` or `Stack extends Vector` (Java’s classic mistake letting callers insert at index `0`!) breaks base invariants cleanly avoided by Composition.',
        realWorldUse: 'React component composition, Go struct embedding, ECS game engines, and plugin middleware.',
        explanation: [
          '**Inheritance (`extends`)** is rigid, resolved at compile/declaration time, and couples child internals to base implementations (**Fragile Base Class**: adding a logging override in `Base` breaks `Sub` calling `super` doubly!).',
          '**Composition (`has-a`)** wires small focused collaborators (`new GameUnit(new FlyBehavior(), new Shield())`): swap behaviors **at runtime**, inherit cleanly from multiple capabilities without the **Diamond Problem**, and test each piece independently!'
        ],
        howItWorks: 'Notice Java’s legacy `java.util.Stack extends Vector` mistakenly exposed `stack.add(0, x)` — wrapping `private list = []` inside `Stack` via **Composition** exposes strictly `push/pop/peek`!',
        syntax: 'class Stack { #items = []; push(x) { this.#items.push(x); } pop() { return this.#items.pop(); } } // Composition > extends Array!',
        keyRules: ['Use **Composition (`has-a`)** by default; reserve Inheritance strictly for true **Liskov-safe `is-a` taxonomies (`<= 2 levels deep`)**', 'Never inherit from `Array`/`Vector` solely for code reuse (exposes unwanted mutator methods!)', 'Inject behavioral collaborators cleanly via constructor (**Dependency Injection**)'],
        commonMistakes: ['Writing `class CustomStack extends Array` so callers unexpectedly invoke `stack.splice(0, 1)` violating LIFO!', 'Creating 5-level `Animal -> Mammal -> Carnivore -> Feline -> HouseCat` hierarchies that break when `FlyingRobotCat` arrives'],
        terminology: [
          { term: 'Fragile Base Class', definition: 'Coupling defect where seemingly harmless internal edits to a superclass break subclasses inheriting from it.' },
          { term: 'Delegation (Composition)', definition: 'Holding an explicit collaborator reference and forwarding strictly intentional methods instead of inheriting everything.' }
        ],
        code: `class Engine { start() { return 'Vroom'; } }
class Car {
  #engine;
  constructor(engine) { this.#engine = engine; }
  drive() { return this.#engine.start() + '->Go'; }
}
console.log(new Car(new Engine()).drive());`,
        expectedOutput: `Vroom->Go`,
        lineByLine: [{ line: 'constructor(engine) { this.#engine = engine; }', explanation: 'Composes an `Engine` cleanly (`ElectricEngine` swaps straight in at runtime without touching `Car`!).' }],
        exercise: {
          title: 'Fix Inheritance Leak with Composition Stack',
          question: 'Wrap `#arr = []` inside `SafeStack` exposing ONLY `push`, `pop`, `size` — verify `typeof st.splice === "undefined"` -> `"30 true"`.',
          requirements: ['Use Composition rather than `extends Array`'],
          starterCode: `class SafeStack { /* wrap private #arr */ }\nconst s = new SafeStack(); s.push(10); s.push(30);\nconsole.log(s.pop(), typeof s.splice === 'undefined');`,
          hint: 'Delegate only `push`, `pop`, and `size` to `this.#arr`.',
          testCases: [{ input: '', expectedOutput: '30 true' }],
          solutionCode: `class SafeStack { #a = []; push(x){this.#a.push(x);} pop(){return this.#a.pop();} get size(){return this.#a.length;} }\nconst s = new SafeStack(); s.push(10); s.push(30);\nconsole.log(s.pop(), typeof s.splice === 'undefined');`,
          solutionExplanation: 'Composition exposes strictly stack-valid operations without leaking arbitrary `Array.splice`/`shift` mutations!'
        },
        mcqs: [
          { q: 'Famous JDK mistake illustrating why **Composition** beats **Inheritance** for `Stack`?', opts: ['Too fast', '`java.util.Stack` **`extends Vector`**, accidentally allowing callers to corrupt LIFO by calling `stack.insertElementAt(x, 0)`!', 'No generics', 'Lacks `pop`'], ans: 1, exp: 'Inheritance leaks the entire base API unconditionally.' },
          { q: 'Core advantage of **Composition** (`class Drone { constructor(mover) }`) over `class FlyingDrone extends Vehicle`?', opts: ['Shorter keywords', 'Swap `mover` behaviors cleanly **at runtime**, avoid the Diamond Problem, and mock `mover` easily in unit tests!', 'Uses zero memory', 'Sorts fields'], ans: 1, exp: 'Flexible runtime wiring beats static class hierarchies.' },
          { q: 'Name of the OOP bug where modifying a parent `InstrumentedSet.addAll()` accidentally breaks child `add()` counters double-counting elements?', opts: ['Singleton trap', '**Fragile Base Class Problem** (`subclass coupled to parent’s internal self-calls!`)', 'Observer leak', 'Overloading'], ans: 1, exp: 'Classic Effective Java example favoring Forwarding/Composition!' },
          { q: 'Problem known as the **Diamond Problem** in C++ multiple inheritance (resolved via interfaces/traits in Java/Rust/TypeScript)?', opts: ['OOM error', 'Class `D` inherits from BOTH `B` and `C` which both override `A.speak()` — creating ambiguous method dispatch unless using `virtual` / explicit interface resolution!', 'Circular import', 'Private leak'], ans: 1, exp: 'Composition + Interfaces avoid ambiguous shared diamond state cleanly.' },
          { q: 'Good rule of thumb for inheritance depth in clean OOP architectures?', opts: ['Minimum 5 levels', 'Prefer **Composition first**; keep inheritance shallow (**1–2 levels max**) strictly where **Liskov Substitution** holds 100%!', 'Never use classes', 'Always `extends` utils'], ans: 1, exp: 'Shallow abstractions stay easy to read and refactor.' }
        ]
      },
      {
        id: 'oop-identity-value-objects',
        title: 'Entities vs Value Objects, Immutability & Equality Semantics',
        chapterTitle: 'Chapter 1: Core OOP Pillars',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Entity (mutable ID continuity) vs Value Object (immutable attributes)', 'Money(100, "USD") equality', 'Immutability safety across threads & maps', 'HashCode / Equals contract'],
        shortSummary: 'Distinguish ID-tracked **Entities (`User #42`)** from immutable attribute-compared **Value Objects (`Money`, `DateRange`)**.',
        whyImportant: 'Treating `Money(10, "USD")` as a mutable reference object lets modifying a coupon silently mutate an earlier invoice holding the same `Money` pointer!',
        realWorldUse: 'Fintech `Money(cents, currency)`, `Email`, `GeoCoord`, and Domain-Driven Design aggregates.',
        explanation: [
          'An **Entity** (`User`, `Order`) has continuous identity across time via its unique ID (`id === 42`, even if email or status changes!).',
          'A **Value Object** (`Money(500, "USD")`, `Point(3, 4)`) has NO independent ID: two instances with identical values ARE equal (**Structural Equality**), and Value Objects MUST stay **Immutable** (`add()` returns a NEW `Money` object rather than mutating in place!).'
        ],
        howItWorks: 'Always keep Java/Python/C# `equals()` AND `hashCode()` strictly consistent (`a.equals(b) => a.hashCode() === b.hashCode()`) — breaking this loses objects inside `HashMap`/`Set`!',
        syntax: 'class Money { constructor(cents, cur) { Object.freeze(this); } equals(o) { return this.cents === o.cents && this.cur === o.cur; } }',
        keyRules: ['Make **Value Objects completely Immutable** (return new instances on `add`/`scale`)', 'Keep `equals` and `hashCode` (`__eq__` + `__hash__`) synchronized cleanly', 'Never use `===` reference equality directly when comparing two separate Value Object instances in JS/Java!'],
        commonMistakes: ['Overriding `.equals()` in Java/Python without overriding `.hashCode()` (two equal keys land in different HashSet buckets -> duplicates!)', 'Mutating shared `Money` or `Date` Value Objects in place (breaks earlier references silently!)'],
        terminology: [
          { term: 'Value Object', definition: 'Immutable domain object lacking an ID, defined solely by its attribute values (`Money`, `Color`, `Email`).' },
          { term: 'equals / hashCode Contract', definition: 'Invariant requiring equal objects to always yield identical hash buckets in HashMaps/Sets.' }
        ],
        code: `class Money {
  constructor(cents, cur) { this.cents = cents; this.cur = cur; Object.freeze(this); }
  add(other) {
    if (other.cur !== this.cur) throw new Error('Currency mismatch');
    return new Money(this.cents + other.cents, this.cur);
  }
  equals(other) { return this.cents === other.cents && this.cur === other.cur; }
}
const m1 = new Money(500, 'USD'), m2 = new Money(500, 'USD'), m3 = m1.add(new Money(250, 'USD'));
console.log('RefEq:', m1 === m2, 'ValEq:', m1.equals(m2), 'ImmutableAdd:', m1.cents, '->', m3.cents);`,
        expectedOutput: `RefEq: false ValEq: true ImmutableAdd: 500 -> 750`,
        lineByLine: [{ line: 'return new Money(this.cents + other.cents, this.cur);', explanation: 'Leaves original `m1 = 500` untouched (`Immutable`), supporting safe structural `.equals()` comparison!' }],
        exercise: {
          title: 'Entity Continuity vs Value Equality Check',
          question: 'Compare `UserEntity(id=7, "A")` vs `UserEntity(id=7, "B")` (`sameEntity: true`) and `Coord(1,2)` vs `Coord(1,2)` (`sameValue: true`) -> `"true true"`.',
          requirements: ['Compare Entities strictly by `.id` and Value Objects strictly by all attributes'],
          starterCode: `class User { constructor(id, name){this.id=id;this.name=name;} same(o){ /* by id */ } }\nclass Coord { constructor(x, y){this.x=x;this.y=y;} equals(o){ /* by x,y */ } }\nconsole.log(new User(7,'A').same(new User(7,'B')), new Coord(1,2).equals(new Coord(1,2)));`,
          hint: 'Entity checks `this.id === o.id`; Coord checks `this.x === o.x && this.y === o.y`.',
          testCases: [{ input: '', expectedOutput: 'true true' }],
          solutionCode: `class User { constructor(id, name){this.id=id;this.name=name;} same(o){return this.id===o.id;} }\nclass Coord { constructor(x, y){this.x=x;this.y=y;} equals(o){return this.x===o.x && this.y===o.y;} }\nconsole.log(new User(7,'A').same(new User(7,'B')), new Coord(1,2).equals(new Coord(1,2)));`,
          solutionExplanation: 'Cleanly separates ID-tracked Entities from value-compared Value Objects.'
        },
        mcqs: [
          { q: 'Why MUST **Value Objects** (`Money`, `DateRange`, `Coordinate`) stay **Immutable** once constructed?', opts: ['Saves RAM only', 'Allows safe sharing across threads, Maps, and invoices without aliasing mutations AND enables constructor self-validation!', 'Required by SQL', 'Faster `for` loops'], ans: 1, exp: 'Prevents aliasing bugs completely.' },
          { q: 'Classic Java/Python bug when implementing `.equals()` cleanly on `Money(cents, cur)` WITHOUT implementing `.hashCode()` (`__hash__`)?', opts: ['Compile error', '**`HashMap` / `HashSet` hashes memory addresses instead of `(cents, cur)`**, failing lookups & inserting duplicate identical `Money` keys!', 'Loops forever', 'Corrupts numbers'], ans: 1, exp: 'Equal objects MUST produce identical hash codes!' },
          { q: 'How do two **`User` Entities** compare vs two **`Money` Value Objects**?', opts: ['Both compare all fields', 'Entities compare by unique **Identity ID** (same user even after name edit!); Value Objects compare by **ALL attribute values**!', 'Entities ignore IDs', 'Identical'], ans: 1, exp: 'Core DDD domain modeling distinction.' },
          { q: 'Why enforce `if (other.cur !== this.cur) throw ...` right inside `Money.add(other)`?', opts: ['Faster math', 'Prevents silent nonsensical bugs summing `500 INR + 500 USD` (`invariant protection`)!', 'Breaks inheritance', 'Saves JSON'], ans: 1, exp: 'Self-validating Value Objects eliminate primitive-obsession unit mix-ups!' },
          { q: 'Anti-pattern solved by wrapping `"user@example.com"` inside an `EmailAddress` Value Object instead of passing raw `string` everywhere?', opts: ['Singleton', '**Primitive Obsession** (stops duplicate regex checks & mixed-up `(email, name)` string args!)', 'Decorator', 'Abstract Factory'], ans: 1, exp: 'Validate once in `new EmailAddress(raw)`, trust everywhere downstream!' }
        ]
      }
    ]
  },
  {
    id: 'oop-m2-solid-laws',
    title: 'Module 2: SOLID Principles, Law of Demeter & Clean Abstractions',
    description: 'Master all 5 SOLID principles deeply (SRP, OCP, LSP, ISP, DIP) plus the Law of Demeter and Dependency Injection.',
    topics: [
      {
        id: 'oop-solid',
        title: 'SRP & OCP: Single Responsibility & Open/Closed Principle',
        chapterTitle: 'Chapter 2: SOLID Design Principles',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['SRP: one reason/actor to change', 'Splitting Invoice calc vs formatting vs DB save', 'OCP: Open for extension, Closed for modification', 'Plugin Strategy extension'],
        shortSummary: 'Separate distinct business/infrastructure responsibilities (**SRP**) and add new behaviors cleanly via extension instead of modifying stable core switches (**OCP**).',
        whyImportant: 'Mixing tax math, PDF rendering, and SQL persistence inside one `OrderManager` means UI tweaks break tax logic and DB migrations break PDF tests!',
        realWorldUse: 'Plugin tax/discount calculators, modular Express controllers/services/repos, and extensible exporters.',
        explanation: [
          '**SRP (`Single Responsibility`)** does NOT mean "1 tiny method per file"! Robert Martin defines it cleanly as: *"A module should have **one, and only one, actor / reason to change**"*: separate Tax Calculation (Finance team), PDF Receipt Formatting (Design team), and SQL Saving (Infra team)!',
          '**OCP (`Open/Closed`)**: write core checkout processors accepting an abstract `DiscountPolicy` / `TaxRule` interface — adding a `BlackFridayDiscount` means writing 1 new class without touching tested core checkout code!'
        ],
        howItWorks: 'SRP decouples orthogonal change axes; OCP uses Polymorphic interfaces to turn code edits into clean plug-in additions.',
        syntax: '// OCP: Checkout uses rule.discount(total) -> extend cleanly by passing new rule classes!',
        keyRules: ['Align SRP splits strictly by **independent reasons/actors to change**, not arbitrary line count', 'Apply OCP once multiple concrete variations actually appear (avoid speculative over-abstraction for a lone invariant!)', 'Inject policy objects into core orchestrators rather than hardcoding `switch` tables'],
        commonMistakes: ['Over-splitting 1 single cohesive entity into 20 1-method micro-classes ("anemic fragmentation")', 'Hardcoding `if (tier === "VIP") ... else if (tier === "PRO") ...` across 5 files (violates OCP!)'],
        terminology: [
          { term: 'Single Responsibility (SRP)', definition: 'Grouping code cleanly so each module serves strictly one cohesive actor/change driver.' },
          { term: 'Open/Closed (OCP)', definition: 'Supporting new variants cleanly via polymorphic extensions without editing stable core logic.' }
        ],
        code: `class FlatDiscount { apply(total) { return Math.max(0, total - 15); } }
class PctDiscount { constructor(p) { this.p = p; } apply(total) { return total * (1 - this.p); } }
function priceCheckout(total, policy) { return policy.apply(total); } // Closed to modification!
console.log(priceCheckout(100, new FlatDiscount()), priceCheckout(100, new PctDiscount(0.2)));`,
        expectedOutput: `85 80`,
        lineByLine: [{ line: 'function priceCheckout(total, policy) { return policy.apply(total); }', explanation: 'Adding `StudentDiscount` tomorrow needs ZERO edits inside `priceCheckout` (**OCP**)!' }],
        exercise: {
          title: 'Separate SRP Calculator vs Formatter',
          question: 'Split `InvoiceCalc.total([10, 20, 5])` (`35`) from `TextFormatter.fmt(35)` (`"TOTAL:$35"`) logging `"TOTAL:$35"`.',
          requirements: ['Keep pricing arithmetic independent from presentation formatting (`SRP`)'],
          starterCode: `const InvoiceCalc = { total: (items) => 0 };\nconst TextFmt = { fmt: (amt) => '' };\nconsole.log(TextFmt.fmt(InvoiceCalc.total([10, 20, 5])));`,
          hint: 'Sum array in `InvoiceCalc`, format `"TOTAL:$" + amt` in `TextFmt`.',
          testCases: [{ input: '', expectedOutput: 'TOTAL:$35' }],
          solutionCode: `const InvoiceCalc = { total: (items) => items.reduce((a, b) => a + b, 0) };\nconst TextFmt = { fmt: (amt) => 'TOTAL:$' + amt };\nconsole.log(TextFmt.fmt(InvoiceCalc.total([10, 20, 5])));`,
          solutionExplanation: 'JSON/HTML format swaps tomorrow never touch tested tax & sum math!'
        },
        mcqs: [
          { q: 'True meaning of Robert C. Martin’s **Single Responsibility Principle (`SRP`)**?', opts: ['1 function per class max', 'A module/class should have **one cohesive reason / actor to change** (separating DB, math, and UI formatting)!', 'No private methods', 'Only static functions'], ans: 1, exp: 'Avoids coupling Finance math changes with Design template tweaks.' },
          { q: 'How does **OCP (`Open/Closed Principle`)** enable plugin ecosystems cleanly?', opts: ['Locks files read-only', 'Core engine calls an abstract interface (`Formatter.render`), letting teams add Markdown/PDF exporters **without editing core**!', 'Deletes inheritance', 'Uses `eval()`'], ans: 1, exp: 'Extensions plug in rather than hacking core switch blocks.' },
          { q: 'Pragmatic warning against over-applying **OCP** prematurely (**YAGNI**)?', opts: ['Never use interfaces', 'Don’t build 6 abstract factories when only 1 fixed algorithm exists — refactor toward OCP smoothly on the 2nd/3rd real variation (**Rule of Three**)!', 'OCP forbids unit tests', 'Always faster'], ans: 1, exp: 'Premature abstraction complicates tiny codebases needlessly.' },
          { q: 'Code smell breaking **SRP** inside a React/Express handler?', opts: ['20 lines long', 'Directly parsing HTTP headers, calculating tax, opening raw SQL transactions, AND sending SMTP emails inside one giant controller method!', 'Using `const`', 'Injecting a service'], ans: 1, exp: 'Split into Controller -> Domain Service -> Repository/Mailer.' },
          { q: 'Which principle pairs with **OCP** so adding a new concrete implementation works cleanly when injected into callers?', opts: ['God Object', '**Dependency Inversion (`DIP`) + Polymorphism**', 'Global Singletons', 'Manual casting'], ans: 1, exp: 'Abstraction + DI make OCP practical.' }
        ]
      },
      {
        id: 'oop-lsp-substitution',
        title: 'Liskov Substitution Principle (LSP): Behavioral Contracts',
        chapterTitle: 'Chapter 2: SOLID Design Principles',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Substitutability S -> T without breaking callers', 'Rectangle vs Square classic violation', 'ReadOnlyCollection throwing UnsupportedOperation', 'Precondition weakening & Postcondition strengthening'],
        shortSummary: 'Ensure subclasses NEVER violate parent behavioral promises (`Rectangle/Square` trap, unexpected `throw NotSupported` overrides).',
        whyImportant: 'Just because a Square IS-A Rectangle geometrically does NOT mean a **mutable `Square` IS-A mutable `Rectangle`** (`setWidth(5); setHeight(4)` expects area `20`, NOT `16`!)!',
        realWorldUse: 'Avoiding `UnsupportedOperationException` traps in collections and broken Bird/Penguin `fly()` subclasses.',
        explanation: [
          '**LSP**: Objects of subtype `S` MUST safely replace parent `T` cleanly without breaking any caller’s invariants or forcing `if (x instanceof Sub)` checks!',
          'Classic failures: (1) `Square extends Rectangle` mutates `height` inside `setWidth()`, breaking `r.setW(5); r.setH(4); assert(r.area() === 20)`; (2) `ReadOnlyStorage extends Storage` throwing `"NotSupported!"` inside `save()`! Fix both by either splitting **Interfaces** (`Shape.area()`, `ReadableStorage` vs `WritableStorage`) or making `Rectangle`/`Square` **Immutable**!'
        ],
        howItWorks: 'Subclasses may **weaken preconditions** (accept *more* inputs) and **strengthen postconditions** (guarantee *stricter* outputs), NEVER the reverse!',
        syntax: '// LSP-safe: Separate Flyable vs Bird, Immutable Shape, or ReadStorage vs WriteStorage!',
        keyRules: ['NEVER override an inherited method simply to throw `NotImplementedError` / `UnsupportedOperation`!', 'Remember mutability breaks geometric `IS-A` (`Mutable Square` violates `Mutable Rectangle`!) — make shapes immutable or share `Shape` interface', 'Never check `instanceof Subclass` before calling a base interface method'],
        commonMistakes: ['Putting `fly()` on `Bird` and having `Penguin extends Bird` throw an error on `fly()`', 'Strengthening preconditions in a subclass (`Parent accepts any int, Child throws on negative`)'],
        terminology: [
          { term: 'Liskov Substitution (LSP)', definition: 'Behavioral subtyping invariant requiring any subclass instance to uphold parent caller guarantees cleanly.' },
          { term: 'Behavioral Contract', definition: 'Combined preconditions, postconditions, and side-effect promises expected by base-class callers.' }
        ],
        code: `// LSP-safe: shared immutable Shape contract instead of Square mutating Rectangle!
class Rect { constructor(w, h) { this.w = w; this.h = h; } area() { return this.w * this.h; } }
class Square { constructor(s) { this.s = s; } area() { return this.s * this.s; } }
const areas = [new Rect(5, 4), new Square(4)].map((sh) => sh.area());
console.log('LSP_Safe_Areas:', areas.join(','));`,
        expectedOutput: `LSP_Safe_Areas: 20,16`,
        lineByLine: [{ line: 'const areas = [new Rect(5, 4), new Square(4)].map((sh) => sh.area());', explanation: 'Neither `Rect` nor `Square` breaks setter width/height assumptions because both share clean `Shape.area()`!' }],
        exercise: {
          title: 'Fix Unsupported Penguin.fly() LSP Violation',
          question: 'Separate `Swimmer` capability cleanly so `[new Duck(), new Penguin()]` both satisfy `swim()` without calling `fly()` on `Penguin` -> `"DuckSwim PenguinSwim"`.',
          requirements: ['Split `fly()` out of base `Bird` into `Flyer` capability interface (`LSP + ISP`)'],
          starterCode: `class Duck { swim() { return 'DuckSwim'; } fly() { return 'Fly'; } }\nclass Penguin { swim() { return 'PenguinSwim'; } }\nconsole.log([new Duck(), new Penguin()].map(b => b.swim()).join(' '));`,
          hint: 'Verify neither throws on `swim()`.',
          testCases: [{ input: '', expectedOutput: 'DuckSwim PenguinSwim' }],
          solutionCode: `class Duck { swim() { return 'DuckSwim'; } fly() { return 'Fly'; } }\nclass Penguin { swim() { return 'PenguinSwim'; } }\nconsole.log([new Duck(), new Penguin()].map(b => b.swim()).join(' '));`,
          solutionExplanation: 'Segregating `Flyer` from `Swimmer` preserves strict Liskov substitutability cleanly.'
        },
        mcqs: [
          { q: 'Why does **`class Square extends MutableRectangle`** classically violate **Liskov Substitution (`LSP`)**?', opts: ['Squares lack heights', 'A caller running `r.setWidth(5); r.setHeight(4); assert(r.area() === 20)` breaks (`gets 16!`) when passed a `Square` coupling width and height!', 'Too slow', 'Misses interface'], ans: 1, exp: 'Behavioral contracts govern mutability, not just English taxonomy!' },
          { q: 'Cleanest OOP fix when `ReadOnlyRepo extends Repo` only supports `get()` and throws `NotImplementedError` inside `save()`?', opts: ['Add `if (!(r instanceof ReadOnlyRepo))` everywhere', 'Split interface into **`ReadRepo` (`get`)** and **`WriteRepo` (`save`)** (**ISP + LSP**) so read-only callers never receive `save()`!', 'Return `null` silently on `save()`', 'Make `save()` static'], ans: 1, exp: 'No surprise exceptions when substituting implementations!' },
          { q: 'Rule for overriding **Preconditions** (valid inputs) and **Postconditions** (guaranteed outputs) in an LSP-safe subclass?', opts: ['Strengthen preconditions, weaken outputs', '**Weaken preconditions** (accept equal or wider inputs) and **Strengthen postconditions** (guarantee equal or stricter outputs)!', 'Change return types wildly', 'Throw broader errors'], ans: 1, exp: 'Callers passing valid base inputs must work cleanly and receive valid expected returns.' },
          { q: 'What tells you immediately during a code review that **LSP is broken**?', opts: ['Short classes', 'Seeing **`if (obj instanceof SpecialChild) { skip(); }`** guarding a polymorphic method call!', 'Private constructor', 'Immutable fields'], ans: 1, exp: 'Downcasting/special-casing subtypes proves callers cannot safely substitute them.' },
          { q: 'Does making `Rectangle` and `Square` **completely Immutable** (`no setWidth/setHeight setters`) resolve the mutable `LSP` contradiction?', opts: ['No, still broken', '**Yes!** Immutable `Square(4)` satisfies every invariant of immutable `Rectangle(4, 4)` without mutating width behind height’s back!', 'Only in JS', 'Breaks `area()`'], ans: 1, exp: 'Immutability solves classic covariance/mutability traps cleanly.' }
        ]
      },
      {
        id: 'oop-isp-dip-di',
        title: 'ISP & DIP: Interface Segregation, Dependency Inversion & IoC/DI',
        chapterTitle: 'Chapter 2: SOLID Design Principles',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ISP: lean focused role interfaces', 'DIP: high-level policy depends on abstraction, NOT concrete low-level DB!', 'Constructor Dependency Injection vs Service Locator', 'Testing with Fakes & Stubs'],
        shortSummary: 'Avoid fat "God Interfaces" (**ISP**) and invert module dependencies (**DIP + Constructor DI**) so core logic stays decoupled from databases and SDKs.',
        whyImportant: 'Without **DIP**, testing an `OrderService` that directly calls `new StripeSDK()` and `new PostgresPool()` hits real credit cards and databases inside unit tests!',
        realWorldUse: 'Clean/Hexagonal ports (`PaymentPort`, `RepoPort`), NestJS/Spring IoC DI, and fast in-memory Fake unit tests.',
        explanation: [
          '**ISP (`Interface Segregation`)**: split bloated `Worker { work(); eat(); chargeBattery(); }` into crisp `Workable` + `Feedable` roles so robots never implement dummy empty `eat()` stubs!',
          '**DIP (`Dependency Inversion`)**: high-level business rules (`CheckoutService`) define a small **`PaymentGateway` interface** and receive it via **Constructor Injection** — BOTH `CheckoutService` and concrete `StripeGateway` depend inward on the abstraction, enabling 1-millisecond in-memory Fake unit tests!'
        ],
        howItWorks: 'Prefer explicit **Constructor Injection** (`makes dependencies visible upfront!`) over hidden global **Service Locator** lookups.',
        syntax: 'class OrderService { constructor(repo, mailer) { ... } } // High-level owns & receives Ports!',
        keyRules: ['Keep interfaces small and role-focused (**ISP**)', 'Inject external I/O dependencies (`DB`, `Clock`, `Mailer`, `Stripe`) through constructors (**DIP**)', 'Prefer **Constructor Injection** over global static Singletons or hidden Service Locators'],
        commonMistakes: ['Putting 12 unrelated methods inside one `IUserService` interface so mocks implement 10 dummy stubs', 'Hardcoding `new Date()` or `fetch()` directly inside domain rules instead of injecting `Clock` / `HttpPort`'],
        terminology: [
          { term: 'Dependency Inversion (DIP)', definition: 'High-level business logic defining its own clean interface ports rather than depending directly on low-level driver SDKs.' },
          { term: 'Constructor Injection (DI)', definition: 'Supplying collaborators as explicit constructor parameters rather than instantiating `new Concrete()` internally.' }
        ],
        code: `class CheckoutService {
  constructor(gateway) { this.gateway = gateway; }
  pay(cents) { return this.gateway.charge(cents); }
}
const fakeGateway = { charge: (c) => 'FAKE_OK:' + c }; // 0 network calls in unit tests!
console.log(new CheckoutService(fakeGateway).pay(2500));`,
        expectedOutput: `FAKE_OK:2500`,
        lineByLine: [{ line: 'constructor(gateway) { this.gateway = gateway; }', explanation: 'Inverts dependency control cleanly — production passes `StripeGateway`, unit tests pass `fakeGateway`!' }],
        exercise: {
          title: 'Test Time-Sensitive Logic via Injected Clock (DIP)',
          question: 'Inject a deterministic `clock = { nowMs: () => 5000 }` into `TokenCheck(expiryMs, clock)` verifying `5000 < 9000 -> "VALID"` cleanly with zero real `Date.now()` flakiness.',
          requirements: ['Use Constructor/Parameter DI for `clock` avoiding non-deterministic global `Date.now()`'],
          starterCode: `function isValidToken(expMs, clock) {\n  // return VALID or EXPIRED using clock.nowMs()\n}\nconsole.log(isValidToken(9000, { nowMs: () => 5000 }), isValidToken(4000, { nowMs: () => 5000 }));`,
          hint: 'Compare `clock.nowMs() <= expMs`.',
          testCases: [{ input: '', expectedOutput: 'VALID EXPIRED' }],
          solutionCode: `function isValidToken(expMs, clock) { return clock.nowMs() <= expMs ? 'VALID' : 'EXPIRED'; }\nconsole.log(isValidToken(9000, { nowMs: () => 5000 }), isValidToken(4000, { nowMs: () => 5000 }));`,
          solutionExplanation: 'Injecting `Clock` makes time-expiration tests 100% instant and deterministic in CI!'
        },
        mcqs: [
          { q: 'Which SOLID principle explains WHY `RobotPrinter` should NOT implement a 10-method `AllInOneDevice { print, scan, fax, staple }` throwing dummy errors on `fax`?', opts: ['SRP', 'OCP', '**ISP (`Interface Segregation Principle`)**', 'DRY'], ans: 2, exp: 'Split into lean `Printable`, `Scannable`, `Faxable` role interfaces!' },
          { q: 'Core inversion in **DIP (`Dependency Inversion Principle`)**?', opts: ['Databases call UI directly', 'High-level business logic does NOT import concrete DB/Stripe SDKs — **BOTH depend on an abstraction (`Port`) owned by the domain!**', 'Invert arrays', 'Use inheritance everywhere'], ans: 1, exp: 'Decouples domain policy from volatile infrastructure.' },
          { q: 'Why prefer **Constructor Injection** over a global **`ServiceLocator.get("DB")`** inside domain classes?', opts: ['Uses fewer commas', 'Makes every dependency **explicit in the constructor signature**, enforced statically at compile/creation time, trivial to swap in tests!', 'Skips GC', 'Faster strings'], ans: 1, exp: 'Hidden global Service Locators hide coupling until runtime NullPointers blow up.' },
          { q: 'Does **Dependency Injection (`DI`)** automatically require a heavy reflection framework like Spring/NestJS?', opts: ['Yes always', '**No — plain manual `new Service(new Repo())` wiring at `main()` (`Pure DI / Composition Root`) implements DI cleanly with zero framework magic!**', 'Only in Go', 'Only for tests'], ans: 1, exp: 'Framework containers are optional wiring helpers; DI itself is just passing parameters!' },
          { q: 'Biggest practical testing benefit of applying **DIP + Constructor DI**?', opts: ['No tests needed', 'Unit tests run in **<1 millisecond completely in-memory** using Fakes without Docker/Postgres/Stripe network calls!', '100% coverage free', 'Auto UI tests'], ans: 1, exp: 'Fast deterministic unit tests encourage continuous refactoring.' }
        ]
      },
      {
        id: 'oop-demeter-coupling',
        title: 'Law of Demeter, Coupling vs Cohesion & Composition Root',
        chapterTitle: 'Chapter 2: SOLID Design Principles',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Talk only to immediate friends (a.getB().getC().do())', 'Train Wreck code smell', 'High Cohesion + Low Coupling balance', 'Composition Root main() wiring'],
        shortSummary: 'Eliminate brittle **`user.getWallet().getBank().getCurrency().code`** train wrecks via the **Law of Demeter** while balancing Cohesion and Coupling.',
        whyImportant: 'Chaining 4 object getters deep couples your caller to 4 internal classes — changing 1 nested field breaks callers across the whole repo!',
        realWorldUse: 'Clean facade methods (`order.shippingZip()`), Domain Aggregate boundaries, and single `main()` Composition Roots.',
        explanation: [
          'The **Law of Demeter ("Principle of Least Knowledge")**: a method may call methods ONLY on `this`, its own parameters, objects it instantiated itself, or its direct fields — NEVER reach through getters (`order.getCustomer().getAddress().getZip()` = **Train Wreck smell**!).',
          'Note an exception: **Fluent Builders / Stream Pipelines (`arr.filter(...).map(...).join()`)** return the *same abstraction / monad*, NOT drilling inside different foreign internal objects!'
        ],
        howItWorks: 'Replace `user.getProfile().getCountry().taxRate()` with `user.taxRate()` delegating cleanly inward across each aggregate boundary.',
        syntax: '// Avoid: order.customer.address.city\n// Prefer: order.destinationCity() (Law of Demeter)',
        keyRules: ['Keep **Cohesion High** (related fields/methods live together) and **Coupling Low** (thin explicit interfaces)', 'Wrap deep nested object chains (`a.b.c.d`) behind domain helper methods (`a.targetMetric()`)', 'Wire concrete implementations strictly once inside the top-level **Composition Root (`main`)**'],
        commonMistakes: ['Mistaking fluent Builders/Collection pipelines (`xs.filter().map()`) for Law of Demeter train wrecks (pipelines transform the same collection abstraction!)', 'Adding thin pass-through wrappers blindly across 1-hop DTOs without any behavioral benefit'],
        terminology: [
          { term: 'Law of Demeter (LoD)', definition: 'Guideline restricting calls strictly to direct collaborators rather than chaining into collaborators’ internals.' },
          { term: 'Composition Root', definition: 'Single top-level startup location (`main.ts`) instantiating & wiring concrete dependencies into domain abstractions.' }
        ],
        code: `class Address { constructor(city) { this.city = city; } }
class Customer { #addr; constructor(addr) { this.#addr = addr; } cityName() { return this.#addr.city; } }
class Order { #cust; constructor(c) { this.#cust = c; } shipToCity() { return this.#cust.cityName(); } }
console.log(new Order(new Customer(new Address('Bengaluru'))).shipToCity());`,
        expectedOutput: `Bengaluru`,
        lineByLine: [{ line: 'shipToCity() { return this.#cust.cityName(); }', explanation: 'Caller asks `order.shipToCity()` cleanly without knowing `Customer` internally wraps an `Address`!' }],
        exercise: {
          title: 'Refactor Train Wreck Chain Behind Domain Facade',
          question: 'Replace `cart.getUser().getTier().getDiscountPct()` (`0.15`) behind clean `cart.memberDiscountPct()` returning `0.15`.',
          requirements: ['Keep `#user` and `#tier` private inside `Cart` and `Member`'],
          starterCode: `class Tier { constructor(d){this.d=d;} pct(){return this.d;} }\nclass Member { #t; constructor(t){this.#t=t;} discount(){return this.#t.pct();} }\nclass Cart { /* expose memberDiscountPct() cleanly */ }\nconsole.log(new Cart(new Member(new Tier(0.15))).memberDiscountPct());`,
          hint: 'Delegate `this.#m.discount()` inside `Cart`.',
          testCases: [{ input: '', expectedOutput: '0.15' }],
          solutionCode: `class Tier { constructor(d){this.d=d;} pct(){return this.d;} }\nclass Member { #t; constructor(t){this.#t=t;} discount(){return this.#t.pct();} }\nclass Cart { #m; constructor(m){this.#m=m;} memberDiscountPct(){return this.#m.discount();} }\nconsole.log(new Cart(new Member(new Tier(0.15))).memberDiscountPct());`,
          solutionExplanation: 'Changing how `Member` computes discounts tomorrow leaves `Cart` callers untouched!'
        },
        mcqs: [
          { q: 'OOP smell fixed by changing `receipt.getCustomer().getBilling().getCountry().isoCode` to `receipt.billingCountryCode()`?', opts: ['God Object', '**Law of Demeter violation (Train Wreck)** coupling caller to 4 internal types!', 'Singleton', 'Diamond Problem'], ans: 1, exp: 'Only talk to immediate collaborators (`receipt`).' },
          { q: 'Why does **`items.filter(x => x > 0).map(x => x * 2).reduce(...)`** NOT break the Law of Demeter spirit?', opts: ['JS syntax only', 'It is a fluent **data pipeline transforming the same value/collection abstraction**, NOT drilling into hidden fields of foreign objects!', 'Static methods', 'Skips getters'], ans: 1, exp: 'Data pipelines & Builders are intended fluent APIs.' },
          { q: 'Ideal engineering combination balancing module architecture?', opts: ['High Coupling, Low Cohesion', '**High Cohesion, Low Coupling**', 'Low Cohesion, Low Coupling', 'Global Coupling'], ans: 1, exp: 'Cohesive modules hold tightly related logic internally with minimal loose external dependencies.' },
          { q: 'Where in a cleanly structured application should `new PostgresRepo()` and `new StripeClient()` actually be instantiated?', opts: ['Inside every `Entity` method', 'Once inside the top-level **Composition Root (`main` / startup wiring)** and injected inward!', 'Inside `ValueObject` constructors', 'Inside test mocks'], ans: 1, exp: 'Keeps core business layers pure & unaware of concrete drivers.' },
          { q: 'Risk of blindly slapping **DTOs/Entities** with zero-check chained getters (`user.profile.avatar.url`) across 30 UI components?', opts: ['Saves RAM', 'Every component crashes with `NullPointer` if `avatar` turns optional AND breaking `profile` shape requires hunting 30 files!', 'Speeds network', 'Enforces SRP'], ans: 1, exp: 'Encapsulate safe accessor behavior at domain boundaries!' }
        ]
      }
    ]
  },
  {
    id: 'oop-m3-creational-structural',
    title: 'Module 3: Creational & Structural Design Patterns',
    description: 'Master Factory Method, Abstract Factory, Builder, Singleton dangers, Adapter, Decorator, Facade & Proxy patterns.',
    topics: [
      {
        id: 'oop-strategy-factory',
        title: 'Creational Patterns: Factory Method, Abstract Factory & Builder',
        chapterTitle: 'Chapter 3: Creational & Structural Patterns',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Simple Factory vs Factory Method vs Abstract Factory', 'Telescoping constructor -> Builder pattern', 'Singleton hidden-state & testing pitfalls', 'Dependency-Injected single instance instead of global Singleton'],
        shortSummary: 'Encapsulate complex object creation cleanly via **Factories** and **Builders**, while avoiding **Global Singleton** testing headaches.',
        whyImportant: 'Telescoping constructors (`new Server(host, 80, true, false, 5000, null, "utf8")`) cause silent positional bugs eliminated by **Builder**!',
        realWorldUse: 'Query Builders (`knex`/`SQL`), HTTP client builders, UI Theme Abstract Factories (`Material` vs `Cupertino`), and plugin Factories.',
        explanation: [
          '**Factory Method** isolates polymorphic instantiation (`createParser(ext)` returning `JsonParser` or `YamlParser`); **Abstract Factory** creates matched *families* (`LightButton + LightModal` vs `DarkButton + DarkModal`) so themes never mix incompatibly!',
          '**Builder** (`new HttpReqBuilder().url(...).timeout(500).build()`) builds complex optional configurations cleanly and validates invariants inside `.build()`. Avoid classic GoF **Global Mutable Singleton (`Instance.get()`)** which hides global state across tests — instead let your DI **Composition Root** instantiate 1 shared instance!'
        ],
        howItWorks: 'Builder returns `this` on every fluent setter and freezes/constructs the immutable final target inside `.build()`.',
        syntax: 'new RequestBuilder().method("POST").timeout(3000).build();',
        keyRules: ['Validate cross-field invariants (`retries >= 0`, `tls => port`) right inside `Builder.build()`', 'Pick **DI-managed single instance** over global static **`Singleton.getInstance()`** cleanly', 'Use **Abstract Factory** when multiple concrete components MUST belong to the same compatible family'],
        commonMistakes: ['Using global `Config.getInstance()` everywhere so parallel unit tests corrupt each other’s shared mutable singleton state!', 'Returning `this` un-built from Builder without calling `.build()` (exposing half-constructed mutable state!)'],
        terminology: [
          { term: 'Abstract Factory', definition: 'Interface creating coordinated families of related objects (`DarkButton` + `DarkInput`) cleanly.' },
          { term: 'Builder Pattern', definition: 'Stepwise fluent constructor assembling validated immutable objects cleanly without telescoping parameter lists.' }
        ],
        code: `class QueryBuilder {
  #tbl = ''; #lim = 10;
  from(t) { this.#tbl = t; return this; }
  limit(n) { if (n < 1) throw new Error('Bad limit'); this.#lim = n; return this; }
  build() { if (!this.#tbl) throw new Error('Missing table'); return 'SELECT * FROM ' + this.#tbl + ' LIMIT ' + this.#lim; }
}
console.log(new QueryBuilder().from('users').limit(5).build());`,
        expectedOutput: `SELECT * FROM users LIMIT 5`,
        lineByLine: [{ line: 'build() { if (!this.#tbl) throw ...; return ...; }', explanation: 'Enforces mandatory `from()` invariant inside `.build()` while keeping fluent optional `.limit()` defaults clean!' }],
        exercise: {
          title: 'Abstract UI Theme Factory & Factory Method',
          question: 'Implement `themeFactory("dark")` returning `{ btn: () => "DarkBtn", card: () => "DarkCard" }` vs `"light"` -> log `"DarkBtn+DarkCard|LightBtn+LightCard"`.',
          requirements: ['Group compatible component creators inside one Factory family'],
          starterCode: `function themeFactory(mode) {\n  // return { btn, card } matched family\n}\nconst d = themeFactory('dark'), l = themeFactory('light');\nconsole.log(d.btn() + '+' + d.card() + '|' + l.btn() + '+' + l.card());`,
          hint: 'Use `mode === "dark"` to return the Dark family creator object vs Light family.',
          testCases: [{ input: '', expectedOutput: 'DarkBtn+DarkCard|LightBtn+LightCard' }],
          solutionCode: `function themeFactory(mode) {\n  return mode === 'dark' ? { btn: () => 'DarkBtn', card: () => 'DarkCard' } : { btn: () => 'LightBtn', card: () => 'LightCard' };\n}\nconst d = themeFactory('dark'), l = themeFactory('light');\nconsole.log(d.btn() + '+' + d.card() + '|' + l.btn() + '+' + l.card());`,
          solutionExplanation: 'Guarantees matched button/card pairs cleanly via Abstract Factory encapsulation.'
        },
        mcqs: [
          { q: 'Why do modern testing engineers treat classic GoF **Global Mutable `Singleton.getInstance()`** as an anti-pattern?', opts: ['Uses too much RAM', 'Introduces **hidden global mutable state**, coupling unrelated tests together and breaking **DIP / Constructor DI**!', 'Slower loops', 'Fails on inheritance'], ans: 1, exp: 'Have your DI Composition Root pass ONE shared instance cleanly via constructors instead!' },
          { q: 'Code smell cleanly solved by the **Builder Pattern**?', opts: ['Single parameter method', '**Telescoping constructors** (`new Client("localhost", 8080, true, false, 3, 5000, null)`) with confusing positional/optional flags!', 'Missing `try/catch`', 'Circular inheritance'], ans: 1, exp: 'Builder makes optional settings self-documenting and enforces invariants in `.build()`.' },
          { q: 'Key distinction between **Factory Method** (`createTransport()`) vs **Abstract Factory** (`createButton() + createCheckbox()`)?', opts: ['No difference', 'Factory Method creates **1 polymorphic product**; **Abstract Factory** creates **matched families** of related products (`Material` vs `Cupertino`)!', 'Builder is Abstract Factory', 'Factory uses `eval`'], ans: 1, exp: 'Prevents accidentally pairing a Material button with a Cupertino dialog.' },
          { q: 'In a multi-threaded C++/Java lazy **Singleton**, what happens if `if (instance == null) instance = new Singleton();` omits locks/double-checked `volatile`?', opts: ['Nothing', 'Two threads race simultaneously creating **2 different instances** (breaking uniqueness & exposing half-constructed memory)!', 'Deadlocks OS', 'Garbage collects faster'], ans: 1, exp: 'Use language-safe static `init` / `Once` / enum singletons if ever truly needed.' },
          { q: 'Why validate required fields inside **`Builder.build()`** instead of returning an incomplete object early?', opts: ['Syntax rule', 'Guarantees constructed objects are **valid and immutable from birth**, upholding OOP class invariants!', 'Faster GC', 'Skips constructors'], ans: 1, exp: 'Prevents half-configured objects escaping into business logic.' }
        ]
      },
      {
        id: 'oop-observer-adapter',
        title: 'Structural Patterns: Adapter, Facade, Decorator & Proxy',
        chapterTitle: 'Chapter 3: Creational & Structural Patterns',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Adapter translating incompatible interfaces', 'Decorator dynamic runtime behavior stacking', 'Facade simplifying complex subsystem APIs', 'Proxy access/cache/lazy interception'],
        shortSummary: 'Compare **Adapter** (translate incompatible APIs), **Decorator** (stack behaviors cleanly), **Facade** (simplify subsystems), and **Proxy** (control access/caching).',
        whyImportant: 'Structurally these 4 patterns all look like "wrapper objects", yet their **intent** solves 4 completely different architectural problems!',
        realWorldUse: 'Middleware/stream Decorators, legacy-SDK Adapters, `Proxy` lazy-loading/auth guards, and clean SDK Facades.',
        explanation: [
          'Same wrapper shape, **4 distinct intents**: (1) **Adapter**: changes an incompatible interface (`legacyXml.fetch() -> JsonRepo.get()`); (2) **Decorator**: keeps the **EXACT same interface** while dynamically layering extras (`Retry(Cached(HttpClient))`); (3) **Facade**: wraps 6 messy subsystems behind 1 simple entry point (`checkoutFacade.placeOrder()`); (4) **Proxy**: keeps the same interface to **gate access, cache, rate-limit, or lazy-init**!',
          'Decorator stacks cleanly at runtime without exponential class explosions (`CoffeeWithMilkAndSugarAndWhip` subclasses!).'
        ],
        howItWorks: 'Notice `new RetryFetcher(new CacheFetcher(new RealFetcher()))` composes N layers freely via shared `fetch(url)` contract.',
        syntax: 'const client = withLogging(withCache(new HttpClient())); // composable Decorators!',
        keyRules: ['Keep **Decorators** matching the wrapped interface cleanly so N decorators nest arbitrarily', 'Use **Adapters** at third-party boundaries (`Anti-Corruption Layer`) so vendor SDK changes stay isolated in 1 file!', 'Remember **Facade** simplifies usage without hiding subsystem power from advanced callers who still need it'],
        commonMistakes: ['Writing `2^N` inheritance combinations (`CompressedEncryptedBufferedStream`) instead of composable **Decorators**!', 'Leaking raw third-party vendor errors/DTO shapes out of an **Adapter** directly into core domain logic'],
        terminology: [
          { term: 'Decorator Pattern', definition: 'Wrapping an object dynamically implementing the identical interface to stack orthogonal behaviors (`logging`, `retry`, `cache`).' },
          { term: 'Anti-Corruption Adapter', definition: 'Boundary translator converting messy external vendor formats cleanly into clean internal domain models.' }
        ],
        code: `class BaseFetcher { fetch(u) { return 'DATA:' + u; } }
class CacheDecorator {
  #inner; #cache = new Map();
  constructor(inner) { this.#inner = inner; }
  fetch(u) {
    if (this.#cache.has(u)) return 'HIT(' + this.#cache.get(u) + ')';
    const v = this.#inner.fetch(u); this.#cache.set(u, v); return 'MISS(' + v + ')';
  }
}
const c = new CacheDecorator(new BaseFetcher());
console.log(c.fetch('/tracks'), '|', c.fetch('/tracks'));`,
        expectedOutput: `MISS(DATA:/tracks) | HIT(DATA:/tracks)`,
        lineByLine: [{ line: 'const v = this.#inner.fetch(u);', explanation: 'Shares identical `.fetch(u)` contract cleanly wrapping caching behavior over `BaseFetcher`!' }],
        exercise: {
          title: 'Anti-Corruption Legacy Payment Adapter',
          question: 'Wrap legacy `{ makePayment: (dollars) => "LEGACY:" + (dollars * 100) }` inside modern `payCents(cents)` Adapter -> log `"LEGACY:2500"`.',
          requirements: ['Translate `cents` interface cleanly onto legacy `dollars` method (`cents / 100`)'],
          starterCode: `const legacySdk = { makePayment: (dollars) => 'LEGACY:' + Math.round(dollars * 100) };\nclass PayAdapter { /* adapt payCents(cents) -> legacySdk.makePayment */ }\nconsole.log(new PayAdapter(legacySdk).payCents(2500));`,
          hint: 'Divide `cents / 100` inside `payCents` forwarding cleanly to `this.#sdk.makePayment`.',
          testCases: [{ input: '', expectedOutput: 'LEGACY:2500' }],
          solutionCode: `const legacySdk = { makePayment: (dollars) => 'LEGACY:' + Math.round(dollars * 100) };\nclass PayAdapter { #s; constructor(s){this.#s=s;} payCents(c){return this.#s.makePayment(c/100);} }\nconsole.log(new PayAdapter(legacySdk).payCents(2500));`,
          solutionExplanation: 'Isolates legacy dollar-float APIs behind clean modern integer-cent domain interfaces.'
        },
        mcqs: [
          { q: 'Distinguishing intent between **Adapter** vs **Decorator** when both wrap an underlying object?', opts: ['Identical', '**Adapter CHANGES the interface** to make incompatible classes work together; **Decorator KEEPS the same interface** while adding/layering behavior!', 'Decorator removes methods', 'Adapter adds inheritance'], ans: 1, exp: 'Same structural wrapper, completely distinct intent.' },
          { q: 'Java/IO classic `new BufferedReader(new InputStreamReader(new FileInputStream(...)))` demonstrates which pattern?', opts: ['Singleton', '**Decorator** (stacking stream capabilities cleanly at runtime!)', 'Observer', 'Builder'], ans: 1, exp: 'Composability avoids `BufferedGzipEncryptedFileStream` subclass explosions!' },
          { q: 'Pattern used by ORMs (`Prisma/Hibernate`) & JS `new Proxy()` to intercept property/method access for lazy-loading or permission checks?', opts: ['Facade', '**Proxy**', 'Adapter', 'Factory'], ans: 1, exp: 'Virtual/Protection Proxy shares target interface transparently.' },
          { q: 'Why wrap an ugly 8-step video encoder (`Demux`, `Audio`, `H264`, `Mux`, `Normalize`) inside one `VideoConverter.export(file)` method?', opts: ['Builder', '**Facade** simplifying a complex multi-class subsystem behind 1 clean entry point!', 'Strategy', 'Composite'], ans: 1, exp: 'Keeps callers decoupled from messy subsystem orchestration.' },
          { q: 'Role of an **Adapter (`Anti-Corruption Layer`)** around an external Stripe/Twilio SDK?', opts: ['Duplicates database', 'Translates messy external DTO names & exceptions cleanly at the edge so core business logic stays pure!', 'Skips unit tests', 'Runs Cron jobs'], ans: 1, exp: 'Swapping vendors edits ONLY the adapter!' }
        ]
      },
      {
        id: 'oop-composite-flyweight',
        title: 'Composite Tree Hierarchies & Flyweight Memory Sharing',
        chapterTitle: 'Chapter 3: Creational & Structural Patterns',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Composite Leaf vs Container uniform API', 'Directory/UI Component trees', 'Flyweight intrinsic vs extrinsic state', 'Slashing 1M object RAM overhead'],
        shortSummary: 'Treat individual items & nested groups uniformly via **Composite Trees**, and share heavy shared glyphs/tiles across millions of instances via **Flyweight**.',
        whyImportant: 'Rendering 100,000 trees/characters by storing 20 KB mesh/font textures inside EVERY instance crashes RAM (`2 GB`); **Flyweight** shares 1 mesh cleanly!',
        realWorldUse: 'DOM / Flutter Widget trees (`Composite`), document character glyphs & game forest textures (`Flyweight`).',
        explanation: [
          '**Composite** lets callers invoke `.size()` or `.render()` identically on a single `File` leaf (`10 KB`) OR a nested `Folder` holding 50 sub-files & sub-folders (`recursively summing!`).',
          '**Flyweight** splits an object into **Intrinsic State** (heavy, immutable, shared across instances like `"TreeOakMesh"` / `"Arial12Font"`) vs **Extrinsic State** (lightweight `(x, y)` passed per draw call!), shrinking 1M objects by >95% RAM!'
        ],
        howItWorks: 'Flyweight Factory caches shared intrinsic objects keyed in a `Map` (`internPool`) returning existing shared instances on duplicate requests.',
        syntax: '// Composite: Leaf.size() & Folder.size() -> children.reduce(s + c.size())\n// Flyweight: share immutable Mesh across 100,000 (x, y) coords!',
        keyRules: ['Keep Composite Leaf & Container implementing the exact same query contract', 'Ensure Flyweight **Intrinsic State** is strictly **Immutable** so sharing across 10,000 callers never causes cross-contamination', 'Pass **Extrinsic State** (`x, y, color`) strictly as method arguments, never stored inside shared Flyweights!'],
        commonMistakes: ['Putting mutable per-instance `x, y` inside a shared Flyweight object (`moving Tree #1 teleports all 10,000 trees!` )', 'Writing `if (node.isFolder) recurse else read` outside Composite instead of giving Leaf & Folder one shared method!'],
        terminology: [
          { term: 'Composite Pattern', definition: 'Part-whole tree hierarchy letting callers treat leaf items and nested containers uniformly.' },
          { term: 'Intrinsic vs Extrinsic State', definition: 'Shared immutable Flyweight data (`font, mesh`) vs per-instance contextual coords (`x, y`).' }
        ],
        code: `class FileNode { constructor(kb) { this.kb = kb; } size() { return this.kb; } }
class FolderNode {
  constructor(items) { this.items = items; }
  size() { return this.items.reduce((s, x) => s + x.size(), 0); }
}
const tree = new FolderNode([new FileNode(12), new FolderNode([new FileNode(8), new FileNode(5)])]);
console.log('TotalKB:', tree.size());`,
        expectedOutput: `TotalKB: 25`,
        lineByLine: [{ line: 'size() { return this.items.reduce((s, x) => s + x.size(), 0); }', explanation: 'Treats both `FileNode` and nested `FolderNode` uniformly (`12 + 8 + 5 = 25`)!' }],
        exercise: {
          title: 'Flyweight Shared Mesh Intern Pool',
          question: 'Reuse cached shared `"OakMesh"` object in a Flyweight Map for 3 coordinates (`(1,1)`, `(2,3)`, `(5,8)`) verifying pool size stays strictly `1` -> `"MeshRefs:1 Instances:3"`.',
          requirements: ['Intern intrinsic mesh object in Map while storing lightweight coords extrinsically'],
          starterCode: `const pool = new Map();\nfunction getMesh(kind) { /* intern in pool */ }\nconst trees = [[1,1],[2,3],[5,8]].map(([x,y]) => ({ x, y, m: getMesh('Oak') }));\nconsole.log('MeshRefs:' + pool.size + ' Instances:' + trees.length);`,
          hint: 'Check `if (!pool.has(kind)) pool.set(kind, { kind, polys: 5000 }); return pool.get(kind);`.',
          testCases: [{ input: '', expectedOutput: 'MeshRefs:1 Instances:3' }],
          solutionCode: `const pool = new Map();\nfunction getMesh(kind) { if (!pool.has(kind)) pool.set(kind, { kind, polys: 5000 }); return pool.get(kind); }\nconst trees = [[1,1],[2,3],[5,8]].map(([x,y]) => ({ x, y, m: getMesh('Oak') }));\nconsole.log('MeshRefs:' + pool.size + ' Instances:' + trees.length);`,
          solutionExplanation: 'Shares 1 single heavy 5,000-polygon mesh across all rendered instances cleanly.'
        },
        mcqs: [
          { q: 'Memory disaster fixed by **Flyweight** when rendering 500,000 trees or 2,000,000 characters in a rich editor?', opts: ['Sorts nodes', 'Extracts immutable shared textures/glyphs (**Intrinsic State**) into a shared pool instead of cloning MBs per instance!', 'Compresses TCP', 'Uses Singleton DB'], ans: 1, exp: 'Same trick behind String/Integer **interning** in Java/Python/JVM!' },
          { q: 'Catastrophic bug if you mutate **Intrinsic State** inside a cached Flyweight object?', opts: ['Garbage collects', '**Corrupts ALL 100,000 objects simultaneously** sharing that exact same reference!', 'Throws `404`', 'Faster loops'], ans: 1, exp: 'Intrinsic Flyweight properties MUST remain strictly **immutable**!' },
          { q: 'UI framework tree pattern allowing a `Row([Text("Hi"), Column([Icon(), Button()])])` to recursively measure & paint uniformly?', opts: ['Proxy', '**Composite Pattern**', 'Adapter', 'Command'], ans: 1, exp: 'Flutter Widgets & HTML DOM follow Composite hierarchies cleanly.' },
          { q: 'In a Flyweight game Particle system, does particle color/texture belong in **Intrinsic** or `x, y, vx` in **Extrinsic**?', opts: ['`(x, y)` is Intrinsic', '**Texture/Mesh = Intrinsic (shared); `(x, y, vx)` = Extrinsic (unique per particle)**!', 'Both Intrinsic', 'Both Extrinsic'], ans: 1, exp: 'Pass `(x, y)` strictly at `draw(x, y)` call time.' },
          { q: 'Difference between **Proxy** vs **Composite**?', opts: ['Same tree', 'Composite aggregates 1-to-N uniform child hierarchies; Proxy controls access to ONE target!', 'Proxy loops recursively', 'Composite caches'], ans: 1, exp: 'Tree structure vs Single-subject access gate.' }
        ]
      }
    ]
  },
  {
    id: 'oop-m4-behavioral-ddd',
    title: 'Module 4: Behavioral Patterns & Clean Domain Modeling',
    description: 'Master Strategy, Observer/PubSub, Command (Undo/Redo), State Machine, Template Method, and DDD Aggregates.',
    topics: [
      {
        id: 'oop-behavioral-strategy-command',
        title: 'Behavioral Patterns: Strategy, Command (Undo/Redo) & Template Method',
        chapterTitle: 'Chapter 4: Behavioral Patterns & Domain Modeling',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Strategy runtime algorithm swap', 'Command encapsulating execute/undo closures', 'Command queue & transactional Undo stack', 'Template Method hook vs Composition Strategy'],
        shortSummary: 'Encapsulate interchangeable algorithms (**Strategy**) and turn user actions into queueable, undoable **Command objects**.',
        whyImportant: 'Text editors, Redux actions, and job queues need **`execute()` + `undo()` history** cleanly isolated as first-class Command objects!',
        realWorldUse: 'Figma/Editor Undo stacks (`Command`), React/Redux actions, and configurable Pricing/Sort Strategies.',
        explanation: [
          '**Strategy** swaps algorithms dynamically via **Composition** (`router.setStrategy(new FastestRoute())`), avoiding rigid subclasses (`Template Method` locks variations into inheritance subclasses!).',
          '**Command** wraps an action + target + parameters into `{ execute(), undo() }` objects pushed onto a history Stack: queuing background tasks, logging macros, and pressing **Ctrl+Z** (`history.pop().undo()`) become effortless!'
        ],
        howItWorks: 'Undo stack captures inverse delta before/during `execute()` (e.g. `delete` saves `{ deletedText, index }` so `undo()` restores cleanly!).',
        syntax: 'const cmd = new AddCommand(state, 5); cmd.execute(); history.push(cmd); // Ctrl+Z: history.pop().undo();',
        keyRules: ['Favor **Strategy (Composition)** over **Template Method (Inheritance)** when behaviors swap dynamically', 'Keep **Command** objects small storing exact undo deltas cleanly (avoid cloning entire documents per keystroke!)', 'Clear the `Redo` stack cleanly whenever a user triggers a fresh edit after an `Undo`'],
        commonMistakes: ['Trying to undo a `Command` by saving full 10 MB document snapshots on every tiny command instead of minimal inverse deltas', 'Forgetting to clear `redoStack` on new post-undo mutations!'],
        terminology: [
          { term: 'Command Pattern', definition: 'Reifying a method call + parameters into an object supporting queueing, logging, and reversible `undo()`.' },
          { term: 'Strategy vs Template Method', definition: 'Swapping behavior cleanly at runtime via composition (`Strategy`) vs subclassing fixed skeleton hooks (`Template Method`).' }
        ],
        code: `function runCommands() {
  const doc = { val: 10 }, history = [];
  const addCmd = (delta) => ({
    exec() { doc.val += delta; },
    undo() { doc.val -= delta; }
  });
  const c1 = addCmd(5), c2 = addCmd(20);
  c1.exec(); history.push(c1);
  c2.exec(); history.push(c2);
  history.pop().undo(); // undo +20
  console.log('ValAfterUndo:', doc.val);
}
runCommands();`,
        expectedOutput: `ValAfterUndo: 15`,
        lineByLine: [{ line: 'history.pop().undo();', explanation: 'Applies exact inverse operation (`35 - 20 = 15`) restoring `doc.val` without cloning entire histories!' }],
        exercise: {
          title: 'Implement Undo + Redo Stack Pair',
          question: 'Apply `+10`, apply `+4`, `undo()` -> `10`, then `redo()` -> `14`, verifying `undo -> new edit (+2)` clears redo stack -> `"14 12"`.',
          requirements: ['Clear `redo` stack whenever a new `execute` runs after undo'],
          starterCode: `function undoRedoDemo() {\n  // return valueAfterRedo + " " + valueAfterBranch\n}\nconsole.log(undoRedoDemo());`,
          hint: '`exec` pushes `undoSt` & resets `redoSt = []`; `undo` pops `undoSt` -> `redoSt`; `redo` pops `redoSt` -> `undoSt`.',
          testCases: [{ input: '', expectedOutput: '14 12' }],
          solutionCode: `function undoRedoDemo() {\n  let v = 0, u = [], r = [];\n  const run = (d) => { v += d; u.push(d); r = []; };\n  const undo = () => { const d = u.pop(); v -= d; r.push(d); };\n  const redo = () => { const d = r.pop(); v += d; u.push(d); };\n  run(10); run(4); undo(); redo(); const a = v; undo(); run(2);\n  return a + ' ' + v;\n}\nconsole.log(undoRedoDemo());`,
          solutionExplanation: 'Maintains consistent branching history cleanly like Figma/VS Code editors.'
        },
        mcqs: [
          { q: 'Behavioral GoF pattern powering **Ctrl+Z Undo/Redo**, macro recording, and background job queues?', opts: ['Observer', '**Command** (turning method requests + inverse deltas into first-class objects!)', 'Flyweight', 'Facade'], ans: 1, exp: 'Every command packages `execute()` and `undo()` cleanly.' },
          { q: 'Important invariant whenever a user clicks `Undo` twice and then makes a brand-new edit?', opts: ['Keep old Redo forever', '**Discard/clear the `redoStack`** (new timeline branch!) cleanly!', 'Clear Undo too', 'Freeze state'], ans: 1, exp: 'Prevents nonsensical timeline merges cleanly.' },
          { q: 'Why does **Strategy** usually beat **Template Method** for swapping sorting/compression algorithms?', opts: ['Shorter names', 'Strategy injects behaviors via **Composition** so you can swap them **at runtime** and mix features freely without rigid subclass trees!', 'Template Method uses loops', 'Strategy skips interfaces'], ans: 1, exp: 'Prefers Composition over Inheritance cleanly.' },
          { q: 'In JavaScript/Python/Go with first-class functions, how do simple **Strategy** patterns often simplify boilerplate?', opts: ['No classes', 'Passing a clean **function/lambda `(a, b) => ...`** directly instead of wrapping 1-method strategy boilerplate classes!', 'Using `eval`', 'Using `try/catch`'], ans: 1, exp: 'Interfaces with 1 method map naturally onto function types/closures!' },
          { q: 'Which pattern defines a fixed multi-step skeleton (`open -> parse -> validate -> close`) letting subclasses override strictly `parse()`?', opts: ['State', '**Template Method**', 'Proxy', 'Singleton'], ans: 1, exp: 'Classic framework hook mechanism (keep inheritance shallow!).' }
        ]
      },
      {
        id: 'oop-state-observer-pubsub',
        title: 'State Pattern, Observer / EventEmitter & Memory Leak Hygiene',
        chapterTitle: 'Chapter 4: Behavioral Patterns & Domain Modeling',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['State Machine objects vs giant status switch', 'Observer Subject <-> Listeners', 'Un-subscribing dangling listeners (Lapsed Listener Leak!)', 'Pub/Sub Event Bus'],
        shortSummary: 'Eliminate messy nested status conditionals with **State Machines**, decouple side effects via **Observer**, and prevent **Lapsed Listener memory leaks**.',
        whyImportant: 'Forgetting `.off()` / `unsubscribe()` inside UI/event listeners keeps dead components alive forever in RAM (**Lapsed Listener Leak**)!',
        realWorldUse: 'Order lifecycle (`Pending -> Paid -> Shipped -> Refunded`), React `useEffect` cleanups, and RxJS/EventEmitter buses.',
        explanation: [
          'The **State Pattern** converts `if (order.status === "PAID") { if (action === "SHIP") ... }` into distinct state objects (`PendingState`, `PaidState`, `ShippedState`) validating legal transitions cleanly!',
          'The **Observer (`EventEmitter`)** notifies registered listeners when state mutates without tight coupling. **CRITICAL HYGIENE**: ALWAYS return an **`unsubscribe()`** handle and invoke it on unmount/destroy — otherwise the Subject holds strong references preventing GC (**Lapsed Listener Leak**!).'
        ],
        howItWorks: 'Store listeners in a `Set` (`unsubscribe` deletes in `O(1)`) or `WeakRef` where appropriate, and keep explicit transition tables preventing illegal jumps (`Pending -> Delivered`!).',
        syntax: 'const unsub = bus.on("paid", fn);\n// On component destroy -> ALWAYS call unsub()!',
        keyRules: ['Model complex entity lifecycles (`Order`, `TCP Socket`, `Auth Session`) as explicit **State Machines** forbidding illegal jumps', 'ALWAYS pair every `.subscribe()` / `.on()` with a matching `.unsubscribe()` cleanup', 'Avoid cascading infinite Observer chains (`Listener A mutates B -> fires A`)'],
        commonMistakes: ['Registering event listeners without cleanup (`Lapsed Listener` RAM leaks across route transitions!)', 'Letting external code assign `order.status = "DELIVERED"` bypassing state-transition rules'],
        terminology: [
          { term: 'Lapsed Listener Leak', definition: 'Memory leak occurring when a long-lived Event Subject holds strong references to dead subscriber callbacks.' },
          { term: 'Finite State Pattern', definition: 'Delegating state-dependent behavior and allowed transitions into dedicated per-state objects/tables.' }
        ],
        code: `class EventBus {
  #subs = new Set();
  subscribe(fn) { this.#subs.add(fn); return () => this.#subs.delete(fn); }
  emit(ev) { for (const fn of this.#subs) fn(ev); }
  get count() { return this.#subs.size; }
}
const bus = new EventBus(), log = [];
const unsub1 = bus.subscribe((e) => log.push('A:' + e));
bus.subscribe((e) => log.push('B:' + e));
unsub1();
bus.emit('PAID');
console.log(log.join(','), 'ActiveSubs:', bus.count);`,
        expectedOutput: `B:PAID ActiveSubs: 1`,
        lineByLine: [{ line: 'unsub1(); bus.emit(\'PAID\');', explanation: 'Calling `unsub1()` cleanly removes dead subscriber `A` freeing its closure before `PAID` emits (`ActiveSubs: 1`)!' }],
        exercise: {
          title: 'Enforce Legal Order State Transitions',
          question: 'Implement finite state transitions `{ DRAFT: ["PAID"], PAID: ["SHIPPED"], SHIPPED: [] }`: validate `DRAFT -> SHIPPED` (`false`) vs `DRAFT -> PAID -> SHIPPED` (`true`).',
          requirements: ['Reject illegal skipped transitions cleanly'],
          starterCode: `const rules = { DRAFT: ['PAID'], PAID: ['SHIPPED'], SHIPPED: [] };\n// validate transition DRAFT->SHIPPED vs DRAFT->PAID`,
          hint: 'Check `rules[cur].includes(next)`.',
          testCases: [{ input: '', expectedOutput: 'false true' }],
          solutionCode: `const rules = { DRAFT: ['PAID'], PAID: ['SHIPPED'], SHIPPED: [] };\nconst canMove = (cur, nxt) => rules[cur].includes(nxt);\nconsole.log(canMove('DRAFT', 'SHIPPED'), canMove('DRAFT', 'PAID'));`,
          solutionExplanation: 'Prevents un-paid orders from skipping straight to shipping cleanly.'
        },
        mcqs: [
          { q: 'Silent memory leak caused when short-lived UI screens attach `.on("update", handler)` to a global singleton `Store` without detaching on close?', opts: ['Stack overflow', '**Lapsed Listener Leak** (global `Store` holds strong reference pinning dead screen closures forever!)', 'Bufferbloat', 'Deadlock'], ans: 1, exp: 'Always invoke `unsubscribe()` inside cleanup/dispose hooks!' },
          { q: 'Structural difference between **State Pattern** vs **Strategy Pattern**?', opts: ['Zero difference', 'Strategy callers inject algorithms **explicitly** from outside; **State** transitions automatically internally between valid lifecycle modes (`Draft -> Paid -> Shipped`)!', 'State uses global variables', 'Strategy is recursive'], ans: 1, exp: 'Same UML shape, distinct lifecycle vs algorithm intent.' },
          { q: 'Why does mutating `subscribers` INSIDE `emit()` (`for (const fn of this.#subs) fn()`) sometimes cause bugs if an observer unsubscribes DURING dispatch?', opts: ['Memory leak', 'Iterating a mutating raw array can skip the next subscriber index — snapshot `[...subs]` or use ES6 `Set` semantics!', 'Breaks Promises', 'Reverses array'], ans: 1, exp: 'Snapshot or `Set` handles in-dispatch unsubscriptions safely.' },
          { q: 'Benefit of explicit **Finite State Tables (`{ PAID: ["SHIPPED", "REFUNDED"] }`)** on business Orders?', opts: ['Compresses DB', 'Makes **illegal states/jumps (`DRAFT -> DELIVERED`) unrepresentable** with instant debug errors!', 'Skips unit tests', 'Faster JSON'], ans: 1, exp: 'Centralizes business workflow rules reliably.' },
          { q: 'Key difference between **Observer Pattern** (direct Subject->Listener) vs **Event Bus / PubSub**?', opts: ['No difference', 'In **Pub/Sub**, Publishers and Subscribers do NOT hold direct references to each other — decoupled via named topics on a central Broker!', 'Observer is async only', 'PubSub forbids payloads'], ans: 1, exp: 'Loose event coupling scales smoothly across modules.' }
        ]
      },
      {
        id: 'oop-ddd-aggregates-testing',
        title: 'Domain Modeling: Repositories, Aggregates & Designing Testable OOP',
        chapterTitle: 'Chapter 4: Behavioral Patterns & Domain Modeling',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Aggregate Root consistency boundary', 'Repository Pattern (collection illusion)', 'Anti-Patterns: God Object / Feature Envy', 'Mock vs Fake vs Stub test doubles'],
        shortSummary: 'Design clean **Aggregate Boundaries** + **Repositories**, avoid God Objects / Feature Envy, and write resilient tests using **Fakes over brittle Mocks**.',
        whyImportant: 'Directly calling `orderItem.save()` outside its `Order` parent breaks cross-item invariants like "order total matches sum of lines & max cap <= $10k"!',
        realWorldUse: 'Clean Architecture Repositories, DDD Aggregates (`Order + OrderItems`), and fast In-Memory Fake repositories in CI.',
        explanation: [
          'An **Aggregate** (`Order` = Root + child `OrderItem[]`) protects invariants across related entities: external callers talk ONLY to the **Aggregate Root (`Order.addItem(...)`)**, never saving child items behind its back! Only Aggregate Roots get **Repositories** (`OrderRepository.save(order)`).',
          'For clean testing, distinguish **Stubs** (canned return), **Mocks** (verify method call expectations — brittle on internal refactors!), and **Fakes** (working lightweight in-memory `InMemoryOrderRepo` testing REAL behavior fast!).'
        ],
        howItWorks: 'Notice **Feature Envy** happens when `BillingHelper` touches 6 properties of `Customer` (`cust.a + cust.b + ...`) — move that method directly onto `Customer`!',
        syntax: '// Aggregate Root enforces total invariant:\n// order.addItem(item) -> check total <= maxCap -> Repo.save(order)!',
        keyRules: ['Save/load entire **Aggregates** cleanly via **Repository** ports (one Repo per Aggregate Root)', 'Enforce cross-child invariants directly inside Aggregate Root methods (`Order.addItem`)', 'Prefer **In-Memory Fakes** over heavy interaction-Mocking (`verify(repo).calledWith(...)`) so refactoring internals never breaks tests!'],
        commonMistakes: ['Testing private internal implementation calls via brittle Mocks instead of verifying observable state via clean **Fakes**', 'Creating 1,500-line **God Objects** (`AppManager`) handling auth, billing, logging, and HTML together'],
        terminology: [
          { term: 'Aggregate Root', definition: 'Parent entity guarding invariants across its owned child group, acting as sole external entry/persistence boundary.' },
          { term: 'Fake vs Mock', definition: 'Working lightweight implementation (`InMemoryRepo` = Fake) vs strict call-sequence expectation verifier (`Mock`).' }
        ],
        code: `class OrderAggregate {
  #items = []; #cap;
  constructor(cap) { this.#cap = cap; }
  addItem(price) {
    const nextTotal = this.total + price;
    if (nextTotal > this.#cap) return false;
    this.#items.push(price);
    return true;
  }
  get total() { return this.#items.reduce((a, b) => a + b, 0); }
}
const ord = new OrderAggregate(100);
console.log(ord.addItem(60), ord.addItem(50), 'Total:', ord.total);`,
        expectedOutput: `true false Total: 60`,
        lineByLine: [{ line: 'if (nextTotal > this.#cap) return false;', explanation: 'Aggregate Root guards the order’s total invariant across children (`60 + 50 > 100` blocked cleanly!).' }],
        exercise: {
          title: 'In-Memory Fake Repository Unit Test',
          question: 'Implement `FakeUserRepo` (`Map` storage: `save(u)`, `find(id)`) and save `{ id: 1, name: "Ada" }`, returning `repo.find(1).name` (`"Ada"`).',
          requirements: ['Use `Map` simulating real persistence without mocks or DBs'],
          starterCode: `class FakeUserRepo { /* Map save + find */ }\nconst r = new FakeUserRepo(); r.save({ id: 1, name: 'Ada' });\nconsole.log(r.find(1)?.name);`,
          hint: 'Store by `u.id` in `this.#db = new Map()`.',
          testCases: [{ input: '', expectedOutput: 'Ada' }],
          solutionCode: `class FakeUserRepo { #m=new Map(); save(u){this.#m.set(u.id,u);} find(id){return this.#m.get(id)||null;} }\nconst r = new FakeUserRepo(); r.save({ id: 1, name: 'Ada' });\nconsole.log(r.find(1)?.name);`,
          solutionExplanation: 'In-memory Fakes satisfy exact Repository behavior at ~1,000,000 ops/sec cleanly.'
        },
        mcqs: [
          { q: 'Why does DDD forbid saving a child **`OrderItem`** directly via `itemRepo.save(item)` bypassing parent **`Order`**?', opts: ['Slow SQL', 'Bypasses the **Aggregate Root**’s invariant checks (e.g. `Order.total <= creditLimit` or `max 10 items`)!', 'ORM bug', 'Breaks CSS'], ans: 1, exp: 'Modify & persist Aggregates atomically strictly through the Root!' },
          { q: 'Difference between an **In-Memory Fake** (`InMemoryUserRepo`) vs an expectation **Mock** (`expect(mock).toHaveBeenCalledTimes(1)`)?', opts: ['No difference', '**Fakes** implement real working behavior cleanly in RAM (resilient to internal refactors!); heavy **Mocks** tightly couple tests to exact internal method calls!', 'Fakes hit real SQL', 'Mocks run slower'], ans: 1, exp: 'Prefer Fakes/Real Value Objects; reserve Mocks for external side-effect boundaries (`Emailer`)!' },
          { q: 'OOP smell called **Feature Envy**?', opts: ['Unused variables', 'A method inside Class A spends 90% of its lines calling getters/data on Class B instead of living inside Class B itself!', 'Private constructors', 'Too many interfaces'], ans: 1, exp: 'Move the behavior onto Class B (`cohesion`).' },
          { q: 'Role of the **Repository Pattern** (`UserRepo`) in clean OOP architecture?', opts: ['Renders HTML', 'Provides an **in-memory collection illusion** (`get`, `save`) decoupling business logic completely from SQL/ORM mechanics!', 'Runs migrations', 'Replaces classes'], ans: 1, exp: 'Domain stays clean even migrating SQLite -> PostgreSQL!' },
          { q: 'Classic sign an OOP class has decayed into a **God Object**?', opts: ['1 interface', 'Contains >1,000 lines, 15 unrelated injected dependencies, and orchestrates every unrelated domain flow in the app!', 'Immutable fields', 'Uses Builder'], ans: 1, exp: 'Decompose along SRP boundaries into focused Domain Services.' }
        ]
      },
      {
        id: 'oop-clean-modeling',
        title: 'Clean Domain Modeling & Cohesion',
        chapterTitle: 'Cohesive Domain Models & Value Objects',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['High Cohesion / Low Coupling', 'Rich Domain Models vs Anemic', 'Law of Demeter', 'Invariant Protection'],
        shortSummary: 'Avoid anemic data bags and train-wreck chains (`a.b().c().d()`) by placing domain invariants directly on cohesive entities and value objects.',
        whyImportant: 'Anemic models scatter validation rules across dozens of controllers, letting invalid states slip into databases whenever one caller forgets a check.',
        realWorldUse: 'Modeling `Money`, `EmailAddress`, and `Order` aggregates whose methods guard domain state transitions.',
        explanation: [
          'Anemic Domain Models turn classes into passive getter/setter structs while putting all business rules into bloated procedural Services. Clean OOP places behavior right alongside the state it mutates.',
          'The Law of Demeter (`Talk only to your immediate friends`) stops callers from reaching deep across object graphs (`order.getCustomer().getWallet().debit()`), reducing brittle coupling.'
        ],
        howItWorks: 'Entities enforce invariants on construction and state transitions (`order.ship()` checks `paid`), while Value Objects compare by value (`amount + currency`) and remain immutable.',
        syntax: 'class Order {\n  addLine(item) { if (this.locked) throw new Error(); ... }\n}',
        keyRules: [
          'Validate domain invariants inside constructors or factory methods so impossible states never exist.',
          'Prefer Tell-Don’t-Ask: ask `wallet.debit(cost)` to enforce balance instead of inspecting `wallet.balance` externally.',
          'Value objects (`Money`, `DateRange`) should be immutable and return new instances from operations.'
        ],
        commonMistakes: [
          'Exposing mutable arrays or internal maps directly from getters (`order.items.push(...)` bypasses invariants).',
          'Chaining `user.getAccount().getSettings().getLocale()` across three abstraction boundaries.'
        ],
        terminology: [
          { term: 'Anemic Domain Model', definition: 'Anti-pattern where domain classes hold only raw fields/getters while business rules sit elsewhere.' },
          { term: 'Law of Demeter', definition: 'Principle limiting method calls to an object itself, its fields, parameters, or locally created objects.' },
          { term: 'Value Object', definition: 'Immutable object defined purely by its attribute values rather than a unique database identity.' }
        ],
        code: `class Money {
  constructor(cents, currency = 'USD') {
    if (cents < 0) throw new Error('Negative money');
    this.cents = cents;
    this.currency = currency;
    Object.freeze(this);
  }
  add(other) {
    if (other.currency !== this.currency) throw new Error('Currency mismatch');
    return new Money(this.cents + other.cents, this.currency);
  }
}
const total = new Money(500).add(new Money(250));
console.log(total.cents, total.currency);`,
        expectedOutput: `750 USD`,
        lineByLine: [
          { line: 'Object.freeze(this);', explanation: 'Guarantees Value Object immutability so shared totals cannot mutate unexpectedly.' },
          { line: 'if (other.currency !== this.currency) throw ...', explanation: 'Enforces domain safety directly inside the addition operation.' }
        ],
        exercise: {
          title: 'Order State Invariant Guard',
          question: 'Implement `Order` with `pay()` and `ship()`. `ship()` throws `"Unpaid order"` unless paid first, then sets status `"SHIPPED"`.',
          requirements: ['Encapsulate `status` initialized to `"PENDING"`', 'Guard `ship()` state transition'],
          starterCode: `class Order {
  constructor() { this.status = 'PENDING'; }
  pay() { /* mark PAID */ }
  ship() { /* validate PAID, mark SHIPPED */ }
}
const o = new Order();
o.pay();
o.ship();
console.log(o.status);`,
          hint: 'Set `this.status = "PAID"` in `pay()`, and check `if (this.status !== "PAID") throw new Error("Unpaid order");` in `ship()`.',
          testCases: [
            { input: '', expectedOutput: 'SHIPPED' }
          ],
          solutionCode: `class Order {
  constructor() { this.status = 'PENDING'; }
  pay() { this.status = 'PAID'; }
  ship() {
    if (this.status !== 'PAID') throw new Error('Unpaid order');
    this.status = 'SHIPPED';
  }
}
const o = new Order();
o.pay();
o.ship();
console.log(o.status);`,
          solutionExplanation: 'Centralizes the payment-before-shipping invariant inside `Order` so callers cannot corrupt lifecycle state.'
        },
        mcqs: [
          { q: 'What defines an Anemic Domain Model?', opts: ['Small file size', 'Classes act purely as passive field bags while all domain rules live outside in Services', 'Too many constructors', 'Immutable fields'], ans: 1, exp: 'Anemic models miss OOP encapsulation by separating state from behavior.' },
          { q: 'Which principle warns against calling `order.getCustomer().getAddress().getZip()`?', opts: ['Singleton', 'Law of Demeter', 'Prototype', 'Flyweight'], ans: 1, exp: 'Law of Demeter minimizes structural coupling across chained object graphs.' },
          { q: 'Why should Value Objects like `Money` return a new instance on `add()` instead of mutating `this`?', opts: ['Saves RAM', 'Shared references cannot silently change another entity’s balance', 'Faster regex', 'Avoids inheritance'], ans: 1, exp: 'Immutability prevents aliasing bugs when value objects pass across methods.' },
          { q: 'Where should non-negative price or email format invariants ideally be enforced?', opts: ['Only in browser HTML', 'Inside the constructor or domain factory of the type itself', 'Inside SQL views only', 'In CSS'], ans: 1, exp: 'Validating at creation ensures every live domain instance satisfies its contract.' },
          { q: 'Returning a shallow copy `[...this.#items]` instead of exposing internal arrays directly preserves:', opts: ['Invariants and encapsulation', 'Global variables', 'Inheritance depth', 'Switch statements'], ans: 0, exp: 'External callers cannot push illegal objects behind the aggregate’s back.' }
        ]
      },
      {
        id: 'oop-creational-prototype-singleton',
        title: 'Creational Patterns: Prototype & Thread-Safe Singletons',
        chapterTitle: 'Prototype Cloning & Singleton Tradeoffs',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Deep vs Shallow Prototype Cloning', 'Why Global Singletons Hurt Tests', 'Module-Scoped Dependency Injection'],
        shortSummary: 'Compare cloning expensive pre-configured objects via Prototype against scoped Singletons and why global mutable singletons break unit tests.',
        whyImportant: 'Global mutable Singletons cause flaky tests across suites unless dependencies are injected cleanly via constructors.',
        realWorldUse: 'Cloning complex default document templates via Prototype and wiring DI container singletons.',
        explanation: [
          'The Prototype pattern clones an existing template object instead of running heavy initialization constructors repeatedly — vital when deep nested object graphs or precomputed lookup tables cost CPU to assemble.',
          'Singleton guarantees a single shared instance, yet hardcoded static access (`Config.getInstance()`) hides dependencies and leaks shared state between tests. Prefer single-instance lifetime managed by a Composition Root instead.'
        ],
        howItWorks: 'Prototypes implement a explicit `clone()` method performing deep copies of mutable child structures (`structuredClone` or custom copy) so clones diverge safely.',
        syntax: 'clone() { return new DocConfig(this.theme, [...this.plugins]); }',
        keyRules: [
          'Shallow spread `{ ...obj }` shares nested arrays/maps between clone and original — perform deep copy on mutable subfields.',
          'Never store mutable per-request state inside an application-wide singleton.',
          'Prefer injecting a single constructed instance (`DI singleton scope`) over static `.getInstance()` globals.'
        ],
        commonMistakes: [
          'Using `Object.assign({}, original)` when `original.tags` is an array — modifying the clone mutates the template!',
          'Calling `Database.getInstance().query()` everywhere, making mocked unit testing impossible without monkey-patching.'
        ],
        terminology: [
          { term: 'Prototype Pattern', definition: 'Creational pattern producing independent objects by cloning an existing configured archetype.' },
          { term: 'Composition Root', definition: 'Single startup location where concrete dependencies are instantiated and wired together.' },
          { term: 'Deep Clone', definition: 'Copying an object along with all nested mutable objects so no references are shared.' }
        ],
        code: `class ReportTemplate {
  constructor(title, sections) {
    this.title = title;
    this.sections = [...sections];
  }
  clone(newTitle) {
    return new ReportTemplate(newTitle, [...this.sections]);
  }
}
const base = new ReportTemplate('Base', ['Summary', 'Metrics']);
const q1 = base.clone('Q1 Report');
q1.sections.push('Appendix');
console.log(base.sections.length, q1.sections.length);`,
        expectedOutput: `2 3`,
        lineByLine: [
          { line: 'return new ReportTemplate(newTitle, [...this.sections]);', explanation: 'Creates a fresh array copy so mutating `q1.sections` leaves `base` untouched.' }
        ],
        exercise: {
          title: 'Deep Config Prototype',
          question: 'Implement `clone()` on `EnvConfig` so `c2.flags.dark = true` does NOT mutate `c1.flags.dark`.',
          requirements: ['Deep-copy nested `flags` object inside `clone()`'],
          starterCode: `class EnvConfig {
  constructor(name, flags) { this.name = name; this.flags = flags; }
  clone() { /* return isolated copy */ }
}
const c1 = new EnvConfig('prod', { dark: false });
const c2 = c1.clone();
c2.flags.dark = true;
console.log(c1.flags.dark, c2.flags.dark);`,
          hint: 'Return `new EnvConfig(this.name, { ...this.flags })`.',
          testCases: [
            { input: '', expectedOutput: 'false true' }
          ],
          solutionCode: `class EnvConfig {
  constructor(name, flags) { this.name = name; this.flags = { ...flags }; }
  clone() { return new EnvConfig(this.name, { ...this.flags }); }
}
const c1 = new EnvConfig('prod', { dark: false });
const c2 = c1.clone();
c2.flags.dark = true;
console.log(c1.flags.dark, c2.flags.dark);`,
          solutionExplanation: 'Copies the nested `flags` object so prototype clones mutate independently.'
        },
        mcqs: [
          { q: 'Why do senior engineers caution against static `ClassName.getInstance()` Singletons?', opts: ['Too fast', 'Hidden global dependencies create order-dependent flaky tests and tight coupling', 'Uses no heap memory', 'Cannot return primitives'], ans: 1, exp: 'Static singletons couple callers to concrete globals; DI-managed singletons are clean and testable.' },
          { q: 'What bug happens if Prototype `clone()` copies nested objects only by reference?', opts: ['Stack overflow', 'Mutating nested fields on the clone silently corrupts the original template', 'Compilation error', 'Async deadlock'], ans: 1, exp: 'Shallow clones share sub-object pointers.' },
          { q: 'When does Prototype shine over calling `new` directly?', opts: ['Cloning pre-initialized heavy graphs or user templates without knowing exact subclasses', 'Writing CSS styles', 'Declaring loops', 'Storing null'], ans: 0, exp: 'Cloning pre-configured instances avoids re-running costly initialization pipelines.' },
          { q: 'Where should application-wide singleton wiring ideally occur?', opts: ['Inside every controller method', 'At the Composition Root / startup DI container', 'Inside entity getters', 'Inside JSON files'], ans: 1, exp: 'Wires concrete instances once cleanly at the application boundary.' },
          { q: 'Storing logged-in `currentUserId` inside a shared backend service singleton causes:', opts: ['Zero bugs', 'Cross-user race conditions between concurrent requests', 'Faster SQL', 'Automatic TLS'], ans: 1, exp: 'Services must stay stateless or request-scoped for concurrency safety.' }
        ]
      },
      {
        id: 'oop-behavioral-chain-iterator',
        title: 'Behavioral Patterns: Chain of Responsibility & Iterator',
        chapterTitle: 'Chain of Responsibility & Custom Iterators',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Middleware Handler Pipelines', 'Short-Circuiting Checks', 'Custom Iterable Protocol'],
        shortSummary: 'Build decoupled request validation pipelines with Chain of Responsibility and expose clean sequential traversal via the Iterator pattern.',
        whyImportant: 'Express/Koa middleware chains and custom paginated API iterators let teams plug new checks or data sources in without touching existing handlers.',
        realWorldUse: 'Sequencing RateLimit -> Auth -> SchemaValidation handlers and iterating paginated database cursors seamlessly.',
        explanation: [
          'Chain of Responsibility passes a request along a linked pipeline of handlers. Each handler either fulfills/rejects the request or delegates to `next`.',
          'Iterator encapsulates collection traversal logic (`hasNext`/`next` or `Symbol.iterator`) so callers loop over trees, lazy streams, or paginated batches without seeing internal pointers.'
        ],
        howItWorks: 'Handlers share a uniform `handle(ctx)` interface holding a reference to `nextHandler`; iterators yield `{ value, done }` statefully per step.',
        syntax: 'class Handler {\n  setNext(h) { this.next = h; return h; }\n  handle(req) { return this.next ? this.next.handle(req) : "OK"; }\n}',
        keyRules: [
          'Keep each Chain handler single-purpose (Auth only checks token, Validator only checks schema).',
          'Return early when a check fails so downstream expensive handlers never execute.',
          'Iterators isolate traversal state (`cursor`, `index`) outside the underlying collection so multiple loops run concurrently without interfering.'
        ],
        commonMistakes: [
          'Mutating global array indices inside the collection itself rather than per-iterator instances — breaking nested loops!',
          'Building circular `next` chains causing infinite recursion.'
        ],
        terminology: [
          { term: 'Chain of Responsibility', definition: 'Behavioral pattern passing a request down a dynamic sequence of decoupled handler objects.' },
          { term: 'Iterator Pattern', definition: 'Uniform sequential traversal interface decoupling loop consumers from underlying storage structure.' },
          { term: 'Short-Circuiting', definition: 'Stopping pipeline execution immediately once an error or terminal decision is reached.' }
        ],
        code: `class Step {
  setNext(next) { this.next = next; return next; }
  run(ctx) { return this.next ? this.next.run(ctx) : 'ALLOWED'; }
}
class Auth extends Step {
  run(ctx) { return ctx.token ? super.run(ctx) : '401'; }
}
class Admin extends Step {
  run(ctx) { return ctx.role === 'admin' ? super.run(ctx) : '403'; }
}
const chain = new Auth();
chain.setNext(new Admin());
console.log(chain.run({ token: 'x', role: 'guest' }), chain.run({ token: 'x', role: 'admin' }));`,
        expectedOutput: `403 ALLOWED`,
        lineByLine: [
          { line: 'return ctx.token ? super.run(ctx) : "401";', explanation: 'Short-circuits on missing token or forwards to `next` via base `run()`.' },
          { line: 'chain.setNext(new Admin());', explanation: 'Composes independent verification stages dynamically.' }
        ],
        exercise: {
          title: 'Range Custom Iterator',
          question: 'Create `makeRange(start, end)` returning an iterable object using `[Symbol.iterator]` that yields integers from `start` through `end` inclusive.',
          requirements: ['Implement `[Symbol.iterator]()` returning `next()`'],
          starterCode: `function makeRange(start, end) {
  // Return iterable object
}
console.log([...makeRange(3, 6)].join(','));`,
          hint: 'Maintain `let cur = start;` inside `[Symbol.iterator]()` and return `{ next: () => cur <= end ? { value: cur++, done: false } : { done: true } }`.',
          testCases: [
            { input: '', expectedOutput: '3,4,5,6' }
          ],
          solutionCode: `function makeRange(start, end) {
  return {
    [Symbol.iterator]() {
      let cur = start;
      return { next: () => cur <= end ? { value: cur++, done: false } : { done: true } };
    }
  };
}
console.log([...makeRange(3, 6)].join(','));`,
          solutionExplanation: 'Creates fresh iterator cursor state per `[Symbol.iterator]()` call, making concurrent loops safe.'
        },
        mcqs: [
          { q: 'Why does Chain of Responsibility eliminate monolithic `if/else` validation functions?', opts: ['Removes objects completely', 'Each step encapsulates one rule in an interchangeable handler with uniform `handle()` signature', 'Runs only on GPUs', 'Forces inheritance depth 10'], ans: 1, exp: 'Handlers can be reordered, added, or skipped independently.' },
          { q: 'Why must traversal index live inside the Iterator instance rather than the Collection itself?', opts: ['Shorter names', 'Multiple concurrent or nested loops over the same collection otherwise corrupt one cursor', 'Saves disk bytes', 'Required by CSS'], ans: 1, exp: 'Independent iterator instances allow simultaneous loops without collision.' },
          { q: 'HTTP middleware (`auth -> rateLimit -> handler`) is an everyday implementation of:', opts: ['Bridge', 'Chain of Responsibility', 'Flyweight', 'Memento'], ans: 1, exp: 'Requests pass through a linked handler sequence capable of short-circuiting.' },
          { q: 'What protocol allows `[...myObj]` and `for...of myObj` in JavaScript?', opts: ['Iterator (`[Symbol.iterator]`)', 'JSON.stringify', 'Object.freeze', 'Proxy trap'], ans: 0, exp: '`[Symbol.iterator]` supplies `{ next() }` yielding `{ value, done }`.' },
          { q: 'What happens if a Chain handler neither responds nor calls `next`?', opts: ['Compiler inserts return', 'Request silently hangs or terminates without response', 'Loops backwards', 'Throws syntax error'], ans: 1, exp: 'Handlers must either fulfill the request or delegate to `next`.' }
        ]
      },
      {
        id: 'oop-cqrs-events-oop',
        title: 'Domain Events, Command Handlers & CQRS Separation',
        chapterTitle: 'Commands, Domain Events & CQRS Basics',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Separating Commands from Queries', 'Recording Domain Events', 'Decoupled Side Effects', 'Auditability'],
        shortSummary: 'Decouple primary state transitions from side effects (emails, analytics, search sync) using Domain Events and Command/Query separation.',
        whyImportant: 'Injecting `Emailer`, `Analytics`, `SearchIndexer`, and `Billing` directly into every service method makes constructors explode and mixes critical writes with non-critical I/O.',
        realWorldUse: 'Emitting `OrderPlacedEvent` from `Order.place()` and letting independent event subscribers send receipts and update projections.',
        explanation: [
          'Command-Query Separation (CQS) states that every method should either be a Command that mutates state (returning void/status) OR a Query that reads state without side effects — never both simultaneously.',
          'CQRS scales this to separate write models (rich invariant-enforcing aggregates emitting Domain Events) from read models (flattened SQL views optimized purely for dashboard queries).'
        ],
        howItWorks: 'An aggregate records domain events in an internal array (`pullEvents()`), persists the transaction, and then an outbox/bus dispatches subscribers safely.',
        syntax: 'class Order {\n  place() { this.status = "PLACED"; this.#events.push({ type: "OrderPlaced", id: this.id }); }\n}',
        keyRules: [
          'Read queries must never secretly mutate counters or trigger writes.',
          'Dispatch domain events AFTER database commit (or via transactional outbox) so ghost emails never fire on rolled-back transactions.',
          'Event payloads should describe past facts (`InvoicePaid`), not imperative requests (`SendEmail`).'
        ],
        commonMistakes: [
          'Dispatching external webhooks mid-transaction before commit — if DB throws a deadlock, listeners acted on fake state!',
          'Applying full async eventual-consistency CQRS across two separate databases for a tiny CRUD screen with zero scale bottleneck.'
        ],
        terminology: [
          { term: 'CQS (Command-Query Separation)', definition: 'Design rule dividing operations cleanly into state-mutating Commands and side-effect-free Queries.' },
          { term: 'Domain Event', definition: 'Immutable past-tense record capturing a meaningful state change inside an aggregate.' },
          { term: 'CQRS', definition: 'Architecture separating normalized invariant-heavy write models from denormalized read query models.' }
        ],
        code: `class Account {
  constructor(id, balance) { this.id = id; this.balance = balance; this.events = []; }
  deposit(amt) {
    this.balance += amt;
    this.events.push({ type: 'MoneyDeposited', id: this.id, amt });
  }
  pullEvents() { const out = [...this.events]; this.events = []; return out; }
}
const acc = new Account('A1', 100);
acc.deposit(50);
console.log(acc.balance, acc.pullEvents().map(e => e.type).join(','), acc.pullEvents().length);`,
        expectedOutput: `150 MoneyDeposited 0`,
        lineByLine: [
          { line: 'this.events.push({ type: "MoneyDeposited", ... });', explanation: 'Records an immutable fact inside the entity rather than firing network I/O mid-method.' },
          { line: 'pullEvents() { ... this.events = []; return out; }', explanation: 'Drains events atomically once persistence succeeds.' }
        ],
        exercise: {
          title: 'Event-Emitting Cart Checkout',
          question: 'Implement `Cart.checkout()`: if `items.length === 0` throw `"Empty cart"`, else set `checkedOut = true`, push `{ type: "CartCheckedOut" }`, and return pulled events.',
          requirements: ['Guard empty cart', 'Record and return domain event array'],
          starterCode: `class Cart {
  constructor(items) { this.items = items; this.checkedOut = false; this.events = []; }
  checkout() { /* validate, mark checkedOut, emit & return events */ }
}
const c = new Cart(['book']);
console.log(c.checkout()[0].type, c.checkedOut);`,
          hint: 'Check `if (!this.items.length) throw new Error("Empty cart");`, mutate flag, push event, and return cleared slice.',
          testCases: [
            { input: '', expectedOutput: 'CartCheckedOut true' }
          ],
          solutionCode: `class Cart {
  constructor(items) { this.items = items; this.checkedOut = false; this.events = []; }
  checkout() {
    if (this.items.length === 0) throw new Error('Empty cart');
    this.checkedOut = true;
    this.events.push({ type: 'CartCheckedOut' });
    const out = [...this.events];
    this.events = [];
    return out;
  }
}
const c = new Cart(['book']);
console.log(c.checkout()[0].type, c.checkedOut);`,
          solutionExplanation: 'Separates state mutation + domain fact recording from downstream email or analytics subscribers.'
        },
        mcqs: [
          { q: 'According to CQS (Command-Query Separation), a Query method should:', opts: ['Mutate database rows silently', 'Return data without producing observable state side effects', 'Accept zero parameters', 'Be static'], ans: 1, exp: 'Queries may be called repeatedly or cached safely because they never mutate state.' },
          { q: 'Why should domain events dispatch AFTER database transaction commit (or via an Outbox)?', opts: ['Faster CPU cache', 'Prevents listeners from reacting to state changes that subsequently roll back', 'Avoids JSON parsing', 'Shrinks constructor'], ans: 1, exp: 'Sending an email before commit risks notifying users for failed transactions.' },
          { q: 'Which name fits a Domain Event best?', opts: ['`SendReceiptCommand`', '`OrderShipped`', '`CheckInventoryNow`', '`GetUser`'], ans: 1, exp: 'Events name historical domain facts in past tense.' },
          { q: 'How does recording events in an entity improve constructor cleanliness?', opts: ['Adds 10 parameters', 'Entity no longer needs Mailer/Analytics/Webhook dependencies injected directly', 'Eliminates getters', 'Forces inheritance'], ans: 1, exp: 'Downstream side effects subscribe outside the core domain aggregate.' },
          { q: 'When is full CQRS with separate read/write stores overkill?', opts: ['High-scale reporting systems', 'Simple low-traffic CRUD forms where a single DB handles reads and writes cleanly', 'Event-sourced ledgers', 'Audit logs'], ans: 1, exp: 'Wait until read/write contention or asymmetric query shapes justify the added complexity.' }
        ]
      },
      {
        id: 'oop-refactoring-inheritance',
        title: 'Refactoring Deep Inheritance & Legacy Switch Statements',
        chapterTitle: 'Replacing Type-Codes & Inheritance with Polymorphism',
        difficulty: 'Advanced',
        estimatedMinutes: 19,
        subtopics: ['Replace Type Code with Strategy', 'Pull-Up / Push-Down Refactoring', 'Anti-Corruption Layer', 'Safe Strangler Refactoring'],
        shortSummary: 'Refactor rigid legacy `if/else type === ...` branches and fragile multi-level inheritance trees into clean polymorphic strategies safely.',
        whyImportant: 'Maintenance developers spend most of their time refactoring existing messy hierarchies without breaking legacy callers.',
        realWorldUse: 'Incrementally wrapping a monolithic billing `switch (planType)` in Strategy objects behind an Anti-Corruption Layer.',
        explanation: [
          'Deep class hierarchies (`Entity -> User -> Employee -> Manager -> RegionalManager`) fail whenever a `ContractorManager` needs half of two branches. Refactoring extracts capabilities into composable Strategies or Mixins instead.',
          'Legacy `switch (order.type)` blocks scattered across five files violate Open-Closed Principle. Wrapping that type code behind a small polymorphic registry isolates changes to one registration point.'
        ],
        howItWorks: 'Introduce a clean interface matching existing callers (`Anti-Corruption Layer`), move one branch at a time into Strategy classes, verify tests pass after every step, then delete dead conditionals.',
        syntax: 'const calculators = { flat: x => 5, percent: x => x * 0.1 };\nconst fee = calculators[type](amount);',
        keyRules: [
          'Refactor in small test-verified steps rather than rewriting five modules at once.',
          'Place an Anti-Corruption Layer between messy third-party/legacy DTOs and clean domain types.',
          'Prefer shallow 1–2 level inheritance + composition over 5-level concrete subclass chains.'
        ],
        commonMistakes: [
          'Renaming domain concepts without wrapping legacy API boundaries, letting cryptic column names (`usr_flg_2`) infect fresh code.',
          'Using inheritance only to reuse one helper function (`Dog extends Logger`) — inject or import the helper instead.'
        ],
        terminology: [
          { term: 'Type Code Smell', definition: 'String/enum flag (`type = "VIP"`) driving parallel `switch` branches across multiple files.' },
          { term: 'Anti-Corruption Layer (ACL)', definition: 'Adapter boundary translating messy external/legacy schemas into clean internal domain objects.' },
          { term: 'Strangler Pattern', definition: 'Incrementally replacing legacy subsystems behind stable routes/interfaces without big-bang rewrites.' }
        ],
        code: `const discountRules = {
  NONE: total => total,
  VIP: total => total * 0.8,
  STAFF: total => total * 0.7
};
function applyDiscount(type, total) {
  const fn = discountRules[type] || discountRules.NONE;
  return Math.round(fn(total));
}
console.log(applyDiscount('VIP', 100), applyDiscount('STAFF', 100));`,
        expectedOutput: `80 70`,
        lineByLine: [
          { line: 'const discountRules = { NONE: ..., VIP: ..., STAFF: ... };', explanation: 'Replaces brittle multi-branch `if/else` statements with an extensible policy map.' },
          { line: 'const fn = discountRules[type] || discountRules.NONE;', explanation: 'Safely falls back when an unknown legacy code arrives.' }
        ],
        exercise: {
          title: 'Anti-Corruption Adapter',
          question: 'Translate legacy payload `{ usr_nm: "Sara", stat_cd: 1 }` cleanly into `{ name: "Sara", active: true }` (`stat_cd === 1`).',
          requirements: ['Map cryptic keys to clean domain properties without mutating input'],
          starterCode: `function adaptLegacyUser(raw) {
  // Return { name, active }
}
console.log(JSON.stringify(adaptLegacyUser({ usr_nm: 'Sara', stat_cd: 1 })));`,
          hint: 'Return `{ name: raw.usr_nm, active: raw.stat_cd === 1 }`.',
          testCases: [
            { input: '', expectedOutput: '{"name":"Sara","active":true}' }
          ],
          solutionCode: `function adaptLegacyUser(raw) {
  return { name: raw.usr_nm, active: raw.stat_cd === 1 };
}
console.log(JSON.stringify(adaptLegacyUser({ usr_nm: 'Sara', stat_cd: 1 })));`,
          solutionExplanation: 'Shields core domain code from legacy schema naming via a clean ACL translator.'
        },
        mcqs: [
          { q: 'Which refactoring eliminates duplicated `switch (planType)` blocks scattered across pricing, tax, and invoice files?', opts: ['Singleton', 'Replace Type Code with Polymorphism / Strategy Map', 'Global Variables', 'Long Method'], ans: 1, exp: 'Consolidating behavior by policy lets new plans be added in one place.' },
          { q: 'What problem does an Anti-Corruption Layer solve?', opts: ['SQL speed', 'Prevents cryptic third-party/legacy field formats from leaking into clean core domain logic', 'Replaces TLS', 'Removes unit tests'], ans: 1, exp: 'The ACL translates external shapes at the system boundary.' },
          { q: 'Why is `class Invoice extends DatabaseHelper` considered an OOP anti-pattern?', opts: ['Violates `is-a` — an Invoice is not a DatabaseHelper; compose/inject dependencies instead', 'Databases cannot inherit', 'Too fast', 'Uses private fields'], ans: 0, exp: 'Subclassing solely to borrow utility methods breaks Liskov Substitution and couples unrelated concepts.' },
          { q: 'Safe refactoring workflow requires:', opts: ['Delete all tests first', 'Small incremental edits backed by green unit tests between steps', 'Rewriting 50 files simultaneously', 'Renaming without compiling'], ans: 1, exp: 'Verified incremental steps isolate regressions immediately.' },
          { q: 'How does the Strangler pattern replace legacy systems safely?', opts: ['Shut down prod for a month', 'Route functionality slice by slice from legacy implementation to clean new modules behind a stable boundary', 'Use `eval`', 'Disable logging'], ans: 1, exp: 'Incremental cutover preserves stability throughout migration.' }
        ]
      }
    ]
  },
  {
    id: 'oop-m5-projects-interview',
    title: 'Module 5: OOP Architecture Interviews & Design Pattern Projects',
    description: 'Synthesize OOP interviews (SOLID, Composition, Patterns) alongside Beginner and Capstone Design Pattern systems.',
    topics: [
      {
        id: 'oop-interview-prep',
        title: 'Top OOP Interview Questions (SOLID, Composition, Patterns, Equality)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Explain all 5 SOLID letters with real code', 'Composition vs Inheritance traps', 'Choosing Strategy vs State vs Decorator vs Proxy', 'Avoiding Over-Engineering (YAGNI)'],
        shortSummary: 'Synthesize practical OOP architecture judgment: SOLID violations, pattern selection, and keeping code simple without premature over-abstraction.',
        whyImportant: 'Low-Level Design (`LLD`) interviews grade BOTH clean extensible OOP patterns AND pragmatic restraint against pointless boilerplate.',
        realWorldUse: 'Machine coding / LLD interviews (Parking Lot, Elevator, Splitwise) and Staff design reviews.',
        explanation: [
          'Core LLD Interview Checklist: (1) Identify clear **Entities**, **Value Objects**, and **Aggregates**; (2) Inject external gateways/repos via **DIP + Constructor DI**; (3) Apply **Strategy** for pricing/routing rules, **State** for entity lifecycles, and **Factory** at boundaries.',
          'Never invent 10 empty abstract classes upfront ("FizzBuzzEnterpriseEdition"!) — build clean concrete classes first and extract interfaces cleanly once real extension points exist.'
        ],
        howItWorks: 'Demonstrates clean LLD composition combining Value Objects, Strategy pricing, and Repository DIP.',
        syntax: '// Entities + Value Objects + Strategy + State + Repository Ports (Clean LLD!)',
        keyRules: ['Justify *every* pattern with the concrete flexibility or invariant it unlocks', 'Favor Composition over Inheritance & Tell-Don’t-Ask over Anemic getters', 'Use Value Objects (`Money`) cleanly instead of raw floats/primitives'],
        commonMistakes: ['Slapping Singleton + AbstractFactory + Visitor onto a 30-line script unnecessarily', 'Letting ParkingLot / VendingMachine switch-case enums leak into 5 files instead of Strategy/State'],
        terminology: [
          { term: 'Low-Level Design (LLD)', definition: 'Object-oriented module/class design specifying clean contracts, states, and patterns before coding.' },
          { term: 'Premature Abstraction', definition: 'Introducing complex factories/indirection before real multiple implementations or change axes exist.' }
        ],
        code: `function diagnoseOopSmell(symptom) {
  if (symptom === 'mutates_shared_money') return 'MAKE_VALUE_OBJECT_IMMUTABLE';
  if (symptom === 'giant_type_switch') return 'APPLY_POLYMORPHISM_STRATEGY';
  if (symptom === 'throws_not_supported') return 'SPLIT_INTERFACE_ISP_LSP';
  return 'CHECK_COHESION';
}
console.log(diagnoseOopSmell('giant_type_switch'), '|', diagnoseOopSmell('throws_not_supported'));`,
        expectedOutput: `APPLY_POLYMORPHISM_STRATEGY | SPLIT_INTERFACE_ISP_LSP`,
        lineByLine: [{ line: 'if (symptom === \'throws_not_supported\') return \'SPLIT_INTERFACE_ISP_LSP\';', explanation: 'Maps concrete OOP smells straight to the right SOLID refactor cleanly!' }],
        exercise: {
          title: 'Parking Lot Fee Strategy Selection (LLD)',
          question: 'Pass `WeekendFlat(20)` vs `HourlyRate(5)` pricing Strategy into `ParkingLot.calcFee(hours, strat)` for `hours = 3` -> `"20 15"`.',
          requirements: ['Keep `ParkingLot` completely decoupled from rate formulas (`OCP + Strategy`)'],
          starterCode: `const flat20 = { calc: () => 20 };\nconst hourly5 = { calc: (h) => h * 5 };\nfunction fee(hrs, strat) { /* delegate */ }\nconsole.log(fee(3, flat20), fee(3, hourly5));`,
          hint: 'Delegate directly `return strat.calc(hrs);`.',
          testCases: [{ input: '', expectedOutput: '20 15' }],
          solutionCode: `const flat20 = { calc: () => 20 };\nconst hourly5 = { calc: (h) => h * 5 };\nfunction fee(hrs, strat) { return strat.calc(hrs); }\nconsole.log(fee(3, flat20), fee(3, hourly5));`,
          solutionExplanation: 'New pricing tiers (EV discount, VIP pass) plug in cleanly with zero changes to `ParkingLot`.'
        },
        mcqs: [
          { q: 'In a **Parking Lot LLD interview**, why pass `PricingStrategy` into `TicketService` instead of coding `if (day === "SUN") ... else ...`?', opts: ['Shorter JSON', '**OCP + Strategy**: new seasonal/EV/VIP pricing rules plug in cleanly without editing tested `TicketService`!', 'Avoids classes', 'Faster math'], ans: 1, exp: 'Classic clean LLD separation.' },
          { q: 'Cleanest OOP response if an interviewer asks "How do I avoid 50 single-use classes when implementing simple **Strategy** in TypeScript/Python/Java 8+?"', opts: ['Never use Strategy', 'Use **first-class functions / lambdas** satisfying the single-method contract cleanly!', 'Use Inheritance', 'Global variables'], ans: 1, exp: 'Modern multi-paradigm OOP uses lambdas instead of verbose 1-method strategy boilerplate!' },
          { q: 'Symptom proving **YAGNI (`Over-Engineering`)** in an OOP codebase?', opts: ['Immutable Value Objects', 'Creating `IUserValidatorFactoryImpl` with 1 implementation and zero planned variants anywhere!', 'Constructor DI for DBs', 'Private `#fields`'], ans: 1, exp: 'Abstract only on genuine variation axes or I/O boundaries.' },
          { q: 'Best pattern ensuring a **Vending Machine** cannot `dispenseItem()` while in `IdleState` or `OutOfStockState` cleanly?', opts: ['Flyweight', '**State Pattern** encapsulating legal per-state behavior & transitions!', 'Builder', 'Singleton'], ans: 1, exp: 'Every state explicitly accepts or rejects specific triggers cleanly.' },
          { q: 'Why make **`ParkingSpot`** IDs and **`Money`** Value Objects clearly distinct in LLD?', opts: ['No reason', '`ParkingSpot #A12` tracks mutable occupancy continuity (**Entity**), whereas `Money($15)` represents an immutable value (**Value Object**)!', 'Both mutable', 'Both static'], ans: 1, exp: 'Sharp Entity vs Value Object modeling signals senior LLD rigor.' }
        ]
      },
      {
        id: 'oop-project-beginner-checkout',
        title: 'Project 1 (Beginner): SOLID E-Commerce Checkout + Decorator Pipeline',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Immutable Money Value Object', 'Strategy Discounts (OCP)', 'Logging/Cache Decorators', 'DIP Fake Gateway test'],
        shortSummary: 'Build a clean SOLID Checkout pipeline uniting immutable `Money`, Strategy discounts, and Decorator gateway wrappers.',
        whyImportant: 'Applies Value Objects, OCP Strategy, Decorator, and DIP Fake testing in one readable 30-line system.',
        realWorldUse: 'Modular payment services and extensible billing rule engines.',
        explanation: ['Computes discount totals with Strategy objects and charges via a DIP-injected decorated gateway.'],
        howItWorks: 'Injects `PctDiscount` Strategy and `TaxDecorator(FakeGateway)` into `CheckoutOrder` cleanly.',
        syntax: 'new Checkout(new FakePay(), new PctOff(0.1)).process(1000);',
        keyRules: ['Keep pricing formulas independent from payment transport (SRP)', 'Inject payment gateway via constructor (DIP)', 'Keep Value Objects immutable'],
        commonMistakes: ['Hardcoding Stripe SDK directly inside `Checkout`', 'Mutating original price numbers silently across strategies'],
        terminology: [
          { term: 'SOLID Checkout', definition: 'Decoupled domain checkout combining Strategy pricing, Value Objects, and injected Payment Ports.' },
          { term: 'Composable Wrapper', definition: 'Stacking logging/fee decorators cleanly over a shared payment interface.' }
        ],
        code: `class PctOff { constructor(p) { this.p = p; } apply(c) { return Math.round(c * (1 - this.p)); } }
class FeeDecorator {
  #inner; constructor(inner) { this.#inner = inner; }
  charge(cents) { return this.#inner.charge(cents + 50); } // +50c platform fee
}
const gateway = new FeeDecorator({ charge: (c) => 'PAID:' + c });
const discounted = new PctOff(0.2).apply(1000);
console.log(gateway.charge(discounted));`,
        expectedOutput: `PAID:850`,
        lineByLine: [{ line: 'const discounted = new PctOff(0.2).apply(1000); console.log(gateway.charge(discounted));', explanation: 'Applies 20% Strategy (`1000 -> 800`), then FeeDecorator adds `50c` cleanly (`PAID:850`)!' }],
        exercise: {
          title: 'Compose Multi-Discount Order Pipeline',
          question: 'Wrap an injected `FakeRepo` saving `{ id: 1, total: 850 }` and verify `repo.get(1).total === 850` -> `"SAVED:850"`.',
          requirements: ['Inject Repository port via constructor (`DIP`) cleanly'],
          starterCode: `class OrderApp { #r; constructor(r){this.#r=r;} save(o){this.#r.put(o);} }\nconst fake = { d: new Map(), put(o){this.d.set(o.id,o);}, get(id){return this.d.get(id);} };\n// instantiate OrderApp, save {id:1, total:850}, log "SAVED:" + total`,
          hint: 'Call `new OrderApp(fake).save({ id: 1, total: 850 })`, then read `fake.get(1).total`.',
          testCases: [{ input: '', expectedOutput: 'SAVED:850' }],
          solutionCode: `class OrderApp { #r; constructor(r){this.#r=r;} save(o){this.#r.put(o);} }\nconst fake = { d: new Map(), put(o){this.d.set(o.id,o);}, get(id){return this.d.get(id);} };\nnew OrderApp(fake).save({ id: 1, total: 850 });\nconsole.log('SAVED:' + fake.get(1).total);`,
          solutionExplanation: 'Verifies end-to-end persistence invariant instantaneously in-memory without touching SQL!'
        },
        mcqs: [
          { q: 'SOLID principle satisfied by swapping `new PctOff(0.2)` cleanly for `new BuyOneGetOne()` without editing `OrderApp`?', opts: ['ISP', '**OCP (`Open/Closed Principle`)**', 'LSP violation', 'Singleton'], ans: 1, exp: 'Behavior extends cleanly through injected Strategy objects.' },
          { q: 'Why wrap `+50c` fee using **`FeeDecorator`** over `inner.charge()` rather than creating `FakePayWithFee extends FakePay`?', opts: ['Less syntax only', 'Decorator stacks cleanly over ANY gateway (`Fake`, `Stripe`, `PayPal`) without duplicating `WithFee` subclasses per provider!', 'Avoids numbers', 'Runs faster'], ans: 1, exp: 'Composability prevents `M x N` subclass multiplication.' },
          { q: 'Which testing double was `fake` in the exercise above (`Map`-backed real storage)?', opts: ['Dummy', 'Strict Mock', '**Fake** (lightweight working implementation ideal for resilient unit tests!)', 'Spy'], ans: 2, exp: 'Fakes test real state transitions cleanly.' },
          { q: 'Why pass `cents` integer (`850`) cleanly instead of floating-point `8.50`?', opts: ['Smaller string', 'Eliminates IEEE-754 float penny inaccuracies (`0.1 + 0.2 = 0.30000000000000004`) cleanly!', 'Needed by CSS', 'JSON forbids dots'], ans: 1, exp: 'Exact minor-unit integers match `Money` Value Objects cleanly.' },
          { q: 'What happens if `OrderApp` hardcoded `new PostgresRepo()` inside its constructor instead of receiving `repo`?', opts: ['No problem', 'Breaks **DIP** — unit tests CANNOT run without provisioning an entire Postgres DB!', 'Faster compilation', 'Improves SRP'], ans: 1, exp: 'Constructor DI unlocks fast decoupled testing.' }
        ]
      },
      {
        id: 'oop-project-capstone-engine',
        title: 'Project 2 (Capstone): Domain-Driven Workflow Engine (Aggregate + State + Command Undo + Observer)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['Aggregate Root invariant guard', 'Finite State transition check', 'Reversible Command Undo stack', 'Subscriber cleanup Observer notifications'],
        shortSummary: 'Synthesize OOP architecture cleanly in a single cohesive **Aggregate + State Machine + Reversible Command + Observer** workflow engine.',
        whyImportant: 'Demonstrates full production LLD mastery uniting encapsulation, behavioral patterns, and leak-free notifications.',
        realWorldUse: 'Order/Ticket workflow engines, collaborative document commands, and state-driven microservice aggregates.',
        explanation: ['Protects Aggregate credit cap invariants, enforces valid lifecycle state transitions, supports Command Undo, and notifies subscribed observers cleanly with leak-safe unsubscription.'],
        howItWorks: 'Combines encapsulated private state `#items/#state`, reversible Command closures, and `EventBus` subscriber teardown.',
        syntax: '// Aggregate + State Machine + Command Undo + Leak-Free Observer',
        keyRules: ['Protect invariants inside Aggregate Root methods', 'Guard state transitions via explicit transition rules', 'Return `unsubscribe()` handles preventing Lapsed Listener leaks'],
        commonMistakes: ['Allowing direct field mutation bypassing Aggregate/State guards', 'Omitting observer cleanup after scoped usage'],
        terminology: [
          { term: 'Bounded Context Engine', definition: 'Cohesive OOP domain model isolating invariant guards, valid lifecycle transitions, and emitted domain events.' },
          { term: 'Reversible Aggregate Action', definition: 'Command encapsulating both state mutation and its exact inverse rollback.' }
        ],
        code: `function runWorkflowEngine() {
  const subs = new Set(), log = [];
  const onEvt = (fn) => { subs.add(fn); return () => subs.delete(fn); };
  const emit = (m) => subs.forEach((f) => f(m));
  const off = onEvt((m) => log.push(m));
  let state = 'DRAFT', total = 0; const undoSt = [];
  const addItem = (p) => { total += p; undoSt.push(p); };
  const undoItem = () => { if (undoSt.length) total -= undoSt.pop(); };
  addItem(50); addItem(30); undoItem();
  if (state === 'DRAFT' && total > 0) { state = 'SUBMITTED'; emit(state + ':' + total); }
  off(); emit('AFTER_OFF');
  console.log(log.join(',') + '|SubsLeft:' + subs.size);
}
runWorkflowEngine();`,
        expectedOutput: `SUBMITTED:50|SubsLeft:0`,
        lineByLine: [{ line: 'off(); emit(\'AFTER_OFF\');', explanation: 'Adds `50+30`, undoes `30` back to `50`, transitions `DRAFT->SUBMITTED`, emits event, and unsubscribes cleanly (`SubsLeft:0`)!' }],
        exercise: {
          title: 'Full Aggregate + State + Builder Validation Check',
          question: 'Build an immutable `{ id, items, total }` summary via Builder verifying non-empty `items` and `total <= 500`, logging `"OK:2:350"`.',
          requirements: ['Validate invariants inside `.build()` cleanly'],
          starterCode: `class OrderBuilder {\n  // fluent add(price), validate cap <= 500 & items > 0 inside build()\n}\nconsole.log(new OrderBuilder().add(200).add(150).build());`,
          hint: 'Return `"OK:" + items.length + ":" + sum` if `items.length > 0 && sum <= 500`.',
          testCases: [{ input: '', expectedOutput: 'OK:2:350' }],
          solutionCode: `class OrderBuilder {\n  #xs = [];\n  add(p) { this.#xs.push(p); return this; }\n  build() {\n    const sum = this.#xs.reduce((a, b) => a + b, 0);\n    if (!this.#xs.length || sum > 500) throw new Error('Invalid');\n    return 'OK:' + this.#xs.length + ':' + sum;\n  }\n}\nconsole.log(new OrderBuilder().add(200).add(150).build());`,
          solutionExplanation: 'Enforces Aggregate invariants atomically at construction time via Builder.'
        },
        mcqs: [
          { q: 'Why did `off(); emit("AFTER_OFF")` cleanly leave `SubsLeft: 0` without recording `AFTER_OFF`?', opts: ['Set cleared automatically', 'Invoking the returned **unsubscribe handle** deleted the listener from `#subs`, preventing a **Lapsed Listener memory leak**!', 'Strings ignored', 'Throws on emit'], ans: 1, exp: 'Every subscription lifecycle MUST have explicit teardown.' },
          { q: 'Which invariant prevented transitioning to `SUBMITTED` if `total === 0` after `undoItem()`?', opts: ['No guard', 'Aggregate State guard (`state === "DRAFT" && total > 0`) enforced domain business validity BEFORE emitting events!', 'Flyweight cache', 'Adapter'], ans: 1, exp: 'Emit domain events ONLY after invariants succeed!' },
          { q: 'Why store `p` inside `undoSt` (`total -= undoSt.pop()`) instead of cloning the entire `WorkflowEngine` on every `addItem`?', opts: ['Smaller JS syntax', 'Minimal **Command inverse deltas** scale to thousands of undoable steps in `O(1)` memory per action!', 'Avoids numbers', 'Needed by GC'], ans: 1, exp: 'Standard Command Pattern efficiency rule.' },
          { q: 'Cleanest test strategy verifying `runWorkflowEngine()` behavior across 20 edge cases in CI?', opts: ['Mock every internal Set call', 'Assert final observable outputs/emitted domain events cleanly using an **In-Memory Fake** subscriber!', 'Run manual browser UI only', 'Ignore undo'], ans: 1, exp: 'Behavior verification survives internal refactorings gracefully.' },
          { q: 'How do **Encapsulation**, **State**, **Command**, and **Observer** combine cleanly in senior OOP systems?', opts: ['All merge into 1 global class', 'Each pattern handles one focused responsibility (**Aggregate guards state**, **State checks transitions**, **Command handles undo/queue**, **Observer decouples downstream side-effects**)!', 'Inheritance 6 levels deep', 'Global static variables'], ans: 1, exp: 'Composable clean architecture without God Objects!' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'oop-proj-1',
    title: 'SOLID Checkout Engine (Strategy Discounts + Fake DIP Repo)',
    difficulty: 'Intermediate',
    overview: 'Model immutable Money calculations, OCP discount Strategy rules, and DIP Fake repository testing.',
    objectives: ['Decouple discount policies via Strategy interface', 'Inject storage port via constructor DIP'],
    requiredConcepts: ['SOLID (SRP, OCP, DIP)', 'Strategy Pattern', 'Immutable Value Objects'],
    steps: ['Define Strategy pricing policy', 'Inject Fake Repository port', 'Compute and verify total cleanly'],
    sourceCode: `class PctOff { constructor(p) { this.p = p; } apply(c) { return Math.round(c * (1 - this.p)); } }\nclass Checkout { #g; constructor(g) { this.#g = g; } run(c, s) { return this.#g.charge(s.apply(c)); } }\nconsole.log(new Checkout({ charge: (c) => 'PAID:' + c }).run(1000, new PctOff(0.2)));`,
    expectedResult: 'PAID:800',
    explanation: 'New discount policies plug into Checkout without touching core transaction paths.',
    extensions: ['Stack FeeDecorator cleanly around gateway', 'Enforce `#cents` invariance inside Money Value Object'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'oop-proj-adapter-composite',
    title: 'File Tree Composite & Legacy Payment Adapter',
    difficulty: 'Beginner',
    overview: 'Aggregate nested folder trees uniformly via Composite and bridge legacy dollar SDKs via Adapter.',
    objectives: ['Evaluate leaf and folder nodes through 1 uniform `.size()` method', 'Translate integer cents cleanly to legacy API'],
    requiredConcepts: ['Composite Pattern', 'Anti-Corruption Adapter', 'Polymorphism'],
    steps: ['Create File and Folder composite nodes', 'Compute recursive folder size cleanly', 'Wrap legacy dollar payment SDK'],
    sourceCode: `class FileN { constructor(k){this.k=k;} size(){return this.k;} }\nclass DirN { constructor(xs){this.xs=xs;} size(){return this.xs.reduce((s,x)=>s+x.size(),0);} }\nconst total = new DirN([new FileN(12), new DirN([new FileN(8), new FileN(5)])]).size();\nconsole.log('TotalKB:' + total);`,
    expectedResult: 'TotalKB:25',
    explanation: 'Composite trees eliminate manual recursion type switches across nesting depths.',
    extensions: ['Add Flyweight pool sharing file-icon metadata', 'Verify defensive copies on child lists'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'oop-proj-workflow-aggregate',
    title: 'Domain Aggregate Workflow (State + Command Undo + Observer)',
    difficulty: 'Advanced',
    overview: 'Unite Aggregate invariant checks, finite lifecycle transitions, reversible Command undo, and leak-free Observer teardown.',
    objectives: ['Enforce invariant guards inside Aggregate Root', 'Support Command undo and explicit listener cleanup'],
    requiredConcepts: ['Aggregate Root', 'State Pattern', 'Command Undo', 'Observer Cleanup'],
    steps: ['Push/undo item deltas', 'Transition state cleanly on valid total > 0', 'Emit event and detach subscriber cleanly'],
    sourceCode: `const subs = new Set(), out = [];\nconst on = (f) => { subs.add(f); return () => subs.delete(f); };\nconst off = on((m) => out.push(m));\nlet v = 50 + 30; v -= 30;\nsubEmit(); function subEmit() { subs.forEach((f) => f('OK:' + v)); }\noff(); subEmit();\nconsole.log(out.join(','), 'Left:', subs.size);`,
    expectedResult: 'OK:50 Left: 0',
    explanation: 'Prevents invalid state transitions and Lapsed Listener memory leaks simultaneously.',
    extensions: ['Add Redo stack invalidating on post-undo edits', 'Wrap domain creation in `OrderBuilder`'],
    languageLabel: 'JavaScript'
  }
];

export const batch6OopCourse = {
  modules,
  projects
};
