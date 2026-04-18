'use client';

import { useState, useEffect } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { getCourse } from '@/lib/courses';
import {
  Certificate,
  getCertificates,
  getCertificateForCourse,
  printCertificate,
  isCourseCompleted,
  getCourseCompletionPercent,
} from '@/lib/certificates';
import {
  Award,
  ChevronLeft,
  Printer,
  Share2,
  CheckCircle,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

export default function CertificatesPage() {
  const { user } = useProgress();
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);

  useEffect(() => {
    const certs = getCertificates();
    setCertificates(certs);
  }, []);

  const handlePrint = (cert: Certificate) => {
    printCertificate(cert);
  };

  const handleShare = async (cert: Certificate) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Certificate of Completion - ${cert.courseName}`,
          text: `${user?.name || 'A soldier'} has completed ${cert.courseName} with ${cert.score}%!`,
          url: window.location.href,
        });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(
        `I completed ${cert.courseName} with ${cert.score}% on ZDF Academy!`
      );
    }
  };

  const getFormattedDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-ZM', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/"
        className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Back to Home</span>
      </Link>

      {/* Header */}
      <div className="text-center">
        <Award size={48} className="mx-auto mb-4 text-[var(--color-accent)]" />
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Your Certificates
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-2">
          Complete all scenarios in a course to earn a certificate
        </p>
      </div>

      {/* Certificates Grid */}
      {certificates.length === 0 ? (
        <div className="card p-8 text-center">
          <Award size={64} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            No Certificates Yet
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-4">
            Complete all scenarios in a course to earn your first certificate!
          </p>
          <Link href="/courses" className="btn btn-accent">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certificates.map(cert => (
            <div key={cert.id} className="card overflow-hidden">
              {/* Certificate Preview */}
              <div
                className="h-40 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] flex items-center justify-center cursor-pointer"
                onClick={() => setSelectedCert(cert)}
              >
                <div className="text-center text-white">
                  <p className="text-4xl mb-2">{cert.courseIcon}</p>
                  <p className="text-sm opacity-80">Click to view</p>
                </div>
              </div>

              {/* Certificate Info */}
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-bold text-[var(--color-text-primary)]">
                    {cert.courseName}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Completed {getFormattedDate(cert.completionDate)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-[var(--color-success)]" />
                    <span className="text-sm text-[var(--color-success)]">
                      {cert.score}% Score
                    </span>
                  </div>
                  <span className="text-xs text-[var(--color-text-muted)] font-mono">
                    {cert.certificateNumber}
                  </span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handlePrint(cert)}
                    className="btn btn-secondary flex-1 gap-1 text-sm"
                  >
                    <Printer size={14} />
                    Print
                  </button>
                  <button
                    onClick={() => handleShare(cert)}
                    className="btn btn-secondary flex-1 gap-1 text-sm"
                  >
                    <Share2 size={14} />
                    Share
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* All Courses Status */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4">
          Course Progress
        </h2>
        <div className="space-y-3">
          {['defence-act', 'military-customs', 'mess-etiquette', 'leadership'].map(courseId => {
            const course = getCourse(courseId);
            if (!course) return null;

            const cert = getCertificateForCourse(courseId);
            const courseScenarios = course.scenarios.map(s => s.id);
            const completed = user?.completedScenarios.filter(id => courseScenarios.includes(id)).length || 0;
            const total = courseScenarios.length;
            const percent = getCourseCompletionPercent(courseId, user?.completedScenarios || [], courseScenarios);

            return (
              <div key={courseId} className="flex items-center gap-3">
                <span className="text-xl">{course.icon}</span>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-[var(--color-text-primary)]">{course.title}</span>
                    <span className="text-[var(--color-text-secondary)]">
                      {completed}/{total}
                    </span>
                  </div>
                  <div className="h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: cert ? 'var(--color-success)' : course.color,
                      }}
                    />
                  </div>
                </div>
                {cert ? (
                  <CheckCircle size={20} className="text-[var(--color-success)]" />
                ) : (
                  <Link href={`/courses/${courseId}`} className="text-[var(--color-accent)]">
                    <ExternalLink size={16} />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Certificate Modal */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[var(--color-background)] rounded-xl max-w-2xl w-full my-8">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-[rgba(139,148,158,0.2)]">
              <h3 className="font-bold text-[var(--color-text-primary)]">
                Certificate Preview
              </h3>
              <button
                onClick={() => setSelectedCert(null)}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
              >
                ✕
              </button>
            </div>

            {/* Certificate Preview */}
            <div className="p-6">
              <div className="bg-gradient-to-br from-[var(--color-surface)] to-[var(--color-background)] border-2 border-[var(--color-accent)] rounded-lg p-8 text-center">
                <div className="text-4xl mb-4">{selectedCert.courseIcon}</div>
                <h2 className="text-xl font-bold text-[var(--color-accent)] mb-2">
                  Certificate of Completion
                </h2>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  {selectedCert.courseName}
                </p>

                <p className="text-sm text-[var(--color-text-muted)] mb-2">
                  Awarded to
                </p>
                <p className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
                  {selectedCert.userName}
                </p>

                <div className="flex justify-center gap-8 py-4 border-t border-b border-[rgba(139,148,158,0.2)]">
                  <div>
                    <p className="text-2xl font-bold text-[var(--color-accent)]">
                      {selectedCert.score}%
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">Score</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-[var(--color-accent)]">
                      {selectedCert.scenariosCompleted}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">Completed</p>
                  </div>
                </div>

                <p className="text-xs text-[var(--color-text-muted)] mt-4 font-mono">
                  {selectedCert.certificateNumber}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => handlePrint(selectedCert)}
                  className="btn btn-accent flex-1 gap-2"
                >
                  <Printer size={18} />
                  Print Certificate
                </button>
                <button
                  onClick={() => handleShare(selectedCert)}
                  className="btn btn-secondary flex-1 gap-2"
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
