import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Award, CheckCircle2, Search, ShieldAlert } from 'lucide-react';
import type { CertificateRecord, UserProgress } from '../types/curriculum';
import { useDocumentMeta } from '../utils/seo';
import { CP_BADGE, CP_BTN, CP_CARD, CP_INPUT } from '../styles/designSystem';
import { LanguageLogo } from './LanguageLogo';

interface VerifyCertificatePageProps {
  currentProgress: UserProgress;
}

const ACCOUNTS_KEY = 'codepulse_accounts_v1';

function lookupCertificate(certId: string, currentProgress: UserProgress): CertificateRecord | null {
  const cleanId = certId.trim();
  if (!cleanId) return null;

  for (const record of Object.values(currentProgress.certificatesByTrack || {})) {
    if (record.id.toLowerCase() === cleanId.toLowerCase()) {
      return record;
    }
  }

  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return null;
    const accounts = JSON.parse(raw) as Record<
      string,
      { progress?: { certificatesByTrack?: Record<string, CertificateRecord> } }
    >;
    for (const account of Object.values(accounts)) {
      const map = account.progress?.certificatesByTrack || {};
      for (const record of Object.values(map)) {
        if (record.id.toLowerCase() === cleanId.toLowerCase()) {
          return record;
        }
      }
    }
  } catch {
    // Ignore storage read error
  }
  return null;
}

export const VerifyCertificatePage: React.FC<VerifyCertificatePageProps> = ({
  currentProgress
}) => {
  const { certId } = useParams<{ certId?: string }>();
  const navigate = useNavigate();
  const [queryId, setQueryId] = useState(certId || '');

  useDocumentMeta({
    title: certId ? `Verify Certificate ${certId} — CodePulse` : 'Verify Certificate — CodePulse',
    description: 'Verify authenticity of CodePulse track completion certificates by Certificate ID.',
    path: certId ? `/verify/${certId}` : '/verify'
  });

  const activeId = certId || queryId;
  const matchedRecord = useMemo(
    () => (activeId.trim() ? lookupCertificate(activeId, currentProgress) : null),
    [activeId, currentProgress]
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!queryId.trim()) return;
    navigate(`/verify/${encodeURIComponent(queryId.trim())}`);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 sm:px-6">
      <section className={`${CP_CARD} p-6 sm:p-8`}>
        <div className={CP_BADGE.brand}>
          <Award className="h-3.5 w-3.5" />
          Certificate Verification
        </div>
        <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900 dark:text-white">
          Verify a CodePulse Certificate
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          Enter the unique verification ID printed on a CodePulse track completion certificate (for
          example, <code className="font-mono font-semibold">CP-DSA-...</code>).
        </p>

        <form onSubmit={handleSearch} className="mt-5 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              placeholder="Enter Certificate Verification ID..."
              aria-label="Certificate Verification ID"
              className={`${CP_INPUT} pl-9 font-mono`}
            />
          </div>
          <button type="submit" className={CP_BTN.primary}>
            Verify Certificate
          </button>
        </form>
      </section>

      {activeId.trim() && matchedRecord && (
        <section className="rounded-2xl border-2 border-emerald-300 bg-emerald-50/50 p-6 sm:p-8 dark:border-emerald-800 dark:bg-emerald-950/30">
          <div className="flex items-center gap-2 text-sm font-extrabold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="h-5 w-5" />
            Verified Authentic Certificate
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-xl border border-emerald-200 bg-white p-5 sm:flex-row sm:items-center dark:border-emerald-900 dark:bg-slate-900">
            <LanguageLogo trackId={matchedRecord.trackId} className="h-14 w-14 shrink-0 p-2" />
            <div className="space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">Awarded To</div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                {matchedRecord.userName}
              </div>
              <div className="text-sm font-bold text-sky-700 dark:text-sky-400">
                {matchedRecord.trackName}
              </div>
              <div className="pt-1 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                ID: {matchedRecord.id} &bull; Issued{' '}
                {new Date(matchedRecord.issuedAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={`/tracks/${matchedRecord.trackId}`} className={`${CP_BTN.primary} py-2 text-xs`}>
              View Track Syllabus
            </Link>
            <Link to="/dashboard" className={`${CP_BTN.secondary} py-2 text-xs`}>
              Back to Dashboard
            </Link>
          </div>
        </section>
      )}

      {activeId.trim() && !matchedRecord && (
        <section className={`${CP_CARD} border-rose-200 p-6 dark:border-rose-900`}>
          <div className="flex items-center gap-2 text-sm font-extrabold text-rose-700 dark:text-rose-400">
            <ShieldAlert className="h-5 w-5" />
            Certificate Not Found Locally
          </div>
          <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            No certificate with ID <code className="font-mono font-semibold">{activeId}</code> was
            found in this browser&apos;s storage. Certificates issued on another browser require
            cloud sync to be connected for public verification.
          </p>
        </section>
      )}
    </div>
  );
};
