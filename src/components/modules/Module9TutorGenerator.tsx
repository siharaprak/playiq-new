'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ListOrdered,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { StagedRules } from '@/lib/tutor/rule-staging-types';
import {
  FINAL_READBACK_CHECK_PROMPT,
  MODULE_9_COMPILER_PROMPTS,
  TUTOR_KIT_FOLDER_NAME,
  TUTOR_KIT_SIX_FILES,
} from '@/lib/tutor/tutor-kit';
import { buildPersonalLearningKnowledgeFile } from '@/lib/course-release/learning-record';
import {
  loadInteractiveModuleRecordState,
  type InteractiveModuleLearningRecord,
} from '@/app/(dashboard)/student/interactive-learning-record-actions';

interface Module9TutorGeneratorProps {
  stagedRules?: StagedRules;
  studentName?: string;
  personalLearningKnowledgeFileMarkdown?: string;
  className?: string;
}

export default function Module9TutorGenerator({
  personalLearningKnowledgeFileMarkdown,
  className = '',
}: Module9TutorGeneratorProps) {
  const [loadingRecords, setLoadingRecords] = useState(!personalLearningKnowledgeFileMarkdown);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [allRecords, setAllRecords] = useState<InteractiveModuleLearningRecord[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadedFile2, setDownloadedFile2] = useState(false);

  useEffect(() => {
    if (personalLearningKnowledgeFileMarkdown) {
      setLoadingRecords(false);
      return;
    }
    let active = true;
    async function loadRecords() {
      setLoadingRecords(true);
      setLoadError(null);
      const res = await loadInteractiveModuleRecordState(9);
      if (!active) return;
      if (!res.ok) {
        setLoadError(res.error);
        setLoadingRecords(false);
        return;
      }
      setAllRecords(res.allRecords);
      setLoadingRecords(false);
    }
    void loadRecords();
    return () => {
      active = false;
    };
  }, [personalLearningKnowledgeFileMarkdown]);

  const knowledgeFileExport = useMemo(() => {
    if (personalLearningKnowledgeFileMarkdown) {
      return {
        markdown: personalLearningKnowledgeFileMarkdown,
        filename: 'personal_learning_knowledge_file.md',
        missingModules: [] as number[],
      };
    }
    try {
      const m0 = allRecords.find(r => r.moduleNumber === 0);
      return buildPersonalLearningKnowledgeFile(
        {
          records: allRecords,
          assessmentProfile: m0?.assessmentContext ?? null,
        },
        'beta',
        new Date().toISOString(),
      );
    } catch {
      return null;
    }
  }, [allRecords, personalLearningKnowledgeFileMarkdown]);

  const approvedModuleCount = useMemo(
    () => [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(mNum => allRecords.find(r => r.moduleNumber === mNum)?.includeInTutor).length,
    [allRecords],
  );

  const handleCopy = async (key: string, content: string) => {
    try {
      await navigator.clipboard.writeText(content);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2500);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const handleDownloadKnowledgeFile = () => {
    if (!knowledgeFileExport) return;
    const blob = new Blob([knowledgeFileExport.markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = knowledgeFileExport.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    setDownloadedFile2(true);
  };

  return (
    <section
      id="module-9-tutor-instructions"
      className={`p-6 rounded-2xl border space-y-6 scroll-mt-24 ${className}`}
      style={{
        background: 'linear-gradient(135deg, rgba(13, 22, 38, 0.96) 0%, rgba(5, 10, 20, 0.99) 100%)',
        borderColor: 'rgba(0, 200, 255, 0.45)',
      }}
    >
      {/* Header — Unmistakable Step-by-Step Framing */}
      <div
        className="space-y-3 border-b pb-5"
        style={{ borderColor: 'rgba(0, 200, 255, 0.18)' }}
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#39ff14] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Module 9 • Step-by-Step PlayIQ Tutor Compilation Guide
          </span>
          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full border bg-amber-950/50 text-amber-300 border-amber-400/40">
            Read &amp; Follow Steps 1 → 4 In Exact Order
          </span>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold font-display uppercase tracking-wide text-white">
          Follow These Instructions Exactly
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Do <strong>not</strong> paste page directions or uncompiled template shells into your AI—doing that leaves out
          your real course experiments. Instead, follow <strong>Steps 1 → 4</strong> below in exact order: first
          download your real saved <code className="text-[#39ff14]">personal_learning_knowledge_file.md</code> (File 2
          of 6) in the <strong className="text-[#39ff14]">green Step 1 box right below</strong>, then paste{' '}
          <strong>Prompts #1 → #3</strong> into your existing Module 00{' '}
          <code className="text-[#00c8ff]">PlayIQ Tutor Project</code> so your AI checks what is already saved, collects
          anything missing one question at a time, and compiles the other 5 files from your actual evidence.
        </p>

        {/* Plain Local Folder Reminder */}
        <div className="p-3.5 rounded-xl border border-slate-700/80 bg-slate-950/70 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-300">
          <div className="flex items-center gap-2">
            <ListOrdered className="w-4 h-4 text-[#00c8ff] shrink-0" />
            <span>
              Create one local folder on your computer named{' '}
              <code className="text-[#00c8ff] font-bold">{TUTOR_KIT_FOLDER_NAME}/</code> to hold your 6 finished files
              (reusing your Module 1 folder-saving habit).
            </span>
          </div>
          <Link
            href="/student/modules/9/tutor-builder"
            className="text-[#00c8ff] underline hover:text-cyan-200 shrink-0"
          >
            Optional: PlayIQ In-App Tutor Studio →
          </Link>
        </div>
      </div>

      {/* STEP 1 (FIRST & GREEN): Review & Download personal_learning_knowledge_file.md (File 2 of 6) */}
      <div
        id="step-1-download-knowledge-file"
        className="p-5 sm:p-6 rounded-xl border space-y-5 scroll-mt-24"
        style={{ background: 'rgba(16, 185, 129, 0.08)', borderColor: 'rgba(57, 255, 20, 0.5)' }}
      >
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="space-y-1 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2.5 py-0.5 rounded bg-[#39ff14]/20 border border-[#39ff14]/60 text-[#39ff14] font-mono text-[11px] font-bold uppercase">
                Step 1 of 4 • Start Here on PlayIQ
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-[#39ff14] font-bold">
                Module 9 • File 2 of 6 (Replaces student_tutor_profile.md)
              </span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold font-display text-white">
              Review &amp; Download <code className="text-[#00c8ff]">personal_learning_knowledge_file.md</code>
            </h3>
            <p className="text-xs text-slate-200 leading-relaxed">
              This is the <strong>actual file you must download from PlayIQ first</strong>. It compiles your saved,
              student-approved learning records from <strong>Modules 00–08</strong> into{' '}
              <code className="text-[#00c8ff]">personal_learning_knowledge_file.md</code> (File 2 of your 6 Tutor files,
              replacing <code className="text-slate-300">student_tutor_profile.md</code>—never a 7th file). Save it into
              your local <code className="text-[#39ff14]">{TUTOR_KIT_FOLDER_NAME}/</code> folder.
            </p>
          </div>

          {knowledgeFileExport && !loadingRecords && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadKnowledgeFile}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#39ff14] bg-[#39ff14]/20 text-[#39ff14] hover:bg-[#39ff14]/30 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>
                  {downloadedFile2
                    ? '✓ Downloaded personal_learning_knowledge_file.md'
                    : 'Download personal_learning_knowledge_file.md'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => void handleCopy('file2-md', knowledgeFileExport.markdown)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#00c8ff] text-[#00c8ff] hover:bg-[#00c8ff]/15 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                {copiedKey === 'file2-md' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#39ff14]" />
                    <span className="text-[#39ff14]">Copied File 2 Markdown</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy Markdown</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {loadingRecords && (
          <div className="p-4 rounded-lg border border-slate-800 bg-black/50 text-slate-300 font-mono text-xs">
            Loading your saved Module 00–08 learning records from PlayIQ…
          </div>
        )}

        {loadError && (
          <div
            className="p-4 rounded-lg border border-red-500/40 bg-red-950/40 text-red-200 font-mono text-xs"
            role="alert"
          >
            ⚠️ {loadError}
          </div>
        )}

        {!loadingRecords && knowledgeFileExport && (
          <>
            {/* Explicit Warning When Modules Are Unapproved / Missing */}
            {approvedModuleCount < 9 && !personalLearningKnowledgeFileMarkdown && (
              <div className="p-3.5 rounded-lg border border-amber-400/40 bg-amber-950/30 flex items-start gap-2.5 text-xs text-amber-100 leading-relaxed">
                <AlertTriangle className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                <div>
                  <strong>
                    {approvedModuleCount === 0
                      ? 'Heads-up: 0 of 9 modules (M00–M08) are currently marked Approved for export!'
                      : `${approvedModuleCount} of 9 modules (M00–M08) are currently marked Approved:`}
                  </strong>{' '}
                  Any module marked <span className="text-amber-300 font-mono">Excluded</span> or{' '}
                  <span className="text-slate-300 font-mono">Missing</span> below will appear as explicitly missing in
                  your downloaded file. Click any module tile (<code className="text-white">M00</code>–
                  <code className="text-white">M08</code>) to check{' '}
                  <em>&quot;Approve for my Personal Learning Knowledge File&quot;</em> and click Save first—or continue
                  to <strong>Step 2 (Prompt #1)</strong>, where Orion will explicitly ask what you want to share or keep
                  marked <code className="text-amber-300">MISSING_INPUT</code>.
                </div>
              </div>
            )}

            {/* Module 00-08 Coverage Grid */}
            {!personalLearningKnowledgeFileMarkdown && (
              <div className="grid grid-cols-3 sm:grid-cols-9 gap-2">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(mNum => {
                  const rec = allRecords.find(r => r.moduleNumber === mNum);
                  const isApproved = Boolean(rec?.includeInTutor);
                  const isDone = Boolean(rec?.completed);
                  const moduleHref =
                    mNum === 0
                      ? '/student/assessment#module-learning-record'
                      : `/student/modules/${mNum}/overview#module-learning-record`;
                  return (
                    <Link
                      key={mNum}
                      href={moduleHref}
                      title={`Open Module ${String(mNum).padStart(2, '0')} Learning Record to review, save, or approve`}
                      className="p-2.5 rounded-lg border text-center font-mono text-xs transition-transform hover:-translate-y-0.5 hover:brightness-110 block"
                      style={{
                        borderColor: isApproved
                          ? 'rgba(57, 255, 20, 0.5)'
                          : rec
                            ? 'rgba(245, 197, 24, 0.45)'
                            : 'rgba(148, 163, 184, 0.3)',
                        background: isApproved
                          ? 'rgba(16, 185, 129, 0.14)'
                          : rec
                            ? 'rgba(245, 197, 24, 0.1)'
                            : 'rgba(15, 23, 42, 0.7)',
                      }}
                    >
                      <div className="font-bold text-white">M{String(mNum).padStart(2, '0')}</div>
                      <div
                        className={`text-[10px] mt-0.5 ${
                          isApproved ? 'text-[#39ff14]' : rec ? 'text-amber-300' : 'text-slate-400'
                        }`}
                      >
                        {isApproved ? (isDone ? '✓ Approved' : 'Draft OK') : rec ? 'Excluded' : 'Missing'}
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between flex-wrap gap-2 text-xs font-mono text-slate-200">
              <span>
                Missing / excluded / unfinished modules:{' '}
                <strong className="text-amber-300">
                  {knowledgeFileExport.missingModules.length
                    ? knowledgeFileExport.missingModules.map(n => `M${String(n).padStart(2, '0')}`).join(', ')
                    : 'None — all M00–M08 approved!'}
                </strong>
              </span>
              <span className="text-[11px] text-slate-300">
                Contextual personalization only (not base-model fine-tuning)
              </span>
            </div>

            <details className="rounded-lg border border-slate-800 bg-black/60">
              <summary className="px-4 py-2.5 text-xs font-mono text-[#00c8ff] cursor-pointer select-none font-bold">
                Inspect Full personal_learning_knowledge_file.md Markdown Before Upload
              </summary>
              <div className="p-4 border-t border-slate-800">
                <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap max-h-72 overflow-y-auto leading-relaxed">
                  {knowledgeFileExport.markdown}
                </pre>
              </div>
            </details>
          </>
        )}
      </div>

      {/* STEPS 2 → 4: Sequential Copy-Paste AI Compilation Prompts */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-sm font-mono uppercase tracking-widest text-[#00c8ff] font-bold">
            Steps 2 → 4 • Upload File 2 &amp; Paste Prompts #1 → #3 Into Your Module 00 Tutor Project
          </h3>
          <span className="text-[11px] font-mono text-slate-400">
            Same Module 00 Project • Audits Gaps • Locked 8-Section Tutor Spine
          </span>
        </div>

        {/* Platform Upload Quick Reference */}
        <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/75 text-xs text-slate-300 space-y-1.5">
          <p className="font-mono uppercase tracking-wider text-[#00c8ff] font-bold">
            Before Prompt #1 — Attach File 2 (`personal_learning_knowledge_file.md`) to Your Existing Module 00 Project:
          </p>
          <ul className="list-disc pl-5 space-y-1 leading-relaxed">
            <li>
              <strong>ChatGPT:</strong> Open your Module 00 <code>PlayIQ Tutor Project</code> -&gt; add{' '}
              <code>personal_learning_knowledge_file.md</code> under <strong>Project Files / Sources</strong>.
            </li>
            <li>
              <strong>Claude:</strong> Open your Module 00 Project -&gt; click <strong>Project knowledge (+)</strong>{' '}
              -&gt; upload <code>personal_learning_knowledge_file.md</code>.
            </li>
            <li>
              <strong>Gemini:</strong> Open your Module 00 Gem -&gt; <strong>Knowledge -&gt; Add files</strong> (or if
              your account has no file-upload slot, use the <strong>Manual-Context Fallback</strong>: paste the Markdown
              from Step 1 directly below Prompt #1 in your dedicated Tutor chat).
            </li>
          </ul>
        </div>

        {MODULE_9_COMPILER_PROMPTS.map(item => {
          const isCopied = copiedKey === item.id;
          return (
            <div
              key={item.id}
              className="p-5 rounded-xl border border-slate-700/90 bg-slate-950/90 space-y-3"
            >
              <div className="flex items-start justify-between flex-wrap gap-3">
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2.5 py-0.5 rounded bg-[#00c8ff]/15 border border-[#00c8ff]/40 text-[#00c8ff] font-mono text-[11px] font-bold uppercase">
                      Step {item.stepNumber} of 4 • Prompt #{item.promptNumber}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-white font-display">
                      {item.title}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono text-[#39ff14]">
                    Produces: <span className="text-slate-200">{item.outputsSummary}</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{item.purpose}</p>
                  <p className="text-[11px] text-slate-400 font-mono leading-relaxed">
                    <strong className="text-slate-200">What YOU do:</strong> {item.studentAction}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopy(item.id, item.promptText)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#00c8ff] bg-[#00c8ff]/15 text-[#00c8ff] hover:bg-[#00c8ff]/25 font-mono text-xs font-bold uppercase tracking-wider transition-colors shrink-0 cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-4 h-4 text-[#39ff14]" />
                      <span className="text-[#39ff14]">Prompt #{item.promptNumber} Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Prompt #{item.promptNumber}</span>
                    </>
                  )}
                </button>
              </div>

              <details
                open={item.promptNumber === 1}
                className="rounded-lg border border-slate-800 bg-black/75"
              >
                <summary className="px-4 py-2 text-xs font-mono text-slate-300 hover:text-white cursor-pointer select-none">
                  Inspect Exact Prompt #{item.promptNumber} Text (Sent to Your AI)
                </summary>
                <div className="p-4 border-t border-slate-800">
                  <pre className="text-xs font-mono text-slate-200 whitespace-pre-wrap max-h-80 overflow-y-auto leading-relaxed">
                    {item.promptText}
                  </pre>
                </div>
              </details>
            </div>
          );
        })}
      </div>

      {/* Where Each of Your 6 Finished Files Goes + Final Read-Back Verification */}
      <div
        className="p-5 rounded-xl border space-y-4"
        style={{ background: 'rgba(123, 79, 206, 0.12)', borderColor: 'rgba(123, 79, 206, 0.45)' }}
      >
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="space-y-1 max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#c4b5fd] font-bold">
              Final Verification • Apply Your 6-File {TUTOR_KIT_FOLDER_NAME} &amp; Run Read-Back Check
            </p>
            <h4 className="text-base sm:text-lg font-bold font-display text-white">
              Where Each of the 6 Files Goes (Never Upload Uncompiled Page Instructions)
            </h4>
          </div>

          <button
            type="button"
            onClick={() => void handleCopy('final-readback', FINAL_READBACK_CHECK_PROMPT)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#c4b5fd] bg-[#7b4fce]/25 text-white hover:bg-[#7b4fce]/40 font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {copiedKey === 'final-readback' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#39ff14]" />
                <span className="text-[#39ff14]">Copied Read-Back Prompt!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Final Read-Back Prompt</span>
              </>
            )}
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 font-mono text-xs">
          {TUTOR_KIT_SIX_FILES.map(spec => (
            <div
              key={spec.fileNumber}
              className="p-3 rounded-lg bg-black/55 border border-slate-800 space-y-1"
            >
              <div className="text-[#00c8ff] font-bold">
                {spec.fileNumber}. {spec.filename}
              </div>
              <div className="text-[10px] text-[#39ff14]">{spec.sourceLabel}</div>
              <div className="text-[11px] text-slate-200 font-sans">{spec.whereItGoes}</div>
              <div className="text-[10px] text-slate-400 font-sans">{spec.summary}</div>
            </div>
          ))}
        </div>

        <div className="p-3.5 rounded-lg bg-black/60 border border-slate-800 space-y-2">
          <p className="text-xs text-slate-200 leading-relaxed">
            Once <strong>File 1 (<code>project_instructions.md</code>)</strong> is saved inside your Module 00{' '}
            <code>PlayIQ Tutor Project</code>&apos;s <strong>Instructions</strong> box and{' '}
            <strong>Files 2 &amp; 3</strong> are attached in <strong>Knowledge / Files</strong>, open a fresh chat in
            that Project and paste this <strong>Final Read-Back Check</strong>:
          </p>
          <pre className="p-3 rounded bg-slate-950/90 border border-slate-800 text-xs font-mono text-slate-200 whitespace-pre-wrap leading-relaxed">
            {FINAL_READBACK_CHECK_PROMPT}
          </pre>
        </div>
      </div>

      {/* Footer Safety Badge */}
      <div className="p-4 rounded-xl border border-slate-800 bg-slate-950/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            Same Module 00 <strong className="text-slate-200">PlayIQ Tutor Project</strong> • Module 9 compiles &amp;
            installs; <strong className="text-slate-200">Module 10</strong> runs the 6 live Tutor behavior tests.
          </span>
        </div>
        <div className="text-[11px] text-cyan-400 flex items-center gap-1 shrink-0">
          <span>Student &amp; Parent Reviewed</span>
          <CheckCircle2 className="w-3.5 h-3.5" />
        </div>
      </div>
    </section>
  );
}
