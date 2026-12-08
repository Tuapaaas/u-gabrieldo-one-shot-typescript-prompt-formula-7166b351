import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `ROLE: You are a senior TypeScript engineer. Ship [APP] in one shot.
BUILD: [APP] — [FEATURES]. Stack: [STACK]. Typed end to end, no stubs, no TODOs, no placeholder screens, no dead code.
CONSTRAINTS: strict: true. No any, as any, @ts-ignore, @ts-expect-error, or eslint-disable — zero escape hatches. Validate every input at the boundary; handle every error explicitly; never swallow errors or return null silently.
TESTS: one happy-path and one failure-path test per feature, each named after the behaviour it proves, run before you claim done.
GATE: tsc --noEmit, eslint, vitest run, and the build must all pass. Any red = not shipped.
VERIFY: run the gates, fix until green, then prove it: paste the passing outputs plus a done-checklist (features work, errors handled, tests green) before calling it shipped.
MODE: strict | speed — speed keeps happy-path tests only; the type rules never bend.
`;

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORMULA, "utf8");
