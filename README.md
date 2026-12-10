# TOPCIT Reviewer

A guided, offline reviewer for the four technical modules of **TOPCIT** (Test of Practical Competency in IT),
made for **ITE 30 - IT Certification and Review** at Saint Louis University.

It works like a freeCodeCamp certification path with HackerRank-style practice: read a short lesson for each
topic, pass its practice set, pass the module exam to earn a certificate, then sit a 60-question final mock exam
scored out of 1000 like the real TOPCIT.

**372 questions · 41 lessons · 4 modules · 8 question types · no install, no internet, no database**

### ▶ Open it online: **https://jayping23.github.io/topcit-reviewer/**

![Home page: the learning route drawn as a four-line metro map](docs/screenshots/home-light.png)

---

## Contents

1. [Quick start](#quick-start)
2. [For the teacher: a 5-minute tour](#for-the-teacher-a-5-minute-tour)
3. [What it covers](#what-it-covers)
4. [Question types](#question-types)
5. [The learning path](#the-learning-path)
6. [Features](#features)
7. [Scoring and grading rules](#scoring-and-grading-rules)
8. [More screenshots](#more-screenshots)
9. [How it was tested](#how-it-was-tested)
10. [Project files](#project-files)
11. [Editing questions](#editing-questions)
12. [Troubleshooting](#troubleshooting)
13. [Credits](#credits)
14. [Sources and disclaimer](#sources-and-disclaimer)

---

## Quick start

You only need a web browser (Chrome, Edge, Firefox, Brave or Safari). Nothing to install, no internet needed.

**Online (fastest)**: open **https://jayping23.github.io/topcit-reviewer/** in any browser, on a computer or a phone.

**Windows (one click)**

1. Download the project: on GitHub, click the green **Code** button, then **Download ZIP**.
2. Right-click the ZIP and choose **Extract All**.
3. Open the extracted folder and double-click **`Start TOPCIT Reviewer.bat`**.

The reviewer opens in your default browser. If the window says a file is missing, you ran it from inside the
ZIP: extract it first (step 2).

**Any computer (Windows, macOS, Linux, Chromebook)**

Extract the ZIP and double-click **`index.html`**.

**With Git**

```
git clone https://github.com/JayPing23/topcit-reviewer.git
cd topcit-reviewer
```

then open `index.html` (or run `Start TOPCIT Reviewer.bat` on Windows).

Keep the folders together (`css`, `js`, `data`, `fonts`). Progress is saved in the browser, so each browser
and each computer keeps its own progress.

---

## For the teacher: a 5-minute tour

The exams unlock as students pass lessons. To see everything at once:

1. Open the site and go to **Progress**, then **Settings**.
2. Tick **Unlock all module exams and the final exam**, and type a name for the certificates.
3. **Learn** (home): the route map shows the 41 topics. Click any stop to open its lesson, then **Start practice**.
4. **Practice**: filter the 372 questions by module, type, difficulty or real-world case, and open any one.
   Try a *Diagram*, *Drag and drop*, *Code completion* and *Case analysis* question.
5. **Exams**: start a module exam (20 questions, 30 minutes) or the final mock exam (60 questions, 120 minutes).
   Use the numbered side tracker, flag a question, then **Finish test**.
6. The results page shows the score out of 1000, the TOPCIT level, a breakdown by module and by question type,
   and every question with the correct answer and explanation. Passing a module exam gives a printable certificate.

To start over, use **Progress → Reset all progress**.

---

## What it covers

| Module | TOPCIT technical area | Topics | Questions |
|---|---|---|---|
| M1 | Software Development | 10 | 91 |
| M2 | Data Understanding & Utilization | 11 | 100 |
| M3 | System Architecture | 10 | 91 |
| M4 | Information Security | 10 | 90 |
| | **Total** | **41** | **372** |

<details>
<summary><b>All 41 topics</b></summary>

**M1 Software Development**: Software Engineering & SDLC Models · Agile, Scrum & XP · Requirements Engineering ·
Software Design Principles · Object-Oriented Programming · UML Modeling · Design Patterns ·
Data Structures & Algorithms · Software Testing · Software Quality, Maintenance & Configuration Management

**M2 Data Understanding & Utilization**: Database Concepts & Architecture · Data Modeling & ER Diagrams ·
Relational Model & Integrity · Normalization · SQL: DDL, DCL & DML · SQL: Joins, Subqueries & Aggregation ·
Transactions & Concurrency Control · Indexing, Recovery & Performance · Data Warehouse & OLAP ·
Big Data & NoSQL · Data Analytics, AI & Machine Learning

**M3 System Architecture**: Computer Architecture · OS: Processes, Threads & Scheduling ·
OS: Synchronization & Deadlock · OS: Memory Management & Virtual Memory · Networking Fundamentals: OSI & TCP/IP ·
IP Addressing, Subnetting & Routing · Network Protocols & Devices · Architecture Styles ·
Cloud Computing & Virtualization · Storage, Availability & Performance

**M4 Information Security**: Security Fundamentals · Threats, Attacks & Malware · Cryptography ·
PKI, Digital Signatures & Certificates · Authentication & Access Control · Network Security ·
Web & Application Security · Security Management & Risk · Incident Response & Digital Forensics ·
Privacy, Law & Ethics

</details>

Each topic has a lesson ("brief reviewer"): a summary, key points, terms to know and an exam tip.

**Theory and real-world cases.** 105 questions open with a real-world case. Some are well-documented incidents:
Ariane 5, the Mars Climate Orbiter, Knight Capital, Therac-25, the 2022 Pangyo data center fire (Kakao),
the 2014 Korean card data leak, Korea's 2023 government network outage, the Facebook BGP outage, the AWS S3
outage, CrowdStrike, Equifax, NotPetya and Log4Shell. Others are realistic cases set in Korea (where TOPCIT
comes from), the Philippines and elsewhere. Privacy law covers Korea's PIPA and ISMS-P, the EU GDPR and the
Philippine Data Privacy Act and Cybercrime Prevention Act.

Difficulty mix: 100 easy, 184 medium, 88 hard.

---

## Question types

Every module uses all eight types.

| Type | Count | What the student does |
|---|---|---|
| Multiple choice | 140 | pick one answer |
| Multiple answer | 39 | select all that apply (partial credit) |
| Short answer | 47 | type a term, number or command |
| Code completion | 43 | fill the blanks in SQL, Java, Python, C, Bash, PowerShell, Dockerfile, HTTP (typed or from a dropdown) |
| Ordering | 26 | drag steps into the right order, or use the arrow buttons |
| Drag and drop | 33 | drag items into categories or match pairs |
| Diagram | 20 | drag labels into the blanks of UML, ER, network, architecture and security diagrams |
| Case analysis | 24 | write a short essay; checked for key ideas, then compared with a model answer |

Drag and drop also works by tapping (tap an item, then tap where it goes), so it works on phones and with a keyboard.

| Code completion | Diagram |
|---|---|
| ![SQL code completion question](docs/screenshots/type-code.png) | ![Diagram question: drag labels into a DMZ network diagram](docs/screenshots/type-diagram.png) |
| **Drag and drop** | **Ordering** |
| ![Drag and drop question: sort cloud offerings by service model](docs/screenshots/type-drag-drop.png) | ![Ordering question: NIST incident response phases](docs/screenshots/type-ordering.png) |
| **Real-world case (multiple choice)** | **Case analysis (essay) feedback** |
| ![Case question about the 2022 Pangyo data center fire](docs/screenshots/type-case-mcq.png) | ![Essay feedback showing key ideas covered and missing](docs/screenshots/type-essay.png) |

---

## The learning path

1. **Lesson**: read the topic's reviewer.
2. **Topic practice**: one question at a time with instant feedback and an explanation. 70% passes the topic.
3. **Module exam**: unlocked when every topic in the module is passed. 20 questions from every topic,
   30 minutes, 70% to pass. Passing gives a printable module certificate.
4. **Final mock exam**: unlocked by all four module certificates. 60 questions (15 per module, in TOPCIT order),
   120 minutes, scored 0 to 1000 and placed in TOPCIT levels 1 to 5.

| Lesson | Topic practice with question tracker |
|---|---|
| ![Lesson page with summary, key points and terms](docs/screenshots/lesson.png) | ![Topic practice showing feedback and the numbered tracker](docs/screenshots/topic-quiz.png) |

---

## Features

- **Guided route**: the home page draws the 41 topics as a four-line metro map, shows the next stop and
  overall progress.
- **Question tracker**: a numbered side panel in exams and topic practice, grouped by module. It shows the
  current question, what is answered, correct, wrong or skipped, and what is flagged for review, with jumps to the
  next unanswered or flagged question. On phones it becomes a sideways strip.
- **Timed exams**: a countdown timer, flags, and resume: closing the browser keeps the test, and a test that runs
  out of time is submitted automatically.
- **Results review**: score out of 1000, TOPCIT level, breakdown by module and by question type, and every question
  with your answer, the correct answer and the explanation.
- **Certificates**: a printable certificate for each module and for the final exam, with the student's name.
  Printing shows only the certificate.
- **Practice list**: all 372 questions, filtered by module, type, difficulty, solved or missed, real-world case or
  concept, plus search, points, a clear-filters button and a random unsolved question.
- **Custom exam**: choose the modules, number of questions, time limit, whether to include essays, and whether to
  use only real-world cases.
- **Progress page**: topics passed and questions solved per module, the questions you last answered wrong,
  exam history, the certificate name and settings.
- **Light and dark mode**: follows the computer's setting until you choose.
- **Keyboard shortcuts**: <kbd>A</kbd>-<kbd>H</kbd> or <kbd>1</kbd>-<kbd>8</kbd> pick a choice, <kbd>Enter</kbd>
  checks the answer and then moves on, <kbd>&larr;</kbd>/<kbd>&rarr;</kbd> move between exam questions.
- **Accessible**: keyboard-usable drag and drop, visible focus, screen-reader labels, a skip link, and reduced
  motion when the computer asks for it.
- **Works on phones**: tested at 320, 360 and 390 pixels wide with no sideways scrolling.
- **Private and offline**: no account, no tracking, no server. Progress stays in the browser (localStorage).

| Module exam | Results |
|---|---|
| ![Module exam with the numbered tracker, flags and timer](docs/screenshots/exam.png) | ![Results page with score out of 1000 and breakdowns](docs/screenshots/result.png) |
| **Certificate** | **Practice list** |
| ![Printable module certificate](docs/screenshots/certificate.png) | ![Practice list with filters](docs/screenshots/practice.png) |

---

## Scoring and grading rules

**Points.** Each question is worth points based on its type and difficulty, so a hard diagram counts more than an
easy multiple-choice question.

| Type | Weight | | Difficulty | Weight |
|---|---|---|---|---|
| Multiple choice | 1 | | Easy | 1 |
| Multiple answer, short answer, ordering | 1.25 | | Medium | 1.25 |
| Code completion, drag and drop | 1.5 | | Hard | 1.5 |
| Diagram | 1.75 | | | |
| Case analysis | 2 | | | |

Points shown = 10 × type weight × difficulty weight.

**Partial credit.** Multiple answer: (right picks − wrong picks) ÷ correct answers. Code completion, ordering,
drag and drop and diagrams: the share of blanks, positions or items that are right. Case analysis: the share of
key ideas covered; 60% counts as correct.

**Short answers and code blanks** ignore capital letters and extra spaces (code blanks ignore all spaces), accept
common variants and abbreviations (for example both "Certificate Revocation List" and "CRL"), and accept numbers
with a currency sign. Spelling still counts.

**Exam score** = weighted points earned ÷ points possible, shown out of 1000.

| TOPCIT level | Score |
|---|---|
| Level 5, Advanced | 800-1000 |
| Level 4, Proficient | 600-799 |
| Level 3, Competent | 400-599 |
| Level 2, Developing | 200-399 |
| Level 1, Beginning | 0-199 |

Topic practice and module exams pass at 70%.

---

## More screenshots

| Dark mode | Dark mode diagram (ER) |
|---|---|
| ![Home page in dark mode](docs/screenshots/home-dark.png) | ![ER diagram question in dark mode](docs/screenshots/dark-diagram.png) |
| **Exams page** | **Progress** |
| ![Exams page with final, module and custom exams](docs/screenshots/exams.png) | ![Progress page](docs/screenshots/progress.png) |

| Phone: home | Phone: exam |
|---|---|
| <img src="docs/screenshots/mobile-home.png" alt="Home page on a phone" width="300"> | <img src="docs/screenshots/mobile-exam.png" alt="Exam on a phone with the tracker strip" width="300"> |

---

## How it was tested

- **Answer keys**: `tools/test-engine.js` grades all 372 questions against their own keys, and checks the grader's
  rules (partial credit, variants, abbreviations, essay keywords).
- **Question files**: `tools/validate.js` checks every question's structure, IDs, types and topics.
- **Through the real page**: a browser test answered all 372 questions using the real controls (clicking choices,
  typing, dragging chips into diagrams and boxes, reordering), pressed *Check answer*, and confirmed every one is
  graded correct with no page errors.
- **Full student path**: lesson → topic practice → exam unlocking → module exam with flags → reloading mid-exam →
  results → certificate with the student's name → final exam → time running out → reset → theme.
- **Robustness**: damaged saved progress, every internal link (424), real mouse drag and drop, keyboard shortcuts,
  printing, and phone widths from 320 pixels.
- **Content review**: each module's questions were reviewed for wrong keys and outdated facts, and essay questions
  were checked so that copying the question text earns no marks.

To run the automated checks yourself (needs [Node.js](https://nodejs.org)):

```
node tools/validate.js
node tools/test-engine.js
```

Both print `OK`.

---

## Project files

```
Start TOPCIT Reviewer.bat   one-click start on Windows
index.html                  the page
css/style.css               all styles (light and dark themes, print styles for certificates)
js/engine.js                draws and grades the 8 question types
js/app.js                   screens, navigation, exams, progress
js/credits.js               names shown in the footer, About page and certificates
data/m1.js ... m4.js        lessons and questions, one file per module
fonts/                      Overpass heading font (SIL Open Font License, see fonts/OFL.txt)
docs/QUESTION_FORMAT.md     how to write or edit questions
docs/screenshots/           the images in this README
tools/validate.js           checks the question files
tools/test-engine.js        grades every question with its own answer key
```

It is plain HTML, CSS and JavaScript with no frameworks, no build step and no dependencies. The question files are
plain `<script>` files instead of JSON so the site works when opened straight from the file system (browsers block
loading JSON files from `file://`).

---

## Editing questions

Edit the module file in `data/`, following [`docs/QUESTION_FORMAT.md`](docs/QUESTION_FORMAT.md), then run the two
checks above. Both must print `OK`.

To change the names on the footer, About page and certificates, edit `js/credits.js`. Empty values are hidden.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| The .bat says a file is missing | Extract the whole ZIP first, then run the .bat inside the extracted folder. |
| Windows says "Windows protected your PC" | Click **More info**, then **Run anyway**, or just double-click `index.html` instead. |
| My progress is gone | Progress is saved per browser. Use the same browser on the same computer, and avoid private/incognito windows. |
| The page looks unstyled | Keep `index.html` next to the `css`, `js`, `data` and `fonts` folders. |
| An exam is still waiting from last time | Open **Exams** and choose **Resume test**, or start a new one. |

---

## Credits

Made by **Danielle John P. Aragon** (BSIT, 4th year), Saint Louis University, School of Accountancy, Management,
Computing and Information Studies (SAMCIS), Baguio City, for **ITE 30 - IT Certification and Review**, 2026.

The Overpass font is used under the SIL Open Font License.

---

## Sources and disclaimer

Topics follow the TOPCIT ESSENCE technical areas. Details follow standard references: SWEBOK, the Scrum Guide
(2020), ISO/IEC 25010, ISO/IEC 27001, the NIST cloud definition (SP 800-145) and incident response guide
(SP 800-61), the OWASP Top 10, the EU GDPR, Korea's Personal Information Protection Act (PIPA) and ISMS-P
certification, and the Philippine Data Privacy Act of 2012 (RA 10173) and Cybercrime Prevention Act of 2012
(RA 10175). Incident cases draw on public reports.

This is a study aid made for a class project. It is not affiliated with or endorsed by the official TOPCIT program,
and its certificates are practice certificates, not official TOPCIT results.
