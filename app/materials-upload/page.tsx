'use client';

import { useState, useRef, useEffect } from 'react';
import { Upload, File, Trash2, BookOpen, Brain, Target, FileText, CheckCircle, AlertCircle, Loader2, Share2, Download, Users } from 'lucide-react';
import Link from 'next/link';
import { shareCourse, exportCourseAsJson } from '@/lib/communityCourses';
import { getGeneratedContent } from '@/lib/userGeneratedContent';

interface UploadedMaterial {
  id: string;
  fileName: string;
  fileType: 'pdf' | 'docx';
  content: string;
  extractedAt: string;
  title: string;
  size: number;
  courseId?: string;
}

export default function MaterialsUploadPage() {
  const [materials, setMaterials] = useState<UploadedMaterial[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [generatingId, setGeneratingId] = useState<string | null>(null);
  const [sharingId, setSharingId] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load materials from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('userMaterials');
    if (saved) {
      setMaterials(JSON.parse(saved));
    }
  }, []);

  const handleFileUpload = async (file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setError(null);
    setSuccess(null);

    try {
      const formData = new FormData();
      formData.append('file', file);

      setUploadProgress(30);

      const response = await fetch('/api/materials-upload', {
        method: 'POST',
        body: formData,
      });

      setUploadProgress(70);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const result = await response.json();
      setUploadProgress(100);

      const newMaterial: UploadedMaterial = {
        id: `material-${Date.now()}`,
        ...result.data,
      };

      const updatedMaterials = [...materials, newMaterial];
      setMaterials(updatedMaterials);
      localStorage.setItem('userMaterials', JSON.stringify(updatedMaterials));

      setSuccess(`"${file.name}" uploaded successfully! AI will generate content shortly.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setIsUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDelete = (id: string) => {
    const updated = materials.filter(m => m.id !== id);
    setMaterials(updated);
    localStorage.setItem('userMaterials', JSON.stringify(updated));
    setSuccess('Material deleted');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const handleGenerateContent = async (material: UploadedMaterial) => {
    setGeneratingId(material.id);
    setError(null);

    try {
      const response = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          materialId: material.id,
          materialContent: material.content,
          materialTitle: material.title,
          contentType: 'all',
        }),
      });

      if (!response.ok) {
        throw new Error('Generation failed');
      }

      const result = await response.json();

      // Store the generated content
      const generatedContent = JSON.parse(localStorage.getItem('generatedContent') || '{}');
      generatedContent[material.id] = {
        ...result.data,
        generatedAt: new Date().toISOString(),
      };
      localStorage.setItem('generatedContent', JSON.stringify(generatedContent));

      setSuccess(`Content generated for "${material.title}"! You can now practice with it.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setGeneratingId(null);
    }
  };

  const handleShare = async (material: UploadedMaterial) => {
    const generated = getGeneratedContent(material.id);

    if (!generated || (!generated.scenarios?.length && !generated.drillQuestions?.length)) {
      setError('Generate content first before sharing');
      return;
    }

    setSharingId(material.id);

    try {
      // Get user name from localStorage or use anonymous
      const userData = JSON.parse(localStorage.getItem('zdfUser') || '{}');
      const authorName = userData.name || 'Anonymous Soldier';

      shareCourse(
        material.id,
        material.title,
        (generated.scenarios || []) as any,
        (generated.drillQuestions || []) as any,
        generated.lessons,
        authorName
      );

      setSuccess(`"${material.title}" shared to community library!`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Share failed');
    } finally {
      setSharingId(null);
    }
  };

  const handleExport = (material: UploadedMaterial) => {
    const json = exportCourseAsJson(material.id);

    if (!json) {
      setError('Generate content first before exporting');
      return;
    }

    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${material.title.replace(/\s+/g, '_')}_course.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSuccess('Course exported as JSON file!');
  };

  const hasGeneratedContent = (materialId: string): boolean => {
    const generated = getGeneratedContent(materialId);
    return !!(generated && (generated.scenarios?.length || generated.drillQuestions?.length));
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center mx-auto mb-3">
          <Upload size={32} className="text-[var(--color-primary)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Upload Materials</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Upload your military documents and let AI create study content
        </p>
        <Link
          href="/community"
          className="inline-flex items-center gap-2 mt-3 text-sm text-[var(--color-accent)] hover:underline"
        >
          <Users size={16} />
          Browse Community Library
        </Link>
      </div>

      {/* Success/Error Messages */}
      {success && (
        <div className="p-4 rounded-lg bg-[var(--color-success)]/20 border border-[var(--color-success)]/30 flex items-center gap-3">
          <CheckCircle size={20} className="text-[var(--color-success)]" />
          <p className="text-sm text-[var(--color-success)]">{success}</p>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-lg bg-[var(--color-error)]/20 border border-[var(--color-error)]/30 flex items-center gap-3">
          <AlertCircle size={20} className="text-[var(--color-error)]" />
          <p className="text-sm text-[var(--color-error)]">{error}</p>
        </div>
      )}

      {/* Upload Area */}
      <div
        className={`card p-8 border-2 border-dashed transition-colors ${
          dragging
            ? 'border-[var(--color-primary)] bg-[var(--color-primary)]/5'
            : 'border-[rgba(139,148,158,0.2)]'
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-[var(--color-surface)] flex items-center justify-center mx-auto mb-4">
            <FileText size={32} className="text-[var(--color-text-muted)]" />
          </div>

          <p className="text-[var(--color-text-primary)] font-medium mb-2">
            Drop your PDF or DOCX files here
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mb-4">
            or click to browse your device
          </p>

          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.docx"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleFileUpload(file);
            }}
          />

          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="btn btn-primary"
          >
            {isUploading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload size={18} />
                Select File
              </>
            )}
          </button>

          {isUploading && (
            <div className="mt-4">
              <div className="w-full h-2 bg-[var(--color-surface)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--color-primary)] transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Supported Files */}
      <div className="card p-4">
        <h3 className="font-semibold text-[var(--color-text-primary)] mb-3">Supported Files</h3>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <File size={16} className="text-red-500" />
            PDF Documents
          </div>
          <div className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
            <File size={16} className="text-blue-500" />
            DOCX Documents
          </div>
        </div>
      </div>

      {/* What Happens Next */}
      <div className="card p-5">
        <h3 className="font-semibold text-[var(--color-text-primary)] mb-4">What Happens Next?</h3>
        <div className="space-y-3">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
              <File size={16} className="text-[var(--color-primary)]" />
            </div>
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">1. Document Parsed</p>
              <p className="text-sm text-[var(--color-text-muted)]">AI extracts text from your uploaded document</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
              <Brain size={16} className="text-[var(--color-primary)]" />
            </div>
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">2. AI Content Generation</p>
              <p className="text-sm text-[var(--color-text-muted)]">Study lessons, scenarios, and quiz questions are generated</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
              <BookOpen size={16} className="text-[var(--color-primary)]" />
            </div>
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">3. Access Your Course</p>
              <p className="text-sm text-[var(--color-text-muted)]">New course appears in your learning dashboard</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
              <Target size={16} className="text-[var(--color-primary)]" />
            </div>
            <div>
              <p className="font-medium text-[var(--color-text-primary)]">4. Practice & Learn</p>
              <p className="text-sm text-[var(--color-text-muted)]">Take quizzes and complete scenarios to master the material</p>
            </div>
          </div>
        </div>
      </div>

      {/* Uploaded Materials */}
      {materials.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-semibold text-[var(--color-text-primary)]">Your Uploaded Materials</h2>
          {materials.map((material) => (
            <div key={material.id} className="card p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded bg-[var(--color-surface)] flex items-center justify-center flex-shrink-0">
                  <File size={20} className={material.fileType === 'pdf' ? 'text-red-500' : 'text-blue-500'} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--color-text-primary)] truncate">{material.title}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {material.fileName} • {formatFileSize(material.size)}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Uploaded {new Date(material.extractedAt).toLocaleDateString()}
                  </p>
                  <div className="mt-2 flex gap-2 flex-wrap">
                    <Link href="/study-buddy" className="btn btn-accent py-1 px-3 text-xs">
                      <Brain size={14} />
                      Ask AI
                    </Link>
                    <button
                      onClick={() => handleGenerateContent(material)}
                      disabled={generatingId === material.id}
                      className="btn btn-primary py-1 px-3 text-xs"
                    >
                      {generatingId === material.id ? (
                        <>
                          <Loader2 size={14} className="animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Brain size={14} />
                          Generate
                        </>
                      )}
                    </button>
                    {hasGeneratedContent(material.id) && (
                      <>
                        <button
                          onClick={() => handleShare(material)}
                          disabled={sharingId === material.id}
                          className="btn btn-accent py-1 px-3 text-xs"
                        >
                          {sharingId === material.id ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Share2 size={14} />
                          )}
                          Share
                        </button>
                        <button
                          onClick={() => handleExport(material)}
                          className="btn btn-primary py-1 px-3 text-xs"
                        >
                          <Download size={14} />
                          Export
                        </button>
                      </>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(material.id)}
                  className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Tips */}
      <div className="card p-4 bg-[var(--color-warning)]/10 border border-[var(--color-warning)]/20">
        <h3 className="font-semibold text-[var(--color-warning)] mb-2">Tips for Best Results</h3>
        <ul className="text-sm text-[var(--color-text-secondary)] space-y-1">
          <li>• Use documents with clear headings and structure</li>
          <li>• Training manuals, regulations, and field manuals work best</li>
          <li>• PDFs with scanned images may not extract properly</li>
          <li>• Larger files may take longer to process</li>
        </ul>
      </div>
    </div>
  );
}
