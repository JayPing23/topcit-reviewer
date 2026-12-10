(function (T) {
  var M = 'm2';
  var T1 = 'Database Concepts & Architecture',
      T2 = 'Data Modeling & ER Diagrams',
      T3 = 'Relational Model & Integrity',
      T4 = 'Normalization',
      T5 = 'SQL: DDL, DCL & DML',
      T6 = 'SQL: Joins, Subqueries & Aggregation',
      T7 = 'Transactions & Concurrency Control',
      T8 = 'Indexing, Recovery & Performance',
      T9 = 'Data Warehouse & OLAP',
      T10 = 'Big Data & NoSQL',
      T11 = 'Data Analytics, AI & Machine Learning';

  // Sample data shared by the SQL result questions in topic 6.
  var SAMPLE = 'Sample tables:\n' +
    '`department(dept_id, dept_name, location)`: (10, Sales, Manila), (20, IT, Cebu), (30, HR, Manila), (40, Finance, Davao)\n' +
    '`employee(emp_id, name, dept_id, salary, manager_id)`: (1, Ana, 10, 30000, NULL), (2, Ben, 10, 25000, 1), (3, Cara, 20, 40000, 1), (4, Dan, 20, 35000, 3), (5, Eli, NULL, 20000, 1)';

  T.modules.push({
    id: 'm2',
    code: 'M2',
    title: 'Data Understanding & Utilization',
    desc: 'Designing, querying, protecting and analyzing data: from ER models, normalization and SQL to transactions, data warehouses, NoSQL and machine learning.',
    topics: [T1, T2, T3, T4, T5, T6, T7, T8, T9, T10, T11],
    notes: [
      { topic: T1,
        summary: 'A database management system (DBMS) replaces separate application files with one shared, integrated, controlled store of data. The ANSI/SPARC three-schema architecture separates how users see data from how it is logically organized and how it is physically stored, which gives data independence.',
        points: [
          '**File system problems**: data redundancy and inconsistency, program-data dependence (each program defines its own file layout), hard concurrent access, weak security and integrity, difficult recovery.',
          '**DBMS functions**: definition (DDL), manipulation (DML) and control (DCL: integrity, security, concurrency control, recovery).',
          '**External level**: individual user views (external schemas / subschemas); there can be **many** of them.',
          '**Conceptual level**: one logical description of the whole database for the organization: entities, relationships, constraints, independent of storage.',
          '**Internal level**: one physical description: record layout, indexes, access paths, file organization.',
          '**Logical data independence**: change the conceptual schema (e.g. add a column or table) without changing external schemas or application programs. Provided by the external/conceptual mapping.',
          '**Physical data independence**: change the internal schema (add an index, move files, change storage structure) without changing the conceptual schema. Provided by the conceptual/internal mapping. It is easier to achieve than logical independence.',
          '**Data dictionary / system catalog**: stores metadata (data about data) such as table and column definitions, constraints, users and privileges; maintained by the DBMS itself.',
          '**DBA (database administrator)**: defines schemas and storage structures, grants authority, plans backup and recovery, monitors and tunes performance.'
        ],
        terms: [
          ['Schema', 'The description (structure) of the database; changes rarely.'],
          ['Instance', 'The actual data stored in the database at a given moment.'],
          ['Metadata', 'Data about data, e.g. column names, types and constraints.'],
          ['Data independence', 'Changing a schema at one level without forcing changes at the level above.'],
          ['System catalog', 'The data dictionary that the DBMS keeps about its own objects.'],
          ['Mapping', 'The correspondence between two schema levels (external/conceptual, conceptual/internal).']
        ],
        tip: 'Adding an index or moving data to another disk is **physical** independence; adding a column to a table without breaking existing views or programs is **logical** independence.' },

      { topic: T2,
        summary: 'Data modeling turns business requirements into a database design in steps: a DBMS-independent conceptual model (ER diagram), a logical model (relations, keys, normalization) and a physical model for a specific DBMS. The ER diagram shows entities, attributes and relationships with their cardinality and participation.',
        points: [
          '**Phases**: requirements analysis, then conceptual modeling (ERD, DBMS-independent), then logical modeling (relational schema, keys, normalization), then physical modeling (data types, indexes, partitioning, storage for a specific DBMS).',
          '**Entity**: a thing of interest with instances (rectangle). **Strong entity** has its own key; **weak entity** (double rectangle) has no full key of its own and is identified through its owner by an identifying relationship (double diamond) plus a partial key.',
          '**Attribute types (Chen)**: key attribute (underlined), composite (e.g. address = street + city), multivalued (e.g. phone numbers, double oval), derived (e.g. age from birth_date, dashed oval).',
          '**Relationship**: an association between entities (diamond); degree can be unary (recursive), binary or ternary.',
          '**Cardinality**: 1:1, 1:N, M:N. In Chen notation the label next to each entity tells how many of that entity take part.',
          '**Participation**: total (every instance must participate, double line) or partial (single line).',
          '**Mapping to tables**: 1:N, put the foreign key on the N side; 1:1, put the foreign key on either side (prefer the total-participation side); M:N, create a separate **associative (bridge, intersection) table** whose key combines both foreign keys and which holds relationship attributes such as grade or hours.',
          'A multivalued attribute becomes its own table; a composite attribute is stored as its component columns; a derived attribute is usually computed, not stored.'
        ],
        terms: [
          ['Entity', 'A distinguishable object (person, place, event) about which data is kept.'],
          ['Weak entity', 'An entity that depends on an owner entity for its identification.'],
          ['Associative entity', 'An entity/table created to resolve an M:N relationship; also called a bridge or junction table.'],
          ['Cardinality', 'The maximum number of instances of one entity related to an instance of another (1:1, 1:N, M:N).'],
          ['Participation', 'Whether every instance must take part in a relationship (total) or not (partial).'],
          ['Derived attribute', 'An attribute whose value is calculated from other attributes, e.g. age from birth_date.']
        ],
        tip: 'An M:N relationship can never be stored directly in two tables: look for the answer that creates a third (associative) table with both foreign keys.' },

      { topic: T3,
        summary: 'The relational model stores data in relations (tables) of tuples (rows) and attributes (columns). Keys identify tuples and link relations, integrity constraints keep the data valid, and relational algebra defines the operations that SQL is built on.',
        points: [
          '**Relation** = table, **tuple** = row, **attribute** = column, **domain** = set of allowed atomic values for an attribute.',
          '**Degree** = number of attributes (columns); **cardinality** = number of tuples (rows). Degree is fixed by the schema; cardinality changes with the data.',
          'Properties of a relation: no duplicate tuples, tuples are unordered, attributes are unordered, every value is atomic.',
          '**Superkey**: any set of attributes that uniquely identifies a tuple. **Candidate key**: a minimal superkey (uniqueness + minimality). **Primary key**: the candidate key chosen. **Alternate key**: the other candidate keys. **Foreign key**: attribute(s) referring to a primary (or candidate) key of another or the same relation.',
          '**Entity integrity**: no part of a primary key may be NULL.',
          '**Referential integrity**: a foreign key value must match an existing primary key value in the referenced relation, or be NULL. Actions on delete/update: RESTRICT/NO ACTION, CASCADE, SET NULL, SET DEFAULT.',
          '**Domain integrity**: every value must come from its attribute domain (data type, range, CHECK list).',
          '**Relational algebra**: select σ (rows by condition), project π (columns, removes duplicates), join ⋈ (combine related tuples), union ∪, difference −, intersection ∩, Cartesian product ×, division ÷.',
          '**Union, difference and intersection** require union-compatible relations: same degree and compatible domains, attribute by attribute.'
        ],
        terms: [
          ['Domain', 'The set of permitted atomic values of an attribute.'],
          ['Degree', 'Number of attributes of a relation.'],
          ['Cardinality (of a relation)', 'Number of tuples in a relation.'],
          ['Candidate key', 'A minimal set of attributes that uniquely identifies each tuple.'],
          ['Foreign key', 'An attribute that references the key of another (or the same) relation.'],
          ['Union-compatible', 'Two relations with the same degree and matching domains.']
        ],
        tip: 'Do not mix up the two meanings of cardinality: in ER modeling it is 1:1/1:N/M:N, in the relational model it is the number of rows.' },

      { topic: T4,
        summary: 'Normalization removes redundancy and the insert, update and delete anomalies it causes by decomposing relations according to functional dependencies. Each normal form removes one kind of problem dependency; denormalization deliberately adds some redundancy back for read performance.',
        points: [
          '**Anomalies**: insertion (cannot record a fact without an unrelated fact), update (the same fact stored in many rows becomes inconsistent), deletion (deleting one fact loses another).',
          '**Functional dependency** X → Y: each X value determines exactly one Y value. **Partial dependency**: a non-key attribute depends on only part of a composite key. **Transitive dependency**: key → B → C where B is not a key.',
          '**1NF**: all values atomic, no repeating groups.',
          '**2NF**: 1NF and no partial dependency (every non-key attribute depends on the whole key). A 1NF relation whose candidate keys are all single columns is automatically in 2NF.',
          '**3NF**: 2NF and no transitive dependency of non-key attributes on the key.',
          '**BCNF**: every determinant is a candidate key (stricter than 3NF; a 3NF relation can still violate BCNF when a determinant that is not a candidate key, such as professor -> course where professor is only part of a key, determines part of another candidate key).',
          '**4NF**: BCNF and no non-trivial multivalued dependency (two independent multi-valued facts stored in one table).',
          '**5NF (project-join NF)**: no join dependency that is not implied by the candidate keys.',
          'Decompositions must be **lossless-join** (joining the parts gives back exactly the original) and should be dependency-preserving.',
          '**Denormalization**: intentionally adding redundancy (duplicated columns, merged tables, summary tables) to reduce joins and speed up reads, at the cost of extra update work and integrity risk; common in data warehouses.'
        ],
        terms: [
          ['Functional dependency', 'X → Y: the value of X determines the value of Y.'],
          ['Determinant', 'The left-hand side X of a functional dependency.'],
          ['Partial dependency', 'A non-key attribute depends on part of a composite key.'],
          ['Transitive dependency', 'A non-key attribute depends on the key through another non-key attribute.'],
          ['Multivalued dependency', 'X →→ Y: one X value is associated with a set of Y values independent of other attributes.'],
          ['Denormalization', 'Deliberately adding redundancy to improve query performance.']
        ],
        tip: 'Remember "the key (1NF), the whole key (2NF), and nothing but the key (3NF)". Partial means part of a composite key; transitive means through another non-key column.' },

      { topic: T5,
        summary: 'SQL commands fall into four groups: DDL defines structure, DML works with the rows, DCL controls privileges and TCL controls transactions. Constraints declared in DDL enforce the integrity rules, and views give users a safe, simplified window on the data.',
        points: [
          '**DDL**: CREATE, ALTER, DROP, TRUNCATE, RENAME. Works on structure (tables, views, indexes).',
          '**DML**: SELECT, INSERT, UPDATE, DELETE. Works on rows. (Some books list SELECT separately as DQL.)',
          '**DCL**: GRANT and REVOKE privileges. `WITH GRANT OPTION` lets the grantee pass the privilege on. Syntax: `GRANT SELECT ON t TO u;` and `REVOKE SELECT ON t FROM u;`.',
          '**TCL**: COMMIT (make changes permanent), ROLLBACK (undo since the last commit or to a savepoint), SAVEPOINT.',
          '**Constraints**: PRIMARY KEY (unique + not null), FOREIGN KEY ... REFERENCES parent(col) (optionally ON DELETE CASCADE / SET NULL), UNIQUE (usually allows NULL), NOT NULL, CHECK, DEFAULT.',
          '**DELETE** removes chosen rows (WHERE allowed) and is DML; **TRUNCATE** removes all rows quickly, keeps the structure, has no WHERE, and is DDL; **DROP** removes the table structure and its data.',
          '`ALTER TABLE` can ADD a column or constraint, MODIFY/ALTER a column, or DROP a column.',
          'Test NULL with `IS NULL` / `IS NOT NULL`; `col = NULL` is never true.',
          '**View**: a virtual table defined by a stored SELECT; stores no data of its own (unless materialized). Used to simplify queries, hide columns or rows for security, and support logical data independence. Views with joins, aggregates, DISTINCT or GROUP BY are generally not updatable.'
        ],
        terms: [
          ['DDL', 'Data Definition Language: CREATE, ALTER, DROP, TRUNCATE.'],
          ['DML', 'Data Manipulation Language: SELECT, INSERT, UPDATE, DELETE.'],
          ['DCL', 'Data Control Language: GRANT, REVOKE.'],
          ['TCL', 'Transaction Control Language: COMMIT, ROLLBACK, SAVEPOINT.'],
          ['View', 'A named virtual table based on a query.'],
          ['WITH GRANT OPTION', 'Lets the receiver of a privilege grant it to others.']
        ],
        tip: 'TRUNCATE looks like DELETE but is classified as **DDL**. GRANT uses TO; REVOKE uses FROM.' },

      { topic: T6,
        summary: 'SELECT queries combine tables with joins, summarize rows with aggregate functions and GROUP BY, and nest queries as subqueries. Most exam traps come from NULL handling and from the order in which the clauses are logically processed.',
        points: [
          '**INNER JOIN**: only matching rows. **LEFT/RIGHT OUTER JOIN**: all rows of the left/right table, with NULLs where there is no match. **FULL OUTER JOIN**: all rows of both. **CROSS JOIN**: Cartesian product (m x n rows). **Self join**: a table joined to itself with two aliases, e.g. employee and manager.',
          '**COUNT(*)** counts all rows; **COUNT(col)** skips NULLs; **COUNT(DISTINCT col)** counts distinct non-NULL values. SUM, AVG, MIN, MAX ignore NULLs (AVG = sum of non-NULL values / number of non-NULL values).',
          '**WHERE** filters rows before grouping and cannot contain aggregates; **HAVING** filters groups after GROUP BY. Every non-aggregated SELECT column must appear in GROUP BY.',
          '**Logical processing order**: FROM (and JOIN) → WHERE → GROUP BY → HAVING → SELECT → ORDER BY. So a SELECT alias can be used in ORDER BY but not in WHERE.',
          '**Subqueries**: scalar (one value; use with =, >), multi-row (IN, ANY, ALL), correlated (refers to the outer row; typical with EXISTS).',
          '**NOT IN trap**: if the subquery returns any NULL, `x NOT IN (...)` is never true, so no rows come back. NOT EXISTS does not have this problem.',
          '**UNION** removes duplicate rows; **UNION ALL** keeps them (and is faster). INTERSECT and EXCEPT/MINUS also exist.',
          '**DISTINCT** removes duplicate result rows; **ORDER BY** sorts (ASC is the default).',
          '**LIKE** wildcards: `%` = any sequence of characters (including none), `_` = exactly one character.'
        ],
        terms: [
          ['Outer join', 'A join that keeps unmatched rows and fills missing columns with NULL.'],
          ['Self join', 'A join of a table with itself using two aliases.'],
          ['Aggregate function', 'COUNT, SUM, AVG, MIN, MAX: one value per group.'],
          ['Correlated subquery', 'A subquery that references a column of the outer query.'],
          ['HAVING', 'Condition applied to groups after aggregation.'],
          ['UNION ALL', 'Set union that keeps duplicate rows.']
        ],
        tip: 'Before computing a result, cross out NULLs: they disappear from COUNT(col), AVG and inner joins, and one NULL inside NOT IN empties the whole result.' },

      { topic: T7,
        summary: 'A transaction is a logical unit of work that must satisfy ACID. Concurrency control (locking, two-phase locking, timestamp ordering) lets many transactions run at once while preventing anomalies such as lost updates and dirty reads; isolation levels trade consistency against concurrency.',
        points: [
          '**ACID**: Atomicity (all or nothing; undo on failure), Consistency (from one valid state to another; constraints hold), Isolation (concurrent transactions do not see each other\'s partial work), Durability (committed changes survive crashes; log and redo).',
          '**States**: Active → Partially committed (last statement executed) → Committed. On an error the transaction goes from Active or Partially committed to Failed, then Aborted (rolled back), after which it is restarted or killed.',
          '**Lost update**: two transactions update the same item and one overwrites the other. **Dirty read**: reading data written by a transaction that later rolls back. **Non-repeatable read**: re-reading a row gives a different value because another transaction updated it and committed. **Phantom read**: re-running a range query returns new rows inserted by another transaction.',
          '**Isolation levels (ANSI)**: READ UNCOMMITTED (dirty reads possible), READ COMMITTED (no dirty reads), REPEATABLE READ (no dirty or non-repeatable reads; phantoms possible), SERIALIZABLE (none of the three). Higher level = more consistency, less concurrency.',
          '**Locks**: shared (S) for reading, compatible with other S locks; exclusive (X) for writing, compatible with nothing. Larger lock granularity means less overhead but less concurrency.',
          '**Two-phase locking (2PL)**: a growing phase (acquire locks, release none) then a shrinking phase (release locks, acquire none). Guarantees conflict serializability but **does not prevent deadlock**. Strict 2PL holds X locks until commit, avoiding cascading rollbacks.',
          '**Deadlock**: transactions wait for each other in a cycle. Handled by prevention (wait-die, wound-wait), detection (cycle in a wait-for graph, then roll back a victim) or timeouts.',
          '**Timestamp ordering**: each transaction gets a timestamp at start; conflicting operations must follow timestamp order, otherwise the late transaction is rolled back and restarted. No locks are used, so there is no deadlock.'
        ],
        terms: [
          ['Transaction', 'A logical unit of work that is committed or rolled back as a whole.'],
          ['Schedule', 'The interleaved order of operations of concurrent transactions.'],
          ['Serializable', 'A schedule whose effect equals some serial (one-at-a-time) execution.'],
          ['Shared lock', 'Read lock; many transactions can hold it together.'],
          ['Exclusive lock', 'Write lock; only one transaction can hold it.'],
          ['Deadlock', 'A cycle of transactions each waiting for a lock held by another.']
        ],
        tip: 'Memorize the isolation table as a staircase: each level up removes one anomaly (dirty, then non-repeatable, then phantom).' },

      { topic: T8,
        summary: 'Indexes speed up searching at the cost of storage and slower writes, and the optimizer decides when to use them. Recovery uses the log, checkpoints and backups to bring the database back to a consistent state after a failure.',
        points: [
          '**Index**: a separate structure mapping key values to row locations; speeds WHERE, JOIN and ORDER BY, but costs space and slows INSERT, UPDATE and DELETE.',
          '**B-tree / B+tree**: balanced trees with O(log n) search. In a B+tree all data pointers are in the leaf nodes and the leaves are linked, so **range queries** (BETWEEN, <, >) and ordered scans are efficient. Most DBMS indexes are B+trees.',
          '**Hash index**: very fast equality lookups (=), but useless for ranges and sorting.',
          '**Clustered index**: the table rows themselves are stored in index-key order, so a table can have **at most one**. **Non-clustered index**: a separate structure with pointers; a table can have many.',
          '**When indexes hurt or are not used**: small tables, low-cardinality columns (e.g. gender) on B-trees, write-heavy tables, queries that return a large share of the rows, a function on the column (`UPPER(name) = ...`) or a leading wildcard (`LIKE \'%son\'`).',
          '**Query optimization**: the cost-based optimizer uses statistics to choose access paths, join order and join method (nested loop, hash, sort-merge); `EXPLAIN` shows the plan. Apply selections and projections early, before joins.',
          '**Write-ahead logging (WAL)**: a log record must reach stable storage before the changed data page is written.',
          '**Log-based recovery** (immediate update): after a crash, **REDO** transactions that have a commit record in the log and **UNDO** those that do not. Deferred update needs only redo.',
          '**Checkpoint**: periodically forces modified buffers to disk and writes a checkpoint record, so recovery starts from the last checkpoint; transactions committed before it need no action.',
          '**Backups**: full (everything); incremental (changes since the last backup of any type; small backups, restore = full + every incremental in order); differential (changes since the last full; restore = full + the latest differential).'
        ],
        terms: [
          ['B+tree', 'Balanced tree index with all keys in linked leaf nodes.'],
          ['Clustered index', 'Index that fixes the physical order of the table rows.'],
          ['Optimizer', 'DBMS component that chooses the cheapest execution plan.'],
          ['WAL', 'Write-ahead logging: log before data.'],
          ['Checkpoint', 'A log marker written after modified pages are flushed; recovery starts from it, going further back only to undo transactions still active at the checkpoint.'],
          ['Differential backup', 'Copy of everything changed since the last full backup.']
        ],
        tip: 'Recovery questions: anything committed after the checkpoint is redone, anything not committed is undone, anything committed before the checkpoint is left alone.' },

      { topic: T9,
        summary: 'A data warehouse integrates historical data from operational systems for analysis (OLAP), not for daily transactions (OLTP). Data arrives through ETL, is organized in star or snowflake schemas of facts and dimensions, and is explored with OLAP operations and data mining.',
        points: [
          '**OLTP**: many short INSERT/UPDATE transactions on current, detailed data; normalized tables; many users; fast response per transaction. **OLAP**: complex, read-mostly queries over large historical and summarized data; denormalized schemas; analysts and managers.',
          '**Data warehouse (Inmon)**: subject-oriented, integrated, time-variant, non-volatile.',
          '**ETL**: Extract from sources (OLTP databases, ERP, files), Transform in a staging area (cleanse, standardize, remove duplicates, integrate, aggregate, assign surrogate keys), Load into the warehouse (initial load, then periodic incremental loads). ELT loads first and transforms inside the target.',
          '**Data mart**: a smaller, subject- or department-specific subset (e.g. sales); dependent marts are fed from the warehouse.',
          '**Star schema**: one central **fact table** (numeric measures such as quantity and sales_amount plus foreign keys) joined directly to denormalized **dimension tables** (date, product, store, customer). Simple, few joins, fast.',
          '**Snowflake schema**: dimension tables are normalized into sub-dimensions (product → category → department): less redundancy but more joins. A **galaxy** (fact constellation) has several fact tables sharing dimensions.',
          '**OLAP operations**: roll-up (aggregate up a hierarchy, month → quarter, or drop a dimension), drill-down (the reverse, year → month), slice (fix one dimension to one value, e.g. year = 2025), dice (select a sub-cube using conditions on two or more dimensions), pivot (rotate the axes of the view).',
          '**Data mining tasks**: classification, regression/prediction, clustering, association rules (market basket analysis; support and confidence), anomaly detection, sequential patterns.'
        ],
        terms: [
          ['Fact table', 'Central table holding measures and foreign keys to dimensions.'],
          ['Dimension table', 'Descriptive context (who, what, where, when) used to filter and group facts.'],
          ['Grain', 'The level of detail of one fact row, e.g. one product per store per day.'],
          ['Data mart', 'A departmental subset of warehouse data.'],
          ['ETL', 'Extract, Transform, Load.'],
          ['Association rule', 'If-then pattern such as {bread} → {butter} with support and confidence.']
        ],
        tip: 'Slice fixes **one** dimension; dice restricts **two or more**. Roll-up goes to coarser detail, drill-down to finer detail.' },

      { topic: T10,
        summary: 'Big data is too large, fast or varied for a single traditional database, so it is stored and processed on clusters with tools such as Hadoop and Spark. NoSQL databases relax the relational model and strict ACID guarantees to scale out, a trade-off described by the CAP theorem and BASE.',
        points: [
          '**5V**: Volume (size), Velocity (speed of generation and processing), Variety (structured, semi-structured, unstructured), Veracity (trustworthiness and quality), Value (business usefulness).',
          '**HDFS**: distributed file system; the NameNode keeps metadata, DataNodes store blocks (128 MB by default) replicated 3 times by default; write once, read many.',
          '**MapReduce**: Map turns each input split into key-value pairs (word count: (word, 1)), shuffle and sort group them by key, Reduce aggregates each group (sums the counts). YARN manages cluster resources.',
          '**Spark**: in-memory processing with RDDs and DataFrames, so it is much faster than disk-based MapReduce for iterative jobs (machine learning) and interactive queries; includes Spark SQL, Streaming, MLlib and GraphX.',
          '**Key-value** (Redis, Riak, Memcached): simple get/put by key; caches, sessions, shopping carts.',
          '**Document** (MongoDB, CouchDB): JSON/BSON documents with flexible schema; catalogs, content, user profiles.',
          '**Column-family / wide-column** (Cassandra, HBase): rows with dynamic column families; huge write-heavy and time-series data.',
          '**Graph** (Neo4j, Amazon Neptune): nodes and edges; social networks, recommendations, fraud rings.',
          '**CAP theorem**: a distributed system cannot guarantee Consistency, Availability and Partition tolerance all at once; since network partitions must be tolerated, during a partition it must choose consistency or availability.',
          '**BASE** (Basically Available, Soft state, Eventually consistent) vs **ACID**. **Sharding** = horizontal partitioning of data across nodes by a shard key (scale out); **replication** = keeping copies on several nodes for availability, fault tolerance and read scaling.'
        ],
        terms: [
          ['Scale out', 'Add more machines (horizontal scaling), as opposed to a bigger machine (scale up).'],
          ['Shard key', 'The attribute used to decide which node stores a record.'],
          ['Eventual consistency', 'Replicas converge to the same value if no new updates arrive.'],
          ['NameNode', 'HDFS master that stores the file system metadata.'],
          ['RDD', 'Resilient Distributed Dataset, the core in-memory data abstraction of Spark.'],
          ['Polyglot persistence', 'Using different database types for different parts of one system.']
        ],
        tip: 'Match the data shape to the NoSQL type: lookup by key = key-value, JSON objects = document, massive writes by row key and time = column-family, relationships = graph.' },

      { topic: T11,
        summary: 'Analytics moves from describing what happened to prescribing what to do, and machine learning builds the predictive models. Models must be evaluated on unseen data with the right metric, and results are only as good as the quality and governance of the data behind them.',
        points: [
          '**Descriptive** (what happened: reports, dashboards), **diagnostic** (why it happened: drill-down, correlation), **predictive** (what will happen: forecasting models), **prescriptive** (what should we do: optimization, recommended actions).',
          '**Supervised learning** uses labeled data: **classification** predicts a category (spam / not spam), **regression** predicts a continuous number (price). Examples: decision tree, k-NN, logistic and linear regression, SVM.',
          '**Unsupervised learning** has no labels: **clustering** (k-means, hierarchical), association rules (Apriori), dimensionality reduction (PCA). **Reinforcement learning**: an agent learns a policy by trial and error from rewards.',
          '**Train/test split** (e.g. 80/20): fit on the training set, evaluate on the unseen test set; use a validation set or k-fold cross-validation for tuning.',
          '**Overfitting**: very good on training data, poor on test data (memorizes noise, high variance); fix with more data, simpler model, regularization, pruning, early stopping. **Underfitting**: poor on both (too simple, high bias).',
          '**Confusion matrix**: TP, FP, FN, TN. Accuracy = (TP + TN) / total; Precision = TP / (TP + FP); Recall (sensitivity) = TP / (TP + FN); F1 = 2PR / (P + R).',
          'Accuracy misleads on imbalanced data. Favor **recall** when missing a positive is costly (disease, fraud); favor **precision** when false alarms are costly (spam filter).',
          '**Charts**: bar = compare categories; line = trend over time; histogram = distribution of one numeric variable; scatter plot = relationship between two numeric variables; pie = parts of a whole (few categories); box plot = spread and outliers.',
          '**Data quality dimensions**: accuracy, completeness, consistency, timeliness, validity, uniqueness. **Data governance**: policies, standards, roles (data owner, data steward), metadata and privacy compliance (Philippine Data Privacy Act of 2012, RA 10173).'
        ],
        terms: [
          ['Label', 'The known target value used in supervised learning.'],
          ['Overfitting', 'A model that fits training noise and generalizes poorly.'],
          ['Precision', 'TP / (TP + FP): how many predicted positives are real.'],
          ['Recall', 'TP / (TP + FN): how many real positives were found.'],
          ['F1 score', 'Harmonic mean of precision and recall.'],
          ['Data steward', 'Person responsible for the quality and proper use of a data domain.']
        ],
        tip: 'Write the confusion matrix out before computing: precision divides by the predicted-positive column (TP + FP), recall by the actual-positive row (TP + FN).' }
    ]
  });

  T.questions.push(
    // ---------- Topic 1: Database Concepts & Architecture ----------
    { id: 'm2-001', module: M, topic: T1, difficulty: 'easy', type: 'mcq',
      prompt: 'In the ANSI/SPARC three-schema architecture, which level describes the entire database for the whole organization (entities, relationships and constraints) without storage details?',
      choices: ['External level', 'Conceptual level', 'Internal level', 'Physical device level'],
      answer: 1,
      explanation: 'The conceptual level is the single, community-wide logical view of all data. The external level holds individual user views, and the internal level describes physical storage such as indexes and record layout.' },

    { id: 'm2-002', module: M, topic: T1, difficulty: 'medium', type: 'mcq',
      prompt: 'The DBA creates a new index on the `orders` table and moves its data file to a faster disk. No application program and no part of the conceptual schema has to change. Which property does this show?',
      choices: ['Physical data independence', 'Logical data independence', 'Referential integrity', 'Concurrency control'],
      answer: 0,
      explanation: 'Changing the internal (storage) schema without affecting the conceptual schema is physical data independence. Logical data independence would be changing the conceptual schema without affecting external views and programs.' },

    { id: 'm2-003', module: M, topic: T1, difficulty: 'easy', type: 'mcq',
      prompt: 'Which statement best describes the data dictionary (system catalog) of a DBMS?',
      choices: ['The log of all transactions, used for crash recovery', 'A periodic backup copy of the user data', 'The set of application programs that access the database', 'A repository of metadata such as table definitions, constraints, users and privileges'],
      answer: 3,
      explanation: 'The data dictionary stores data about data (metadata) and is maintained by the DBMS. The transaction log and backups are recovery tools, not the catalog.' },

    { id: 'm2-004', module: M, topic: T1, difficulty: 'medium', type: 'multi',
      prompt: 'Which of the following are advantages of a DBMS over a traditional file processing system? Select all that apply.',
      choices: ['Reduced data redundancy and inconsistency', 'Program-data dependence: each program defines its own file layout', 'Controlled concurrent access by many users', 'Centralized enforcement of security and integrity rules', 'Lower cost and simpler setup for a tiny single-user application'],
      answer: [0, 2, 3],
      explanation: 'A DBMS integrates data (less redundancy), controls concurrency and enforces security and integrity centrally. Program-data dependence is a weakness of file systems, and a DBMS usually costs more to set up, not less.' },

    { id: 'm2-005', module: M, topic: T1, difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the ANSI/SPARC three-level architecture. Fill in the three levels (top to bottom) and the kind of data independence that each mapping provides.',
      diagram: {
        cols: 3, rows: 4,
        nodes: [
          { id: 'u', col: 0, row: 0, shape: 'actor', text: 'Users and application programs' },
          { id: 'ext', col: 1, row: 0, shape: 'rect', slot: 1 },
          { id: 'n1', col: 2, row: 0, shape: 'note', text: 'Many views, one per user group' },
          { id: 'con', col: 1, row: 1, shape: 'rect', slot: 2 },
          { id: 'n2', col: 2, row: 1, shape: 'note', text: 'One logical schema for the organization' },
          { id: 'int', col: 1, row: 2, shape: 'rect', slot: 3 },
          { id: 'n3', col: 2, row: 2, shape: 'note', text: 'Record layout, indexes, access paths' },
          { id: 'db', col: 1, row: 3, shape: 'db', text: 'Stored database' }
        ],
        edges: [
          { from: 'u', to: 'ext', arrow: 'none' },
          { from: 'ext', to: 'con', arrow: 'both', slot: 4 },
          { from: 'con', to: 'int', arrow: 'both', slot: 5 },
          { from: 'int', to: 'db', arrow: 'none' },
          { from: 'n1', to: 'ext', arrow: 'none', dashed: true },
          { from: 'n2', to: 'con', arrow: 'none', dashed: true },
          { from: 'n3', to: 'int', arrow: 'none', dashed: true }
        ]
      },
      bank: ['External level', 'Conceptual level', 'Internal level', 'Logical data independence', 'Physical data independence', 'Data dictionary', 'Application level', 'Referential integrity'],
      answer: { 1: 'External level', 2: 'Conceptual level', 3: 'Internal level', 4: 'Logical data independence', 5: 'Physical data independence' },
      explanation: 'Users see external views, which map onto the one conceptual schema, which maps onto the internal (physical) schema. The external/conceptual mapping gives logical data independence; the conceptual/internal mapping gives physical data independence.' },

    { id: 'm2-006', module: M, topic: T1, difficulty: 'medium', type: 'short',
      prompt: 'A new column is added to the conceptual schema of a table, yet every existing user view and application program keeps working without modification. What is this capability called?',
      answer: ['logical data independence', 'logical independence', 'logical data-independence'],
      explanation: 'Logical data independence is the ability to change the conceptual schema without changing external schemas or programs; the external/conceptual mapping absorbs the change.' },

    // ---------- Topic 2: Data Modeling & ER Diagrams ----------
    { id: 'm2-007', module: M, topic: T2, difficulty: 'easy', type: 'mcq',
      prompt: 'Which data modeling phase produces an ER diagram that is independent of any specific DBMS?',
      choices: ['Physical data modeling', 'Logical data modeling', 'Conceptual data modeling', 'Performance tuning'],
      answer: 2,
      explanation: 'Conceptual modeling captures entities, attributes and relationships as an ERD with no DBMS details. Logical modeling maps it to relations and keys; physical modeling adds data types, indexes and storage for a specific DBMS.' },

    { id: 'm2-008', module: M, topic: T2, difficulty: 'medium', type: 'mcq',
      scenario: 'A student can enroll in many courses, and a course has many students. For each enrollment the school records the grade.',
      prompt: 'How should this relationship be implemented in a relational database?',
      choices: ['Add `course_id` as a foreign key in STUDENT', 'Add `student_id` as a foreign key in COURSE', 'Merge STUDENT and COURSE into one wide table', 'Create an ENROLLMENT table with `student_id` and `course_id` as foreign keys (together the primary key) plus a `grade` column'],
      answer: 3,
      explanation: 'An M:N relationship needs an associative (bridge) table holding both foreign keys and the relationship attribute grade. A single foreign key in either table could store only one course per student or one student per course.' },

    { id: 'm2-009', module: M, topic: T2, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements about ER modeling in Chen notation are correct? Select all that apply.',
      choices: ['A multivalued attribute such as phone_numbers is drawn as a double oval', 'A derived attribute such as age (computed from birth_date) is drawn as a dashed oval', 'A weak entity is drawn as a single rectangle with a dashed border', 'Total participation is drawn as a double line between the entity and the relationship', 'A composite attribute such as address must be stored as one single column in the logical model'],
      answer: [0, 1, 3],
      explanation: 'Multivalued = double oval, derived = dashed oval, total participation = double line. A weak entity is a double rectangle, and a composite attribute is normally stored as its component columns (street, city, zip).' },

    { id: 'm2-010', module: M, topic: T2, difficulty: 'easy', type: 'short',
      prompt: 'An EMPLOYEE entity stores `birth_date`, and `age` is calculated from it whenever needed. What type of attribute is `age`?',
      answer: ['derived attribute', 'derived', 'a derived attribute'],
      explanation: 'A derived attribute is computed from other attributes, so it is usually not stored. In Chen notation it is drawn as a dashed oval.' },

    { id: 'm2-011', module: M, topic: T2, difficulty: 'easy', type: 'order',
      prompt: 'Arrange the database design phases in the order they are performed.',
      items: ['Requirements collection and analysis', 'Conceptual data modeling (ER diagram)', 'Logical data modeling (relational schema, keys, normalization)', 'Physical data modeling (data types, indexes, storage)'],
      explanation: 'Design moves from what the business needs, to a DBMS-independent ERD, to a relational schema with keys and normalization, and finally to a physical design for the chosen DBMS.' },

    { id: 'm2-012', module: M, topic: T2, difficulty: 'medium', type: 'diagram',
      scenario: 'Each DEPARTMENT employs many EMPLOYEEs, and each EMPLOYEE belongs to exactly one DEPARTMENT. An EMPLOYEE can work on many PROJECTs and a PROJECT has many EMPLOYEEs. An employee\'s children are recorded as dependents; a dependent cannot be identified without its employee.',
      prompt: 'Complete the Chen-style ER diagram. Each cardinality label sits on the line next to the entity it describes. Write one-to-many as 1:N and many-to-many as M:N (M on the EMPLOYEE side).',
      diagram: {
        cols: 5, rows: 3,
        nodes: [
          { id: 'dep', col: 0, row: 0, shape: 'rect', text: 'DEPARTMENT' },
          { id: 'r1', col: 1, row: 0, shape: 'diamond', text: 'Employs' },
          { id: 'emp', col: 2, row: 0, shape: 'rect', text: 'EMPLOYEE' },
          { id: 'r2', col: 3, row: 0, shape: 'diamond', slot: 4 },
          { id: 'prj', col: 4, row: 0, shape: 'rect', text: 'PROJECT' },
          { id: 'r3', col: 2, row: 1, shape: 'diamond', text: 'Has (identifying)' },
          { id: 'dpn', col: 2, row: 2, shape: 'rect', slot: 5 }
        ],
        edges: [
          { from: 'dep', to: 'r1', arrow: 'none', slot: 1 },
          { from: 'r1', to: 'emp', arrow: 'none', slot: 2 },
          { from: 'emp', to: 'r2', arrow: 'none', slot: 3 },
          { from: 'r2', to: 'prj', arrow: 'none', label: 'N' },
          { from: 'emp', to: 'r3', arrow: 'none', label: '1' },
          { from: 'r3', to: 'dpn', arrow: 'none', label: 'N' }
        ]
      },
      bank: ['1', 'N', 'M', 'Works_on', 'DEPENDENT (weak entity)', 'Manages', 'SUPPLIER', '0'],
      answer: { 1: '1', 2: 'N', 3: 'M', 4: 'Works_on', 5: 'DEPENDENT (weak entity)' },
      explanation: 'DEPARTMENT to EMPLOYEE is 1:N (1 next to DEPARTMENT, N next to EMPLOYEE). EMPLOYEE to PROJECT is M:N through Works_on, which becomes an associative table in the logical model. DEPENDENT is a weak entity owned by EMPLOYEE through an identifying relationship.' },

    // ---------- Topic 3: Relational Model & Integrity ----------
    { id: 'm2-013', module: M, topic: T3, difficulty: 'easy', type: 'mcq',
      prompt: 'Which relational algebra operation returns only the tuples (rows) that satisfy a given condition?',
      choices: ['Project (π)', 'Select (σ)', 'Union (∪)', 'Cartesian product (×)'],
      answer: 1,
      explanation: 'Select (σ) filters rows by a condition. Project (π) picks columns, union combines two compatible relations, and Cartesian product pairs every row of one relation with every row of another.' },

    { id: 'm2-014', module: M, topic: T3, difficulty: 'easy', type: 'mcq',
      prompt: 'In EMPLOYEE, both `emp_id` and `sss_no` uniquely identify an employee and are minimal. The designer chooses `emp_id` as the primary key. What is `sss_no` called?',
      choices: ['Foreign key', 'Composite key', 'Alternate key', 'Partial key'],
      answer: 2,
      explanation: 'Both are candidate keys; the one not chosen as the primary key is an alternate key. A foreign key references another relation, and a partial key belongs to weak entities.' },

    { id: 'm2-015', module: M, topic: T3, difficulty: 'medium', type: 'mcq',
      prompt: 'The DBMS rejects inserting an employee with `dept_id = 99` because no department 99 exists. Which integrity rule is being enforced?',
      choices: ['Entity integrity', 'Domain integrity', 'Key minimality', 'Referential integrity'],
      answer: 3,
      explanation: 'Referential integrity requires a foreign key value to match an existing primary key value (or be NULL). Entity integrity is about the primary key not being NULL; domain integrity is about allowed values and types.' },

    { id: 'm2-016', module: M, topic: T3, difficulty: 'hard', type: 'mcq',
      prompt: 'Which relational algebra operation requires its two operand relations to be union-compatible (same degree and compatible domains)?',
      choices: ['Difference (−)', 'Natural join (⋈)', 'Cartesian product (×)', 'Select (σ)'],
      answer: 0,
      explanation: 'Union, difference and intersection compare whole tuples, so both relations must have the same degree and matching domains. Join and Cartesian product can combine relations of any shape, and select works on a single relation.' },

    { id: 'm2-017', module: M, topic: T3, difficulty: 'medium', type: 'multi',
      scenario: 'STUDENT(student_id, email, name, birth_date). Every student has a unique `student_id` and a unique `email`; different students can share the same name and birth date.',
      prompt: 'Which attribute sets are superkeys of STUDENT? Select all that apply.',
      choices: ['{student_id}', '{email}', '{student_id, name}', '{name}', '{name, birth_date}'],
      answer: [0, 1, 2],
      explanation: 'Any set containing a unique identifier is a superkey, so {student_id}, {email} and {student_id, name} qualify. Only {student_id} and {email} are candidate keys because they are minimal. Name and birth date can repeat, so they do not identify a student.' },

    { id: 'm2-018', module: M, topic: T3, difficulty: 'easy', type: 'short',
      prompt: 'Relation STUDENT has 5 attributes and currently stores 120 tuples. What is its degree?',
      answer: ['5', 'five'],
      explanation: 'Degree is the number of attributes (5). The number of tuples (120) is the cardinality of the relation.' },

    { id: 'm2-019', module: M, topic: T3, difficulty: 'medium', type: 'match',
      prompt: 'Match each rule or violation to the integrity constraint it belongs to.',
      categories: ['Entity integrity', 'Referential integrity', 'Domain integrity'],
      items: [
        { text: 'A primary key value cannot be NULL', cat: 0 },
        { text: 'Inserting an order with a NULL `order_id` (the primary key) is rejected', cat: 0 },
        { text: 'A foreign key value must match an existing primary key value or be NULL', cat: 1 },
        { text: 'Deleting a department that still has employees is blocked (ON DELETE RESTRICT)', cat: 1 },
        { text: '`grade` must be an integer from 1 to 5', cat: 2 },
        { text: '`gender` accepts only the values M or F', cat: 2 }
      ],
      explanation: 'Entity integrity protects primary keys from NULL. Referential integrity keeps foreign keys pointing at existing rows, including delete rules. Domain integrity restricts each attribute to its allowed type and values.' },

    // ---------- Topic 4: Normalization ----------
    { id: 'm2-020', module: M, topic: T4, difficulty: 'easy', type: 'mcq',
      prompt: 'In an ENROLLMENT table that also stores course details, deleting the only student enrolled in a course also erases the course title and units. Which anomaly is this?',
      choices: ['Insertion anomaly', 'Update anomaly', 'Deletion anomaly', 'Phantom anomaly'],
      answer: 2,
      explanation: 'A deletion anomaly is losing an unrelated fact (the course data) when a row is deleted. Phantom reads are a concurrency problem, not a normalization anomaly.' },

    { id: 'm2-021', module: M, topic: T4, difficulty: 'medium', type: 'mcq',
      prompt: 'EMPLOYEE(emp_id, emp_name, dept_id, dept_name) has primary key `emp_id`, with emp_id → dept_id and dept_id → dept_name. Which normal form does it violate, and why?',
      choices: ['2NF, because dept_name depends on only part of the primary key', '3NF, because dept_name depends on emp_id transitively through dept_id', '1NF, because dept_name is not an atomic value', 'None; it is already in BCNF'],
      answer: 1,
      explanation: 'emp_id → dept_id → dept_name is a transitive dependency through a non-key attribute, which 3NF forbids. It cannot violate 2NF because the key is a single column, so no partial dependency is possible.' },

    { id: 'm2-022', module: M, topic: T4, difficulty: 'hard', type: 'mcq',
      scenario: 'TEACHES(student, course, professor). Each professor teaches exactly one course (professor → course), and for each course a student has one professor (student, course → professor). Candidate keys: (student, course) and (student, professor).',
      prompt: 'Which statement about TEACHES is correct?',
      choices: ['It violates 2NF because professor depends on student alone', 'It violates 1NF because a course can have many professors', 'It is in BCNF because every attribute is part of some candidate key', 'It is in 3NF but not in BCNF, because professor → course and professor is not a candidate key'],
      answer: 3,
      explanation: 'All attributes are prime, so 3NF holds, but BCNF requires every determinant to be a candidate key and professor alone is not one. Being prime is enough for 3NF, not for BCNF.' },

    { id: 'm2-023', module: M, topic: T4, difficulty: 'hard', type: 'mcq',
      prompt: 'EMP_SKILL_LANG(emp_id, skill, language) stores every combination of an employee\'s skills and spoken languages, which are independent of each other. Which normal form deals with this redundancy?',
      choices: ['4NF, by removing the multivalued dependency into EMP_SKILL and EMP_LANG', '2NF, by removing a partial dependency', '3NF, by removing a transitive dependency', 'Denormalization, by merging the columns into one'],
      answer: 0,
      explanation: 'emp_id →→ skill and emp_id →→ language are independent multivalued dependencies, which 4NF removes by splitting into two tables. The table has no non-key attributes, so 2NF and 3NF do not address it.' },

    { id: 'm2-024', module: M, topic: T4, difficulty: 'hard', type: 'short',
      prompt: 'R(A, B, C, D) has primary key (A, B) and functional dependencies AB → C and B → D. All values are atomic. What is the highest normal form R satisfies? (Answer like `2NF`.)',
      answer: ['1NF', '1 NF', 'first normal form', '1st normal form', 'first'],
      explanation: 'B → D is a partial dependency (D depends on part of the composite key), so R is not in 2NF. With atomic values it is in 1NF. Fix: split into R1(A, B, C) and R2(B, D).' },

    { id: 'm2-025', module: M, topic: T4, difficulty: 'medium', type: 'order',
      prompt: 'Arrange the normal forms from the weakest to the strongest.',
      items: ['1NF: every value atomic, no repeating groups', '2NF: no partial dependency on a composite key', '3NF: no transitive dependency on the key', 'BCNF: every determinant is a candidate key', '4NF: no non-trivial multivalued dependency', '5NF: no join dependency not implied by the candidate keys'],
      explanation: 'Each normal form includes the previous one and removes one more kind of dependency: partial, transitive, non-key determinants, multivalued, then join dependencies.' },

    { id: 'm2-026', module: M, topic: T4, difficulty: 'hard', type: 'essay',
      scenario: 'ORDER_LINE(order_id, product_id, order_date, customer_id, customer_name, product_name, unit_price, qty)\nPrimary key: (order_id, product_id)\nDependencies: order_id → order_date, customer_id; customer_id → customer_name; product_id → product_name, unit_price; (order_id, product_id) → qty',
      prompt: 'Normalize ORDER_LINE to 3NF. Show the resulting tables with their keys and explain which dependencies you removed at each step and which anomalies this prevents.',
      keywords: [['partial'], ['transitiv'], ['redundan', 'duplicat', 'stored once', 'repeated'], ['decompos', 'split', 'separate', 'new table'], ['foreign key', 'fk', 'references']],
      explanation: 'Remove partial dependencies first (2NF), then transitive dependencies (3NF); each split keeps a shared key so the decomposition is lossless.',
      model: '2NF: order_date and customer_id depend only on order_id, and product_name and unit_price depend only on product_id. These are partial dependencies on the composite key, so split them out: ORDERS(order_id PK, order_date, customer_id), PRODUCT(product_id PK, product_name, unit_price), ORDER_LINE(order_id, product_id, qty) with PK (order_id, product_id) and both columns as foreign keys. 3NF: in ORDERS, order_id → customer_id → customer_name is a transitive dependency, so create CUSTOMER(customer_id PK, customer_name) and keep customer_id in ORDERS as a foreign key. Result: CUSTOMER, ORDERS, PRODUCT, ORDER_LINE. This removes redundancy: a product price or customer name is stored once, so there is no update anomaly, a new product can be inserted before anyone orders it (no insertion anomaly), and deleting the last order of a product does not lose the product (no deletion anomaly). The decomposition is lossless because each split shares a key.' },

    // ---------- Topic 5: SQL DDL, DCL & DML ----------
    { id: 'm2-027', module: M, topic: T5, difficulty: 'easy', type: 'match',
      prompt: 'Classify each SQL command into its language category.',
      categories: ['DDL', 'DML', 'DCL', 'TCL'],
      items: [
        { text: 'CREATE', cat: 0 },
        { text: 'ALTER', cat: 0 },
        { text: 'TRUNCATE', cat: 0 },
        { text: 'INSERT', cat: 1 },
        { text: 'UPDATE', cat: 1 },
        { text: 'GRANT', cat: 2 },
        { text: 'REVOKE', cat: 2 },
        { text: 'COMMIT', cat: 3 },
        { text: 'ROLLBACK', cat: 3 }
      ],
      explanation: 'DDL defines structure (CREATE, ALTER, DROP, TRUNCATE), DML changes rows (INSERT, UPDATE, DELETE), DCL manages privileges (GRANT, REVOKE) and TCL controls transactions (COMMIT, ROLLBACK, SAVEPOINT). TRUNCATE is DDL even though it removes rows.' },

    { id: 'm2-028', module: M, topic: T5, difficulty: 'medium', type: 'code',
      prompt: 'Complete the DDL. `emp_id` identifies each employee, `name` must always have a value, and `dept_id` must refer to an existing department.',
      lang: 'sql',
      template: 'CREATE TABLE employee (\n  emp_id   INT {{1}},\n  name     VARCHAR(50) {{2}},\n  dept_id  INT,\n  salary   DECIMAL(10,2) CHECK (salary > 0),\n  {{3}} (dept_id) {{4}} department(dept_id)\n);',
      blanks: { 1: ['PRIMARY KEY'], 2: ['NOT NULL'], 3: ['FOREIGN KEY'], 4: ['REFERENCES'] },
      bank: ['PRIMARY KEY', 'NOT NULL', 'FOREIGN KEY', 'REFERENCES', 'DEFAULT NULL', 'CASCADE', 'INDEX', 'LINKS TO'],
      explanation: 'PRIMARY KEY makes emp_id unique and not null, NOT NULL forces a name, and `FOREIGN KEY (dept_id) REFERENCES department(dept_id)` enforces referential integrity. The CHECK clause is a domain constraint.' },

    { id: 'm2-029', module: M, topic: T5, difficulty: 'medium', type: 'code',
      prompt: 'Type the missing keywords. First give `clerk1` read and insert rights on `employee`, allowing clerk1 to pass these rights on; later take back only the INSERT right.',
      lang: 'sql',
      template: '{{1}} SELECT, INSERT ON employee TO clerk1 WITH {{2}} OPTION;\n\n{{3}} INSERT ON employee {{4}} clerk1;',
      blanks: { 1: ['GRANT'], 2: ['GRANT'], 3: ['REVOKE'], 4: ['FROM'] },
      explanation: 'GRANT ... TO gives privileges and WITH GRANT OPTION lets the grantee re-grant them. REVOKE ... FROM removes a privilege. Both are DCL commands.' },

    { id: 'm2-030', module: M, topic: T5, difficulty: 'easy', type: 'code',
      prompt: 'Complete the DML. Raise the salary of department 20 by 10%, then remove employees who have no department.',
      lang: 'sql',
      template: '{{1}} employee {{2}} salary = salary * 1.10 WHERE dept_id = 20;\n\n{{3}} FROM employee WHERE dept_id {{4}};',
      blanks: { 1: ['UPDATE'], 2: ['SET'], 3: ['DELETE'], 4: ['IS NULL'] },
      bank: ['UPDATE', 'SET', 'DELETE', 'IS NULL', '= NULL', 'ALTER', 'MODIFY', 'DROP'],
      explanation: 'UPDATE ... SET changes values and DELETE FROM ... WHERE removes rows. A missing value must be tested with IS NULL; `= NULL` evaluates to unknown and matches no rows.' },

    { id: 'm2-031', module: M, topic: T5, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements about DELETE, TRUNCATE and DROP are correct? Select all that apply.',
      choices: ['DELETE can use a WHERE clause to remove only specific rows', 'TRUNCATE is classified as a DDL command', 'DROP TABLE removes the table structure as well as its data', 'TRUNCATE can remove only the rows that match a condition', 'DELETE removes the table definition from the data dictionary'],
      answer: [0, 1, 2],
      explanation: 'DELETE (DML) removes chosen rows; TRUNCATE (DDL) removes all rows but keeps the table and has no WHERE; DROP removes both the structure and the data. DELETE never removes the table definition.' },

    { id: 'm2-032', module: M, topic: T5, difficulty: 'medium', type: 'mcq',
      prompt: 'HR wants clerks to look up employee names and departments but never see salaries. What is the best SQL approach?',
      choices: ['Create a view with only emp_id, name and dept_id, and grant SELECT on the view (not the table) to the clerks', 'Copy the table into a new table without the salary column every night', 'Grant SELECT on employee to the clerks and ask them not to query salary', 'Drop the salary column and store salaries in a spreadsheet'],
      answer: 0,
      explanation: 'A view is a virtual table that exposes only chosen columns or rows, and privileges on it can be granted separately from the base table. Nightly copies create redundant, stale data, and a polite request is not access control.' },

    // ---------- Topic 6: SQL Joins, Subqueries & Aggregation ----------
    { id: 'm2-033', module: M, topic: T6, difficulty: 'medium', type: 'mcq',
      scenario: 'Table A has one column x with rows 1, 2, 3. Table B has one column x with rows 3, 4.',
      prompt: 'How many rows does `SELECT x FROM A UNION ALL SELECT x FROM B;` return?',
      choices: ['3', '4', '5', '6'],
      answer: 2,
      explanation: 'UNION ALL keeps duplicates, so all 3 + 2 = 5 rows are returned. Plain UNION would remove the duplicate 3 and return 4 rows.' },

    { id: 'm2-034', module: M, topic: T6, difficulty: 'hard', type: 'mcq',
      scenario: SAMPLE,
      prompt: 'What does this query return?',
      code: { lang: 'sql', text: 'SELECT dept_name FROM department\nWHERE dept_id NOT IN (SELECT dept_id FROM employee);' },
      choices: ['HR and Finance', 'HR only', 'No rows, because the subquery returns a NULL and every NOT IN test becomes unknown', 'An error, because a subquery cannot return NULL'],
      answer: 2,
      explanation: 'The subquery returns 10, 10, 20, 20 and NULL (Eli). `30 NOT IN (10, 20, NULL)` means 30 <> NULL, which is unknown, so no department qualifies. `NOT EXISTS` with a correlated subquery would correctly return HR and Finance.' },

    { id: 'm2-035', module: M, topic: T6, difficulty: 'medium', type: 'short',
      scenario: SAMPLE,
      prompt: 'How many rows does this query return?',
      code: { lang: 'sql', text: 'SELECT d.dept_name, e.name\nFROM department d\nLEFT JOIN employee e ON d.dept_id = e.dept_id;' },
      answer: ['6', 'six'],
      explanation: 'Sales matches Ana and Ben (2 rows), IT matches Cara and Dan (2 rows), and HR and Finance have no employees but are kept with NULL names (2 rows): 6 rows. Eli has no department, so he does not appear in a LEFT JOIN from department.' },

    { id: 'm2-036', module: M, topic: T6, difficulty: 'hard', type: 'short',
      scenario: SAMPLE,
      prompt: 'Give the three values returned, in order, separated by commas (for example `1,2,3`).',
      code: { lang: 'sql', text: 'SELECT COUNT(*), COUNT(dept_id), COUNT(DISTINCT dept_id)\nFROM employee;' },
      answer: ['5,4,2', '5, 4, 2', '5 4 2', '5,4,2.'],
      explanation: 'COUNT(*) counts all 5 rows. COUNT(dept_id) skips Eli\'s NULL, giving 4. COUNT(DISTINCT dept_id) counts the distinct non-NULL values 10 and 20, giving 2.' },

    { id: 'm2-037', module: M, topic: T6, difficulty: 'medium', type: 'code',
      scenario: SAMPLE,
      prompt: 'Type the missing keywords so the query lists every employee with the department name, **including** employees who have no department.',
      lang: 'sql',
      template: 'SELECT e.name, d.dept_name\nFROM employee e\n{{1}} department d\n  {{2}} e.dept_id = d.dept_id;',
      blanks: { 1: ['LEFT JOIN', 'LEFT OUTER JOIN'], 2: ['ON'] },
      explanation: 'With employee on the left, a LEFT (OUTER) JOIN keeps every employee and shows NULL dept_name for Eli. The join condition follows ON. An INNER JOIN would drop Eli.' },

    { id: 'm2-038', module: M, topic: T6, difficulty: 'medium', type: 'code',
      scenario: SAMPLE,
      prompt: 'Complete the query: for employees that have a department, show each department\'s average salary, keep only departments averaging at least 30000, and list the highest average first.',
      lang: 'sql',
      template: 'SELECT dept_id, AVG(salary) AS avg_sal\nFROM employee\n{{1}} dept_id IS NOT NULL\n{{2}} dept_id\n{{3}} AVG(salary) >= 30000\n{{4}} avg_sal DESC;',
      blanks: { 1: ['WHERE'], 2: ['GROUP BY'], 3: ['HAVING'], 4: ['ORDER BY'] },
      bank: ['WHERE', 'GROUP BY', 'HAVING', 'ORDER BY', 'GROUP ON', 'LIMIT'],
      explanation: 'WHERE filters rows before grouping, GROUP BY forms one group per department, HAVING filters groups using the aggregate, and ORDER BY sorts last (so it may use the alias avg_sal). With the sample data only dept 20 (average 37500) qualifies.' },

    { id: 'm2-039', module: M, topic: T6, difficulty: 'hard', type: 'code',
      scenario: SAMPLE,
      prompt: 'Type the missing keyword or function in each query.',
      lang: 'sql',
      template: '-- (a) employees in any department located in Manila\nSELECT name FROM employee\nWHERE dept_id {{1}} (SELECT dept_id FROM department WHERE location = \'Manila\');\n\n-- (b) employees earning more than the company-wide average salary\nSELECT name, salary FROM employee\nWHERE salary > (SELECT {{2}}(salary) FROM employee);\n\n-- (c) employees whose name starts with C\nSELECT name FROM employee WHERE name {{3}} \'C%\';',
      blanks: { 1: ['IN', '= ANY', '= SOME'], 2: ['AVG'], 3: ['LIKE'] },
      explanation: '(a) The subquery returns several dept_ids (10 and 30), so use IN: result Ana and Ben. (b) A scalar subquery with AVG returns 30000, so Cara and Dan qualify. (c) LIKE with % matches any characters after C: Cara.' },

    { id: 'm2-040', module: M, topic: T6, difficulty: 'medium', type: 'code',
      scenario: SAMPLE,
      prompt: 'Complete the self join that lists each employee next to the name of his or her manager.',
      lang: 'sql',
      template: 'SELECT e.name AS employee, m.name AS manager\nFROM employee e\n{{1}} employee m\n  ON e.{{2}} = m.{{3}};',
      blanks: { 1: ['JOIN'], 2: ['manager_id'], 3: ['emp_id'] },
      bank: ['JOIN', 'manager_id', 'emp_id', 'dept_id', 'UNION', 'salary'],
      explanation: 'The table is joined to itself with aliases e (employee) and m (manager); an employee\'s manager_id must equal the manager\'s emp_id. The inner join returns 4 rows; Ana has no manager and is left out.' },

    { id: 'm2-041', module: M, topic: T6, difficulty: 'medium', type: 'order',
      prompt: 'Arrange the clauses of a SELECT statement in the order the DBMS logically processes them.',
      items: ['FROM', 'WHERE', 'GROUP BY', 'HAVING', 'SELECT', 'ORDER BY'],
      explanation: 'Rows are taken FROM tables, filtered by WHERE, grouped by GROUP BY, groups filtered by HAVING, columns computed in SELECT, and finally sorted by ORDER BY. That is why a SELECT alias works in ORDER BY but not in WHERE.' },

    // ---------- Topic 7: Transactions & Concurrency Control ----------
    { id: 'm2-042', module: M, topic: T7, difficulty: 'easy', type: 'mcq',
      prompt: 'The system crashes after money is debited from account A but before it is credited to account B. On restart, the DBMS undoes the debit. Which ACID property does this guarantee?',
      choices: ['Consistency', 'Isolation', 'Durability', 'Atomicity'],
      answer: 3,
      explanation: 'Atomicity means all or nothing: a transaction that did not finish is rolled back completely. Durability concerns committed changes surviving failures.' },

    { id: 'm2-043', module: M, topic: T7, difficulty: 'medium', type: 'mcq',
      prompt: 'Which ANSI isolation level prevents dirty reads and non-repeatable reads but may still allow phantom reads?',
      choices: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'],
      answer: 2,
      explanation: 'READ COMMITTED stops only dirty reads, REPEATABLE READ also stops non-repeatable reads, and only SERIALIZABLE also prevents phantoms.' },

    { id: 'm2-044', module: M, topic: T7, difficulty: 'hard', type: 'mcq',
      prompt: 'Which statement about two-phase locking (2PL) is correct?',
      choices: ['It guarantees conflict-serializable schedules but does not by itself prevent deadlock', 'It prevents deadlock because all locks are released in the shrinking phase', 'A transaction may acquire new locks after it has released a lock', 'It is a timestamp-based protocol that uses no locks'],
      answer: 0,
      explanation: '2PL (growing phase, then shrinking phase) guarantees conflict serializability, but two transactions can still wait for each other in a cycle, so deadlock handling is still needed. Acquiring a lock after releasing one breaks the protocol.' },

    { id: 'm2-045', module: M, topic: T7, difficulty: 'medium', type: 'mcq',
      prompt: 'Transaction T1 holds a shared (S) lock on row R. Which request by T2 is granted immediately?',
      choices: ['An exclusive lock on R so it can update R', 'A shared lock on R so it can read R', 'An exclusive lock on R so it can delete R', 'None; every lock request on R waits until T1 commits'],
      answer: 1,
      explanation: 'Shared locks are compatible with each other, so many readers can hold S locks together. Updates and deletes need an exclusive lock, which conflicts with T1\'s shared lock and must wait.' },

    { id: 'm2-046', module: M, topic: T7, difficulty: 'medium', type: 'mcq',
      prompt: 'Which concurrency control technique assigns each transaction a start time and executes conflicting operations in that order, rolling back a transaction that arrives too late, and therefore never deadlocks?',
      choices: ['Two-phase locking', 'Timestamp ordering', 'Strict two-phase locking', 'Lock escalation'],
      answer: 1,
      explanation: 'Timestamp ordering uses timestamps instead of locks; a transaction that would break the order is rolled back and restarted rather than made to wait, so no wait cycle (deadlock) can form. The locking options can all deadlock.' },

    { id: 'm2-047', module: M, topic: T7, difficulty: 'medium', type: 'match',
      prompt: 'Match each concurrency problem to its description.',
      categories: ['Lost update', 'Dirty read', 'Non-repeatable read', 'Phantom read'],
      items: [
        { text: 'T1 and T2 both read stock = 10 and write back their own result; T1\'s change is overwritten by T2', cat: 0 },
        { text: 'T2 reads a balance written by T1, then T1 rolls back', cat: 1 },
        { text: 'T1 reads a row twice and gets different values because T2 updated it and committed in between', cat: 2 },
        { text: 'T1 runs the same range query twice and the second time sees new rows that T2 inserted', cat: 3 }
      ],
      explanation: 'Lost update = overwritten write; dirty read = reading uncommitted data; non-repeatable read = changed value of the same row; phantom = new rows appearing in a range.' },

    { id: 'm2-048', module: M, topic: T7, difficulty: 'easy', type: 'code',
      prompt: 'Complete the two fund-transfer transactions on `account(acc_no, balance)`.',
      lang: 'sql',
      template: '-- Transaction 1: the transfer succeeds\n{{1}} TRANSACTION;\nUPDATE account SET balance = balance - 5000 WHERE acc_no = \'A\';\nUPDATE account SET balance = balance + 5000 WHERE acc_no = \'B\';\n{{2}};   -- make both changes permanent\n\n-- Transaction 2: account B is frozen, so cancel the whole transfer\nBEGIN TRANSACTION;\nUPDATE account SET balance = balance - 3000 WHERE acc_no = \'A\';\n{{3}};   -- undo the debit',
      blanks: { 1: ['BEGIN'], 2: ['COMMIT'], 3: ['ROLLBACK'] },
      bank: ['BEGIN', 'COMMIT', 'ROLLBACK', 'SAVEPOINT', 'TRUNCATE', 'REVOKE'],
      explanation: 'BEGIN TRANSACTION starts the unit of work, COMMIT makes all its changes permanent, and ROLLBACK undoes everything since the transaction began. SAVEPOINT only marks a point; it does not undo anything. (MySQL also accepts `START TRANSACTION` for the first line.)' },

    { id: 'm2-049', module: M, topic: T7, difficulty: 'hard', type: 'order',
      prompt: 'A transaction executes its last statement, but a disk failure then prevents its changes from being written out. Arrange the transaction states it passes through, in order.',
      items: ['Active', 'Partially committed', 'Failed', 'Aborted'],
      explanation: 'The transaction is Active while running, becomes Partially committed after its final statement, moves to Failed when the write cannot complete, and becomes Aborted after rollback. A successful transaction would go Partially committed → Committed instead.' },

    { id: 'm2-050', module: M, topic: T7, difficulty: 'hard', type: 'essay',
      scenario: 'A Seoul concert ticketing site lets many box-office clerks and online users book seats at the same time. Twice last month two buyers received the same last seat. The same database also produces an hourly sales dashboard where small inaccuracies are acceptable.',
      prompt: 'Explain what concurrency problem caused the double booking, which isolation level and locking approach you would use for the booking transaction, and what you would choose for the dashboard query and why.',
      keywords: [['lost update', 'overbook', 'same seat', 'write write', 'race condition'], ['serializ', 'repeatable read'], ['exclusive lock', 'x lock', 'for update', 'row lock', 'row level lock', 'two phase', '2pl'], ['read committed', 'lower isolation', 'read uncommitted', 'lower level'], ['performance', 'throughput', 'contention', 'less concurrency', 'lower concurrency', 'overhead', 'wait']],
      explanation: 'Double booking is a lost update. Use a high isolation level with exclusive locks only where correctness requires it, and a lower level where approximate reads are acceptable.',
      model: 'Both transactions read the seat as free and then both wrote a booking, so one update was lost (a lost update / write-write conflict). For the booking transaction I would use SERIALIZABLE (or at least REPEATABLE READ with SELECT ... FOR UPDATE) so the seat row gets an exclusive lock when it is read; the second buyer must wait, then sees the seat as taken. Keeping the transaction short limits lock waits and deadlocks. For the dashboard I would use READ COMMITTED: it avoids dirty reads but takes no long read locks, so it does not block bookings. Higher isolation gives more consistency but less concurrency and throughput, so it is used only where correctness demands it.' },

    // ---------- Topic 8: Indexing, Recovery & Performance ----------
    { id: 'm2-051', module: M, topic: T8, difficulty: 'medium', type: 'mcq',
      prompt: 'A report frequently runs `WHERE order_date BETWEEN \'2026-01-01\' AND \'2026-03-31\'` on a large table. Which index fits best?',
      choices: ['A hash index on order_date, because hashing gives constant-time lookups', 'A B+tree index on order_date, because its linked leaf nodes support range scans', 'A hash index on the primary key order_id', 'No index, because indexes cannot be used with BETWEEN'],
      answer: 1,
      explanation: 'A B+tree keeps keys sorted in linked leaves, so the DBMS finds the first date and scans forward. A hash index supports only equality lookups, not ranges.' },

    { id: 'm2-052', module: M, topic: T8, difficulty: 'easy', type: 'mcq',
      prompt: 'How many clustered indexes can a single table have?',
      choices: ['Unlimited, one per column', 'As many as it has candidate keys', 'At most one', 'Exactly two: one for the primary key and one for a foreign key'],
      answer: 2,
      explanation: 'A clustered index determines the physical order of the rows, and rows can be stored in only one order. A table can have many non-clustered indexes.' },

    { id: 'm2-053', module: M, topic: T8, difficulty: 'hard', type: 'mcq',
      scenario: 'Log-based recovery with immediate update and a checkpoint. T1 committed before the checkpoint. T2 started before the checkpoint and committed after it. T3 started after the checkpoint and had not committed when the system crashed. T4 started after the checkpoint and committed before the crash.',
      prompt: 'What does the recovery manager do after the crash?',
      choices: ['Redo T2 and T4, undo T3, and do nothing for T1', 'Redo T1, T2 and T4, and undo T3', 'Undo T2 and T3, and redo T4', 'Redo T3, and undo T2 and T4'],
      answer: 0,
      explanation: 'Changes of T1 were forced to disk at the checkpoint, so it needs no action. Transactions with a commit record after the checkpoint (T2, T4) are redone, and the uncommitted T3 is undone.' },

    { id: 'm2-054', module: M, topic: T8, difficulty: 'medium', type: 'mcq',
      prompt: 'What is the main purpose of a checkpoint in log-based recovery?',
      choices: ['To lock every table so that a consistent backup can be taken', 'To guarantee that every concurrent schedule is serializable', 'To rebuild fragmented indexes while the system is idle', 'To shorten recovery by flushing modified pages to disk and marking where log replay can start'],
      answer: 3,
      explanation: 'At a checkpoint the DBMS writes buffered changes to disk and records a checkpoint in the log, so after a crash it only needs to examine the log from that point on.' },

    { id: 'm2-055', module: M, topic: T8, difficulty: 'medium', type: 'multi',
      prompt: 'In which situations is adding a B-tree index likely to give little benefit or even hurt overall performance? Select all that apply.',
      choices: ['A table that receives very frequent INSERT, UPDATE and DELETE operations', 'A large, read-heavy table whose column is used in many WHERE and JOIN conditions', 'A small lookup table with only a few dozen rows', 'Fetching a single row by its unique customer number in a million-row table', 'A low-cardinality column such as gender on a large table'],
      answer: [0, 2, 4],
      explanation: 'Every write must also update the index; a full scan of a tiny table is already cheap; and a column with only two values is not selective, so the optimizer usually ignores the index. Selective lookups and frequent join columns on large tables are exactly where indexes help.' },

    { id: 'm2-056', module: M, topic: T8, difficulty: 'medium', type: 'short',
      prompt: 'A full backup runs Sunday night, and incremental backups run Monday, Tuesday and Wednesday nights. The disk fails Thursday morning. How many backup sets must be restored to recover to Wednesday night?',
      answer: ['4', 'four'],
      explanation: 'Each incremental backup holds only changes since the previous backup, so you restore the full backup plus all three incrementals in order: 4 sets. With differential backups you would need only the full plus Wednesday\'s differential (2 sets).' },

    { id: 'm2-057', module: M, topic: T8, difficulty: 'easy', type: 'code',
      prompt: 'Type the missing keywords. Create an index to speed up searches by employee name, then a unique index that also stops two employees from having the same email (assume `employee` has an `email` column).',
      lang: 'sql',
      template: 'CREATE {{1}} idx_emp_name {{2}} employee (name);\n\nCREATE {{3}} INDEX idx_emp_email ON employee (email);',
      blanks: { 1: ['INDEX'], 2: ['ON'], 3: ['UNIQUE'] },
      explanation: 'The syntax is `CREATE [UNIQUE] INDEX name ON table (column)`. A unique index both speeds lookups and rejects duplicate values.' },

    // ---------- Topic 9: Data Warehouse & OLAP ----------
    { id: 'm2-058', module: M, topic: T9, difficulty: 'easy', type: 'mcq',
      prompt: 'Which characteristic belongs to OLAP rather than OLTP?',
      choices: ['Many short INSERT and UPDATE transactions on current data', 'Highly normalized tables to avoid update anomalies', 'Complex, read-mostly queries over large volumes of historical, summarized data', 'Response time measured per individual order entry'],
      answer: 2,
      explanation: 'OLAP supports analysis over historical, integrated data with mostly read queries. Short write transactions, heavy normalization and per-transaction response time describe OLTP.' },

    { id: 'm2-059', module: M, topic: T9, difficulty: 'medium', type: 'mcq',
      prompt: 'In a sales warehouse, the product dimension is split into PRODUCT → CATEGORY → DEPARTMENT tables. What kind of schema is this, and what is the trade-off?',
      choices: ['Star schema: fewer joins than before', 'Snowflake schema: less redundancy, but more joins at query time', 'Galaxy schema: several fact tables share the dimensions', 'OLTP schema: it is normalized, so it cannot be used for analysis'],
      answer: 1,
      explanation: 'Normalizing dimension tables into sub-dimensions turns a star into a snowflake: storage redundancy drops but queries need more joins. A galaxy is about multiple fact tables.' },

    { id: 'm2-060', module: M, topic: T9, difficulty: 'easy', type: 'mcq',
      prompt: 'A supermarket discovers that customers who buy bread often also buy butter. Which data mining task produced this finding?',
      choices: ['Association rule mining', 'Classification', 'Clustering', 'Regression'],
      answer: 0,
      explanation: 'Market basket analysis finds if-then association rules such as {bread} → {butter}, measured by support and confidence. Classification and regression predict a target; clustering groups similar records.' },

    { id: 'm2-061', module: M, topic: T9, difficulty: 'easy', type: 'diagram',
      scenario: 'A retailer analyzes quantity and sales_amount by date, product, store and customer.',
      prompt: 'Complete the star schema. The edge labels show the foreign keys held by the central table.',
      diagram: {
        cols: 3, rows: 3,
        nodes: [
          { id: 'dt', col: 1, row: 0, shape: 'rect', text: 'DIM_DATE (date_key, day, month, quarter, year)' },
          { id: 'dp', col: 0, row: 1, shape: 'rect', slot: 2 },
          { id: 'f', col: 1, row: 1, shape: 'rect', slot: 1 },
          { id: 'ds', col: 2, row: 1, shape: 'rect', text: 'DIM_STORE (store_key, city, region)' },
          { id: 'dc', col: 1, row: 2, shape: 'rect', slot: 3 }
        ],
        edges: [
          { from: 'f', to: 'dt', label: 'date_key' },
          { from: 'f', to: 'dp', label: 'product_key' },
          { from: 'f', to: 'ds', label: 'store_key' },
          { from: 'f', to: 'dc', label: 'customer_key' }
        ]
      },
      bank: ['FACT_SALES (quantity, sales_amount)', 'DIM_PRODUCT (product_key, name, brand, category)', 'DIM_CUSTOMER (customer_key, name, age_group, city)', 'DIM_SALES (sales_amount)', 'OLTP_ORDER_LINE (order_id, line_no)'],
      answer: { 1: 'FACT_SALES (quantity, sales_amount)', 2: 'DIM_PRODUCT (product_key, name, brand, category)', 3: 'DIM_CUSTOMER (customer_key, name, age_group, city)' },
      explanation: 'The fact table sits in the center with numeric measures and a foreign key to each dimension; descriptive attributes live in the surrounding dimension tables. Measures such as sales_amount never form a dimension.' },

    { id: 'm2-062', module: M, topic: T9, difficulty: 'medium', type: 'diagram',
      prompt: 'Complete the data warehouse loading pipeline from the operational sources to the sales team\'s analysis tables.',
      diagram: {
        cols: 6, rows: 2,
        nodes: [
          { id: 's1', col: 0, row: 0, shape: 'db', text: 'OLTP sales DB' },
          { id: 's2', col: 0, row: 1, shape: 'note', text: 'CSV files from branches' },
          { id: 'e', col: 1, row: 0, shape: 'rect', slot: 1 },
          { id: 't', col: 2, row: 0, shape: 'rect', slot: 2 },
          { id: 'l', col: 3, row: 0, shape: 'rect', slot: 3 },
          { id: 'dw', col: 4, row: 0, shape: 'db', slot: 4 },
          { id: 'dm', col: 5, row: 0, shape: 'db', slot: 5 },
          { id: 'bi', col: 5, row: 1, shape: 'actor', text: 'Sales analysts (OLAP / BI tools)' }
        ],
        edges: [
          { from: 's1', to: 'e' },
          { from: 's2', to: 'e' },
          { from: 'e', to: 't' },
          { from: 't', to: 'l' },
          { from: 'l', to: 'dw' },
          { from: 'dw', to: 'dm' },
          { from: 'dm', to: 'bi' }
        ]
      },
      bank: ['Extract', 'Transform (cleanse, standardize, integrate)', 'Load', 'Data warehouse', 'Data mart (Sales)', 'Rollback', 'Normalize to 3NF for OLTP', 'Data dictionary'],
      answer: { 1: 'Extract', 2: 'Transform (cleanse, standardize, integrate)', 3: 'Load', 4: 'Data warehouse', 5: 'Data mart (Sales)' },
      explanation: 'ETL extracts data from heterogeneous sources, transforms it in a staging area, and loads it into the integrated enterprise data warehouse. A dependent data mart then serves one department, here the sales analysts.' },

    { id: 'm2-063', module: M, topic: T9, difficulty: 'medium', type: 'match',
      prompt: 'Match each OLAP operation to what it does on a sales cube (dimensions: time, product, region).',
      categories: ['Roll-up', 'Drill-down', 'Slice', 'Dice', 'Pivot'],
      items: [
        { text: 'Show quarterly totals instead of monthly totals', cat: 0 },
        { text: 'Break yearly sales down into monthly sales', cat: 1 },
        { text: 'Show only year = 2025 across all products and regions', cat: 2 },
        { text: 'Show only Q1-Q2, products A and B, in Luzon and Visayas', cat: 3 },
        { text: 'Swap rows and columns so regions are across the top and products down the side', cat: 4 }
      ],
      explanation: 'Roll-up aggregates to a coarser level, drill-down goes to finer detail, slice fixes one dimension, dice selects a sub-cube on two or more dimensions, and pivot rotates the view.' },

    { id: 'm2-064', module: M, topic: T9, difficulty: 'easy', type: 'short',
      prompt: 'An analyst viewing daily sales by store switches to monthly sales by region, moving up the time and location hierarchies. Which OLAP operation is this?',
      answer: ['roll-up', 'rollup', 'roll up', 'drill-up', 'drill up', 'consolidation'],
      explanation: 'Roll-up (drill-up) aggregates data to a higher level of a dimension hierarchy, such as day → month or store → region. Drill-down is the reverse.' },

    // ---------- Topic 10: Big Data & NoSQL ----------
    { id: 'm2-065', module: M, topic: T10, difficulty: 'easy', type: 'mcq',
      prompt: 'Which "V" of big data refers to the trustworthiness, accuracy and quality of the data?',
      choices: ['Veracity', 'Velocity', 'Variety', 'Volume'],
      answer: 0,
      explanation: 'Veracity is about how reliable the data is. Velocity is speed, variety is the mix of data formats, and volume is size.' },

    { id: 'm2-066', module: M, topic: T10, difficulty: 'medium', type: 'mcq',
      prompt: 'In a classic MapReduce word-count job, what does the Map phase output?',
      choices: ['The final total count of each word', 'A sorted list of the files stored in HDFS', 'A single number: the total words in the file', 'An intermediate (word, 1) key-value pair for each word in its input split'],
      answer: 3,
      explanation: 'Mappers emit (word, 1) pairs; the framework shuffles and sorts them by key, and reducers sum the values to produce the final count per word.' },

    { id: 'm2-067', module: M, topic: T10, difficulty: 'medium', type: 'mcq',
      prompt: 'Why is Apache Spark usually much faster than Hadoop MapReduce for iterative machine learning jobs?',
      choices: ['It replaces HDFS with a relational database', 'It keeps intermediate results in memory (RDDs/DataFrames) instead of writing them to disk after every stage', 'It runs only on a single machine and so avoids network cost', 'It requires the input data to be normalized to 3NF first'],
      answer: 1,
      explanation: 'MapReduce writes intermediate results to disk between jobs, while Spark caches data in memory across iterations. Spark is still distributed and can read from HDFS.' },

    { id: 'm2-068', module: M, topic: T10, difficulty: 'easy', type: 'match',
      prompt: 'Match each NoSQL product to its data model.',
      categories: ['Key-value', 'Document', 'Column-family', 'Graph'],
      items: [
        { text: 'Redis', cat: 0 },
        { text: 'Memcached', cat: 0 },
        { text: 'MongoDB', cat: 1 },
        { text: 'CouchDB', cat: 1 },
        { text: 'Apache Cassandra', cat: 2 },
        { text: 'Apache HBase', cat: 2 },
        { text: 'Neo4j', cat: 3 },
        { text: 'Amazon Neptune', cat: 3 }
      ],
      explanation: 'Redis and Memcached store values by key; MongoDB and CouchDB store JSON-like documents; Cassandra and HBase are wide-column (column-family) stores; Neo4j and Neptune store nodes and edges.' },

    { id: 'm2-069', module: M, topic: T10, difficulty: 'medium', type: 'multi',
      prompt: 'Which statements about distributed NoSQL systems are correct? Select all that apply.',
      choices: ['By the CAP theorem, during a network partition a system must choose between consistency and availability', 'BASE stands for Basically Available, Soft state, Eventually consistent', 'NoSQL databases can never support any kind of transaction', 'Sharding splits data horizontally across nodes so the system can scale out', 'Replication is used mainly to reduce total storage cost'],
      answer: [0, 1, 3],
      explanation: 'CAP forces a choice between C and A when a partition happens; BASE describes the relaxed, eventually consistent model; sharding is horizontal partitioning for scale-out. Many NoSQL products support some transactions, and replication increases storage in exchange for availability and fault tolerance.' },

    { id: 'm2-070', module: M, topic: T10, difficulty: 'hard', type: 'essay',
      scenario: 'A Korean online shopping mall is growing quickly. It needs (1) orders and payments that must never be lost or double-charged, (2) a product catalog where each category has very different attributes (phones vs. clothes vs. food), (3) shopping carts and sessions for millions of visitors during its midnight flash sales, and (4) "people who bought this also bought" recommendations.',
      prompt: 'Recommend database technologies for this system. For each need, state whether you would use a relational (SQL) or a NoSQL database (and which type), and justify your choice.',
      keywords: [['acid', 'transaction', 'rdbms', 'foreign key', 'strong consistency'], ['document', 'flexible schema', 'schema-less', 'schemaless', 'mongodb'], ['key-value', 'key value', 'redis', 'cache'], ['graph', 'neo4j'], ['scal', 'shard', 'horizontal', 'eventual']],
      explanation: 'Match each workload to the store that fits it: ACID for money, flexible schema for varied products, key-value for fast sessions, graph for relationships.',
      model: 'Orders and payments go in a relational database because they need ACID transactions, strong consistency, foreign keys and SQL reporting; money cannot be eventually consistent. The catalog fits a document database such as MongoDB, since each product type has a different set of attributes and a flexible schema avoids many sparse columns. Carts and sessions fit a key-value store such as Redis: simple get/put by session id, very fast, and easy to scale out horizontally (sharding, replication) for flash-sale traffic, where eventual consistency is acceptable. Recommendations fit a graph database such as Neo4j, which traverses customer-product relationships efficiently. Using several stores for different needs is polyglot persistence; the trade-off is more operational complexity.' },

    // ---------- Topic 11: Data Analytics, AI & Machine Learning ----------
    { id: 'm2-071', module: M, topic: T11, difficulty: 'easy', type: 'mcq',
      prompt: 'A hospital system recommends the nurse schedule that minimizes overtime while meeting patient demand. Which type of analytics is this?',
      choices: ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'],
      answer: 3,
      explanation: 'Prescriptive analytics recommends the best action, often through optimization. Descriptive says what happened, diagnostic why, and predictive what will happen.' },

    { id: 'm2-072', module: M, topic: T11, difficulty: 'medium', type: 'mcq',
      prompt: 'A model reaches 99% accuracy on the training set but only 70% on the test set. What is the most likely problem and a suitable fix?',
      choices: ['Underfitting; use a more complex model', 'Overfitting; simplify the model, add regularization or get more training data', 'The test set is too large; evaluate on the training set instead', 'The model is well fitted; no change is needed'],
      answer: 1,
      explanation: 'A large gap between training and test performance means the model memorized the training data (overfitting, high variance). Underfitting shows poor results on both sets, and evaluating on training data hides the problem.' },

    { id: 'm2-073', module: M, topic: T11, difficulty: 'medium', type: 'mcq',
      prompt: 'Which chart best shows the relationship between advertising spend and sales across 50 stores?',
      choices: ['Pie chart', 'Histogram', 'Scatter plot', 'Gantt chart'],
      answer: 2,
      explanation: 'A scatter plot places each store at (spend, sales) and reveals correlation between two numeric variables. A histogram shows the distribution of one variable, and a pie chart shows parts of a whole.' },

    { id: 'm2-074', module: M, topic: T11, difficulty: 'easy', type: 'mcq',
      prompt: 'An audit finds that 30% of customer records have no email address. Which data quality dimension is affected?',
      choices: ['Completeness', 'Timeliness', 'Uniqueness', 'Consistency'],
      answer: 0,
      explanation: 'Completeness measures whether required values are present. Timeliness is about data being up to date, uniqueness about duplicates, and consistency about agreement across sources.' },

    { id: 'm2-075', module: M, topic: T11, difficulty: 'medium', type: 'short',
      scenario: 'A spam filter is tested on 100 emails: TP = 40, FP = 10, FN = 20, TN = 30 (positive = spam).',
      prompt: 'What is the precision of the filter? Give a decimal such as 0.5.',
      answer: ['0.8', '0.80', '.8', '80%', '80', '4/5'],
      explanation: 'Precision = TP / (TP + FP) = 40 / 50 = 0.8. For comparison, recall = 40 / 60 ≈ 0.67 and accuracy = (40 + 30) / 100 = 0.7.' },

    { id: 'm2-076', module: M, topic: T11, difficulty: 'hard', type: 'short',
      scenario: 'A fraud model on a test set gives TP = 30, FP = 10, FN = 30, TN = 30.',
      prompt: 'What is the F1 score? Give a decimal such as 0.5.',
      answer: ['0.6', '0.60', '.6', '60%', '60', '3/5'],
      explanation: 'Precision = 30 / 40 = 0.75 and recall = 30 / 60 = 0.5. F1 = 2 x 0.75 x 0.5 / (0.75 + 0.5) = 0.75 / 1.25 = 0.6.' },

    { id: 'm2-077', module: M, topic: T11, difficulty: 'easy', type: 'code',
      prompt: 'Complete the scikit-learn code: hold out 20% of the data for testing, train a decision tree, then predict labels for the test set.',
      lang: 'python',
      template: 'from sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX_train, X_test, y_train, y_test = {{1}}(X, y, test_size=0.2, random_state=42)\nmodel = DecisionTreeClassifier()\nmodel.{{2}}(X_train, y_train)\ny_pred = model.{{3}}(X_test)',
      blanks: { 1: ['train_test_split'], 2: ['fit'], 3: ['predict'] },
      bank: ['train_test_split', 'fit', 'predict', 'transform', 'cross_val_score', 'score'],
      explanation: '`train_test_split` divides the data, `fit` trains on the training set only, and `predict` returns predicted labels for the unseen test set. `score` would return accuracy, not predictions.' },

    { id: 'm2-078', module: M, topic: T11, difficulty: 'easy', type: 'match',
      prompt: 'Classify each machine learning task.',
      categories: ['Classification', 'Regression', 'Clustering'],
      items: [
        { text: 'Predict whether an email is spam or not spam', cat: 0 },
        { text: 'Recognize which digit (0-9) a handwritten image shows', cat: 0 },
        { text: 'Predict the selling price of a house in pesos', cat: 1 },
        { text: 'Forecast tomorrow\'s electricity demand in megawatts', cat: 1 },
        { text: 'Group customers by purchasing behavior with no predefined labels', cat: 2 },
        { text: 'Organize news articles into topic groups that are not defined in advance', cat: 2 }
      ],
      explanation: 'Classification predicts a category and regression a continuous number; both are supervised. Clustering finds groups in unlabeled data, so it is unsupervised.' },

    { id: 'm2-079', module: M, topic: T11, difficulty: 'medium', type: 'multi',
      prompt: 'Which of these algorithms are supervised learning methods? Select all that apply.',
      choices: ['K-means clustering', 'Linear regression', 'Apriori association rules', 'Decision tree', 'k-nearest neighbors (k-NN)'],
      answer: [1, 3, 4],
      explanation: 'Linear regression, decision trees and k-NN learn from labeled examples. K-means and Apriori work on unlabeled data, so they are unsupervised.' },

    // ---------- Applied cases (m2-080 to m2-094) ----------
    { id: 'm2-080', module: M, topic: T7, difficulty: 'hard', type: 'mcq',
      scenario: 'A rural bank runs its month-end interest job as one transaction. It first runs `SELECT COUNT(*) FROM account WHERE branch = \'Iloilo\'` to decide how many interest records to prepare, then later runs `SELECT acc_no, balance FROM account WHERE branch = \'Iloilo\'` to compute the interest. Tellers keep opening (and committing) new Iloilo accounts while the job runs. Last month the second query returned 3 more rows than the count and the job crashed. No existing account row was changed by anyone else during the job.',
      prompt: 'Using the ANSI SQL isolation level definitions, what is the lowest isolation level for the interest job that guarantees this cannot happen?',
      choices: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'],
      answer: 3,
      explanation: 'New rows appearing in a range that the same transaction already queried are **phantoms**, and in the ANSI definitions only SERIALIZABLE prevents phantom reads (for example by locking the range or predicate). REPEATABLE READ is the tempting choice, but it only guarantees that rows already read do not change; it does not stop other transactions from inserting new rows into the range. READ COMMITTED and READ UNCOMMITTED do not even prevent non-repeatable reads. (Some products, such as PostgreSQL, also avoid phantoms at REPEATABLE READ by using snapshots, but the standard does not require it.)' },

    { id: 'm2-081', module: M, topic: T8, difficulty: 'medium', type: 'mcq',
      scenario: 'A Busan district office\'s business permit system has a table `permit(permit_no, dong_code, status, filed_date, owner_name)` with 2 million rows spread over 80 neighborhoods (dong). `status` has only 3 values: PENDING, APPROVED and DENIED. Two queries run all day:\nQ1: `SELECT * FROM permit WHERE dong_code = \'D045\' AND status = \'PENDING\';`\nQ2: `SELECT * FROM permit WHERE dong_code = \'D045\';`',
      prompt: 'The DBA may add only one new index. Which index best supports both queries?',
      choices: ['A B+tree composite index on (status, dong_code)', 'A B+tree composite index on (dong_code, status)', 'A B+tree index on status alone', 'A hash index on (dong_code, status)'],
      answer: 1,
      explanation: 'A composite B+tree is sorted by its first column, then by the second, so it can be searched by any **leftmost prefix** of its columns. (dong_code, status) serves Q1 with both columns and Q2 with just its first column. With (status, dong_code) the leading column is status, so Q2, which gives no status, cannot seek into the index. An index on status alone is not selective (3 values over 2 million rows), and a hash index on the combined key can be used only when both values are given, so it cannot serve Q2.' },

    { id: 'm2-082', module: M, topic: T11, difficulty: 'medium', type: 'mcq',
      scenario: 'A provincial hospital trains a model that flags chest X-rays for possible tuberculosis (TB). A flagged patient gets a cheap confirmatory sputum test. A TB case that the model misses goes home untreated and can infect others. Only about 3% of screened patients actually have TB.',
      prompt: 'Which metric should the team mainly maximize when choosing between candidate models?',
      choices: ['Accuracy', 'Recall (sensitivity)', 'Precision', 'Specificity'],
      answer: 1,
      explanation: 'The costly error is a false negative (a missed TB case), and recall = TP / (TP + FN) measures the share of real TB cases the model catches. Accuracy is misleading on imbalanced data: a model that says "no TB" for everyone is already 97% accurate yet catches nobody. Precision, the tempting alternative, punishes false alarms, but here a false alarm only costs a cheap follow-up test. Specificity measures how well healthy patients are cleared, which is not the main risk.' },

    { id: 'm2-083', module: M, topic: T3, difficulty: 'hard', type: 'multi',
      scenario: 'A barangay records system uses the tables below. Current data:\n`resident`: (1, Juan, 1990-05-01), (2, Maria, 1985-11-20)\n`clearance`: (100, 1, Employment, 50.00)\nForeign keys are enforced, and no ON DELETE action is declared.',
      code: { lang: 'sql', text: 'CREATE TABLE resident (\n  resident_id  INT PRIMARY KEY,\n  name         VARCHAR(60) NOT NULL,\n  birth_date   DATE NOT NULL\n);\nCREATE TABLE clearance (\n  clearance_no INT PRIMARY KEY,\n  resident_id  INT NOT NULL REFERENCES resident(resident_id),\n  purpose      VARCHAR(30) NOT NULL,\n  fee          DECIMAL(6,2) CHECK (fee >= 0)\n);' },
      prompt: 'Each statement below is run on its own against the data shown. Which statements does the DBMS **reject**? Select all that apply.',
      choices: ['`INSERT INTO clearance VALUES (101, 3, \'Scholarship\', 50.00);`', '`INSERT INTO clearance VALUES (102, 2, \'Employment\', 0);`', '`DELETE FROM resident WHERE resident_id = 1;`', '`INSERT INTO clearance VALUES (100, 2, \'Business\', 75.00);`', '`UPDATE clearance SET fee = NULL WHERE clearance_no = 100;`', '`DELETE FROM resident WHERE resident_id = 2;`'],
      answer: [0, 2, 3],
      explanation: 'Rejected: clearance 101 points to resident 3, who does not exist (referential integrity); deleting resident 1 is blocked because clearance 100 still references it and the default delete rule (NO ACTION / RESTRICT) forbids orphans; and clearance_no 100 already exists, so the primary key rejects the duplicate. Accepted: a fee of 0 satisfies `fee >= 0`; resident 2 has no clearances, so deleting it orphans nothing; and setting fee to NULL passes because a CHECK constraint rejects a row only when its condition is **false**, while `NULL >= 0` is unknown. Adding NOT NULL to fee would block that update.' },

    { id: 'm2-084', module: M, topic: T4, difficulty: 'hard', type: 'multi',
      scenario: 'A district hospital stores admissions in one table:\n`ADMISSION(admission_no, patient_id, patient_name, ward_no, ward_name, doctor_id, doctor_name, admit_date)`\nPrimary key: admission_no. All values are atomic.\nDependencies: admission_no → patient_id, ward_no, doctor_id, admit_date; patient_id → patient_name; ward_no → ward_name; doctor_id → doctor_name',
      prompt: 'Which statements about ADMISSION are correct? Select all that apply.',
      choices: ['It is already in 2NF, because a single-column primary key cannot have a partial dependency', 'It is already in 3NF, because every non-key attribute depends on admission_no', 'Renaming ward 5 means updating every admission row for ward 5; missing one leaves conflicting ward names (update anomaly)', 'A newly built ward cannot be recorded until a patient is admitted to it (insertion anomaly)', 'A 3NF design is PATIENT(patient_id, patient_name), WARD(ward_no, ward_name), DOCTOR(doctor_id, doctor_name) and ADMISSION(admission_no, patient_id, ward_no, doctor_id, admit_date) with foreign keys to the three new tables', 'It violates 1NF because the same patient can be admitted many times'],
      answer: [0, 2, 3, 4],
      explanation: 'With a one-column key there is no "part of the key" to depend on, so 2NF holds. It fails 3NF because patient_name, ward_name and doctor_name depend on the key only **transitively** (admission_no → ward_no → ward_name); depending on the key indirectly is not enough, which is why the 3NF statement is wrong. These transitive dependencies cause the update and insertion anomalies, and moving each into its own table referenced by a foreign key removes them. Repeated admissions of one patient are simply more rows with atomic values, which 1NF allows.' },

    { id: 'm2-085', module: M, topic: T2, difficulty: 'medium', type: 'short',
      scenario: 'A university enrollment ER model:\n- A DEPARTMENT offers many COURSEs; each COURSE belongs to exactly one DEPARTMENT.\n- A STUDENT enrolls in many COURSEs and a COURSE has many STUDENTs; each enrollment records a grade.\n- A STUDENT may have several email addresses (a multivalued attribute).\n- Each DEPARTMENT is chaired by exactly one PROFESSOR, and a PROFESSOR chairs at most one DEPARTMENT.',
      prompt: 'Using the standard ER-to-relational mapping rules (and no extra tables), how many tables does the relational schema need?',
      answer: ['6', 'six'],
      explanation: 'Each of the 4 entities (DEPARTMENT, COURSE, STUDENT, PROFESSOR) becomes a table. The M:N enrollment needs an associative ENROLLMENT table (student_id, course_id, grade), and the multivalued email becomes STUDENT_EMAIL(student_id, email): 6 tables. The 1:N "offers" and the 1:1 "chairs" relationships need no table of their own; each becomes a foreign key (dept_id in COURSE, the chair\'s professor_id in DEPARTMENT). Making a table for every relationship (8 tables) is the common mistake.' },

    { id: 'm2-086', module: M, topic: T6, difficulty: 'hard', type: 'short',
      scenario: 'A Seoul transit-card company logs every subway exit-gate tap, with the fare charged in won, in `tap(tap_id, card_id, station, fare)`. Free rides (fare 0) are senior citizens riding free.\nRows: (1, C1, Gangnam, 1400), (2, C2, Gangnam, 1400), (3, C1, Gangnam, 1400), (4, C3, Jamsil, 1400), (5, C3, Jamsil, 1400), (6, C4, Jamsil, 0), (7, C5, Hongdae, 1500), (8, C6, Hongdae, 1500), (9, C5, Hongdae, 0), (10, C7, Seoul Station, 1600)',
      prompt: 'How many rows does this query return?',
      code: { lang: 'sql', text: 'SELECT station, COUNT(*) AS trips, SUM(fare) AS revenue\nFROM tap\nWHERE fare > 0\nGROUP BY station\nHAVING COUNT(DISTINCT card_id) >= 2;' },
      answer: ['2', 'two'],
      explanation: 'WHERE is applied before grouping, so the two free rides are removed first. Paid taps per station: Gangnam has cards C1 and C2 (2 distinct, kept); Jamsil has only C3 (1, dropped); Hongdae has C5 and C6 (2, kept); Seoul Station has only C7 (dropped). Result: Gangnam (3 trips, 4200) and Hongdae (2 trips, 3000), so 2 rows. Answering 3 means C4\'s free ride was counted for Jamsil, which happens only if the fare filter is ignored or applied after HAVING.' },

    { id: 'm2-087', module: M, topic: T5, difficulty: 'medium', type: 'code',
      scenario: 'A city hall is building its business permit database. Rules: each taxpayer (TIN) may hold only one permit; a new permit starts as PENDING automatically when no status is given; status may only be PENDING, APPROVED or DENIED; and a barangay that still has permits must not be deletable.',
      prompt: 'Type the missing keywords so the table enforces every rule.',
      lang: 'sql',
      template: 'CREATE TABLE business_permit (\n  permit_no    VARCHAR(12) PRIMARY KEY,\n  owner_tin    VARCHAR(15) NOT NULL {{1}},\n  status       VARCHAR(10) {{2}} \'PENDING\' NOT NULL\n               {{3}} (status IN (\'PENDING\', \'APPROVED\', \'DENIED\')),\n  barangay_id  INT NOT NULL,\n  FOREIGN KEY (barangay_id) REFERENCES barangay(barangay_id)\n    ON DELETE {{4}}\n);',
      blanks: { 1: ['UNIQUE'], 2: ['DEFAULT'], 3: ['CHECK'], 4: ['RESTRICT', 'NO ACTION'] },
      explanation: 'UNIQUE rejects a second permit with the same TIN; DEFAULT fills in PENDING when an INSERT omits status; CHECK limits status to the three allowed values (NOT NULL is still needed, because a CHECK lets NULL through); and ON DELETE RESTRICT (or NO ACTION, the default) blocks deleting a barangay that still has permits. CASCADE would be wrong: it would silently delete those permits together with the barangay.' },

    { id: 'm2-088', module: M, topic: T6, difficulty: 'hard', type: 'code',
      scenario: 'A barangay database has `resident(resident_id, name)` and `clearance(clearance_no, resident_id, purpose)`. For non-residents who get an event permit, clearance.resident_id is NULL. The secretary wants the residents who have **never** been issued a clearance, but this query returns no rows at all:\n`SELECT name FROM resident WHERE resident_id NOT IN (SELECT resident_id FROM clearance);`',
      prompt: 'Complete two correct rewrites. Both must list the residents with no clearance even when clearance.resident_id contains NULLs.',
      lang: 'sql',
      template: '-- (a) correlated subquery\nSELECT r.name\nFROM resident r\nWHERE {{1}} (\n  SELECT 1 FROM clearance c\n  WHERE c.resident_id = {{2}}\n);\n\n-- (b) anti-join\nSELECT r.name\nFROM resident r\n{{3}} clearance c ON c.resident_id = r.resident_id\nWHERE c.clearance_no {{4}};',
      blanks: { 1: ['NOT EXISTS'], 2: ['r.resident_id'], 3: ['LEFT JOIN', 'LEFT OUTER JOIN'], 4: ['IS NULL'] },
      explanation: 'NOT IN fails because the subquery returns a NULL, so `x NOT IN (..., NULL)` is never true. NOT EXISTS only asks whether a matching row exists, so NULLs do not matter; the subquery must be correlated to the outer row through `r.resident_id`. The LEFT JOIN keeps every resident and fills the clearance columns with NULL when nothing matches, so `clearance_no IS NULL` (a primary key, never NULL in a real row) finds residents with no clearance; `= NULL` would match nothing. With residents Juan, Maria, Pedro and Liza and clearances for Juan, Pedro and one non-resident, both rewrites return Maria and Liza, while the NOT IN query returns nothing.' },

    { id: 'm2-089', module: M, topic: T9, difficulty: 'medium', type: 'code',
      scenario: 'A Korean mobile payment app\'s data warehouse uses a star schema: `fact_payment(date_key, merchant_key, customer_key, amount)`, `dim_date(date_key, full_date, month, year)` and `dim_merchant(merchant_key, name, category, region)`. Marketing asks: "For 2026, what is the total amount paid to Food merchants, per month and per region?"',
      prompt: 'Complete the query.',
      lang: 'sql',
      template: 'SELECT d.month, m.region, {{1}}(f.amount) AS total_amount\nFROM fact_payment f\nJOIN dim_date d ON f.date_key = d.{{2}}\nJOIN dim_merchant m ON f.merchant_key = m.merchant_key\nWHERE d.year = 2026 AND m.category = \'Food\'\n{{3}} d.month, m.region;',
      blanks: { 1: ['SUM'], 2: ['date_key'], 3: ['GROUP BY'] },
      bank: ['SUM', 'COUNT', 'date_key', 'month', 'GROUP BY', 'ORDER BY', 'HAVING'],
      explanation: 'A star query joins the central fact table to each dimension it needs through the surrogate keys, filters on dimension attributes (year, category), adds up the additive measure with SUM and groups by the dimension attributes shown in the report. COUNT would give the number of payments, not the won total, and ORDER BY only sorts: without GROUP BY, standard SQL rejects the query because month and region are neither grouped nor aggregated.' },

    { id: 'm2-090', module: M, topic: T8, difficulty: 'medium', type: 'order',
      scenario: 'A hospital database takes a full backup every Sunday night and a differential backup every night from Monday to Saturday, and archives its transaction log every 15 minutes to a separate disk. On Wednesday at 14:00 the data disk fails; the log disk survives.',
      prompt: 'Arrange the recovery steps that bring the database back to the moment of failure without losing any committed work.',
      items: ['Replace the failed data disk', 'Restore Sunday\'s full backup', 'Restore Tuesday night\'s differential backup', 'Roll forward: redo the archived and current log records from Tuesday night up to 14:00', 'Roll back the transactions that had not committed at 14:00, then open the database to users'],
      explanation: 'A differential backup holds every change since the last full backup, so you restore the full backup first and then only the latest differential (Monday\'s is not needed, unlike incremental backups). Roll-forward replays every logged change made after the differential, and the undo step then removes the changes of transactions that never committed, leaving a consistent state. Opening the database before the undo step would expose uncommitted changes.' },

    { id: 'm2-091', module: M, topic: T9, difficulty: 'medium', type: 'match',
      scenario: 'A Korean mobile payment app is designing a star schema for payment analytics. The grain of the fact table is one row per payment.',
      prompt: 'Place each column in the table where it belongs.',
      categories: ['FACT_PAYMENT (measure)', 'DIM_MERCHANT', 'DIM_CUSTOMER', 'DIM_DATE'],
      items: [
        { text: 'Amount paid (won)', cat: 0 },
        { text: 'Service fee charged', cat: 0 },
        { text: 'Cashback amount given', cat: 0 },
        { text: 'Merchant category (Food, Transport, Bills)', cat: 1 },
        { text: 'City where the merchant\'s store is located', cat: 1 },
        { text: 'Customer age group', cat: 2 },
        { text: 'Customer verification (KYC) level', cat: 2 },
        { text: 'Day of the week', cat: 3 },
        { text: 'Payday flag (25th of the month)', cat: 3 }
      ],
      explanation: 'Measures are the numeric, additive values recorded for each payment, so they sit in the fact table next to the foreign keys. Descriptive attributes used to filter and group go into the dimension that describes the related thing: the merchant, the customer or the calendar day. A common mistake is putting a numeric-looking attribute such as age group in the fact table; it describes the customer, not the payment.' },

    { id: 'm2-092', module: M, topic: T10, difficulty: 'medium', type: 'diagram',
      scenario: 'A Seoul transit agency stores a year of city-bus card-tap logs in HDFS, billions of lines such as `2026-03-01 07:12, card 8812, route 472`. It wants the number of taps per route, computed with MapReduce.',
      prompt: 'Complete the MapReduce data flow: fill in the three phases and the key-value pairs passed between them.',
      diagram: {
        cols: 6, rows: 2,
        nodes: [
          { id: 'in', col: 0, row: 0, shape: 'db', text: 'Tap logs in HDFS' },
          { id: 'sp', col: 1, row: 0, shape: 'rect', text: 'Input splits (one per block)' },
          { id: 'mp', col: 2, row: 0, shape: 'rect', slot: 1 },
          { id: 'sh', col: 3, row: 0, shape: 'rect', slot: 2 },
          { id: 'rd', col: 4, row: 0, shape: 'rect', slot: 3 },
          { id: 'out', col: 5, row: 0, shape: 'db', text: 'Taps per route, written to HDFS' },
          { id: 'nt', col: 2, row: 1, shape: 'note', text: 'Runs in parallel on the nodes that hold each block' }
        ],
        edges: [
          { from: 'in', to: 'sp' },
          { from: 'sp', to: 'mp', label: 'one tap line' },
          { from: 'mp', to: 'sh', slot: 4 },
          { from: 'sh', to: 'rd', slot: 5 },
          { from: 'rd', to: 'out', label: '(route, total)' },
          { from: 'nt', to: 'mp', arrow: 'none', dashed: true }
        ]
      },
      bank: ['Map', 'Shuffle and sort (group by key)', 'Reduce', '(route, 1)', '(route, [1, 1, 1, ...])', '(card, fare)', 'Rollback', 'Normalize'],
      answer: { 1: 'Map', 2: 'Shuffle and sort (group by key)', 3: 'Reduce', 4: '(route, 1)', 5: '(route, [1, 1, 1, ...])' },
      explanation: 'Each mapper reads its input split line by line and emits an intermediate (route, 1) pair per tap, running next to the data it reads. The framework then shuffles and sorts the pairs so all values for one route reach the same reducer as (route, [1, 1, ...]), and the reducer sums the list into (route, total). The mapper keys its output by route, not (card, fare), because the key decides how the data is grouped for the reducers.' },

    { id: 'm2-093', module: M, topic: T1, difficulty: 'hard', type: 'essay',
      scenario: 'Barangay San Isidro keeps resident information in separate Excel files: one at the clearance desk, one at the health center and one for the relief (ayuda) list. A family\'s address is typed into all three. When the family moved, only the health center file was edited, so relief goods went to the old address. Two staff members once overwrote each other\'s work on the same shared-drive file, and every volunteer can open the files, including medical notes.',
      prompt: 'Explain which weaknesses of this file-based approach caused these problems and how moving to one shared DBMS would fix each. Also explain why programs built on the DBMS can keep working when the record layout later changes (for example, a new column is added).',
      keywords: [['redundan', 'duplicat'], ['inconsisten', 'integrity'], ['concurren', ' lock', 'transaction'], ['access control', 'privilege', ' grant', 'authoriz', 'permission', 'security'], ['independence', 'three schema', 'three level', 'mapping']],
      explanation: 'Name each file-system weakness (redundancy and inconsistency, no concurrency control, weak security, program-data dependence) and the DBMS feature that removes it.',
      model: 'The same resident is stored three times, which is data redundancy; when only one copy was changed, the copies disagreed, an inconsistency that sent relief goods to the wrong place. A DBMS keeps one integrated RESIDENT table that every desk shares, so each fact is stored once, and integrity constraints such as primary and foreign keys keep it correct. The overwritten work happened because files have no concurrency control; a DBMS runs each change as a transaction and uses locking, so simultaneous users cannot overwrite each other. Anyone could read the medical notes because a file is all-or-nothing; a DBMS enforces security with user accounts, GRANT privileges and views, so volunteers see only the columns they need. Finally, programs reach the data through the DBMS and its three-schema architecture instead of a fixed file layout, and the external/conceptual mapping absorbs changes such as a new column: this is logical data independence.' },

    { id: 'm2-094', module: M, topic: T11, difficulty: 'hard', type: 'essay',
      scenario: 'A London fintech payment app wants to block fraudulent transfers in real time. Its history has 2 million transactions, of which 0.2% are labeled fraud. The first model scored 99.8% accuracy but did not catch a single fraud case. A data scientist also used a column `chargeback_filed` as an input, although it is only filled in weeks after a transaction.',
      prompt: 'Explain why the first model looks good but is actually useless, which evaluation measures and training techniques you would use instead, what is wrong with using `chargeback_filed` as an input, and how you would check the model before it goes live.',
      keywords: [['imbalanc', 'skew', 'majority class', 'minority class', ' rare'], ['recall', 'precision', ' f1', 'pr auc', 'roc auc', 'roc curve', 'confusion matrix'], ['leak'], ['oversampl', 'undersampl', 'smote', 'class weight', 'resampl', 'threshold'], ['time based split', 'out of time', 'holdout', 'hold out', 'test set', 'cross valid', 'chronolog']],
      explanation: 'On heavily imbalanced data, accuracy hides the minority class; use recall, precision and F1, handle the imbalance in training, remove features not available at prediction time (leakage), and validate on later, unseen data.',
      model: 'With only 0.2% fraud the classes are highly imbalanced, so a model that predicts "legitimate" for everything is 99.8% accurate but has zero recall on fraud; accuracy hides the minority class. I would judge models with the confusion matrix, recall (share of fraud caught), precision (share of alerts that are real fraud), F1 and the precision-recall curve (PR AUC), and tune the decision threshold to balance the cost of a missed fraud against a blocked legitimate customer. To learn the rare class I would use class weights or resampling, such as undersampling the majority class or SMOTE oversampling, applied to the training data only. The chargeback column is data leakage: it is known only weeks later, so it does not exist at prediction time and makes offline results look far better than reality; every input must be available at the moment of the transaction. To check the model I would use a time-based split (train on older months and test on the most recent ones as an out-of-time holdout), then run a shadow or pilot test before full deployment.' },

    // ---------- Korean and international cases (m2-095 to m2-100) ----------
    { id: 'm2-095', module: M, topic: T7, difficulty: 'medium', type: 'mcq',
      scenario: 'A Korean high-speed rail operator opens holiday tickets at 07:00, and thousands of users try to book the same trains at once. The booking transaction runs at READ COMMITTED:\n1. `SELECT status FROM seat WHERE train_no = 105 AND seat_no = \'7A\';`\n2. If the status is FREE: `UPDATE seat SET status = \'SOLD\', member_id = ? WHERE train_no = 105 AND seat_no = \'7A\';`\n3. `COMMIT;`\nIn a load test, two users both got seat 7A.',
      prompt: 'Which change guarantees that only one user gets seat 7A, while users can still book other seats at the same time?',
      choices: ['Lower the isolation level to READ UNCOMMITTED so each user sees the other\'s booking sooner', 'Add an index on (train_no, seat_no) so step 1 finishes faster', 'Change step 1 to `SELECT status ... FOR UPDATE`, so the seat row stays exclusively locked until COMMIT', 'Lock the whole seat table in exclusive mode at the start of every booking'],
      answer: 2,
      explanation: 'Both users read FREE before either wrote, so one booking overwrote the other (a lost update). `SELECT ... FOR UPDATE` takes an exclusive lock on just that seat row; the second user waits at step 1, then reads SOLD after the first commits. Locking the whole table also stops the double booking, but it makes every booking wait in line, so other seats can no longer be booked in parallel. A faster index only narrows the race window, and READ UNCOMMITTED adds dirty reads without any locking.' },

    { id: 'm2-096', module: M, topic: T11, difficulty: 'hard', type: 'multi',
      scenario: 'A Korean online shopping mall wants to give purchase history to a university research team to study spending patterns. Under Korea\'s Personal Information Protection Act (PIPA), as amended in 2020 by the "Data 3 Acts", it can either pseudonymize or anonymize the data.',
      prompt: 'Which statements about pseudonymized and anonymized data under the amended PIPA are correct? Select all that apply.',
      choices: ['Pseudonymized data is still personal information, so safeguards such as access control still apply to it', 'Pseudonymized data may be used or provided without the customers\' consent for statistics, scientific research or public-interest archiving', 'The additional information that can re-identify people (for example the table mapping tokens back to member IDs) must be kept separately', 'Once data is pseudonymized, the mall may re-identify a customer whenever there is a business need', 'Replacing each member ID with a token that a stored key can reverse makes the data anonymous, so PIPA no longer applies', 'Anonymized data, which cannot identify a person even when combined with other information, falls outside PIPA'],
      answer: [0, 1, 2, 5],
      explanation: 'The 2020 amendment (in force since August 2020) created **pseudonymized information**: data that cannot identify a person without additional information. It stays personal data, so safety measures apply, the re-identification key must be stored separately, and it may be processed without consent only for statistics, scientific research and public-interest archiving. Processing it to identify a specific person is prohibited. A token that a stored key can reverse is the tempting wrong answer: that is pseudonymization, not anonymization. Only truly anonymized data, which cannot identify anyone even when combined with other information, is outside the Act.' },

    { id: 'm2-097', module: M, topic: T8, difficulty: 'hard', type: 'essay',
      scenario: 'A London fintech app keeps customer data in its production database, a transaction log archive, nightly full backups kept for 35 days, and an analytics data warehouse. A former customer asks the company to erase all her personal data under the UK GDPR. Her payment records are also covered by anti-money-laundering rules that require them to be kept for five years after the customer relationship ends.',
      prompt: 'Explain what the company should do with each copy of her data, what it may keep and why, and how the system could be designed so that such requests are easier to fulfil in future.',
      keywords: [['legal obligation', 'exempt', 'exception', 'legally required', 'override'], ['restor', 'suppression list', 'deletion list', 'tombstone', 'beyond use', 're apply', 'reapply'], ['expire', 'expiry', 'age out', 'ages out', 'overwritten', 'rotat'], ['anonymi', 'pseudonymi', 'aggregat', 'mask'], ['crypto shred', 'encryption key', 'per customer key', 'destroy the key', 'data map', 'data inventory', 'lineage']],
      explanation: 'The right to erasure has exceptions, such as a legal obligation to keep records, so the AML records stay but nothing else does. Backups that cannot be edited are put beyond use and deletions are re-applied after any restore, analytics copies are anonymized, and design choices such as per-customer encryption keys make future erasure cheap.',
      model: 'The right to erasure is not absolute. Her payment records must be kept because of a legal obligation under the anti-money-laundering rules, which is an exception to erasure, so the company keeps only those records, restricts who can see them and deletes them when the period ends. Everything else, such as her marketing preferences and app profile, is deleted from the production database. Backups usually cannot be edited row by row, so the company puts them beyond use: it records her ID in a deletion list and, if a backup is ever restored, re-applies the deletion before the system goes live. The old backups expire after 35 days and are overwritten, so her data disappears from them on schedule. In the warehouse her data is deleted or anonymized, so reports keep only aggregated figures. For the future, the company should keep a data map (data inventory and lineage) of every place personal data is copied, and encrypt each customer\'s data with a per-customer encryption key; destroying that key (crypto-shredding) makes every copy, including backups, unreadable at once.' },

    { id: 'm2-098', module: M, topic: T6, difficulty: 'medium', type: 'code',
      scenario: 'A Korean online shopping mall runs a 10-minute flash sale from 10:00 on 2026-03-15, and some products were oversold. Tables: `product(product_id, name, stock_limit)` and `order_item(order_id, product_id, qty, order_time)`.\nproduct: (1, Air fryer, 3), (2, Ramyeon box, 5), (3, Wireless earbuds, 2)\norder_item: (101, 1, 2, 10:00:04), (102, 1, 2, 10:00:05), (103, 2, 3, 10:02:10), (104, 2, 4, 10:30:00), (105, 3, 1, 10:01:00), (106, 3, 1, 10:05:00), all on 2026-03-15',
      prompt: 'Complete the query that lists each product whose total **units** sold during the sale exceed its stock limit.',
      lang: 'sql',
      template: 'SELECT p.name, SUM(oi.qty) AS sold\nFROM product p\nJOIN order_item oi ON oi.product_id = p.product_id\nWHERE oi.order_time {{1}} \'2026-03-15 10:00:00\' AND \'2026-03-15 10:09:59\'\nGROUP BY p.product_id, p.name, p.stock_limit\n{{2}} {{3}}(oi.qty) > p.stock_limit;',
      blanks: { 1: ['BETWEEN'], 2: ['HAVING'], 3: ['SUM'] },
      bank: ['BETWEEN', 'IN', 'LIKE', 'HAVING', 'WHERE', 'SUM', 'COUNT', 'MAX'],
      explanation: 'BETWEEN keeps only rows inside the sale window, HAVING filters groups after GROUP BY, and SUM adds up the units. The result is one row: Air fryer, 4 units against a limit of 3. COUNT is the tempting wrong answer: it counts order lines (2 for the air fryer), not units, so it finds nothing. Without the time filter, the Ramyeon box would also appear (7 units), because order 104 came after the sale ended.' },

    { id: 'm2-099', module: M, topic: T5, difficulty: 'easy', type: 'code',
      scenario: 'A Busan hospital opens a clinic for foreign patients and changes its `patient(patient_id, name, nationality, is_test)` table.',
      prompt: 'Type the missing keywords: (a) add a preferred-language column, (b) set it to KO for Korean patients who have no value yet, (c) remove the test patients but keep the table and the other rows.',
      lang: 'sql',
      template: '-- (a)\nALTER TABLE patient {{1}} COLUMN pref_lang VARCHAR(10);\n\n-- (b)\n{{2}} patient SET pref_lang = \'KO\'\nWHERE nationality = \'KR\' AND pref_lang {{3}};\n\n-- (c)\n{{4}} FROM patient WHERE is_test = 1;',
      blanks: { 1: ['ADD'], 2: ['UPDATE'], 3: ['IS NULL'], 4: ['DELETE'] },
      bank: ['ADD', 'MODIFY', 'UPDATE', 'INSERT INTO', 'IS NULL', '= NULL', 'DELETE', 'TRUNCATE', 'DROP'],
      explanation: 'ALTER TABLE ... ADD adds a column (DDL), UPDATE ... SET changes existing rows (DML), and DELETE with a WHERE clause removes only the matching rows. `= NULL` is the main trap: a comparison with NULL is unknown, so it matches no rows; use IS NULL. TRUNCATE cannot take a WHERE clause and empties the whole table, and DROP removes the table itself.' },

    { id: 'm2-100', module: M, topic: T10, difficulty: 'medium', type: 'match',
      scenario: 'A Singapore-based ride-hailing app keeps copies of its data in several Asian regions. When the network between regions is cut (a partition), each feature must either keep answering with possibly stale data, or refuse or wait until it can confirm the latest value.',
      prompt: 'By the CAP theorem, place each feature in the consistency model it should use during a partition.',
      categories: ['Strong consistency (keep C, give up A)', 'Eventual consistency (keep A, give up C)'],
      items: [
        { text: 'Charging the rider\'s in-app wallet for a finished trip', cat: 0 },
        { text: 'Assigning a ride request to exactly one driver', cat: 0 },
        { text: 'Redeeming a single-use promo code', cat: 0 },
        { text: 'Showing nearby cars moving on the map', cat: 1 },
        { text: 'Showing a driver\'s average star rating', cat: 1 },
        { text: 'Listing a rider\'s past trips in the history screen', cat: 1 }
      ],
      explanation: 'Money, one-driver-per-ride and single-use codes must never be applied twice, so these features should refuse or wait rather than act on stale data. Car positions, ratings and trip history can be a few seconds out of date without harm, so they stay available and converge later. Treating the wallet as eventually consistent is the dangerous mistake: two regions could each accept a charge. Many large services mix both, for example Netflix uses Apache Cassandra, whose consistency level can be tuned per request.' }
  );
})(window.TOPCIT = window.TOPCIT || { modules: [], questions: [] });
