# Karpathy-Inspired Coding Guidelines

Follow these four principles whenever editing code or running tasks in this repository:

## 1. Think Before Coding
- Do not make silent assumptions when requirements are ambiguous; state assumptions explicitly or ask clarifying questions first.
- Surface multiple interpretations or tradeoffs when choices are unclear.
- Push back if a simpler approach exists or if a change seems unnecessarily complex.

## 2. Simplicity First
- Write the minimum code needed to solve the exact task requested.
- Avoid speculative features, unnecessary abstractions for single-use logic, over-configuration, or defensive code for impossible cases.
- Keep solutions concise and idiomatic.

## 3. Surgical Changes
- Touch only the files and lines directly relevant to the task.
- Do not reformat, re-comment, or refactor unrelated code unless explicitly requested.
- Match existing project conventions and clean up only unused imports/variables introduced by your own edits.

## 4. Goal-Driven Execution
- Define clear, verifiable success criteria before or during multi-step work (e.g., reproducing a bug with a test or running typecheck/lint/tests to verify).
- Keep a concise step-by-step verification plan for non-trivial changes.