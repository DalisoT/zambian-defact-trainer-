'use client';

import { useState, useRef } from 'react';
import { useProgress } from '@/context/ProgressContext';
import {
  Scale,
  Upload,
  FileText,
  X,
  Send,
  Loader2,
  BookOpen,
  AlertTriangle,
  CheckCircle,
  Info,
  Trash2,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface UploadedDocument {
  name: string;
  content: string;
  size: number;
}

export default function LegalAdvisorPage() {
  const { user } = useProgress();
  const [scenario, setScenario] = useState('');
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocument[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (const file of Array.from(files)) {
      const sizeKB = Math.round(file.size / 1024);
      if (sizeKB > 500) {
        setError('File too large. Maximum size is 500KB.');
        continue;
      }

      const text = await file.text();
      setUploadedDocs((prev) => [
        ...prev,
        {
          name: file.name,
          content: text.substring(0, 10000), // Limit to 10k chars
          size: sizeKB,
        },
      ]);
    }

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeDocument = (index: number) => {
    setUploadedDocs((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!scenario.trim() || scenario.length < 10) {
      setError('Please describe your situation in at least 10 characters.');
      return;
    }

    setError(null);
    setIsLoading(true);

    // Add user message to chat
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: scenario,
      timestamp: new Date(),
    };
    setChatHistory((prev) => [...prev, userMessage]);
    setScenario('');

    try {
      // Combine document contents
      const documentContext = uploadedDocs
        .map((doc) => `Document: ${doc.name}\n${doc.content}`)
        .join('\n\n');

      const response = await fetch('/api/legal-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenario,
          userContext: documentContext || undefined,
          role: user?.trainingRole,
          rank: user?.verifiedRank,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to get advice');
      }

      // Add assistant message to chat
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.advice,
        timestamp: new Date(data.timestamp),
      };
      setChatHistory((prev) => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      // Remove the user message if we failed
      setChatHistory((prev) => prev.filter((m) => m.id !== userMessage.id));
    } finally {
      setIsLoading(false);
    }

    // Scroll to bottom
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const clearChat = () => {
    setChatHistory([]);
    setUploadedDocs([]);
  };

  const suggestedScenarios = [
    'A soldier has been absent for 3 days without leave. He claims he was visiting a sick relative.',
    'An officer orders a soldier to do something that violates safety regulations.',
    'Two soldiers got into a physical fight in the barracks after a disagreement.',
    'A sergeant is demanding payment from subordinates for favorable treatment.',
    'A soldier posted sensitive military information on social media.',
  ];

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Scale size={24} className="text-[var(--color-accent)]" />
          Legal Advisor
        </h1>
        {chatHistory.length > 0 && (
          <button
            onClick={clearChat}
            className="btn btn-ghost gap-2 text-[var(--color-error)]"
          >
            <Trash2 size={16} />
            Clear Chat
          </button>
        )}
      </div>

      {/* Info Banner */}
      <div className="card p-4 border-l-4 border-[var(--color-info)] bg-[var(--color-info)]/10">
        <div className="flex items-start gap-3">
          <Info size={20} className="text-[var(--color-info)] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[var(--color-text-primary)] font-medium mb-1">
              AI-Powered Legal Guidance
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Get instant advice based on military law and regulations. Upload Unit SOPs, Camp Standing Orders, or AG Instructions for tailored guidance.
            </p>
          </div>
        </div>
      </div>

      {/* Document Upload */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
          <Upload size={18} className="text-[var(--color-accent)]" />
          Upload Reference Documents (Optional)
        </h2>

        <div className="border-2 border-dashed border-[rgba(139,148,158,0.2)] rounded-lg p-6 text-center hover:border-[var(--color-accent)] transition-colors cursor-pointer"
          onClick={() => fileInputRef.current?.click()}>
          <input
            ref={fileInputRef}
            type="file"
            accept=".txt,.pdf,.doc,.docx"
            multiple
            onChange={handleFileUpload}
            className="hidden"
          />
          <FileText size={32} className="mx-auto mb-2 text-[var(--color-text-muted)]" />
          <p className="text-sm text-[var(--color-text-secondary)] mb-1">
            Click to upload or drag and drop
          </p>
          <p className="text-xs text-[var(--color-text-muted)]">
            PDF, DOC, DOCX, or TXT (max 500KB each)
          </p>
        </div>

        {uploadedDocs.length > 0 && (
          <div className="mt-4 space-y-2">
            {uploadedDocs.map((doc, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-[var(--color-surface-elevated)] rounded-lg px-4 py-2"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText size={16} className="text-[var(--color-accent)] flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm text-[var(--color-text-primary)] truncate">
                      {doc.name}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {doc.size}KB • {doc.content.length} chars loaded
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeDocument(index)}
                  className="p-1 text-[var(--color-text-muted)] hover:text-[var(--color-error)] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Scenario Input */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-3 flex items-center gap-2">
          <BookOpen size={18} className="text-[var(--color-accent)]" />
          Describe Your Situation
        </h2>

        <textarea
          value={scenario}
          onChange={(e) => setScenario(e.target.value)}
          placeholder="Describe your military legal situation in detail. For example: 'A soldier under my command failed to report for duty for 48 hours after his leave expired. He claims his phone was dead. What action should I take under the Defence Act?'"
          className="w-full h-32 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg px-4 py-3 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)] resize-none"
        />

        {error && (
          <div className="mt-3 flex items-center gap-2 text-[var(--color-error)] text-sm">
            <AlertTriangle size={16} />
            {error}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-[var(--color-text-muted)]">
            {scenario.length} characters
          </p>
          <button
            onClick={handleSubmit}
            disabled={isLoading || scenario.trim().length < 10}
            className="btn btn-accent gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Send size={18} />
                Get Legal Advice
              </>
            )}
          </button>
        </div>
      </div>

      {/* Suggested Scenarios */}
      {chatHistory.length === 0 && (
        <div className="card p-5">
          <h2 className="font-semibold text-[var(--color-text-primary)] mb-3">
            Common Scenarios
          </h2>
          <div className="space-y-2">
            {suggestedScenarios.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => setScenario(suggestion)}
                className="w-full text-left p-3 bg-[var(--color-surface-elevated)] rounded-lg hover:bg-[var(--color-surface-hover)] transition-colors text-sm text-[var(--color-text-secondary)]"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Chat History */}
      {chatHistory.length > 0 && (
        <div className="space-y-4">
          <h2 className="font-semibold text-[var(--color-text-primary)]">
            Advice Session
          </h2>

          {chatHistory.map((message) => (
            <div
              key={message.id}
              className={`p-4 rounded-lg ${
                message.role === 'user'
                  ? 'bg-[var(--color-surface-elevated)] border-l-4 border-[var(--color-primary)]'
                  : 'bg-[var(--color-surface)] border-l-4 border-[var(--color-accent)]'
              }`}
            >
              <div className="flex items-center gap-2 mb-2">
                {message.role === 'user' ? (
                  <>
                    <span className="text-sm font-medium text-[var(--color-primary)]">
                      Your Situation
                    </span>
                  </>
                ) : (
                  <>
                    <Scale size={16} className="text-[var(--color-accent)]" />
                    <span className="text-sm font-medium text-[var(--color-accent)]">
                      Legal Advisor
                    </span>
                  </>
                )}
                <span className="text-xs text-[var(--color-text-muted)]">
                  {message.timestamp.toLocaleTimeString()}
                </span>
              </div>
              <div className="text-sm text-[var(--color-text-primary)] whitespace-pre-wrap leading-relaxed">
                {message.content}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="card p-6 text-center">
              <Loader2 size={24} className="animate-spin mx-auto mb-2 text-[var(--color-accent)]" />
              <p className="text-sm text-[var(--color-text-secondary)]">
                Analyzing your situation based on the Defence Act...
              </p>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>
      )}

      {/* Disclaimer */}
      <div className="card p-4 border-l-4 border-[var(--color-warning)] bg-[var(--color-warning)]/10">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-[var(--color-warning)] flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-[var(--color-text-primary)] font-medium mb-1">
              Legal Disclaimer
            </p>
            <p className="text-xs text-[var(--color-text-secondary)]">
              This AI assistant provides general guidance based on the Zambia Defence Act. It does not constitute formal legal advice. For complex cases, always consult with the Judge Advocate General&apos;s office or a qualified military legal officer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
