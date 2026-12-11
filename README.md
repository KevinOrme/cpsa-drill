# CPSA Drill

A phone-friendly study app for the CREST CPSA exam. Add it to your home screen and it opens like a normal app, works offline, and remembers your progress on the device.

Round 1 covers ports and services. CPIA will come as a separate module later.

## Learn

The Learn tab lists every topic. Each topic has short lessons, a port reference you can tap through, and a **Drill this topic** button that starts a session on just that topic.

## Drill modes

- **What runs on this port?** Port to service, multiple choice.
- **Which port?** Service to port. You type the number (switch to multiple choice in Settings).
- **TCP, UDP or both?**
- **What does this give an attacker?** Which exposure goes with an open service.
- **Scenarios.** Short exam-style situations with an explanation after each answer.

Spaced repetition runs underneath. A right answer pushes a question further away (2 minutes, 1 day, 3, 7, 16, 35, then 90 days). A wrong answer brings it back within minutes. A question counts as mastered after four right answers in a row, which takes about 11 days of spacing.

## Adding questions

Everything lives in two CSV files in `data/`. Open them in Excel, Google Sheets or the GitHub editor, add a row, and save. The app picks up changes the next time it loads.

### `data/services.csv`: one row per port

Each row automatically becomes four questions (port to service, service to port, TCP/UDP, attacker value).

| Column | Example |
| --- | --- |
| port | 161 |
| proto | `TCP`, `UDP` or `TCP/UDP` |
| service | SNMP |
| area | Network devices (this is the topic filter) |
| syllabus | D1 (CPSA syllabus ID) |
| attacker | What an open port gives you |
| enum | Commands to enumerate it |

### `data/questions.csv`: hand-written questions

| Column | Example |
| --- | --- |
| id | Unique, such as `s016`. Never reuse or change an id, or its progress is lost. |
| exam | CPSA |
| topic | Network devices |
| syllabus | D1 |
| mode | `scenario` or `concept` (key facts) |
| question | The question text |
| answer | The right answer |
| wrong1, wrong2, wrong3 | Three wrong answers |
| explanation | Shown after answering |

Put any text that contains a comma in double quotes.

### Lessons: `data/lessons.csv` and `data/lessons/*.md`

Each lesson is a Markdown file in `data/lessons/`, listed in `data/lessons.csv` with these columns: id, topic, title, syllabus, file. The topic must match the topic name used in the question files so that **Drill this topic** works. Lessons support headings (`##`, `###`), bullet and numbered lists, tables, code blocks, `**bold**` and quotes (`>`).

## Running it

It is a static site with no build step. Publish it with GitHub Pages (Settings, Pages, deploy from the `main` branch), then open the address on your phone and choose "Add to Home Screen".

To try it on a computer: `python3 -m http.server` in this folder, then open http://localhost:8000.

## Progress

Progress is stored in the browser on each device. Use Settings, Export progress now and then to keep a backup, and Import to restore it or move it to another device.
