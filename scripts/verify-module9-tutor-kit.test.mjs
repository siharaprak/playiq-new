import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  FINAL_READBACK_CHECK_PROMPT,
  LOCKED_TUTOR_INSTRUCTIONS_SPINE,
  MODULE_9_COMPILER_PROMPTS,
  TUTOR_KIT_FOLDER_NAME,
  TUTOR_KIT_SIX_FILES,
} from '../src/lib/tutor/tutor-kit.ts';

const root = process.cwd();

test('Module 9 Tutor Kit enforces "Follow These Instructions Exactly" and eliminates "Download All 6 Files" trap', () => {
  const generatorSrc = fs.readFileSync(
    path.join(root, 'src', 'components', 'modules', 'Module9TutorGenerator.tsx'),
    'utf8',
  );

  // Must display unmistakable step-by-step title and NEVER offer "Download All 6 Files"
  assert.match(generatorSrc, /Follow These Instructions Exactly/);
  assert.doesNotMatch(generatorSrc, /Assemble Your 6-File PlayIQ Tutor Kit/);
  assert.doesNotMatch(generatorSrc, /Download All 6 Files/);
  assert.doesNotMatch(generatorSrc, /handleDownloadAll/);

  // Step 1 green personal_learning_knowledge_file.md review/download MUST appear BEFORE Prompts #1-#3
  const step1Idx = generatorSrc.indexOf('id="step-1-download-knowledge-file"');
  const promptsIdx = generatorSrc.indexOf('MODULE_9_COMPILER_PROMPTS.map');
  assert.ok(step1Idx > 0, 'Step 1 green download panel must exist');
  assert.ok(promptsIdx > step1Idx, 'Step 1 green personal_learning_knowledge_file.md panel must render ABOVE Prompts #1-#3');
});

test('CourseModuleOverviewView places Step 1 green export first and suppresses duplicate bottom export on Module 9', () => {
  const overviewSrc = fs.readFileSync(
    path.join(root, 'src', 'components', 'modules', 'CourseModuleOverviewView.tsx'),
    'utf8',
  );
  assert.match(overviewSrc, /hideKnowledgeExportPanel=\{moduleNum === 9\}/);
  assert.match(overviewSrc, /hideCheckpointPrompt=\{moduleNum === 9\}/);

  const nodeSrc = fs.readFileSync(path.join(root, 'src', 'data', 'module9Content.ts'), 'utf8');
  assert.doesNotMatch(nodeSrc, /download all 6 files/i);
  assert.match(nodeSrc, /Follow Steps 1–4 in exact order/);
});

test('Module 9 AI compiler prompts audit missing material, collect 6 discovery Qs one-at-a-time, lock the 8-section spine, and keep test log not_tested', () => {
  assert.equal(TUTOR_KIT_FOLDER_NAME, 'PlayIQ_Tutor_Kit');
  assert.equal(TUTOR_KIT_SIX_FILES.length, 6);
  assert.equal(TUTOR_KIT_SIX_FILES[1].filename, 'personal_learning_knowledge_file.md');
  assert.equal(MODULE_9_COMPILER_PROMPTS.length, 3);

  const [p1, p2, p3] = MODULE_9_COMPILER_PROMPTS;

  // Prompt #1 must explicitly tell the AI setup is NOT compiled yet, audit personal_learning_knowledge_file.md, and ask 6 Discovery questions ONE AT A TIME
  assert.match(p1.promptText, /NOT\*\* compiled yet/);
  assert.match(p1.promptText, /personal_learning_knowledge_file\.md/);
  assert.match(p1.promptText, /what material still needs to be collected/i);
  assert.match(p1.promptText, /ONE QUESTION AT A TIME/);
  assert.match(p1.promptText, /Tutor Name & Confusion Opening/);
  assert.match(p1.promptText, /Uncertainty & Missing Data/);

  // Prompt #2 must preserve File 2 unchanged, require the 6-part Change Summary, and embed the Locked 8-Section Tutor Spine
  assert.match(p2.promptText, /Preserve File 2 Unchanged/);
  assert.match(p2.promptText, /never create a 7th file/i);
  for (const heading of [
    'EVIDENCE USED:',
    'RULES ADDED:',
    'RULES REVISED:',
    'PENDING VALIDATION:',
    'MISSING INPUT:',
    'REMOVED FOR PRIVACY:',
  ]) {
    assert.ok(p2.promptText.includes(heading), `Prompt #2 must require ${heading}`);
  }
  for (let s = 1; s <= 8; s++) {
    assert.ok(
      LOCKED_TUTOR_INSTRUCTIONS_SPINE.includes(`[LOCKED SPINE — SECTION ${s}]`),
      `Locked Tutor Spine must contain Section ${s}`,
    );
  }
  assert.ok(p2.promptText.includes(LOCKED_TUTOR_INSTRUCTIONS_SPINE));

  // Prompt #3 must keep all 6 Module 10 tests marked N/T and not_tested
  assert.match(p3.promptText, /tutor_test_log\.md/);
  assert.match(p3.promptText, /not_tested/);
  assert.match(p3.promptText, /N\/T/);
  assert.match(p3.promptText, /student_setup_checklist\.md/);

  // Final read-back check prompt verifies File 2 + File 3 without guessing
  assert.match(FINAL_READBACK_CHECK_PROMPT, /personal_learning_knowledge_file\.md/);
  assert.match(FINAL_READBACK_CHECK_PROMPT, /learning_rules\.yaml/);
  assert.match(FINAL_READBACK_CHECK_PROMPT, /Module 10/);
});
