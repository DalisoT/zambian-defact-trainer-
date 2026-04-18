'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2, BookOpen, Lightbulb, AlertTriangle, CheckCircle } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

const QUICK_QUESTIONS = [
  { icon: BookOpen, text: 'Explain Section 39 - Insubordination' },
  { icon: AlertTriangle, text: 'What constitutes desertion?' },
  { icon: CheckCircle, text: 'Rights of a soldier under arrest' },
  { icon: Lightbulb, text: 'Tips for passing drill training' },
];

export default function StudyBuddyPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content: `Good day, soldier! I'm Sergeant Mwamba, your AI study buddy.

I'm here to help you master military law, regulations, customs, and everything you need to know for your ZDF training.

Feel free to ask me anything, or use the quick questions below to get started.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Load materials for context
  const getMaterialsContext = (): string => {
    try {
      const materials = JSON.parse(localStorage.getItem('userMaterials') || '[]');
      if (materials.length === 0) return '';

      return materials
        .map((m: any) => `Document: ${m.title}\n\nContent:\n${m.content.substring(0, 2000)}`)
        .join('\n\n---\n\n');
    } catch {
      return '';
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (question?: string) => {
    const message = question || input;
    if (!message.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: message };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
      const context = getMaterialsContext();

      const response = await fetch('/api/study-buddy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          context,
          history: messages.slice(-8),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: data.reply,
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-120px)]">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[rgba(139,148,158,0.1)]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
            <Bot size={24} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-[var(--color-text-primary)]">Sergeant Mwamba</h1>
            <p className="text-xs text-[var(--color-text-muted)]">Your AI Study Buddy</p>
          </div>
        </div>
      </div>

      {/* Quick Questions */}
      <div className="px-4 py-2 border-b border-[rgba(139,148,158,0.1)] overflow-x-auto">
        <div className="flex gap-2">
          {QUICK_QUESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => handleSend(q.text)}
              className="flex items-center gap-2 px-3 py-1.5 bg-[var(--color-surface)] rounded-full text-xs text-[var(--color-text-secondary)] whitespace-nowrap hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)] transition-colors"
            >
              <q.icon size={12} />
              {q.text}
            </button>
          ))}
        </div>
      </div>

      {/* Error Banner */}
      {error && (
        <div className="px-4 py-2 bg-[var(--color-error)]/20 text-[var(--color-error)] text-sm">
          {error} - Check your Groq API key configuration.
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user'
                  ? 'bg-[var(--color-primary)]'
                  : 'bg-[var(--color-accent)]'
              }`}
            >
              {msg.role === 'user' ? (
                <User size={16} className="text-white" />
              ) : (
                <Bot size={16} className="text-white" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-[var(--color-primary)] text-white rounded-tr-sm'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-primary)] rounded-tl-sm'
              }`}
            >
              <p className="whitespace-pre-wrap text-sm leading-relaxed">
                {msg.content}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
              <Bot size={16} className="text-white" />
            </div>
            <div className="bg-[var(--color-surface)] rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex items-center gap-2 text-[var(--color-text-muted)]">
                <Loader2 size={16} className="animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-[rgba(139,148,158,0.1)]">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask Sergeant Mwamba anything..."
            className="flex-1 px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-full text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-primary)]"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-primary)]/90 transition-colors"
          >
            <Send size={20} />
          </button>
        </div>
        <p className="text-xs text-[var(--color-text-muted)] mt-2 text-center">
          Responses powered by Groq AI. Always verify critical information with official sources.
        </p>
      </div>
    </div>
  );
}
