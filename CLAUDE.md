# CLAUDE.md — "How Well Do You Know Mohammad?" Quiz

## Project overview
A single-page quiz application about **Mohammad Chowdhury**, built with plain
HTML, CSS, and JavaScript. No frameworks, no build step, no dependencies.
Open `index.html` directly in a browser (or serve the folder statically) to run it.

## File layout
| File | Purpose |
|------|---------|
| `index.html` | Markup for the three screens: start, quiz, results. |
| `app.js` | All quiz logic (state, rendering, scoring, screen switching). Wrapped in an IIFE. |
| `questions.js` | The `QUESTIONS` array — the only file that changes when questions are added. |
| `style.css` | Functional-only CSS for now (hiding screens, marking correct/incorrect). |

## Question data format
```js
{
  question: "What is Mohammad's favorite food?",
  correct: "Biryani",
  incorrect: ["Sushi", "Tacos", "Lasagna"], // exactly 3 made-up wrong answers
}
```
- All questions are **multiple choice** with 4 options (1 correct + 3 incorrect).
- Question order and answer order are shuffled at runtime by `app.js`; never rely on position.
- Answers within a question must be unique strings (correctness is compared by text).

## Working rules
1. **Mohammad supplies the questions and correct answers.** Ask Mohammad for them; never
   invent facts about Mohammad and present them as true.
2. **Claude invents the wrong answers.** They should be plausible, clearly different
   from the correct answer, and not accidentally true or offensive.
3. Entries marked `[PLACEHOLDER]` in `questions.js` are test data only — remove them
   once real questions exist.
4. **Mobile-first is required.** `style.css` base rules target phones (~320px+);
   larger screens are added only with `min-width` media queries (600px tablet,
   1024px desktop) — never `max-width`. Keep tap targets ≥ 48px, buttons full width
   on phones, no horizontal scrolling, and wrap hover styles in `@media (hover: hover)`.
5. **Visual theming is on hold.** The mobile-first layout is in place, but do not add
   colors, custom fonts, decoration, or animations until Mohammad confirms the
   functionality is complete.
6. Keep it a dependency-free SPA: no frameworks, bundlers, or CDNs unless asked.

## App flow
Start screen → click **Start Quiz** → one question at a time; clicking an answer locks
the choice, highlights the correct answer (and the wrong pick), shows feedback, and reveals
**Next** → after the last question, the results screen shows score, percentage, a message,
and a per-question review → **Play Again** reshuffles and restarts.

## Status / next steps
- [x] Core quiz functionality
- [x] Mobile-first responsive layout
- [ ] Replace placeholder questions with Mohammad's real questions
- [ ] Visual theming pass (only after functionality sign-off)
