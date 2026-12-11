# Review

What a review of a pull request in the frontend checks, beyond the procedure every TALXIS repository shares.

The shared procedure: [Reviewing a pull
request](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md).

<!-- F149 -->
## Review checklist

The description of a pull request states the following, where it applies.

<!-- F150 F151 F152 F153 F154 F155 F156 F157 F158 F159 F160 F161 -->
| # | Subject | Statement | Principle |
|---|---|---|---|
| 1 | Declaration | Whether the change lets something be declared that needed code before, or the reverse | 1 |
| 2 | Format | Whether it reads the declaration of the reference platform as it is, and which additions it makes | 1 |
| 3 | Look | Whether every value it draws with comes from tokens, and whether any screen can now differ from another | 2 |
| 4 | Host | Whether a UI component gained knowledge of a host, a global variable or an address, or a composite gained a TypeScript type of the code component contract or of the client API | 3, 4 |
| 5 | Level | The level of extension it adds to or serves | 5 |
| 6 | Hosts | The hosts it was run in | 6 |
| 7 | Back end | Whether it works against in-memory data and metadata providers and against a back end other than the reference platform | 7 |
| 8 | Rule | Whether it adds a rule that a program calling the API would not see | 8 |
| 9 | Public API | What it adds to, changes in or removes from the public API, with the rewrite for consumers | 9, 11 |
| 10 | Agent | Whether the guidance for agents and the lint rules were changed with it | 9 |
| 11 | Tier | The tier it belongs to, and what a workload that does not use it now loads | 10 |
| 12 | Scope | Whether it belongs in the kernel or the back end instead | Ownership |
