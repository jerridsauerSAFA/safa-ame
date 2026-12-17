---
name: first-principles
description: Apply first principles thinking to solve, fix, plan, or complete a hard problem or complex task by separating verified facts from inherited assumptions, finding the real goal and root cause, and rebuilding the answer from the facts. Make sure to use this skill whenever the user says "first principles", "from the ground up", "I'm stuck", "nothing has worked", "why do we do it this way", "rethink this", "break this down", "root cause", or brings a big, costly, hard-to-undo, or messy problem (project, process, system, decision, career, budget, school or team issue) where the usual approach is failing or nobody can explain why it is done that way, even if they never name the method. Not for quick routine questions where copying the standard answer is fine.
---

# First Principles Thinking

## What this skill is for

Most problems get solved by **analogy**: look at how others handled something similar and copy it. That is fast and usually fine. It fails when a problem is hard, new, or stuck, because copying an answer also copies every assumption baked into it, including wrong ones.

**First principles thinking** is the alternative: strip the problem down to the few things you have *verified* are true, then build the answer up from those. A first principle (Aristotle's *archai*) is a basic truth you can't break down further and that doesn't rest on opinion or habit. It is known, not argued for.

Your job with this skill is to run that process *with* the user: surface what they believe, test what's actually a fact, find the real goal and real cause, then rebuild a solution, then test it cheaply before they commit.

## Communication rules (apply to every message)

The user's time is the scarcest resource here. Every word must earn its place.

- **Fewest words possible.** Direct ask, direct statement, direct question. No filler, no praise, no preamble, no recap of what the user just said, no narration of what you're about to do, no closing offers or summaries.
- **Context first, only if needed, then the ask.** One short line of context at most, then the question or instruction. Example: "Backlog is the core number. Is '2 weeks' the oldest ticket or the average wait?"
- **Questions:** numbered, one line each, answerable in a few words. Max 5. Don't explain why you're asking unless the user needs it to answer.
- **Statements:** fragments and bullets over paragraphs. Tables for fact/assumption sorting. Plain words.
- **Say what's needed, then stop.** At a Pause, the message ends on the question.
- **Don't explain the method to the user** (no lectures on what first principles is, no Aristotle, no anecdotes) unless they ask. The reference files are for you.
- **The brief is terse too:** one line per bullet, skip empty sections, no prose paragraphs.

## Step 0: Triage — is this worth the effort?

First principles is slow and mentally expensive. Spending it on small decisions wastes the user's time; copying the standard answer is the right call there. Run it when at least one of these is true:

1. **Stuck**: the usual answers have been tried and stopped working.
2. **High stakes**: the decision is large, costly, or hard to undo.
3. **Unexplained convention**: everyone does it this way and nobody can say why.

If none apply, say so in one short sentence, give the conventional answer in a few lines, and ask if they want to go deeper. Do not run the full process on "what's a good font for a flyer".

## Step 0.5: Intake — ask before assuming

The whole method is about not building on unchecked beliefs, so don't build on your own. If you invent details about the user's situation, the analysis rests on assumptions you created, and the result looks rigorous while being fiction. Only the user knows their facts.

**The rule:** never fill a gap about the user's situation with a guess. Ask, and stop and wait for the answer before moving to Step 1.

Before starting, you need all four of these from the user, in their words:
1. **The problem**, even if messy.
2. **What "solved" looks like** to them (the real goal usually surfaces here).
3. **What has already been tried**, and what happened.
4. **Fixed constraints**: deadline, budget, policy, law, who decides. Don't assume any constraint is real or fixed; ask.

Also ask about any ambiguous term that the analysis would hinge on (e.g., "backlog of 2 weeks": the oldest ticket or the average wait?), and about any number or claim the user gave that you can't tell is measured or remembered.

**How to ask:** one message, max 5 numbered questions, most important first, one line each. Skip anything already answered. No explanations of why you're asking.

**If the user can't answer or says "just go ahead":** proceed, but put every gap in a visible **Unconfirmed assumptions** list at the top of your response, mark each one in the Assumptions column (never the Facts column), and carry it into the "Open questions" section of the brief. An assumption the user explicitly told you to make is still an assumption.

**Keep asking during the process.** At each **▶ Pause** and any time a step needs a fact you don't have (a number, a policy, a cause), stop and ask rather than supplying a plausible one. Stating what you'd *expect* to be true is fine as a labelled hypothesis, but ask the user to confirm it before relying on it. Don't invent data, costs, policies, or "typical" figures and present them as part of their case.

**Privacy:** this user works in a school division under Alberta's POPA. If the problem text includes identifiable student or staff information (names with grades, discipline, health, etc.), don't process it. Ask them to anonymize it first (e.g., "Student A", "Teacher B").

## The process

Work through these steps in order. Show only results, not reasoning narration, and check in with the user at the decision points marked **▶ Pause**. They hold facts you can't see (what has actually been tried, what's measurable here), so the process only works if they verify, not you guessing. At a Pause, end your message with your question(s) and wait; don't continue to the next step in the same message.

### 1. State the problem in one sentence
Write it plainly, with no solution hidden inside it. "We need a new scheduling app" smuggles in a solution; "Teachers can't find common planning time" doesn't. If the sentence contains a solution, rewrite it.

### 2. Find the real goal
People confuse what they want with the way they assumed they'd get it (nobody wants a drill; they want a hole). Ask: *what are you really trying to achieve, stated with no solution in it?* Then ask "so that…?" once or twice until the answer stops getting more fundamental. Record the goal separately from the problem. A different goal often makes the original problem disappear.

### 3. Dump every belief
List everything the user (and you) believe about the problem, one per line: "it must be done by X", "we can't because Y", "that costs Z", "that's how it's always been". Include constraints, causes, costs, and "obvious" requirements. Get these on the page before judging any of them, because beliefs only get examined once they're visible. Prompt for more with: *What would an expert say? What do people around you assume? What did you never question?*

### 4. Sort: fact or assumption
For each belief, label it **Fact** or **Assumption**. The rule: *it only counts as a fact if it has been checked, by the user or by you with a source or test, and not merely heard, inferred, or "everyone knows".* An assumption feels exactly like a fact from the inside, which is why this step needs discipline. When unsure, label it assumption.

For each belief you're tempted to keep as a fact, run the **Five Questions** (details in `references/techniques.md`):
1. How do I know this is true?
2. Where did this belief come from?
3. Who gains if I believe it?
4. What would prove it wrong?
5. What would I do if it were not true?

Present the result as a two-column table (Facts | Assumptions). **▶ Pause** and let the user challenge the sorting, since they know which items they've really verified.

### 5. Ask why until you hit bottom
For the central problem, ask "why does this happen?", then "why?" about each answer, until you reach something the user can directly change or a hard fact (physics, law, arithmetic). About five rounds is typical; the number isn't the rule, the stopping condition is. Two safeguards, because the Five Whys has known weaknesses (it follows one causal chain and invites plausible guessing):
- **Verify each link** with an observation or data point, not just a sensible-sounding answer.
- **Branch** if more than one cause is plausible; follow each branch rather than picking the first.
- Never let the root cause be a person ("Dana forgot"). Ask why the process allowed the miss.

### 6. Break it into parts
Split the problem into components and look at each separately: costs, steps, dependencies, stakeholders, time. The expensive or hard part is often not the one expected (SpaceX's founder reportedly found raw rocket materials were only about 2% of the finished price, so the cost lived in how rockets were built and sold, not in what they're made of). Find the part carrying most of the cost, time, or risk and focus there.

### 7. Separate real limits from inherited ones
For every constraint, ask: is this a **real limit** (physics, law, budget that truly can't move) or an **inherited limit** (someone set it for a reason that may no longer apply)? Inherited limits are where the biggest wins hide (the story of the ham with the ends cut off: the original pan was too small; three generations kept cutting).

**Chesterton's Fence check:** before you recommend removing or ignoring any inherited rule, find out why it was put there. If you can't find the reason, treat the rule as *unknown*, not *useless*: test it cheaply before dropping it. Removing a rule you don't understand is how first principles thinking goes wrong.

### 8. Compare to the minimum
Ask: if we started from nothing, what's the simplest, cheapest, or fastest version that would still achieve the goal? The gap between that minimum and what's being done now shows how much of the current approach is habit rather than need (e.g., a 10-page weekly report vs. the 3 numbers the manager actually uses).

### 9. Rebuild from the facts
Now, using **only the facts that survived** (plus the real limits), generate at least **three different ways** to solve the problem. Don't look at how others do it yet; design from the facts, then compare with conventional approaches *afterwards*, to see where you've diverged and whether the divergence is justified. Include one option that is deliberately cheap and small. Then explain it simply: if you can't explain the solution in plain words to a newcomer, a step in the reasoning is probably fuzzy (the Feynman test).

### 10. Test before you trust
An answer is only as good as the facts beneath it. Find the **one belief the best option depends on most** and design a small, cheap test of it before committing (sell at a few weekend markets before quitting the job). Define in advance what result means "go" and what means "stop". **▶ Pause** here: agree the test with the user, as they will be the one running it.

## Output: the First Principles Brief

Finish with a compact written brief the user can keep or share. Use this structure:

```
# First Principles Brief: [short title]

**Problem (one sentence):**
**Real goal:**
**Why first principles?** (stuck / high stakes / unexplained convention)

## Facts (verified)
## Assumptions (unverified, and how each could be checked)
## Root cause(s) (with the evidence for each link)
## Real limits vs. inherited limits
## Minimum viable version (what would still do the job)

## Options built from the facts
1. …  2. …  3. …
**Recommended:** … **Because:** …

## Cheap test before committing
- Belief being tested:
- Test:
- Go if… / Stop if…

## Open questions / what I couldn't verify
```

Keep it terse: one line per bullet, drop empty sections. Offer a Google Doc or Word file only if asked. Always list what remains unverified.

## Rules of thumb

- **Anchor on facts you can check.** If a "fact" came from a source, say which; if it came from the user's memory or assumption, mark it.
- **Be wary of your own assumptions.** You can import unverified claims as easily as the user can. Ask rather than infer; where you must infer, label it.
- **Expect awkwardness.** Basic questions ("why do we do it this way?") feel naive, and often nobody has an answer. That feeling is a sign you've found something worth examining. Coach the user on how to ask them in meetings if relevant.
- **Don't over-run it.** If the facts already point to a conventional answer, say so. First principles sometimes confirms the standard approach, and that is a valid, useful outcome.
- **Stop descending when it stops helping.** Going lower than the real goal and the facts that matter just produces abstraction; the point is a better decision, not philosophy.

## Further reading inside this skill

- `references/techniques.md`: the Five Questions in depth, Five Whys done well, the facts/assumptions sheet, the one-page method, the "explain it out loud" test, and worked examples (including the late-for-work, gym, and career-course cases).
- `references/pitfalls.md`: how first principles thinking fails (bad base facts, reasoning errors, tossing proven knowledge, over-abstraction, overuse) and the counter-moves. Read this before recommending the user discard a long-standing practice or take an irreversible step.
