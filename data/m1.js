(function (T) {
  T.modules.push({
    id: 'm1',
    code: 'M1',
    title: 'Software Development',
    desc: 'Process models, Agile, requirements, design, OOP, UML, patterns, data structures and algorithms, testing, and quality and maintenance of software.',
    topics: [
      'Software Engineering & SDLC Models',
      'Agile, Scrum & XP',
      'Requirements Engineering',
      'Software Design Principles',
      'Object-Oriented Programming',
      'UML Modeling',
      'Design Patterns',
      'Data Structures & Algorithms',
      'Software Testing',
      'Software Quality, Maintenance & Configuration Management'
    ],
    notes: [
      { topic: 'Software Engineering & SDLC Models',
        summary: 'Software engineering applies a systematic, disciplined and measurable approach to developing and maintaining software. A software development life cycle (SDLC) model fixes the order of activities, and TOPCIT asks you to match each model to the project situation it fits.',
        points: [
          '**Software crisis** (late 1960s): projects ran late, over budget, were unreliable and hard to maintain; the 1968 NATO conference popularized the term **software engineering** as the response.',
          '**Waterfall**: sequential phases (requirements, design, implementation, testing, deployment, maintenance), each signed off before the next. Suits stable, well-understood requirements, familiar technology and document-heavy contracts; changes and defects found late are costly.',
          '**V-model**: a waterfall variant that pairs each development phase with a test level: requirements analysis with acceptance testing, system design with system testing, architecture design with integration testing, module design with unit testing.',
          '**Prototyping**: build a quick working model to clarify unclear requirements (especially the user interface) through user feedback; the prototype is thrown away or evolved.',
          '**Spiral** (Boehm): risk-driven. Each loop sets objectives, **analyzes and resolves risks** (often with prototypes), develops and tests, then plans the next loop. Suits large, high-risk projects.',
          '**Incremental**: the system is delivered in builds; each build adds usable functionality on top of the previous one, core features first.',
          '**Iterative**: the whole system is refined over repeated cycles, improving it on each pass. Agile methods combine iterative and incremental delivery.',
          '**RAD** (Rapid Application Development): very short time-boxed cycles (about 60-90 days) using reusable components, CASE tools and heavy user involvement; needs a well-scoped, modular system.'
        ],
        terms: [
          ['SDLC', 'Software Development Life Cycle: the phases a product passes through from idea to retirement.'],
          ['Software crisis', 'The 1960s-70s problem of software that was late, over budget, unreliable and hard to maintain.'],
          ['Risk analysis', 'The Spiral activity that identifies and reduces the biggest project risks in every cycle.'],
          ['Verification', 'Checking a phase output against its specification: are we building the product right?'],
          ['Validation', 'Checking the product against user needs: are we building the right product?']
        ],
        tip: 'Read the scenario for clues: stable requirements = Waterfall or V-model; unclear requirements = Prototyping or Agile; high risk and big budget = Spiral; early partial delivery = Incremental; tight deadline with reusable parts = RAD.' },

      { topic: 'Agile, Scrum & XP',
        summary: 'Agile methods deliver working software in short iterations and welcome changing requirements. Scrum is a lightweight framework of 3 accountabilities, 5 events and 3 artifacts; XP adds engineering practices; Kanban manages a continuous flow of work.',
        points: [
          'Agile Manifesto values (the left item is valued more): **individuals and interactions** over processes and tools; **working software** over comprehensive documentation; **customer collaboration** over contract negotiation; **responding to change** over following a plan.',
          'Scrum accountabilities: **Product Owner** (maximizes product value, orders the Product Backlog, owns the Product Goal), **Scrum Master** (coaches Scrum, removes impediments), **Developers** (plan the Sprint Backlog and build a Done Increment). Scrum has no project manager role.',
          'Scrum events: the **Sprint** (one month or less) contains **Sprint Planning, Daily Scrum (15 minutes), Sprint Review, Sprint Retrospective**, in that order.',
          'Sprint Review inspects the Increment with stakeholders; the Sprint Retrospective inspects the team process and plans improvements and is the last event of the Sprint.',
          'Artifacts and their commitments (Scrum Guide 2020): **Product Backlog = Product Goal**, **Sprint Backlog = Sprint Goal**, **Increment = Definition of Done**.',
          'XP practices: **pair programming** (a driver types, a navigator reviews, one workstation), **test-driven development**, continuous integration, refactoring, small releases, simple design, collective code ownership, coding standards, sustainable pace, on-site customer.',
          '**Kanban**: visualize the workflow on a board, **limit work in progress (WIP)**, pull new work only when capacity frees up, and manage flow; it has no fixed sprints and no prescribed roles.'
        ],
        terms: [
          ['Sprint', 'A time-box of one month or less in which a usable, Done Increment is created.'],
          ['User story', 'A short requirement from the user view: As a [role], I want [goal] so that [benefit].'],
          ['Definition of Done', 'The shared quality checklist an Increment must meet to be releasable.'],
          ['Velocity', 'The amount of work (for example story points) a team completes per Sprint.'],
          ['WIP limit', 'The maximum number of items allowed in a Kanban column at one time.']
        ],
        tip: 'Watch for reversed Manifesto pairs and for a "Project Manager" offered as a Scrum role; both are classic traps.' },

      { topic: 'Requirements Engineering',
        summary: 'Requirements engineering discovers, documents, validates and manages what the system must do and how well it must do it. Errors caught at this stage are the cheapest to fix.',
        points: [
          'Process: **elicitation, analysis, specification, validation**, with **requirements management** (change control and traceability) running throughout.',
          '**Functional** requirements state what the system does: features, functions and business rules (for example, enroll a student in a section).',
          '**Non-functional** requirements state qualities and constraints: performance (response time), reliability and availability, security, usability, portability, maintainability.',
          'Elicitation techniques: interviews, questionnaires, observation (ethnography), workshops such as **JAD**, brainstorming, prototyping, document analysis, scenarios and use cases.',
          '**SRS** (Software Requirements Specification, IEEE 830, now ISO/IEC/IEEE 29148) qualities: correct, unambiguous, complete, consistent, ranked, **verifiable**, modifiable, traceable. Words like "user-friendly" or "fast" cannot be tested, so they are not verifiable.',
          '**Validation** asks "Are we building the right product?" (requirement reviews, prototyping, test-case generation); verification asks "Are we building the product right?"',
          '**Requirements traceability matrix (RTM)**: links each requirement back to its source and forward to design, code and test cases, so you can check coverage and analyze the impact of a change.',
          '**Use case specification** sections: name, actors, **precondition** (must be true before it starts), main success scenario, alternative and exception flows, **postcondition** (true after it ends).'
        ],
        terms: [
          ['SRS', 'Software Requirements Specification: the document that states all requirements of the system.'],
          ['RTM', 'Requirements Traceability Matrix: a table linking requirements to design, code and tests.'],
          ['JAD', 'Joint Application Development: facilitated workshops where users and developers define requirements together.'],
          ['Elicitation', 'Gathering requirements from stakeholders and other sources.'],
          ['Precondition', 'A condition that must hold before a use case can start.']
        ],
        tip: 'If a requirement contains a measurable quality (seconds, percent, number of users, encryption) it is almost always non-functional; if it describes an action the user or system performs, it is functional.' },

      { topic: 'Software Design Principles',
        summary: 'Software design turns requirements into a structure of modules and interfaces. Good design has high cohesion inside each module, low coupling between modules, and hides the decisions that are likely to change.',
        points: [
          '**Architecture (high-level) design** defines the major subsystems, their responsibilities and interfaces; **detailed (low-level) design** defines the inside of each module: algorithms, data structures and class details.',
          '**Abstraction** shows the essential features and hides detail; **modularity** splits a system into separately built and tested modules; **stepwise refinement** decomposes a problem top-down.',
          '**Information hiding** (Parnas): hide the design decisions likely to change, such as data structures and algorithms, behind a stable interface.',
          '**Cohesion** from best to worst: **functional, sequential, communicational, procedural, temporal, logical, coincidental**. Temporal = parts grouped because they run at the same time (for example at startup); logical = parts of the same category, one chosen by a flag; coincidental = no meaningful relation.',
          '**Coupling** from loosest to tightest: **data, stamp, control, external, common, content**. Stamp = passes a whole record but uses only part; control = passes a flag that steers what the other module does; common = shares global data; content = one module touches the internals of another.',
          'The design goal is **high cohesion and low coupling**.',
          '**SOLID**: Single Responsibility (one reason to change), Open/Closed (open for extension, closed for modification), Liskov Substitution (a subtype can replace its base type), Interface Segregation (small client-specific interfaces), Dependency Inversion (depend on abstractions, not on concrete classes).'
        ],
        terms: [
          ['Cohesion', 'How strongly the elements inside one module belong together.'],
          ['Coupling', 'How strongly one module depends on another.'],
          ['Information hiding', 'Concealing a module\'s internal decisions behind its interface.'],
          ['Separation of concerns', 'Dividing a program so that each part addresses one concern.'],
          ['Dependency injection', 'Passing a dependency (usually through an interface) into a class instead of creating it inside.']
        ],
        tip: 'Memorize both rankings as chains: cohesion "Functional, Sequential, Communicational, Procedural, Temporal, Logical, Coincidental" and coupling "Data, Stamp, Control, External, Common, Content". Exam items usually ask you to classify one example.' },

      { topic: 'Object-Oriented Programming',
        summary: 'Object-oriented programming models software as objects that combine state (fields) and behavior (methods). TOPCIT tests the four pillars and how Java and Python express them in code.',
        points: [
          'A **class** is a blueprint; an **object** is an instance created from it (`new Dog()` in Java, `Dog()` in Python).',
          '**Encapsulation**: bundle data with the methods that use it and restrict direct access (`private` fields with public getters and setters that validate input).',
          '**Inheritance**: a subclass reuses and extends a superclass (`class Dog extends Animal` in Java, `class Dog(Animal):` in Python). A Java class extends only one class but can `implements` many interfaces.',
          'In a Java constructor `super(...)` calls the superclass constructor and must be the first statement (Java 25 relaxed this slightly: statements that do not use `this` may come before it); Python uses `super().__init__(...)`. Python instance methods take `self` as the first parameter.',
          '**Polymorphism**: one interface, many forms. **Overloading** = same method name, different parameter lists in one class, resolved at compile time. **Overriding** = a subclass redefines an inherited method with the same signature, resolved at run time (dynamic binding).',
          '**Abstraction**: expose what an object does, not how; achieved with abstract classes and interfaces.',
          '**Abstract class**: cannot be instantiated; may have constructors, instance fields, concrete and abstract methods; it may even have no abstract method at all. **Interface**: a contract; fields are implicitly `public static final`; since Java 8 it can have `default` and `static` methods.'
        ],
        terms: [
          ['Class', 'A template that defines the fields and methods of its objects.'],
          ['Object', 'A run-time instance of a class with its own state.'],
          ['Dynamic binding', 'Choosing the overriding method at run time from the actual object type.'],
          ['Constructor', 'A special method that initializes a new object.'],
          ['Interface', 'A type that declares methods a class promises to implement.']
        ],
        tip: 'For output questions remember dynamic binding: with `Animal a = new Dog();`, calling `a.sound()` runs Dog\'s overriding method, because the object type, not the variable type, decides.' },

      { topic: 'UML Modeling',
        summary: 'UML (Unified Modeling Language) is the standard visual language for specifying and documenting software. UML 2.5 has 14 diagram types split into structural (static) and behavioral (dynamic) groups.',
        points: [
          '**Structural** diagrams: class, object, component, deployment, package, composite structure, profile.',
          '**Behavioral** diagrams: use case, activity, state machine, plus the interaction diagrams (sequence, communication, timing, interaction overview).',
          'Class relationships: **association** (solid line); **aggregation** (hollow diamond at the whole, parts can exist alone); **composition** (filled diamond at the whole, parts are destroyed with the whole); **generalization** (solid line with hollow triangle at the parent, "is-a"); **realization** (dashed line with hollow triangle at the interface); **dependency** (dashed open arrow, a temporary "uses", such as a method parameter).',
          '**Multiplicity** at an association end: `1` exactly one, `0..1` zero or one, `*` or `0..*` zero or more, `1..*` one or more.',
          'Use case relationships: **«include»** = the base use case always performs the included one (arrow from base to included); **«extend»** = optional or conditional behavior (arrow from the extending use case to the base).',
          '**Sequence diagram**: participants across the top, a dashed **lifeline** below each, activation bars, and messages ordered by time from top to bottom.',
          '**Activity diagram**: start node (filled circle), actions, **decision diamonds** whose outgoing flows carry guard conditions such as `[yes]` and `[no]`, fork and join bars, swimlanes, end node.',
          '**State machine diagram**: the states of one object and the transitions between them triggered by events.'
        ],
        terms: [
          ['Lifeline', 'The dashed vertical line showing a participant\'s existence over time in a sequence diagram.'],
          ['Guard condition', 'A boolean condition in square brackets that must be true for a flow or transition to be taken.'],
          ['Multiplicity', 'How many instances of one class can be linked to one instance of another.'],
          ['Stereotype', 'A label in guillemets that gives an element a special meaning, such as «interface» or «include».'],
          ['Actor', 'A role outside the system (person or system) that interacts with a use case.']
        ],
        tip: 'Composition vs aggregation: ask "if the whole is deleted, do the parts die with it?" Yes means composition (filled diamond); no means aggregation (hollow diamond).' },

      { topic: 'Design Patterns',
        summary: 'Design patterns are proven, reusable solutions to recurring design problems. The Gang of Four (GoF) catalog has 23 patterns in three categories, and MVC is a widely used architectural pattern.',
        points: [
          '**Creational** (how objects are created): Singleton, Factory Method, Abstract Factory, Builder, Prototype.',
          '**Structural** (how classes and objects are composed): Adapter, Bridge, Composite, Decorator, Facade, Flyweight, Proxy.',
          '**Behavioral** (how objects interact and share responsibility): Observer, Strategy, Command, Template Method, Iterator, State, Chain of Responsibility, Mediator, Memento, Visitor, Interpreter.',
          '**Singleton**: exactly one instance with global access, built from a `private` constructor, a `private static` instance field and a `public static getInstance()` method. **Factory Method**: subclasses decide which class to instantiate. **Abstract Factory**: creates families of related objects. **Builder**: constructs a complex object step by step.',
          '**Adapter**: converts one interface into the interface a client expects (wrapping a legacy API). **Decorator**: adds responsibilities dynamically by wrapping an object (Java I/O streams). **Facade**: one simple interface to a complex subsystem. **Proxy**: a stand-in that controls access (lazy loading, security, remote access).',
          '**Observer**: one-to-many; when the subject changes state, all registered observers are notified. **Strategy**: a family of interchangeable algorithms selected at run time through composition. **Command**: wraps a request as an object (undo, queues, logging). **Template Method**: a base class fixes the algorithm skeleton and subclasses override some steps.',
          '**MVC**: the **Model** holds data and business logic, the **View** displays it, the **Controller** receives user input and turns it into actions on the model.'
        ],
        terms: [
          ['GoF', 'Gang of Four: Gamma, Helm, Johnson and Vlissides, authors of the 1994 design patterns catalog.'],
          ['Creational pattern', 'A pattern about flexible object creation.'],
          ['Structural pattern', 'A pattern about composing classes and objects into larger structures.'],
          ['Behavioral pattern', 'A pattern about communication and responsibility between objects.'],
          ['MVC', 'Model-View-Controller: separates data, presentation and input handling.']
        ],
        tip: 'Strategy vs Template Method: Strategy swaps a whole algorithm object through composition; Template Method keeps the skeleton in a base class and lets subclasses override steps through inheritance.' },

      { topic: 'Data Structures & Algorithms',
        summary: 'Data structures organize data so that the operations a program needs are efficient, and algorithms are compared with Big-O notation for how their time or space grows with input size n.',
        points: [
          '**Array**: O(1) access by index, O(n) insert or delete in the middle. **Linked list**: O(n) access by position, O(1) insert or delete once the node is known.',
          '**Stack** = LIFO (push and pop; in Python use list `append` and `pop`): undo, call stack, DFS, expression evaluation. **Queue** = FIFO (enqueue and dequeue): BFS, scheduling, buffers.',
          'Tree traversals: **preorder** root-left-right, **inorder** left-root-right (sorted order in a BST), **postorder** left-right-root, **level order** uses a queue.',
          '**BST**: keys in the left subtree < node < keys in the right subtree; search and insert are O(log n) when balanced, O(n) when skewed. **Heap**: a complete binary tree where each parent is <= (min-heap) or >= (max-heap) its children; used for priority queues and heap sort.',
          'Graphs: **BFS** visits level by level using a **queue** (shortest path in an unweighted graph); **DFS** goes deep first using a **stack** or recursion.',
          '**Hashing**: a hash function maps a key to a slot for O(1) average lookup; collisions are resolved by chaining or open addressing, where **linear probing** tries the next slot (wrapping around).',
          '**Binary search** needs a sorted array: `mid = (low + high) / 2`, then `low = mid + 1` or `high = mid - 1`; O(log n). Linear search is O(n).',
          'Sorting: bubble, selection and insertion sort are O(n²); **merge sort** is O(n log n) in every case and stable; **quicksort** is O(n log n) on average but **O(n²) in the worst case**; heap sort is O(n log n) and not stable.',
          'Recursion needs a **base case** that stops the calls (for example `if n <= 1: return 1` in factorial) and a recursive step that moves toward it, such as `factorial(n - 1)`.'
        ],
        terms: [
          ['Big-O', 'An upper bound on how running time or memory grows as input size grows.'],
          ['LIFO', 'Last In, First Out: the stack discipline.'],
          ['FIFO', 'First In, First Out: the queue discipline.'],
          ['Collision', 'Two keys hashing to the same slot.'],
          ['Stable sort', 'A sort that keeps equal keys in their original relative order.']
        ],
        tip: 'For traversal questions, first draw the tree from the insertion order, then trace slowly: write a node before its children (pre), between them (in) or after them (post).' },

      { topic: 'Software Testing',
        summary: 'Testing executes software to find defects and to build confidence that it meets its requirements. TOPCIT expects you to know the test levels, black-box and white-box design techniques, and to compute values such as cyclomatic complexity.',
        points: [
          'Levels: **unit** (one module, usually by developers), **integration** (interfaces between modules), **system** (the whole system against the SRS, including non-functional tests), **acceptance** (users or customer confirm it meets their needs).',
          'Integration: **top-down** uses **stubs** to stand in for lower modules not yet built; **bottom-up** uses **drivers** to call the modules under test; big-bang integrates everything at once.',
          '**Black-box** (specification-based) techniques: equivalence partitioning, boundary value analysis, decision table, state transition, use case testing.',
          '**Equivalence partitioning**: split inputs into classes expected to behave the same and test one value from each; a valid range 18-60 gives 3 partitions (below, inside, above).',
          '**Boundary value analysis**: test at and next to each edge; for a valid range 1-100 test 0, 1, 2 and 99, 100, 101 (or the 2-value form 0, 1, 100, 101).',
          '**White-box** (structure-based) techniques: statement, branch (decision) and condition coverage, and basis path testing. 100% branch coverage implies 100% statement coverage, but not the reverse.',
          '**Cyclomatic complexity** V(G) = E - N + 2 = number of decision points (if, while, for, each case) + 1 = number of regions of the flow graph; it gives the number of independent paths to test.',
          '**Regression testing** re-runs existing tests after a change to make sure nothing that worked is now broken. **Alpha** testing is done by users at the developer site; **beta** testing by real users in their own environment before general release.',
          '**TDD**: write a failing test (red), write just enough code to pass (green), then refactor. In JUnit 5 mark a test method with `@Test` and check results with `assertEquals(expected, actual)`.'
        ],
        terms: [
          ['Stub', 'A dummy called module that replaces an unfinished lower-level module.'],
          ['Driver', 'A dummy calling module that invokes the module under test.'],
          ['Test coverage', 'The percentage of statements, branches or conditions exercised by tests.'],
          ['Regression testing', 'Re-testing after a change to catch newly introduced defects.'],
          ['Test oracle', 'The source of the expected result used to decide if a test passed.']
        ],
        tip: 'For cyclomatic complexity, count every if, while, for and case decision, then add 1. An if-else is one decision, not two.' },

      { topic: 'Software Quality, Maintenance & Configuration Management',
        summary: 'Software quality covers both the product (ISO/IEC 25010) and the process (CMMI, reviews). After release, maintenance and configuration management keep the software correct, current and under control.',
        points: [
          'ISO/IEC 25010:2011 product quality has 8 characteristics: **functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability, portability**. (The 2023 revision has 9: it adds safety and renames usability to interaction capability and portability to flexibility.)',
          'Sub-characteristic examples: reliability = maturity, availability, fault tolerance, recoverability; maintainability = modularity, reusability, analysability, modifiability, testability; portability = adaptability, installability, replaceability.',
          '**CMMI** maturity levels: 1 **Initial** (ad hoc), 2 **Managed** (project-level planning and tracking), 3 **Defined** (organization-wide standard processes), 4 **Quantitatively Managed** (statistical control), 5 **Optimizing** (continuous improvement).',
          'Reviews from least to most formal: informal review, **walkthrough** (led by the author), technical review, **inspection** (most formal: trained moderator, defined roles, checklists, entry and exit criteria, defect metrics).',
          'Maintenance types (ISO/IEC 14764): **corrective** fixes reported faults; **adaptive** adjusts to a changed environment (OS, platform, database); **perfective** adds features or improves performance, usability or maintainability (refactoring); **preventive** detects and corrects latent faults before they become failures.',
          '**Refactoring** improves the internal structure of code without changing its external behavior.',
          '**Configuration management** activities: identification, change control, status accounting and audit. A **baseline** is a formally reviewed and agreed version that can change only through formal change control.',
          'Git basics: `git clone`, `git checkout -b feature-x` (or `git switch -c feature-x`), `git add`, `git commit -m "msg"`, `git push`, `git pull`, `git merge`.',
          '**Continuous Integration** merges work into the mainline often, each change verified by an automated build and tests. **Continuous Delivery** keeps every build releasable, but the production release is a manual decision; **Continuous Deployment** releases every passing change to production automatically.'
        ],
        terms: [
          ['Baseline', 'A formally approved version of a configuration item that changes only through change control.'],
          ['CMMI', 'Capability Maturity Model Integration: a 5-level model of process maturity.'],
          ['Refactoring', 'Restructuring code without changing its external behavior.'],
          ['Inspection', 'The most formal peer review, led by a trained moderator.'],
          ['CI/CD', 'Continuous Integration with Continuous Delivery or Deployment: an automated build-test-release pipeline.']
        ],
        tip: 'Maintenance trap: new OS or platform = adaptive; new feature or speed-up = perfective; fixing a fault users reported = corrective; fixing a latent fault before it fails = preventive.' }
    ]
  });

  T.questions.push(
    // ---------- Software Engineering & SDLC Models ----------
    { id: 'm1-001', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'easy', type: 'mcq',
      prompt: 'The client cannot clearly describe the screens they want. The team quickly builds a rough working model, collects user feedback and refines it until the requirements are clear. Which process model is this?',
      choices: ['Waterfall model', 'Prototyping model', 'V-model', 'Big-bang model'],
      answer: 1,
      explanation: 'Prototyping builds a quick model to clarify unclear requirements through user feedback. Waterfall and V-model assume requirements are known up front.' },

    { id: 'm1-002', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'medium', type: 'multi',
      prompt: 'Which situations favor using the **Waterfall** model? Select all that apply.',
      choices: [
        'Requirements are well understood and unlikely to change',
        'The technology and domain are familiar to the team',
        'Users must try a working version early to discover what they want',
        'Major technical risks must be explored before committing',
        'Each phase must produce signed-off documents, as in a regulated contract'
      ],
      answer: [0, 1, 4],
      explanation: 'Waterfall fits stable requirements, familiar technology and document-driven sign-offs. Early user trials point to Prototyping or Agile, and high risk points to Spiral.' },

    { id: 'm1-003', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'medium', type: 'mcq',
      prompt: 'Which feature most clearly distinguishes the **Spiral** model from other process models?',
      choices: [
        'Each phase must finish completely before the next one starts',
        'Work is done in fixed 2-4 week sprints with a daily stand-up',
        'Each development phase is paired with a matching test level',
        'Every cycle includes explicit risk analysis, often using prototypes'
      ],
      answer: 3,
      explanation: 'Boehm\'s Spiral model is risk-driven: each loop identifies and resolves risks before development. The other options describe Waterfall, Scrum and the V-model.' },

    { id: 'm1-004', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'medium', type: 'mcq',
      prompt: 'The term **software engineering** became widely used after the 1968 NATO conference. Which problem was it a response to?',
      choices: [
        'The software crisis: projects were late, over budget and unreliable',
        'A shortage of programmers trained in assembly language',
        'The high cost of hardware compared with the cost of software',
        'The lack of a standard network protocol between computers'
      ],
      answer: 0,
      explanation: 'The software crisis described software that was late, over budget, unreliable and hard to maintain; engineering discipline was proposed as the cure.' },

    { id: 'm1-005', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'easy', type: 'order',
      prompt: 'Arrange the phases of the classic **Waterfall** model in order.',
      items: ['Requirements analysis', 'Design', 'Implementation', 'Testing', 'Deployment', 'Maintenance'],
      explanation: 'Waterfall flows one way: requirements, design, implementation (coding), testing, deployment, then maintenance.' },

    { id: 'm1-006', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the **V-model**. Each development phase on the left is verified by the test level on the same row on the right.',
      diagram: {
        cols: 4, rows: 5,
        nodes: [
          { id: 'ra', col: 0, row: 0, shape: 'rect', text: 'Requirements analysis' },
          { id: 'sd', col: 0, row: 1, shape: 'rect', text: 'System design' },
          { id: 'ad', col: 0, row: 2, shape: 'rect', text: 'Architecture design' },
          { id: 'md', col: 0, row: 3, shape: 'rect', text: 'Module design' },
          { id: 'cd', col: 1, row: 4, shape: 'rect', text: 'Coding', w: 2 },
          { id: 'ut', col: 3, row: 3, shape: 'rect', text: 'Unit testing' },
          { id: 'it', col: 3, row: 2, shape: 'rect', slot: 1 },
          { id: 'st', col: 3, row: 1, shape: 'rect', slot: 2 },
          { id: 'at', col: 3, row: 0, shape: 'rect', slot: 3 }
        ],
        edges: [
          { from: 'ra', to: 'sd' }, { from: 'sd', to: 'ad' }, { from: 'ad', to: 'md' },
          { from: 'md', to: 'cd' }, { from: 'cd', to: 'ut' },
          { from: 'ut', to: 'it' }, { from: 'it', to: 'st' }, { from: 'st', to: 'at' },
          { from: 'ra', to: 'at', arrow: 'none', dashed: true },
          { from: 'sd', to: 'st', arrow: 'none', dashed: true },
          { from: 'ad', to: 'it', arrow: 'none', dashed: true },
          { from: 'md', to: 'ut', arrow: 'none', dashed: true }
        ]
      },
      bank: ['Integration testing', 'System testing', 'Acceptance testing', 'Regression testing', 'Smoke testing'],
      answer: { 1: 'Integration testing', 2: 'System testing', 3: 'Acceptance testing' },
      explanation: 'Module design is checked by unit testing, architecture design by integration testing, system design by system testing, and requirements analysis by acceptance testing.' },

    { id: 'm1-007', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'hard', type: 'essay',
      scenario: 'A national university in Daejeon, Korea wants a mobile course registration app in 4 months. The academic affairs office and the student council still argue about features, and nobody can describe the screens they want. The team is small. One member proposes the Waterfall model.',
      prompt: 'Which process model would you recommend? Justify your choice and explain why Waterfall is a poor fit here.',
      keywords: [
        ['prototyp', 'agile', 'scrum', 'iterat', 'increment', 'evolution'],
        ['unclear', 'uncertain', 'change', 'evolv', 'vague', 'not known', 'unknown', 'disagree'],
        ['feedback', 'demo', 'review with', 'involve'],
        ['sequential', 'rigid', 'late', 'upfront', 'up front', 'frozen', 'fixed requirement', 'expensive', 'cannot go back']
      ],
      model: 'Use an iterative and incremental approach such as Prototyping or Agile (Scrum). The requirements are unclear and likely to change, so the team should build quick prototypes or short increments and get frequent feedback from the academic affairs office and students to settle the features and screens. Each sprint delivers working software, so something usable exists before the 4-month deadline. Waterfall is a poor fit because it is sequential and rigid: it needs complete, stable requirements up front, and users would only see the product late, when changes are most expensive.',
      explanation: 'Unclear, changing requirements and the need for user feedback point to Prototyping or Agile; Waterfall needs frozen requirements and shows the product only at the end.' },

    // ---------- Agile, Scrum & XP ----------
    { id: 'm1-008', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'easy', type: 'mcq',
      prompt: 'Which statement matches a value of the **Agile Manifesto** (the item on the left is valued more)?',
      choices: [
        'Comprehensive documentation over working software',
        'Following a plan over responding to change',
        'Customer collaboration over contract negotiation',
        'Processes and tools over individuals and interactions'
      ],
      answer: 2,
      explanation: 'The Manifesto values customer collaboration over contract negotiation. The other three options are the real values written in reverse.' },

    { id: 'm1-009', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'easy', type: 'multi',
      prompt: 'Which are the accountabilities (roles) defined in the Scrum Guide? Select all that apply.',
      choices: ['Product Owner', 'Scrum Master', 'Project Manager', 'Developers', 'Business Analyst', 'Test Lead'],
      answer: [0, 1, 3],
      explanation: 'A Scrum Team has exactly three accountabilities: Product Owner, Scrum Master and Developers. Scrum defines no project manager, analyst or test lead role.' },

    { id: 'm1-010', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'easy', type: 'order',
      prompt: 'Arrange these Scrum events in the order they occur within one Sprint.',
      items: ['Sprint Planning', 'Daily Scrum', 'Sprint Review', 'Sprint Retrospective'],
      explanation: 'The Sprint starts with Sprint Planning, holds a Daily Scrum each day, then inspects the Increment in the Sprint Review, and ends with the Sprint Retrospective.' },

    { id: 'm1-011', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'medium', type: 'match',
      prompt: 'Match each responsibility to the Scrum accountability it belongs to.',
      categories: ['Product Owner', 'Scrum Master', 'Developers'],
      items: [
        { text: 'Orders the Product Backlog to maximize value', cat: 0 },
        { text: 'Develops and communicates the Product Goal', cat: 0 },
        { text: 'Causes the removal of impediments to progress', cat: 1 },
        { text: 'Coaches the team and organization in Scrum', cat: 1 },
        { text: 'Creates the plan for the Sprint (Sprint Backlog)', cat: 2 },
        { text: 'Builds a usable Increment that meets the Definition of Done', cat: 2 }
      ],
      explanation: 'The Product Owner manages the Product Backlog and Product Goal, the Scrum Master coaches and removes impediments, and the Developers plan the Sprint work and build the Increment.' },

    { id: 'm1-012', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'easy', type: 'mcq',
      prompt: 'In XP, two developers share one workstation: one types the code (driver) while the other reviews each line and thinks ahead (navigator). What is this practice called?',
      choices: ['Pair programming', 'Code walkthrough', 'Collective code ownership', 'Planning game'],
      answer: 0,
      explanation: 'Pair programming is the XP practice of two people at one computer, switching driver and navigator roles. A walkthrough is a separate review meeting.' },

    { id: 'm1-013', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'easy', type: 'short',
      prompt: 'A Kanban board shows the rule "In Progress: max 3 items". What is this kind of limit called? (abbreviation or full term)',
      answer: ['WIP', 'WIP limit', 'work in progress', 'work-in-progress', 'work in progress limit', 'work-in-progress limit', 'WIP limits', 'work in progress limits', 'work in process', 'work in process limit'],
      explanation: 'Kanban limits work in progress (WIP) per column so the team finishes work before pulling new items, which improves flow.' },

    { id: 'm1-014', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'hard', type: 'mcq',
      prompt: 'In the Scrum Guide (2020) each artifact has a commitment. Which artifact is paired with the **Definition of Done**?',
      choices: ['Product Backlog', 'Sprint Backlog', 'Sprint Goal', 'Increment'],
      answer: 3,
      explanation: 'The Increment\'s commitment is the Definition of Done. The Product Backlog commits to the Product Goal and the Sprint Backlog to the Sprint Goal; the Sprint Goal itself is a commitment, not an artifact.' },

    // ---------- Requirements Engineering ----------
    { id: 'm1-015', module: 'm1', topic: 'Requirements Engineering', difficulty: 'easy', type: 'multi',
      prompt: 'For an online enrollment system, which of these are **non-functional** requirements? Select all that apply.',
      choices: [
        'Search results shall appear within 2 seconds for 95% of queries.',
        'A student shall be able to enroll in a course section.',
        'The system shall be available 99.5% of the time during enrollment week.',
        'The system shall print a certificate of registration.',
        'User passwords shall be stored as salted hashes.',
        'The registrar can cancel a section with fewer than 10 students.'
      ],
      answer: [0, 2, 4],
      explanation: 'Response time (performance), availability (reliability) and password hashing (security) are qualities or constraints. Enrolling, printing and cancelling are functions the system performs.' },

    { id: 'm1-016', module: 'm1', topic: 'Requirements Engineering', difficulty: 'easy', type: 'multi',
      prompt: 'Which of these are requirements **elicitation** techniques? Select all that apply.',
      choices: ['Interviews', 'Boundary value analysis', 'Observation (ethnography)', 'Workshops such as JAD', 'Refactoring', 'Regression testing'],
      answer: [0, 2, 3],
      explanation: 'Interviews, observation and JAD workshops gather requirements from stakeholders. Boundary value analysis and regression testing are testing techniques, and refactoring is a coding practice.' },

    { id: 'm1-017', module: 'm1', topic: 'Requirements Engineering', difficulty: 'medium', type: 'mcq',
      prompt: 'What is the main purpose of a **requirements traceability matrix (RTM)**?',
      choices: [
        'To estimate the development cost and effort of each requirement',
        'To link each requirement to design, code and tests for coverage and impact analysis',
        'To rank requirements by business priority for the next release',
        'To log the defects found during system testing and their severity'
      ],
      answer: 1,
      explanation: 'An RTM traces requirements backward to their source and forward to design, code and test cases, so you can confirm every requirement is covered and see what a change affects.' },

    { id: 'm1-018', module: 'm1', topic: 'Requirements Engineering', difficulty: 'medium', type: 'mcq',
      prompt: 'Requirements **validation** mainly answers which question?',
      choices: [
        'Are we building the right product?',
        'Are we building the product right?',
        'Is the code free of syntax errors?',
        'Is the project on schedule and within budget?'
      ],
      answer: 0,
      explanation: 'Validation checks that the requirements reflect what users really need (the right product). "Building the product right" is verification.' },

    { id: 'm1-019', module: 'm1', topic: 'Requirements Engineering', difficulty: 'hard', type: 'mcq',
      prompt: 'An SRS contains: "The system shall be user-friendly and fast." Among these IEEE 830 SRS qualities, which one does the statement most directly violate?',
      choices: ['Traceable', 'Modifiable', 'Verifiable', 'Consistent'],
      answer: 2,
      explanation: '"User-friendly" and "fast" have no measurable criteria, so no test can show the requirement is met: it is not verifiable (it is also ambiguous). A fix would be "responds within 2 seconds".' },

    { id: 'm1-020', module: 'm1', topic: 'Requirements Engineering', difficulty: 'medium', type: 'mcq',
      prompt: 'In a use case specification for "Withdraw Cash", the line "The customer has inserted a valid card and has been authenticated" belongs to which section?',
      choices: ['Postcondition', 'Main success scenario', 'Alternative flow', 'Precondition'],
      answer: 3,
      explanation: 'A precondition must be true before the use case starts. A postcondition describes the state after it ends.' },

    // ---------- Software Design Principles ----------
    { id: 'm1-021', module: 'm1', topic: 'Software Design Principles', difficulty: 'hard', type: 'order',
      prompt: 'Arrange the types of **cohesion** from best (most desirable) to worst.',
      items: ['Functional', 'Sequential', 'Communicational', 'Procedural', 'Temporal', 'Logical', 'Coincidental'],
      explanation: 'Functional cohesion (one well-defined task) is best and coincidental cohesion (unrelated parts) is worst; the order is functional, sequential, communicational, procedural, temporal, logical, coincidental.' },

    { id: 'm1-022', module: 'm1', topic: 'Software Design Principles', difficulty: 'hard', type: 'order',
      prompt: 'Arrange the types of **coupling** from loosest (best) to tightest (worst).',
      items: ['Data coupling', 'Stamp coupling', 'Control coupling', 'External coupling', 'Common coupling', 'Content coupling'],
      explanation: 'Data coupling passes only needed values and is loosest; content coupling, where a module touches another\'s internals, is tightest.' },

    { id: 'm1-023', module: 'm1', topic: 'Software Design Principles', difficulty: 'medium', type: 'mcq',
      prompt: 'Module A calls `printReport(data, mode)`, where `mode` is a flag telling module B whether to print a summary or full details. What type of coupling exists between A and B?',
      choices: ['Data coupling', 'Stamp coupling', 'Control coupling', 'Common coupling'],
      answer: 2,
      explanation: 'Passing a flag that decides what the called module does is control coupling. Data coupling would pass only the values B needs to compute with.' },

    { id: 'm1-024', module: 'm1', topic: 'Software Design Principles', difficulty: 'medium', type: 'match',
      prompt: 'Match each design statement to the SOLID principle it describes.',
      categories: ['Single Responsibility', 'Open/Closed', 'Liskov Substitution', 'Interface Segregation', 'Dependency Inversion'],
      items: [
        { text: 'A class should have only one reason to change.', cat: 0 },
        { text: 'Add new behavior by writing new classes instead of editing tested code.', cat: 1 },
        { text: 'A subclass object can replace its parent object without breaking client code.', cat: 2 },
        { text: 'Split a large Machine interface into Printer, Scanner and Fax so clients use only what they need.', cat: 3 },
        { text: 'OrderService depends on a Repository interface, not directly on MySqlRepository.', cat: 4 }
      ],
      explanation: 'SRP = one reason to change; OCP = extend without modifying; LSP = subtypes are substitutable; ISP = small client-specific interfaces; DIP = depend on abstractions.' },

    { id: 'm1-025', module: 'm1', topic: 'Software Design Principles', difficulty: 'easy', type: 'mcq',
      prompt: 'Keeping a module\'s internal data structure secret and exposing only a stable interface, so that changing the data structure does not affect other modules, is called:',
      choices: ['Stepwise refinement', 'Information hiding', 'Modularity', 'Polymorphism'],
      answer: 1,
      explanation: 'Information hiding (Parnas) hides design decisions likely to change behind an interface. Modularity is splitting into modules; stepwise refinement is top-down decomposition.' },

    { id: 'm1-026', module: 'm1', topic: 'Software Design Principles', difficulty: 'medium', type: 'short',
      prompt: 'A module `initSystem()` opens the log file, resets all counters and loads the configuration. These tasks are unrelated and grouped only because they run at startup. What type of cohesion is this?',
      answer: ['temporal', 'temporal cohesion'],
      explanation: 'Grouping elements because they execute at the same time (startup, shutdown) is temporal cohesion, which is weaker than functional or sequential cohesion.' },

    { id: 'm1-027', module: 'm1', topic: 'Software Design Principles', difficulty: 'hard', type: 'essay',
      scenario: 'An `OrderService` class computes order totals, writes orders directly to MySQL using `new MySqlConnection()`, sends confirmation e-mails using `new SmtpClient()`, and generates PDF invoices. Every change to e-mail, database or PDF code requires editing and retesting this class.',
      prompt: 'Evaluate this design using cohesion, coupling and SOLID, and propose how to restructure it.',
      keywords: [
        ['single respons', 'srp', 'reason to change', 'reasons to change', 'responsibilit'],
        ['tight', 'concrete', 'hard coded', 'hardcoded', 'depends on', 'depends directly'],
        ['split', 'separat', 'extract', 'divid', 'decompos'],
        ['interface', 'abstraction', 'inject', 'inversion', 'dip']
      ],
      model: 'The class has low cohesion and violates the Single Responsibility Principle: pricing, persistence, e-mail and PDF generation are four reasons to change. It is also tightly coupled to concrete classes (MySqlConnection, SmtpClient), which violates Dependency Inversion and makes testing hard. Split it into separate classes such as OrderCalculator, OrderRepository, EmailNotifier and InvoiceGenerator. Have OrderService depend on interfaces (OrderRepository, Notifier) and inject the implementations through the constructor, so the database or mail provider can change, or be mocked in tests, without editing OrderService.',
      explanation: 'A strong answer explains the SRP violation by its several reasons to change, shows the tight coupling to concrete classes, splitting responsibilities, and depending on injected interfaces (DIP).' },

    // ---------- Object-Oriented Programming ----------
    { id: 'm1-028', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'easy', type: 'code',
      prompt: 'Complete the Java code: `Dog` inherits from `Animal`, fulfils the `Pet` contract, and passes `name` to the superclass constructor.',
      lang: 'java',
      template: `interface Pet { void play(); }

abstract class Animal {
    protected String name;
    Animal(String name) { this.name = name; }
}

class Dog {{1}} Animal {{2}} Pet {
    Dog(String name) {
        {{3}}(name);
    }
    public void play() { System.out.println(name + " fetches"); }
}`,
      blanks: { 1: ['extends'], 2: ['implements'], 3: ['super'] },
      bank: ['extends', 'implements', 'super', 'this', 'inherits', 'uses'],
      explanation: 'A Java class `extends` one superclass, `implements` interfaces, and calls the superclass constructor with `super(...)`. `this(name)` would call Dog\'s own constructor, which is a compile error (recursive constructor invocation).' },

    { id: 'm1-029', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'medium', type: 'mcq',
      prompt: 'Which statement correctly describes **method overriding** in Java?',
      choices: [
        'Same method name with different parameter lists in one class, resolved at compile time',
        'A class hides its fields as private and exposes them through getters and setters',
        'Two unrelated classes have a method with the same name and nothing else in common',
        'A subclass redefines an inherited method with the same signature, resolved at run time'
      ],
      answer: 3,
      explanation: 'Overriding replaces an inherited method with the same signature and is chosen at run time (dynamic binding). The first option describes overloading, the second encapsulation.' },

    { id: 'm1-030', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'easy', type: 'short',
      prompt: 'What does this Java program print?',
      code: { lang: 'java', text: `class Animal {
    String sound() { return "..."; }
}
class Dog extends Animal {
    @Override
    String sound() { return "Woof"; }
}
public class Main {
    public static void main(String[] args) {
        Animal a = new Dog();
        System.out.println(a.sound());
    }
}` },
      answer: ['Woof'],
      explanation: 'The variable type is Animal but the object is a Dog, so dynamic binding runs Dog\'s overriding `sound()` and prints Woof.' },

    { id: 'm1-031', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'hard', type: 'multi',
      prompt: 'Which statements about Java (8 or later) abstract classes and interfaces are true? Select all that apply.',
      choices: [
        'A class can implement more than one interface.',
        'A class can extend more than one abstract class.',
        'An abstract class can have constructors and instance fields.',
        'An interface can be created with new if all its methods are default methods.',
        'Fields declared in an interface are implicitly public, static and final.',
        'An abstract class must declare at least one abstract method.'
      ],
      answer: [0, 2, 4],
      explanation: 'Java allows many interfaces but only one superclass; abstract classes may have constructors and state; interface fields are constants. Interfaces can never be instantiated, and an abstract class may have zero abstract methods.' },

    { id: 'm1-032', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'medium', type: 'code',
      prompt: 'Complete the Python code. Type each missing keyword or name.',
      lang: 'python',
      template: `class Shape:
    def {{1}}(self, name):
        self.name = name

class Square(Shape):
    def __init__(self, side):
        {{2}}().__init__("square")
        self.side = side

    def area(self):
        return {{3}}.side ** 2`,
      blanks: { 1: ['__init__'], 2: ['super'], 3: ['self'] },
      caseSensitive: true,
      explanation: 'The constructor in Python is `__init__`, the parent constructor is called with `super().__init__(...)`, and instance attributes are accessed through `self`.' },

    { id: 'm1-033', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'easy', type: 'mcq',
      prompt: 'A `BankAccount` class makes `balance` private and only allows changes through `deposit()` and `withdraw()`, which reject negative amounts. Which OOP principle is this?',
      choices: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction'],
      answer: 0,
      explanation: 'Encapsulation bundles data with its methods and restricts direct access so the object can protect its own state.' },

    { id: 'm1-034', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'easy', type: 'multi',
      prompt: 'Which are the four pillars of object-oriented programming? Select all that apply.',
      choices: ['Encapsulation', 'Normalization', 'Inheritance', 'Polymorphism', 'Compilation', 'Abstraction'],
      answer: [0, 2, 3, 5],
      explanation: 'The four pillars are encapsulation, inheritance, polymorphism and abstraction. Normalization is a database concept and compilation is a build step.' },

    // ---------- UML Modeling ----------
    { id: 'm1-035', module: 'm1', topic: 'UML Modeling', difficulty: 'medium', type: 'match',
      prompt: 'Classify each UML 2 diagram as structural or behavioral.',
      categories: ['Structural', 'Behavioral'],
      items: [
        { text: 'Class diagram', cat: 0 },
        { text: 'Component diagram', cat: 0 },
        { text: 'Deployment diagram', cat: 0 },
        { text: 'Package diagram', cat: 0 },
        { text: 'Sequence diagram', cat: 1 },
        { text: 'Activity diagram', cat: 1 },
        { text: 'State machine diagram', cat: 1 },
        { text: 'Use case diagram', cat: 1 }
      ],
      explanation: 'Structural diagrams show the static parts of a system; behavioral diagrams, including use case and interaction diagrams, show dynamic behavior.' },

    { id: 'm1-036', module: 'm1', topic: 'UML Modeling', difficulty: 'medium', type: 'mcq',
      prompt: 'A `House` is made of `Room` objects, and when a house is demolished its rooms cease to exist. Which UML relationship and notation fit best?',
      choices: [
        'Aggregation, hollow diamond at House',
        'Composition, filled diamond at House',
        'Generalization, hollow triangle at House',
        'Dependency, dashed arrow to Room'
      ],
      answer: 1,
      explanation: 'When parts cannot exist without the whole, the relationship is composition, drawn with a filled diamond on the whole. Aggregation (hollow diamond) lets parts outlive the whole.' },

    { id: 'm1-037', module: 'm1', topic: 'UML Modeling', difficulty: 'medium', type: 'diagram',
      prompt: '`Car` inherits from `Vehicle`, provides the operation declared by the `Drivable` interface, and only receives a `Route` as a method parameter (it stores no Route attribute). Label each relationship.',
      diagram: {
        cols: 3, rows: 3,
        nodes: [
          { id: 'v', col: 0, row: 0, shape: 'class', title: 'Vehicle', lines: ['# speed: int', '+ move(): void'] },
          { id: 'd', col: 2, row: 0, shape: 'class', title: '«interface» Drivable', lines: ['+ drive(r: Route): void'] },
          { id: 'c', col: 1, row: 1, shape: 'class', title: 'Car', lines: ['+ drive(r: Route): void'] },
          { id: 'r', col: 1, row: 2, shape: 'class', title: 'Route', lines: ['- distance: double'] }
        ],
        edges: [
          { from: 'c', to: 'v', slot: 1 },
          { from: 'c', to: 'd', slot: 2, dashed: true },
          { from: 'c', to: 'r', slot: 3, dashed: true }
        ]
      },
      bank: ['Generalization', 'Realization', 'Dependency', 'Composition', 'Aggregation'],
      answer: { 1: 'Generalization', 2: 'Realization', 3: 'Dependency' },
      explanation: 'Inheriting from a class is generalization, implementing an interface is realization, and using a class only as a parameter is a dependency. Composition and aggregation are whole-part associations, which do not apply here.' },

    { id: 'm1-038', module: 'm1', topic: 'UML Modeling', difficulty: 'medium', type: 'diagram',
      prompt: 'Every order requires the customer to log in first. While placing an order, the customer may optionally apply a coupon. Label the two dashed relationships.',
      diagram: {
        cols: 3, rows: 3,
        nodes: [
          { id: 'a', col: 0, row: 1, shape: 'actor', text: 'Customer' },
          { id: 'p', col: 2, row: 1, shape: 'oval', text: 'Place Order' },
          { id: 'l', col: 2, row: 0, shape: 'oval', text: 'Log In' },
          { id: 'c', col: 2, row: 2, shape: 'oval', text: 'Apply Coupon' }
        ],
        edges: [
          { from: 'a', to: 'p', arrow: 'none' },
          { from: 'p', to: 'l', slot: 1, dashed: true },
          { from: 'c', to: 'p', slot: 2, dashed: true }
        ]
      },
      bank: ['«include»', '«extend»', '«import»', '«realize»'],
      answer: { 1: '«include»', 2: '«extend»' },
      explanation: 'Log In is always performed, so Place Order «include»s it (arrow from base to included). Apply Coupon is optional, so it «extend»s Place Order (arrow from the extension to the base).' },

    { id: 'm1-039', module: 'm1', topic: 'UML Modeling', difficulty: 'easy', type: 'mcq',
      prompt: 'In a UML sequence diagram, what does the vertical dashed line below each participant represent?',
      choices: ['Activation bar', 'Guard condition', 'Swimlane', 'Lifeline'],
      answer: 3,
      explanation: 'The dashed vertical line is the lifeline, showing the participant over time. An activation bar is the thin rectangle on the lifeline while the participant is executing.' },

    { id: 'm1-040', module: 'm1', topic: 'UML Modeling', difficulty: 'easy', type: 'short',
      prompt: 'Each `Order` contains one or more `OrderLine` objects. What multiplicity is written at the `OrderLine` end of the association?',
      answer: ['1..*', '1..n'],
      explanation: '`1..*` means one or more. `0..*` (or `*`) would allow an order with no lines, and `1` means exactly one.' },

    { id: 'm1-041', module: 'm1', topic: 'UML Modeling', difficulty: 'easy', type: 'diagram',
      prompt: 'Complete the activity diagram of an ATM login: fill in the decision and the guard conditions on its outgoing flows.',
      diagram: {
        cols: 3, rows: 5,
        nodes: [
          { id: 's', col: 1, row: 0, shape: 'circle', text: 'Start' },
          { id: 'e', col: 1, row: 1, shape: 'round', text: 'Enter PIN' },
          { id: 'd', col: 1, row: 2, shape: 'diamond', slot: 1 },
          { id: 'm', col: 1, row: 3, shape: 'round', text: 'Show menu' },
          { id: 'x', col: 0, row: 2, shape: 'round', text: 'Show error' },
          { id: 'f', col: 1, row: 4, shape: 'circle', text: 'End' }
        ],
        edges: [
          { from: 's', to: 'e' },
          { from: 'e', to: 'd' },
          { from: 'd', to: 'm', slot: 2 },
          { from: 'd', to: 'x', slot: 3 },
          { from: 'x', to: 'e' },
          { from: 'm', to: 'f' }
        ]
      },
      bank: ['PIN valid?', '[yes]', '[no]', 'Dispense cash', 'Fork'],
      answer: { 1: 'PIN valid?', 2: '[yes]', 3: '[no]' },
      explanation: 'A decision diamond asks a question, and each outgoing flow carries a guard in square brackets: a valid PIN leads to the menu, an invalid one to the error and back to Enter PIN.' },

    // ---------- Design Patterns ----------
    { id: 'm1-042', module: 'm1', topic: 'Design Patterns', difficulty: 'medium', type: 'match',
      prompt: 'Sort each GoF pattern into its category.',
      categories: ['Creational', 'Structural', 'Behavioral'],
      items: [
        { text: 'Singleton', cat: 0 },
        { text: 'Factory Method', cat: 0 },
        { text: 'Builder', cat: 0 },
        { text: 'Adapter', cat: 1 },
        { text: 'Decorator', cat: 1 },
        { text: 'Proxy', cat: 1 },
        { text: 'Observer', cat: 2 },
        { text: 'Command', cat: 2 },
        { text: 'Strategy', cat: 2 }
      ],
      explanation: 'Creational patterns create objects, structural patterns compose classes and objects, and behavioral patterns organize communication and responsibilities.' },

    { id: 'm1-043', module: 'm1', topic: 'Design Patterns', difficulty: 'medium', type: 'code',
      prompt: 'Complete this classic (lazy, single-threaded) **Singleton** in Java.',
      lang: 'java',
      template: `public class AppConfig {
    private {{1}} AppConfig instance;

    {{2}} AppConfig() { }

    public static AppConfig getInstance() {
        if (instance == {{3}}) {
            instance = new AppConfig();
        }
        return instance;
    }
}`,
      blanks: { 1: ['static'], 2: ['private'], 3: ['null'] },
      bank: ['static', 'private', 'null', 'public', 'final', 'this', 'protected'],
      explanation: 'The instance must be `static` so the static `getInstance()` can use it, the constructor must be `private` so no one else can call `new`, and the object is created only when the field is still `null`.' },

    { id: 'm1-044', module: 'm1', topic: 'Design Patterns', difficulty: 'easy', type: 'mcq',
      prompt: 'When a stock price changes, every registered chart, ticker and alert widget must update automatically, and widgets can subscribe or unsubscribe at run time. Which pattern fits?',
      choices: ['Strategy', 'Command', 'Observer', 'Adapter'],
      answer: 2,
      explanation: 'Observer defines a one-to-many dependency: when the subject changes, all registered observers are notified. Strategy swaps algorithms and does not broadcast changes.' },

    { id: 'm1-045', module: 'm1', topic: 'Design Patterns', difficulty: 'hard', type: 'mcq',
      prompt: 'Abstract class `DataExporter` has a final method `export()` that calls `openFile()`, then the abstract `writeData()`, then `closeFile()`. `CsvExporter` and `JsonExporter` override only `writeData()`. Which pattern is this?',
      choices: ['Template Method', 'Strategy', 'Factory Method', 'Decorator'],
      answer: 0,
      explanation: 'Template Method fixes the algorithm skeleton in a base class and lets subclasses override certain steps through inheritance. Strategy would instead plug in a separate algorithm object through composition.' },

    { id: 'm1-046', module: 'm1', topic: 'Design Patterns', difficulty: 'medium', type: 'mcq',
      prompt: 'In the **MVC** pattern, which component receives the user\'s input and translates it into actions on the model?',
      choices: ['Controller', 'Model', 'View', 'Router'],
      answer: 0,
      explanation: 'The Controller handles input and updates the Model; the Model holds data and business logic; the View displays the data.' },

    { id: 'm1-047', module: 'm1', topic: 'Design Patterns', difficulty: 'easy', type: 'short',
      prompt: 'Which GoF structural pattern gives one simple, unified interface to a complex subsystem (for example a single `placeOrder()` that hides inventory, payment and shipping classes)?',
      answer: ['Facade', 'Facade pattern', 'Façade', 'Façade pattern'],
      explanation: 'A Facade provides a simplified entry point to a set of subsystem classes, reducing the coupling between clients and the subsystem.' },

    // ---------- Data Structures & Algorithms ----------
    { id: 'm1-048', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'easy', type: 'code',
      prompt: 'Use a Python list as a stack. Choose the missing method names.',
      lang: 'python',
      template: `stack = []
stack.{{1}}(10)
stack.append(20)
top = stack.{{2}}()   # removes and returns 20
print(top, stack)     # 20 [10]`,
      blanks: { 1: ['append'], 2: ['pop'] },
      bank: ['append', 'pop', 'push', 'insert', 'peek', 'remove'],
      explanation: 'Python lists push with `append()` and pop the last item with `pop()`, giving LIFO behavior. Python lists have no `push` or `peek` method.' },

    { id: 'm1-049', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'medium', type: 'code',
      prompt: 'Complete the iterative binary search on a sorted array. Type the missing expressions.',
      lang: 'java',
      template: `int binarySearch(int[] a, int key) {
    int low = 0, high = a.length - 1;
    while (low <= high) {
        int mid = {{1}};
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = {{2}};
        else high = mid - 1;
    }
    return -1;
}`,
      blanks: {
        1: ['(low + high) / 2', '(low+high)/2', '(low + high)/2', '(high + low) / 2', '(high+low)/2', 'low + (high - low) / 2', 'low+(high-low)/2', 'low + (high-low)/2', '(low + high) >>> 1', '(low + high) >> 1'],
        2: ['mid + 1', 'mid+1']
      },
      explanation: 'The middle index is `(low + high) / 2` (or the overflow-safe `low + (high - low) / 2`). If the middle value is smaller than the key, the key can only be to the right, so `low = mid + 1`.' },

    { id: 'm1-050', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'medium', type: 'code',
      prompt: 'Complete the recursive factorial function so that `factorial(5)` returns 120.',
      lang: 'python',
      template: `def factorial(n):
    if n {{1}} 1:
        return {{2}}
    return n * factorial({{3}})`,
      blanks: { 1: ['<='], 2: ['1'], 3: ['n - 1'] },
      bank: ['<=', '>=', '>', '1', '0', 'n - 1', 'n + 1'],
      explanation: 'The base case `if n <= 1: return 1` stops the recursion, and `factorial(n - 1)` moves toward it. Returning 0 would make every result 0, and `n + 1` would never reach the base case.' },

    { id: 'm1-051', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'medium', type: 'short',
      prompt: 'The keys 8, 3, 10, 1, 6, 14 are inserted in this order into an empty binary search tree. Write the **postorder** traversal, separating keys with spaces.',
      answer: ['1 6 3 14 10 8', '1, 6, 3, 14, 10, 8', '1,6,3,14,10,8'],
      explanation: 'The tree is 8 with left child 3 (children 1 and 6) and right child 10 (right child 14). Postorder visits left, right, root: 1 6 3 14 10 8.' },

    { id: 'm1-052', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'easy', type: 'mcq',
      prompt: 'Breadth-first search (BFS) of a graph visits vertices level by level. Which data structure does it use to hold the vertices waiting to be visited?',
      choices: ['Stack', 'Hash table', 'Queue', 'Binary heap'],
      answer: 2,
      explanation: 'BFS uses a FIFO queue so the nearest vertices are processed first. DFS uses a stack or recursion.' },

    { id: 'm1-053', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'medium', type: 'mcq',
      prompt: 'Quicksort is fast on average. What is its **worst-case** time complexity, for example when the chosen pivot is always the smallest element?',
      choices: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'],
      answer: 3,
      explanation: 'With a bad pivot every partition removes only one element, giving n levels of O(n) work: O(n²). Its average case is O(n log n); merge sort is O(n log n) even in the worst case.' },

    { id: 'm1-054', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'hard', type: 'short',
      prompt: 'A hash table has 7 slots (0-6), uses h(k) = k mod 7 and resolves collisions with **linear probing**. The keys 10, 17 and 24 are inserted in that order into an empty table. In which slot does 24 end up?',
      answer: ['5', 'slot 5'],
      explanation: '10 mod 7 = 3, so 10 goes to slot 3. 17 mod 7 = 3 is taken, so it goes to 4. 24 mod 7 = 3; slots 3 and 4 are taken, so it goes to slot 5.' },

    // ---------- Software Testing ----------
    { id: 'm1-055', module: 'm1', topic: 'Software Testing', difficulty: 'easy', type: 'order',
      prompt: 'Arrange the test levels in the order they are normally performed.',
      items: ['Unit testing', 'Integration testing', 'System testing', 'Acceptance testing'],
      explanation: 'Testing builds up from single modules (unit), to their interfaces (integration), to the whole system (system), to customer confirmation (acceptance).' },

    { id: 'm1-056', module: 'm1', topic: 'Software Testing', difficulty: 'medium', type: 'short',
      prompt: 'An input field accepts an integer age from 18 to 60 inclusive. Using **equivalence partitioning** on the value range, how many partitions (valid and invalid) are there?',
      answer: ['3', 'three'],
      explanation: 'There is one valid partition (18-60) and two invalid ones (below 18 and above 60), so 3 partitions, each tested with one representative value.' },

    { id: 'm1-057', module: 'm1', topic: 'Software Testing', difficulty: 'hard', type: 'short',
      prompt: 'What is the **cyclomatic complexity** V(G) of this method?',
      code: { lang: 'java', text: `int f(int x, int y) {
    int r = 0;
    if (x > 0) r++;
    while (y > 0) {
        if (y % 2 == 0) r += 2;
        y--;
    }
    return r;
}` },
      answer: ['4', 'four', 'V(G) = 4'],
      explanation: 'There are three decision points (the first if, the while, and the inner if), so V(G) = 3 + 1 = 4 independent paths.' },

    { id: 'm1-058', module: 'm1', topic: 'Software Testing', difficulty: 'medium', type: 'match',
      prompt: 'Classify each test design technique as black-box or white-box.',
      categories: ['Black-box', 'White-box'],
      items: [
        { text: 'Equivalence partitioning', cat: 0 },
        { text: 'Boundary value analysis', cat: 0 },
        { text: 'Decision table testing', cat: 0 },
        { text: 'State transition testing', cat: 0 },
        { text: 'Statement coverage', cat: 1 },
        { text: 'Branch coverage', cat: 1 },
        { text: 'Condition coverage', cat: 1 },
        { text: 'Basis path testing', cat: 1 }
      ],
      explanation: 'Black-box techniques derive tests from the specification without seeing the code; white-box techniques derive them from the code structure.' },

    { id: 'm1-059', module: 'm1', topic: 'Software Testing', difficulty: 'medium', type: 'mcq',
      prompt: 'In **top-down** integration testing, the lower-level modules that are not built yet are replaced by simple dummy modules. What are these called?',
      choices: ['Drivers', 'Oracles', 'Stubs', 'Fixtures'],
      answer: 2,
      explanation: 'Stubs stand in for called modules that are missing in top-down integration. Drivers are used in bottom-up integration to call the module under test.' },

    { id: 'm1-060', module: 'm1', topic: 'Software Testing', difficulty: 'easy', type: 'mcq',
      prompt: 'Testing performed by real end users in their own environment, before general release, is called:',
      choices: ['Alpha testing', 'Beta testing', 'Unit testing', 'Smoke testing'],
      answer: 1,
      explanation: 'Beta testing happens at the users\' sites. Alpha testing is done by selected users at the developer\'s site.' },

    { id: 'm1-061', module: 'm1', topic: 'Software Testing', difficulty: 'hard', type: 'mcq',
      prompt: 'Consider `if (a > 0) { x = 1; }` with no else branch. Which statement is true?',
      choices: [
        'One test with a = 5 gives 100% statement and 100% branch coverage',
        'One test with a = 5 gives 100% statement coverage but only 50% branch coverage',
        'One test with a = -5 gives 100% statement coverage',
        '100% statement coverage always guarantees 100% branch coverage'
      ],
      answer: 1,
      explanation: 'a = 5 runs every statement but only the true branch; a second test such as a = -5 is needed for the false branch. Branch coverage implies statement coverage, not the reverse.' },

    { id: 'm1-062', module: 'm1', topic: 'Software Testing', difficulty: 'medium', type: 'code',
      prompt: 'Complete this JUnit 5 test so it runs and checks that `add(2, 3)` returns 5.',
      lang: 'java',
      template: `import static org.junit.jupiter.api.Assertions.*;
import org.junit.jupiter.api.Test;

class CalculatorTest {
    {{1}}
    void addsTwoNumbers() {
        Calculator c = new Calculator();
        {{2}}(5, c.add(2, 3));
    }
}`,
      blanks: { 1: ['@Test'], 2: ['assertEquals'] },
      bank: ['@Test', '@Override', '@BeforeEach', 'assertEquals', 'assertNull', 'assertThrows'],
      explanation: '`@Test` marks the method as a test case, and `assertEquals(expected, actual)` passes only if 5 equals the returned value.' },

    { id: 'm1-063', module: 'm1', topic: 'Software Testing', difficulty: 'hard', type: 'essay',
      scenario: 'A function `grade(score)` accepts an integer score from 0 to 100. It returns "PASS" when the score is 75 or higher and "FAIL" otherwise; scores outside 0-100 must be rejected with an error.',
      prompt: 'Explain how you would design black-box test cases for this function using equivalence partitioning and boundary value analysis. List concrete test values and their expected results.',
      keywords: [
        ['74'],
        ['0 74', '0 to 74', '0 through 74', '75 100', '75 to 100', '75 through 100'],
        ['negative', 'minus', ' 1 ', ' 1,', ' 1)', ' 1;', ' 1:'],
        ['101', '150', '200', 'above 100', 'over 100', '> 100', 'greater than 100', 'more than 100']
      ],
      model: 'Equivalence partitioning gives four partitions: invalid below range (score < 0), valid FAIL (0-74), valid PASS (75-100) and invalid above range (> 100); pick one value from each, such as -10, 40, 90 and 150. Boundary value analysis then tests at and next to each edge: -1 (error), 0 (FAIL), 74 (FAIL), 75 (PASS), 100 (PASS) and 101 (error). Each test case states the input and the expected result, and errors are expected for the invalid partitions.',
      explanation: 'A complete answer applies the techniques with real values: the valid partitions 0-74 (FAIL) and 75-100 (PASS), the 74/75 pass mark, and invalid values on both sides, such as -1 below the range and 101 above it, each with its expected result. Naming the techniques without concrete values earns little.' },

    // ---------- Software Quality, Maintenance & Configuration Management ----------
    { id: 'm1-064', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'match',
      prompt: 'Match each change to its maintenance type (ISO/IEC 14764).',
      categories: ['Corrective', 'Adaptive', 'Perfective', 'Preventive'],
      items: [
        { text: 'Fixing a crash that users reported after release', cat: 0 },
        { text: 'Correcting a wrong total that appears on production invoices', cat: 0 },
        { text: 'Updating the app so it runs on a new Android version', cat: 1 },
        { text: 'Moving to PostgreSQL because the company is retiring its MySQL servers', cat: 1 },
        { text: 'Adding a dark mode that users requested', cat: 2 },
        { text: 'Making report generation faster at the client\'s request', cat: 2 },
        { text: 'Adding a bounds check to code that could overflow, before any failure has occurred', cat: 3 },
        { text: 'Fixing a latent defect found in code review before any user hits it', cat: 3 }
      ],
      explanation: 'Corrective fixes reported faults, adaptive responds to environment changes, perfective adds features or improves performance or maintainability, and preventive detects and corrects latent faults before they cause failures.' },

    { id: 'm1-065', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'order',
      prompt: 'Arrange the **CMMI** maturity levels from level 1 to level 5.',
      items: ['Initial', 'Managed', 'Defined', 'Quantitatively Managed', 'Optimizing'],
      explanation: 'CMMI goes from ad hoc (Initial) to project-level management (Managed), organization-wide standard processes (Defined), statistical control (Quantitatively Managed) and continuous improvement (Optimizing).' },

    { id: 'm1-066', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'hard', type: 'multi',
      prompt: 'Which of these are top-level product quality characteristics in **ISO/IEC 25010:2011**? Select all that apply.',
      choices: ['Maintainability', 'Profitability', 'Usability', 'Reliability', 'Scalability', 'Portability'],
      answer: [0, 2, 3, 5],
      explanation: 'The eight characteristics are functional suitability, performance efficiency, compatibility, usability, reliability, security, maintainability and portability. Profitability is a business measure and scalability is not one of the eight.' },

    { id: 'm1-067', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'easy', type: 'code',
      prompt: 'Complete the Git commands: create and switch to a new branch, record the staged changes, then upload the branch to the remote.',
      lang: 'bash',
      template: `git {{1}} -b feature-login
# ...edit files...
git add .
git {{2}} -m "Add login form"
git {{3}} origin feature-login`,
      blanks: { 1: ['checkout'], 2: ['commit'], 3: ['push', 'push -u', 'push --set-upstream'] },
      explanation: '`git checkout -b` creates and switches to a branch, `git commit -m` records the staged snapshot, and `git push origin feature-login` uploads it to the remote.' },

    { id: 'm1-068', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'hard', type: 'mcq',
      prompt: 'What distinguishes **Continuous Deployment** from **Continuous Delivery**?',
      choices: [
        'Continuous Deployment merges code to the mainline daily; Delivery merges only monthly',
        'Continuous Deployment releases every change that passes the pipeline to production with no manual approval',
        'Continuous Delivery skips automated testing so that releases can happen faster',
        'Continuous Delivery is used only for mobile apps and Deployment only for web apps'
      ],
      answer: 1,
      explanation: 'Both keep every build releasable through an automated pipeline. In Continuous Delivery a person decides when to release to production; in Continuous Deployment the release is automatic.' },

    { id: 'm1-069', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'mcq',
      prompt: 'In software configuration management, a formally reviewed and approved version of a configuration item that serves as the basis for further work and can be changed only through formal change control is called a:',
      choices: ['Baseline', 'Branch', 'Release note', 'Working copy'],
      answer: 0,
      explanation: 'A baseline is an approved reference point; any change to it must go through change control. A branch is just a parallel line of development.' },

    { id: 'm1-070', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'mcq',
      prompt: 'Which review type is the most formal: led by a trained moderator, with defined roles (author, reader, recorder), checklists, entry and exit criteria and collected defect metrics?',
      choices: ['Walkthrough', 'Desk check', 'Pair review', 'Inspection'],
      answer: 3,
      explanation: 'An inspection (Fagan inspection) is the most formal review. A walkthrough is led by the author and is less formal.' },

    // ---------- Applied cases (m1-071 to m1-085) ----------
    { id: 'm1-071', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'medium', type: 'mcq',
      scenario: 'A team is building a health records system for a district public health center in Seoul. The Sprint Goal of the current two-week Sprint is "Nurses can register a new resident and record a vaccination." On day 4, the center director asks the Product Owner for a text-message birthday greeting for senior citizens. The request has nothing to do with the Sprint Goal and nobody needs it urgently.',
      prompt: 'According to the Scrum Guide (2020), what is the correct way to handle this request?',
      choices: [
        'The Developers add it to the Sprint Backlog right away because it comes from a key stakeholder',
        'The Scrum Master decides whether the request is accepted into the current Sprint',
        'The Product Owner adds it to the Product Backlog and orders it, so it can be considered at a future Sprint Planning',
        'The Product Owner cancels the Sprint and starts a new one that includes the request'
      ],
      answer: 2,
      explanation: 'During a Sprint no changes are made that would endanger the Sprint Goal. New ideas go to the Product Backlog, which the Product Owner orders, and can be pulled into a later Sprint at Sprint Planning. Only the Product Owner can cancel a Sprint, and only when the Sprint Goal becomes obsolete, which has not happened here. The Scrum Master does not approve scope, and stakeholders do not add work straight into the Sprint Backlog.' },

    { id: 'm1-072', module: 'm1', topic: 'Agile, Scrum & XP', difficulty: 'hard', type: 'essay',
      scenario: 'A bank\'s mobile app team says it "does Scrum". Every morning the Scrum Master assigns each task to a developer. The Daily Scrum is a 45-minute status report to the IT manager. The team skipped the Sprint Retrospective for three Sprints to save time. Stories are marked finished once they are coded, even if nobody has tested them, and bugs pile up before every release.',
      prompt: 'Identify what is wrong with how this team applies Scrum, and recommend a fix for each problem based on the Scrum Guide (2020).',
      keywords: [
        ['self manag', 'self organiz', 'self organis', 'developers decide', 'decide who', 'pull', 'coach'],
        ['15 minute', '15 min', 'fifteen minute', 'timebox', 'time box', 'sprint goal'],
        ['improv', 'inspect and adapt', 'lessons', 'what went well'],
        ['definition of done', ' dod ', 'quality', 'releasable', 'usable increment'],
        ['transparen', 'technical debt', 'automated test', 'test automation', 'continuous integration']
      ],
      model: 'The Scrum Master should not hand out tasks. The Developers are self-managing: they decide who does what and pull work from the Sprint Backlog, while the Scrum Master coaches the team and removes impediments. The Daily Scrum is a 15-minute event for the Developers to inspect progress toward the Sprint Goal and adapt their plan for the day; it is not a status report to a manager. Skipping the Sprint Retrospective removes the team\'s main chance to inspect how it works and plan improvements, so it must happen every Sprint. Finally, the team needs a Definition of Done that includes testing, so every Increment is usable and of known quality. Calling untested work finished hides technical debt and destroys transparency; testing belongs inside the Sprint, ideally with automated tests and continuous integration.',
      explanation: 'A strong answer covers self-management (no task assignment by the Scrum Master), the 15-minute Daily Scrum for the Developers focused on the Sprint Goal, holding the Retrospective for continuous improvement, and a Definition of Done that includes testing so quality and progress stay transparent.' },

    { id: 'm1-073', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'match',
      prompt: 'A small online grocery store in Busan lists these requirements. Match each one to the **ISO/IEC 25010:2011** product quality characteristic it mainly addresses.',
      categories: ['Performance efficiency', 'Reliability', 'Security', 'Usability', 'Compatibility', 'Maintainability', 'Portability'],
      items: [
        { text: 'Checkout responds within 2 seconds while 500 shoppers are online', cat: 0 },
        { text: 'After a server crash, the store is back online within 5 minutes with no lost orders', cat: 1 },
        { text: 'Only the store owner\'s account can change product prices', cat: 2 },
        { text: 'Every price change is logged with who made it and when', cat: 2 },
        { text: 'A first-time buyer can place an order without help in under 3 minutes', cat: 3 },
        { text: 'Orders are sent automatically to the courier\'s delivery system through its API', cat: 4 },
        { text: 'A developer can change the delivery fee rule by editing one module, and its unit tests catch mistakes', cat: 5 },
        { text: 'The store can be moved from the owner\'s PC to a cloud server by changing only a configuration file', cat: 6 }
      ],
      explanation: 'Response time under load is performance efficiency (time behaviour). Recovering from a crash without data loss is reliability (recoverability). Access control and audit logs are security (integrity and accountability). Learning to order without help is usability. Exchanging data with another system is compatibility (interoperability). Easy, testable changes are maintainability (modifiability, testability). Moving to a new environment is portability (adaptability).' },

    { id: 'm1-074', module: 'm1', topic: 'Requirements Engineering', difficulty: 'medium', type: 'multi',
      scenario: 'An analyst is reviewing the draft SRS of a jeepney fare calculator app for passengers in a city.',
      prompt: 'Which draft requirements are **verifiable** as written, so that a tester can design a clear pass/fail test? Select all that apply.',
      choices: [
        'The app shall display the computed fare within 1 second after the passenger selects the origin and destination.',
        'The app shall be easy to use for senior citizens.',
        'When the passenger selects Student, Senior citizen or PWD, the app shall apply a 20% discount to the regular fare.',
        'The app shall support a large number of users.',
        'The app shall compute the fare from its stored fare matrix: the minimum fare for the first 4 km, plus the per-km rate for each additional km.',
        'The app should work offline whenever possible.'
      ],
      answer: [0, 2, 4],
      explanation: 'A verifiable requirement states a measurable criterion: a 1-second limit, a 20% discount for named passenger types, and a defined fare formula. "Easy to use", "a large number of users" and "whenever possible" cannot be tested. Rewrite them with numbers, for example "a first-time senior user gets a fare in under 1 minute without help" or "supports 2,000 concurrent users".' },

    { id: 'm1-075', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'easy', type: 'short',
      scenario: 'A provincial hospital\'s emergency room app lists the waiting patients. A nurse gives each patient a triage level from 1 (most critical) to 5. The doctor must always see the most critical waiting patient next, no matter when that patient arrived, and new patients keep arriving.',
      prompt: 'Which abstract data type should the app use to hold the waiting patients?',
      answer: ['priority queue', 'priority queues', 'priority-queue', 'PQ', 'min-priority queue', 'min priority queue', 'heap', 'min-heap', 'min heap', 'binary heap', 'binary min-heap', 'binary min heap', 'heap-based priority queue', 'heap based priority queue'],
      explanation: 'A priority queue always removes the element with the highest priority (here the lowest triage level), whatever its arrival time. It is usually implemented with a binary min-heap, so insert and remove take O(log n). A plain FIFO queue is wrong: a critical patient who arrived late would wait behind less urgent ones.' },

    { id: 'm1-076', module: 'm1', topic: 'Data Structures & Algorithms', difficulty: 'hard', type: 'mcq',
      scenario: 'A university enrollment system keeps about 40,000 student records in memory. During enrollment week there are thousands of adds and drops every hour. The system must (1) find a student by ID quickly, and (2) let the registrar print, in ID order, all students whose IDs fall between two values, such as 2023-00000 to 2023-99999.',
      prompt: 'Which data structure best meets both needs?',
      choices: [
        'Hash table keyed by student ID',
        'Sorted array searched with binary search',
        'Balanced binary search tree (for example a red-black tree) keyed by student ID',
        'Singly linked list kept in ID order'
      ],
      answer: 2,
      explanation: 'A balanced BST gives O(log n) search, insert and delete, and an in-order traversal returns keys in sorted order, so a range report costs O(log n + k). A hash table has O(1) average lookup but keeps no order, so the range report needs a full scan and a sort. A sorted array supports binary search and ranges, but each add or drop shifts elements in O(n). A linked list needs O(n) just to find a student.' },

    { id: 'm1-077', module: 'm1', topic: 'Software Testing', difficulty: 'medium', type: 'code',
      prompt: 'A bank\'s teller system has the `withdraw()` function below. Complete the Python `unittest` tests: a normal withdrawal, the boundary where the whole balance is withdrawn, and an overdraft that must be rejected. Each test must check the exact expected result.',
      lang: 'python',
      template: `import unittest

class InsufficientFunds(Exception):
    pass

def withdraw(balance, amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    if amount > balance:
        raise InsufficientFunds("not enough balance")
    return balance - amount

class WithdrawTest(unittest.{{1}}):
    def test_normal_withdrawal(self):
        self.{{2}}(withdraw(1000, 300), 700)

    def test_whole_balance_can_be_withdrawn(self):
        self.assertEqual(withdraw(1000, {{3}}), 0)

    def test_overdraft_is_rejected(self):
        with self.{{4}}(InsufficientFunds):
            withdraw(1000, 1001)

if __name__ == "__main__":
    unittest.main()`,
      blanks: { 1: ['TestCase'], 2: ['assertEqual'], 3: ['1000'], 4: ['assertRaises'] },
      bank: ['TestCase', 'TestSuite', 'assertEqual', 'assertTrue', 'assertRaises', 'assertIsNone', '999', '1000', '1001'],
      caseSensitive: true,
      explanation: 'Test classes extend `unittest.TestCase`, which the runner discovers; a `TestSuite` only groups tests. `assertEqual(a, b)` passes only if the two values are equal, while `assertTrue(x, 700)` would treat 700 as the failure message and pass for any non-zero result. The boundary value is 1000: withdrawing exactly the balance must succeed and leave 0 (999 would leave 1, and 1001 is the overdraft case). `with self.assertRaises(InsufficientFunds):` passes only if the block raises that exception.' },

    { id: 'm1-078', module: 'm1', topic: 'Object-Oriented Programming', difficulty: 'hard', type: 'short',
      scenario: 'In a jeepney fare app, a developer expects the program below to print `student 10.4` for a student passenger, but the output is different.',
      prompt: 'What exactly does this Java program print?',
      code: { lang: 'java', text: `class Passenger {
    double fare(double base) { return base; }
}
class Student extends Passenger {
    @Override
    double fare(double base) { return base * 0.8; }
}
class FareBox {
    static String label(Passenger p) { return "regular"; }
    static String label(Student s) { return "student"; }
}
public class Main {
    public static void main(String[] args) {
        Passenger p = new Student();
        System.out.println(FareBox.label(p) + " " + p.fare(13.0));
    }
}` },
      answer: ['regular 10.4'],
      explanation: 'Overloaded methods are chosen at **compile time** from the declared type of the argument. `p` is declared as `Passenger`, so `label(Passenger)` runs and gives "regular". Overridden methods are chosen at **run time** from the actual object, a `Student`, so `fare()` returns 13.0 × 0.8 = 10.4. To get "student", make the label an overridden instance method such as `p.label()`.' },

    { id: 'm1-079', module: 'm1', topic: 'Design Patterns', difficulty: 'medium', type: 'diagram',
      prompt: 'An online sari-sari store\'s `Checkout` must support GCash, cash on delivery and card payments, and new payment methods will be added later without editing `Checkout`. The design below applies a GoF pattern. Fill in the pattern role in each note and the relationship on dashed arrow 4.',
      diagram: {
        cols: 4, rows: 3,
        nodes: [
          { id: 'n1', col: 0, row: 0, shape: 'note', slot: 1 },
          { id: 'co', col: 1, row: 0, shape: 'class', title: 'Checkout', lines: ['- method: PaymentMethod', '+ pay(total)'] },
          { id: 'pm', col: 2, row: 0, shape: 'class', title: '«interface» PaymentMethod', lines: ['+ pay(amount): bool'] },
          { id: 'n2', col: 3, row: 0, shape: 'note', slot: 2 },
          { id: 'n3', col: 0, row: 2, shape: 'note', slot: 3 },
          { id: 'gc', col: 1, row: 2, shape: 'class', title: 'GCashPayment', lines: ['+ pay(amount): bool'] },
          { id: 'cd', col: 2, row: 2, shape: 'class', title: 'CashOnDelivery', lines: ['+ pay(amount): bool'] },
          { id: 'cp', col: 3, row: 2, shape: 'class', title: 'CardPayment', lines: ['+ pay(amount): bool'] }
        ],
        edges: [
          { from: 'co', to: 'pm', label: 'delegates pay()' },
          { from: 'gc', to: 'pm', slot: 4, dashed: true },
          { from: 'cd', to: 'pm', dashed: true },
          { from: 'cp', to: 'pm', dashed: true },
          { from: 'n1', to: 'co', arrow: 'none', dashed: true },
          { from: 'n2', to: 'pm', arrow: 'none', dashed: true },
          { from: 'n3', to: 'gc', arrow: 'none', dashed: true }
        ]
      },
      bank: ['Context', 'Strategy', 'Concrete strategy', 'Realization', 'Generalization', 'Subject', 'Concrete observer', 'Adapter'],
      answer: { 1: 'Context', 2: 'Strategy', 3: 'Concrete strategy', 4: 'Realization' },
      explanation: 'This is the Strategy pattern. `Checkout` is the Context: it holds a `PaymentMethod` and delegates `pay()` to it. `PaymentMethod` is the Strategy interface, and `GCashPayment`, `CashOnDelivery` and `CardPayment` are concrete strategies. A class implementing an interface is a Realization (dashed line, hollow triangle); Generalization is class inheritance. Adding Maya later means one new class, so `Checkout` stays closed for modification. Subject and observer roles belong to the Observer pattern, which broadcasts changes and does not fit here.' },

    { id: 'm1-080', module: 'm1', topic: 'Software Design Principles', difficulty: 'medium', type: 'mcq',
      scenario: 'A city\'s business permit system computes fees with the method below. Every time the city council adds a business category (for example "INTERNET_CAFE"), a developer must edit `computeFee()` and re-test every existing category.',
      code: { lang: 'java', text: `double computeFee(Business b) {
    switch (b.getCategory()) {
        case "SARI_SARI":  return 500;
        case "RESTAURANT": return 2500 + b.getSeats() * 20;
        case "WAREHOUSE":  return 4000 + b.getFloorArea() * 5;
        default: throw new IllegalArgumentException("Unknown category");
    }
}` },
      prompt: 'Which design principle does this code violate, and what is the best fix?',
      choices: [
        'Open/Closed Principle: define a `FeeRule` interface with one implementation per category, so a new category is a new class and tested code is not edited',
        'Liskov Substitution Principle: make each category a subclass of `Business` that throws an exception for fees it does not support',
        'Interface Segregation Principle: split `Business` into smaller interfaces such as `HasSeats` and `HasFloorArea`',
        'Single Responsibility Principle: move `computeFee()` unchanged into a separate `FeeUtils` class'
      ],
      answer: 0,
      explanation: 'The method is not closed for modification: every new category forces an edit to tested code, which violates the Open/Closed Principle. Replacing the switch with polymorphism (a `FeeRule` interface, one class per category, picked through a map or factory) lets new categories arrive as new classes. Moving the same switch into a utility class only relocates the problem, and subclasses that throw for unsupported operations would create a Liskov violation instead of fixing one.' },

    { id: 'm1-081', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'order',
      scenario: 'The national health insurer announces new fee rates, so a Seoul hospital\'s billing system must change. The system is under formal configuration management with an approved baseline.',
      prompt: 'Arrange the change control steps in the correct order.',
      items: [
        'Submit a change request describing the new fee rates',
        'Analyze the impact on modules, tests, cost and schedule',
        'The Change Control Board (CCB) approves the change',
        'Implement the change on a branch from the current baseline',
        'Run regression tests to verify the change',
        'Release, record the new baseline and close the change request'
      ],
      explanation: 'Formal change control runs: request, impact analysis, CCB decision, implementation, verification, then release with a new baseline and closure (status accounting records each step). Coding before approval bypasses change control, and the baseline is updated only after the change is verified.' },

    { id: 'm1-082', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'medium', type: 'multi',
      scenario: 'A provincial hospital is replacing its paper records. The board wants patient registration live in 3 months. Billing will be added 3 months later, then pharmacy, each built on top of the system already in use.',
      prompt: 'Which statements about this **incremental** delivery plan are true? Select all that apply.',
      choices: [
        'Staff use the core functions early, and their feedback can shape the later increments.',
        'Each new increment must be integrated and regression tested with the modules already in use.',
        'The overall architecture must be planned early enough that billing and pharmacy can be added without a rewrite.',
        'Detailed requirements for billing and pharmacy must be finished and frozen before registration development starts.',
        'Once registration is live, it no longer needs testing when billing is added.',
        'All three modules are released together at the end, as in big-bang delivery.'
      ],
      answer: [0, 1, 2],
      explanation: 'Incremental delivery puts useful parts into service early, so feedback shapes later increments; each increment must be integrated and regression tested with what already runs; and a sound early architecture keeps later increments from forcing a rewrite. Freezing every detailed requirement up front is Waterfall thinking, skipping regression tests risks breaking registration, and releasing everything at the end is big-bang delivery.' },

    { id: 'm1-083', module: 'm1', topic: 'UML Modeling', difficulty: 'easy', type: 'match',
      prompt: 'A hospital appointment system needs these models. Match each modeling need to the UML diagram that fits it best.',
      categories: ['Use case diagram', 'Class diagram', 'Sequence diagram', 'Activity diagram', 'State machine diagram', 'Deployment diagram'],
      items: [
        { text: 'Show which actors (patient, doctor, cashier) use which system services', cat: 0 },
        { text: 'Show Patient, Doctor and Appointment with their attributes and associations', cat: 1 },
        { text: 'Show, in time order, the messages between the mobile app, the scheduling service and the SMS gateway when booking', cat: 2 },
        { text: 'Show the request and response messages exchanged between the billing service and the insurer\'s claims API', cat: 2 },
        { text: 'Show the nurse\'s triage workflow, including decisions and steps done in parallel', cat: 3 },
        { text: 'Show how an appointment moves between Requested, Confirmed, Checked-in and Cancelled', cat: 4 },
        { text: 'Show how a lab result changes from Pending to Released to Amended, and which events cause each change', cat: 4 },
        { text: 'Show the web server, database server and clinic tablets the software runs on', cat: 5 }
      ],
      explanation: 'Use case diagrams show actors and the services they use; class diagrams show static structure; sequence diagrams show messages between participants in time order; activity diagrams show workflows with decisions and parallel steps; state machine diagrams show the states of one object and the events that change them; deployment diagrams show the hardware nodes the software runs on.' },

    { id: 'm1-084', module: 'm1', topic: 'Design Patterns', difficulty: 'medium', type: 'code',
      prompt: 'A Seoul district\'s disaster alert app sends messages through a `Notifier` interface. The vendor\'s `LegacySmsGateway` cannot be changed and has a different method. Complete the **object adapter** so that `SmsAdapter` is a `Notifier` and forwards each message to the gateway.',
      lang: 'python',
      template: `class Notifier:                    # what the app expects
    def send(self, mobile, message):
        raise NotImplementedError

class LegacySmsGateway:            # vendor class, cannot change
    def transmit(self, payload):
        print("SMS to", payload["to"], ":", payload["text"])

class SmsAdapter({{1}}):
    def __init__(self, gateway):
        self.gateway = gateway

    def send(self, mobile, message):
        self.gateway.{{2}}({"to": mobile, "text": message})

def broadcast(notifier, residents, alert):
    for mobile in residents:
        notifier.send(mobile, alert)

broadcast({{3}}(LegacySmsGateway()), ["010-1234-5678"], "Heavy rain alert: move to the nearest shelter")`,
      blanks: { 1: ['Notifier'], 2: ['transmit'], 3: ['SmsAdapter'] },
      bank: ['Notifier', 'LegacySmsGateway', 'transmit', 'send', 'SmsAdapter', 'broadcast'],
      caseSensitive: true,
      explanation: 'The adapter implements the target interface (`Notifier`), wraps the adaptee it receives in its constructor, and translates `send()` into the adaptee\'s `transmit()` call. The client passes an `SmsAdapter` to `broadcast()`. Calling `self.gateway.send(...)` would fail because the gateway has no `send` method, and `Notifier(...)` cannot take a gateway argument.' },

    { id: 'm1-085', module: 'm1', topic: 'Requirements Engineering', difficulty: 'hard', type: 'essay',
      scenario: 'A city government is building an online business permit portal. The mayor\'s office wants every permit approved within one day. The treasurer insists that a clerk checks every fee by hand before approval. Most business owners apply from phones on slow mobile data. The IT head has only short, vague notes from a single meeting.',
      prompt: 'You are the requirements engineer. Explain how you would gather, analyze, write and confirm the requirements, and how you would handle the conflict between the mayor\'s office and the treasurer.',
      keywords: [
        ['stakeholder', 'user class', 'persona'],
        ['interview', 'workshop', ' jad', 'observ', 'questionnaire', 'survey', 'focus group', 'shadow'],
        ['negotiat', 'priorit', 'trade off', 'compromise', 'moscow', 'win win'],
        ['measurable', 'quantif', 'verifiable', 'testable', 'non functional', 'nonfunctional'],
        ['prototyp', 'srs', 'specification', 'validat', 'review', 'sign off', 'traceab']
      ],
      model: 'First identify all stakeholders: the mayor\'s office, the treasurer and clerks, business owners and the IT team. Elicit needs through interviews with each group, a joint workshop (JAD) with the mayor\'s office and the treasurer, observation of clerks processing permits today, and a short survey of business owners. Analyze the conflict by finding the real goals: speed for applicants and correct fees for the city. Negotiate and prioritize, for example with MoSCoW: the system computes fees automatically and a clerk reviews only flagged or high-value applications, so most permits are still decided within one day. Write each need in an SRS with measurable, testable non-functional requirements, such as "the permit form loads in under 3 seconds on a 3G connection" and "95% of complete applications are decided within 1 working day". Finally, validate the requirements with a clickable prototype and a formal review, get sign-off, and keep a traceability matrix so later changes go through change control.',
      explanation: 'A strong answer identifies the stakeholders, uses several elicitation techniques, negotiates and prioritizes the competing goals, writes measurable non-functional requirements in an SRS, and validates them with a prototype or review before sign-off.' },

    // ---------- Real incidents and Korean/international cases ----------
    { id: 'm1-086', module: 'm1', topic: 'Software Engineering & SDLC Models', difficulty: 'hard', type: 'mcq',
      scenario: 'On 4 June 1996, the first Ariane 5 rocket (Flight 501) broke up about 40 seconds after launch. Its inertial reference software was reused from Ariane 4, where it had worked well. On Ariane 5, a 64-bit floating-point value related to horizontal velocity was converted to a 16-bit signed integer. The value was larger than any value Ariane 4 had produced, so the conversion overflowed. The error was not handled, and it shut down both the main and the backup inertial units, which ran the same software.',
      prompt: 'Which practice would most likely have prevented this failure?',
      choices: [
        'Add a third inertial unit that runs the same software, for more redundancy',
        'Verify and validate the reused module again against Ariane 5\'s own requirements, for example by testing it with simulated Ariane 5 flight data',
        'Run the Ariane 4 unit tests again, because the module had passed them before',
        'Rewrite the module in a newer programming language'
      ],
      answer: 1,
      explanation: 'Reused software carries the assumptions of its old system. Here the assumption was that the horizontal value always fits in 16 bits, which was true only for Ariane 4. Verifying and validating the reused module against the new requirements and realistic Ariane 5 flight data would have exposed the overflow before launch. A third unit with the same software would fail in the same way (a common-mode failure), exactly as the backup unit did. Old Ariane 4 tests use old data, so they pass again and prove nothing about Ariane 5.' },

    { id: 'm1-087', module: 'm1', topic: 'Software Design Principles', difficulty: 'medium', type: 'mcq',
      scenario: 'NASA lost the Mars Climate Orbiter in September 1999. Ground software built by one team produced thruster impulse data in pound-force seconds (imperial units). Navigation software built by another team expected newton-seconds (metric units), as the interface specification required. The small error built up during the long cruise, the orbiter approached Mars far lower than planned, and it was lost.',
      prompt: 'Which practice addresses the root cause most directly?',
      choices: [
        'Raise the cohesion inside each module so that each one does a single job',
        'Make the interface contract explicit, including the unit of every value, and check both sides against it in integration testing',
        'Merge the two programs into one large module so that no interface is needed',
        'Add more comments inside the navigation module'
      ],
      answer: 1,
      explanation: 'Each program worked correctly by its own assumptions. The fault was at the **interface** between them, where the units did not match the specification. An explicit interface contract (units stated for every value, or unit-checked data types) plus integration tests that exchange real data across the interface would catch the mismatch. Higher cohesion is good design, but each module was already correct inside. Merging the programs only raises coupling and is not realistic for two separate teams.' },

    { id: 'm1-088', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'hard', type: 'multi',
      scenario: 'On 1 August 2012, Knight Capital, a US trading firm, deployed new trading code to its 8 order servers by hand. A technician missed one server. The new code reused an old flag that had once switched on a retired feature called Power Peg, and the Power Peg code was still in the system. On the missed server, the flag switched the old code back on, and it sent millions of unintended orders. Knight lost more than USD 400 million in about 45 minutes.',
      prompt: 'Which practices would have prevented this failure or made it much less likely? Select all that apply.',
      choices: [
        'Automate deployment and verify that every server runs the same approved release (a configuration audit)',
        'Remove retired code from the codebase instead of leaving it dormant',
        'Give new behaviour a new flag instead of reusing the flag of an old feature',
        'Copy files to production servers by hand, because a person checks each step',
        'Skip code review so that the release reaches the servers before the market opens',
        'Add more servers so that the load is spread more widely'
      ],
      answer: [0, 1, 2],
      explanation: 'The failure combined a configuration management gap and a maintenance mistake. An automated, repeatable deployment with a configuration audit would show that one server still ran old code. Deleting retired code and never reusing an old flag\'s meaning would leave nothing dangerous to switch back on. The manual copy was the cause, not a safeguard. Skipping review removes a check, and more servers do nothing about the wrong code on one of them.' },

    { id: 'm1-089', module: 'm1', topic: 'Software Quality, Maintenance & Configuration Management', difficulty: 'medium', type: 'order',
      scenario: 'On 19 July 2024, a faulty content update for CrowdStrike\'s Falcon security sensor reached Windows computers worldwide without a staged rollout. Microsoft estimated that about 8.5 million Windows devices crashed. CrowdStrike later said it would release such updates in stages. A Seoul subway card app team wants the same protection for its own app updates.',
      prompt: 'Arrange the steps of a staged (canary) rollout in the correct order.',
      items: [
        'Pass the automated tests in a staging environment that mirrors production',
        'Release the update to a small canary group, such as 1% of users',
        'Monitor crash and error rates against agreed health thresholds',
        'Widen the rollout step by step, such as 10% and then 50%, while the metrics stay healthy',
        'Release the update to all users'
      ],
      explanation: 'A staged rollout limits the damage of a bad release. The update first passes tests in a production-like staging environment, then goes to a small canary group. The team watches crash and error rates, and widens the rollout only while they stay within the thresholds. If a threshold is broken, the rollout stops and the update is rolled back, so only a few users are affected. Releasing to everyone at once, as in the 2024 incident, turns one bad file into a worldwide outage.' },

    { id: 'm1-090', module: 'm1', topic: 'Software Testing', difficulty: 'medium', type: 'short',
      scenario: 'Course registration at a Korean university opens at 10:00. About 20,000 students log in within the first minute, and the new registration system freezes. The team had checked every function carefully, but always with fewer than 50 users at a time.',
      prompt: 'Name the type of performance testing that checks whether a system meets its response-time goals under the **expected peak** number of concurrent users. (Two words.)',
      answer: ['load testing', 'load test'],
      explanation: 'Load testing measures behaviour under the expected workload, here about 20,000 students at 10:00. The team tested only functions with a few users, so the performance problem stayed hidden. Stress testing is different: it pushes the system beyond its expected peak to find the breaking point and see how it fails and recovers.' },

    { id: 'm1-091', module: 'm1', topic: 'Software Design Principles', difficulty: 'hard', type: 'essay',
      scenario: 'Between 1985 and 1987, the Therac-25 radiation therapy machine gave massive overdoses to at least six patients, and some of them died. Earlier models in the same product line had physical safety locks that stopped a dangerous beam on their own. The Therac-25 relied on its control software alone. Part of that software came from the earlier models. Some overdoses happened only when an experienced operator changed the treatment settings very quickly.',
      prompt: 'Explain which software engineering failures led to these accidents and which practices would have prevented them.',
      keywords: [
        ['race condition', 'concurren', 'synchroniz', 'timing', 'shared data', 'shared variable', 'mutual exclusion', 'mutex'],
        ['interlock', 'hardware', 'defense in depth', 'defence in depth', 'independent', 'redundan', 'fail safe', 'backup'],
        ['reus', 'legacy', 'inherited', 'carried over', 'assumption'],
        ['test', 'review', 'inspect', 'formal', 'hazard analysis', 'safety analysis', 'fault tree', 'fmea', 'verif', 'validat']
      ],
      model: 'First, the software had a race condition. When the operator edited the settings quickly, concurrent tasks used shared data before it was fully updated, so the beam fired with the wrong configuration. Proper synchronization, such as a mutex, and timing analysis would prevent this. Second, the designers removed the hardware interlocks and trusted the software alone. A safety-critical system needs defense in depth: independent hardware safeguards that fail safe even when the software is wrong. Third, code was reused from earlier models without checking it again. The old hardware interlocks had hidden its bugs, so reused code must be re-analyzed under the new design\'s assumptions. Finally, there was too little independent review, hazard analysis and testing of unusual operator sequences. Code inspection, a fault tree analysis and tests of very fast input would have found the faults before patients were harmed.',
      explanation: 'A strong answer names the race condition and the need for synchronization, the removal of independent hardware safeguards (defense in depth), the risk of reusing code without re-verification, and the lack of hazard analysis, review and testing.' }
  );
})(window.TOPCIT = window.TOPCIT || { modules: [], questions: [] });
