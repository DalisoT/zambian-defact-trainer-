'use client';

import { useState, useEffect } from 'react';
import { Users, Download, Star, Search, FileText, Trophy, BookOpen, Upload, CheckCircle, Share2 } from 'lucide-react';
import Link from 'next/link';
import { getSharedCourses, getPopularCourses, importSharedCourse, SharedCourse } from '@/lib/communityCourses';
import { importCourseFromJson } from '@/lib/communityCourses';

export default function CommunityPage() {
  const [courses, setCourses] = useState<SharedCourse[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [importSuccess, setImportSuccess] = useState<string | null>(null);
  const [showImport, setShowImport] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  useEffect(() => {
    setCourses(getPopularCourses(20));
  }, []);

  const handleImport = (courseId: string) => {
    const success = importSharedCourse(courseId);
    if (success) {
      const course = courses.find(c => c.id === courseId);
      setImportSuccess(`"${course?.title}" added to your library!`);
      setTimeout(() => setImportSuccess(null), 3000);
    }
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = importCourseFromJson(content);

      if (success) {
        setImportSuccess('Course imported successfully!');
        setShowImport(false);
      } else {
        setImportError('Invalid course file. Please select a valid JSON export.');
      }
      setTimeout(() => {
        setImportSuccess(null);
        setImportError(null);
      }, 3000);
    };
    reader.readAsText(file);
  };

  const filteredCourses = searchQuery
    ? courses.filter(
        c =>
          c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.author.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : courses;

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center mx-auto mb-3">
          <Users size={32} className="text-[var(--color-primary)]" />
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Community Library</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Share and discover AI-generated military training courses
        </p>
      </div>

      {/* Success/Error Messages */}
      {importSuccess && (
        <div className="p-4 rounded-lg bg-[var(--color-success)]/20 border border-[var(--color-success)]/30 flex items-center gap-3">
          <CheckCircle size={20} className="text-[var(--color-success)]" />
          <p className="text-sm text-[var(--color-success)]">{importSuccess}</p>
        </div>
      )}

      {importError && (
        <div className="p-4 rounded-lg bg-[var(--color-error)]/20 border border-[var(--color-error)]/30">
          <p className="text-sm text-[var(--color-error)]">{importError}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3">
        <Link href="/materials-upload" className="flex-1 btn btn-primary flex items-center justify-center gap-2">
          <Upload size={18} />
          Upload & Share
        </Link>
        <button
          onClick={() => setShowImport(!showImport)}
          className="flex-1 btn btn-accent flex items-center justify-center gap-2"
        >
          <Download size={18} />
          Import File
        </button>
      </div>

      {/* Import Section */}
      {showImport && (
        <div className="card p-4 border-2 border-dashed border-[var(--color-primary)]/30">
          <p className="text-sm text-[var(--color-text-secondary)] mb-3">
            Import a course from a JSON file shared by another user:
          </p>
          <input
            type="file"
            accept=".json"
            onChange={handleFileImport}
            className="hidden"
            id="import-file"
          />
          <label
            htmlFor="import-file"
            className="btn btn-accent w-full cursor-pointer"
          >
            <FileText size={18} />
            Select JSON File
          </label>
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          type="text"
          placeholder="Search shared courses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-xl text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]"
        />
      </div>

      {/* Popular Courses */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Trophy size={20} className="text-[var(--color-warning)]" />
          <h2 className="font-semibold text-[var(--color-text-primary)]">Popular Courses</h2>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="card p-8 text-center">
            <Users size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
            <p className="text-[var(--color-text-secondary)]">
              {searchQuery ? 'No courses match your search' : 'No shared courses yet'}
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">
              Be the first to share an AI-generated course!
            </p>
            <Link href="/materials-upload" className="btn btn-primary mt-4">
              <Upload size={16} />
              Upload & Share
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredCourses.map((course) => (
              <div key={course.id} className="card p-4">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-[var(--color-primary)]/20 flex items-center justify-center flex-shrink-0">
                    <BookOpen size={24} className="text-[var(--color-primary)]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-[var(--color-text-primary)] truncate">
                        {course.title}
                      </h3>
                      {course.downloads > 10 && (
                        <span className="badge bg-[var(--color-warning)]/20 text-[var(--color-warning)] text-xs">
                          Popular
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      by {course.author} • {new Date(course.sharedAt).toLocaleDateString()}
                    </p>
                    <div className="flex items-center gap-3 mt-2 text-xs text-[var(--color-text-muted)]">
                      <span className="flex items-center gap-1">
                        <FileText size={12} />
                        {course.content.scenarios.length} scenarios
                      </span>
                      <span className="flex items-center gap-1">
                        <Download size={12} />
                        {course.downloads} downloads
                      </span>
                    </div>
                    <button
                      onClick={() => handleImport(course.id)}
                      className="btn btn-primary mt-3 w-full"
                    >
                      <Download size={16} />
                      Add to My Library
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* How Sharing Works */}
      <div className="card p-5">
        <h3 className="font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
          <Share2 size={18} className="text-[var(--color-primary)]" />
          How Sharing Works
        </h3>
        <div className="space-y-2 text-sm text-[var(--color-text-secondary)]">
          <p>1. <strong>Upload</strong> your military document (PDF/DOCX)</p>
          <p>2. <strong>Generate</strong> study content using AI</p>
          <p>3. <strong>Share</strong> your course to the community library</p>
          <p>4. <strong>Others</strong> can import and learn from your content</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-primary)]">{courses.length}</p>
          <p className="text-xs text-[var(--color-text-muted)]">Shared Courses</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-accent)]">
            {courses.reduce((sum, c) => sum + c.downloads, 0)}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">Total Imports</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--color-success)]">
            {courses.reduce((sum, c) => sum + c.content.scenarios.length, 0)}
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">Total Scenarios</p>
        </div>
      </div>
    </div>
  );
}
