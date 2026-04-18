'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { verifyCertificate, Certificate } from '@/lib/certificates';
import { Shield, CheckCircle, XCircle, Calendar, Award, User } from 'lucide-react';

export default function VerifyCertificatePage() {
  const params = useParams();
  const certificateId = params.id as string;
  const [certificate, setCertificate] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (certificateId) {
      const result = verifyCertificate(certificateId);
      setCertificate(result);
      if (!result) {
        setNotFound(true);
      }
      setLoading(false);
    }
  }, [certificateId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !certificate) {
    return (
      <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center p-4">
        <div className="card p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-[var(--color-error)]/20 flex items-center justify-center mx-auto mb-6">
            <XCircle size={48} className="text-[var(--color-error)]" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
            Certificate Not Found
          </h1>
          <p className="text-[var(--color-text-secondary)] mb-6">
            The certificate number <code className="bg-[var(--color-surface)] px-2 py-1 rounded">{certificateId}</code> could not be verified.
          </p>
          <p className="text-sm text-[var(--color-text-muted)]">
            If you believe this is an error, please contact ZDF Training Command.
          </p>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(certificate.completionDate).toLocaleDateString('en-ZM', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const verifiedAt = certificate.verifiedAt
    ? new Date(certificate.verifiedAt).toLocaleString('en-ZM')
    : 'Just now';

  return (
    <div className="min-h-screen bg-[var(--color-background)] py-8 px-4">
      <div className="max-w-lg mx-auto space-y-6">
        {/* Header */}
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-success)]/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-[var(--color-success)]" />
          </div>
          <h1 className="text-2xl font-bold text-[var(--color-success)] mb-2">
            Certificate Verified
          </h1>
          <p className="text-[var(--color-text-secondary)]">
            This certificate is authentic and issued by ZDF Academy
          </p>
        </div>

        {/* Certificate Details */}
        <div className="card overflow-hidden">
          <div className="bg-[var(--color-primary)] p-4 text-center">
            <div className="text-4xl mb-2">{certificate.courseIcon}</div>
            <h2 className="text-xl font-bold text-white">{certificate.courseName}</h2>
          </div>

          <div className="p-6 space-y-4">
            {/* Holder Info */}
            <div className="flex items-center gap-3 p-3 bg-[var(--color-surface)] rounded-lg">
              <User size={20} className="text-[var(--color-accent)]" />
              <div>
                <p className="text-sm text-[var(--color-text-muted)]">Certificate Holder</p>
                <p className="font-bold text-[var(--color-text-primary)]">{certificate.userName}</p>
                <p className="text-sm text-[var(--color-text-secondary)]">{certificate.userRank}</p>
              </div>
            </div>

            {/* Completion Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-[var(--color-surface)] rounded-lg text-center">
                <p className="text-2xl font-bold text-[var(--color-accent)]">{certificate.score}%</p>
                <p className="text-xs text-[var(--color-text-muted)]">Score</p>
              </div>
              <div className="p-3 bg-[var(--color-surface)] rounded-lg text-center">
                <p className="text-2xl font-bold text-[var(--color-primary)]">{certificate.scenariosCompleted}/{certificate.totalScenarios}</p>
                <p className="text-xs text-[var(--color-text-muted)]">Scenarios</p>
              </div>
            </div>

            {/* Dates */}
            <div className="flex items-center gap-3 p-3 bg-[var(--color-surface)] rounded-lg">
              <Calendar size={20} className="text-[var(--color-text-muted)]" />
              <div>
                <p className="text-sm text-[var(--color-text-muted)]">Issued On</p>
                <p className="font-medium text-[var(--color-text-primary)]">{formattedDate}</p>
              </div>
            </div>

            {/* Certificate Number */}
            <div className="p-3 bg-[var(--color-surface)] rounded-lg">
              <p className="text-sm text-[var(--color-text-muted)] mb-1">Certificate Number</p>
              <code className="text-sm font-mono text-[var(--color-accent)] break-all">
                {certificate.certificateNumber}
              </code>
            </div>

            {/* Verification Info */}
            <div className="pt-3 border-t border-[rgba(139,148,158,0.1)]">
              <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                <Shield size={14} />
                <span>Verified: {verifiedAt}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center">
          <p className="text-sm text-[var(--color-text-muted)]">
            ZDF Academy • Zambia Defence Force
          </p>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">
            This verification confirms the authenticity of this certificate.
          </p>
        </div>
      </div>
    </div>
  );
}
