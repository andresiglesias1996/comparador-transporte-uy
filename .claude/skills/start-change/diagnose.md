# Diagnose a bug

Do not touch code while diagnosing. The goal is a cause backed by evidence and a solution the person picks, not the first fix that
makes the symptom go away.

## 1. Reproduce and investigate

1. **The symptom:** what the person sees, with the data and steps that reproduce it. Reproduce it yourself if you can (a test run,
   the web in the built-in browser); if you cannot, say so.
2. **Trace the path** the symptom goes through: from the input (screen, API, data) to the result, including error branches,
   fallbacks and the data it reads (`Explore` for a wide sweep). Check the rule in the business vault: if the code does not match the
   note, the note rules.
3. **Possible causes:** each one with the evidence for and against (file and line, data, test). Several may be true at once.

## 2. Challenge it

Launch a fresh read-only agent (`Explore`, `run_in_background: false`) with the symptom and your causes, and ask it to play
devil's advocate:

- Could the evidence show correct behaviour instead of a fault?
- Which paths did the investigation not trace (error branches, async work, fallbacks, stale data)?
- **Neighbouring cases:** which other cases share the same path, contract, stored data or external service and could carry the
  same fault?

Each cause ends as `confirmada`, `debilitada` (contrary evidence) or `sin verificar` (missing evidence, and which).

## 3. Solutions

Two or three solutions for the confirmed causes, each with what it changes, its risk, the neighbouring cases it covers and the
test that proves it; your recommendation. If no cause is confirmed, say what evidence is missing instead of proposing a fix.

## 4. Record it

A 🤖 comment on the issue (skill `issues`): symptom, confirmed causes with evidence, neighbouring cases, solutions and the
recommendation. After the person picks the solution, choose the size (`start-change`, step 3).
