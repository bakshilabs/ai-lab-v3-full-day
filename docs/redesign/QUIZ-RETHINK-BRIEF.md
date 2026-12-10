# Brief: think Florence's three questions through again (one game)

You are a senior game designer for children aged 8 to 12. Your job is a short design plan for ONE game's three closing questions. It is not code and not final wording. Be economical: read only what is named, write one file, and finish. Do not run the game and do not edit any other file.

Repository: /home/user/ai-lab-v3-full-day. Each of the six AI Lab games ends with a Mission Debrief and then Florence's three questions (Florence is a reliable AI helper who is never wrong; in the later games a different machine makes the mistakes).

On 10 December 2026 the owner played game 1, Eco Town, and said: "2 of the 3 questions were nonsense and need to be thought through again." A design agent judged that all three had one sensible answer and two silly ones, asked about the process in the abstract, and could not be answered from the evidence on the screen. It redesigned them; the owner said of the new ones "these are good" and then said: "yes, think through, revise, and update the questions in the other games". You do that for the game named at the end of this brief.

Read first, as the model the owner approved: `docs/redesign/concepts/game/QUIZ-RETHINK.md` (the Eco Town plan: its judgments, its three questions, and the hint button, which is now built into the shared code `docs/redesign/concepts/debrief/debrief.js` function `question()` for all six games: a "Give me a hint" button shows `clue` if the question gives one, else a one-string `hint`).

The standard for every question (owner's rules and what the owner approved):
- It asks about something concrete that this child saw happen in this game, not about the process in the abstract.
- It can be answered by reasoning from the evidence shown on its own screen. The evidence must come from what the game's record holds for this child (say exactly what; say what shows when that part was not played).
- Its three answers are a real decision: each is something the evidence speaks about, at least one wrong answer is tempting and is ruled out by the evidence, none is silly, and the three have the same form and length. The answer Florence is looking for is not always first.
- Where ticks, crosses or marks would give the answer away, they stay hidden until the child has answered.
- Florence's reply uses the child's own record (their words, their choice) and carries the point about who did what ("I suggested", "your test showed") so that no question has to ask it.
- Florence is never wrong, and nothing says or hints that she could be. Where the game is about a machine's mistake, the mistake belongs to the other machine (the shuttle, the autopilot, the farm robots, Spotter, the Forecaster, a gauge).
- No score, stars or points; the quiz never blocks progress; the child can always try again; nothing tells the child off; the first answer clicked is stored.
- Words: "check" never "lens", "plan" never "solution", "pollution" never "smoke"; clocks digital; mouse only ("click", "press"); laptop screens 1280x720 and 1366x768; yellow fill only on things that can be pressed; things that only tell have no outline, pill or box.
- Plain British English in full sentences that a child of 8 understands at first reading.
- Use at least one picture question and at least one word question, as now.

Judge each present question honestly. A question that already meets the standard stays as it is, and you say so; do not change for the sake of change. Keep what is good in a weak question (its idea, its evidence) where you can.

Write the plan file named below, in plain British English and full sentences, with the same four parts as the Eco Town plan:
1. Your judgment of each present question (two or three sentences each).
2. The three questions as they should be. For each: what it is about and why it is worth asking; the evidence at the left and exactly where it comes from in the record; the kind (word buttons or picture cards); what each of the three answers means and where its content comes from; which answer or answers Florence is looking for and how the programmer works that out from the record; what Florence's reply must tell the child, in each variant of the record; the hint for the button before answering (`clue`) and the hint after each other answer (`hint`); the small movement of the evidence after the right answer. Mark any rough wording "draft".
3. Florence's opening words before question 1 should name the button. Eco Town's sentence is already written and may be used as it stands in every game: I have three questions about today. There is no score. If you are not sure, press “Give me a hint”. Say whether anything else on this game's question screens must change.
4. Two lists: for the writer (Sonnet 5.5), every sentence that needs writing, numbered, each described by what it must say, with every variant; and for the programmer (an Opus builder who makes no design decisions), every change, file by file. The programmer may not change the shared `debrief/debrief.js` or `debrief.css`.

Reply with a summary of five to ten lines when the file is written, including which questions you kept, which you changed, and anything the main session must know.
