/**
 * UI check — after the run (Biela, AI-2498). Managed by Biela: rewritten when Biela ships a newer version, unless it
 * was edited here.
 *
 * Writes .results/summary.json and summary.md — or under UI_CHECK_RESULTS — (problems by page, language and width,
 * and the fix prompt) and prints the short version, so the run's output says what is wrong.
 */
import { relative } from 'node:path';
import { RESULTS_DIR, UI_DIR, loadConfig, writeSummary } from './ui-check.lib.mjs';

export default async function teardown(): Promise<void> {
  const s = writeSummary(loadConfig());
  const head = s.withProblems
    ? `${s.problems} problem${s.problems === 1 ? '' : 's'} in ${s.withProblems} of ${s.checked} checks`
    : `clean: ${s.checked} checks`;
  console.log(`\n[ui-check] ${head}${s.stressProblems ? `; ${s.stressProblems} would break with longer text` : ''}${s.visualChanges ? `; ${s.visualChanges} look different from their reference` : ''}${s.skipped ? `; ${s.skipped} skipped` : ''}`);
  console.log(`[ui-check] details and a fix prompt: tests/ui/${relative(UI_DIR, RESULTS_DIR)}/summary.md`);
}
