'use client';

import { useRef, useEffect } from 'react';
import { useContextStore } from '@/lib/context-store';
import MessageBubble from './MessageBubble';
import styles from './ChatInterface.module.css';

export default function ChatInterface() {
  const { messages, isLoading } = useContextStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.messagesWrapper}>
        {messages.length === 0 && (
          <div className={styles.welcome}>
            <div className={styles.welcomeIcon}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 18l2-2v-3l-2-2 2-2v-3l-2-2"/>
                <path d="M8 18l-2-2v-3l2-2-2-2 2-2v-3l2-2"/>
                <path d="M12 2v20"/>
              </svg>
            </div>
            <h2 className={styles.welcomeTitle}>Welcome to CodeMentor AI</h2>
            <p className={styles.welcomeText}>
              Your intelligent programming assistant. I can help you learn programming concepts,
              generate code examples, create quizzes, review GitHub projects, and build learning roadmaps.
            </p>
            <div className={styles.quickActions}>
              <button
                className={styles.quickAction}
                onClick={() => {
                  const input = document.querySelector('textarea');
                  if (input) {
                    input.value = '/help';
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                  }
                }}
              >
                <span className={styles.quickActionIcon}>❓</span>
                <span>View Commands</span>
              </button>
              <button
                className={styles.quickAction}
                onClick={() => {
                  const input = document.querySelector('textarea');
                  if (input) {
                    input.value = '/quiz javascript';
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                  }
                }}
              >
                <span className={styles.quickActionIcon}>📝</span>
                <span>Take a Quiz</span>
              </button>
              <button
                className={styles.quickAction}
                onClick={() => {
                  const input = document.querySelector('textarea');
                  if (input) {
                    input.value = '/roadmap web development';
                    input.dispatchEvent(new Event('input', { bubbles: true }));
                  }
                }}
              >
                <span className={styles.quickActionIcon}>🗺️</span>
                <span>Learning Path</span>
              </button>
            </div>
            <div className={styles.suggestions}>
              <span className={styles.suggestionsLabel}>Try asking:</span>
              <div className={styles.suggestionChips}>
                <span
                  className={styles.suggestionChip}
                  onClick={() => {
                    const input = document.querySelector('textarea');
                    if (input) {
                      input.value = 'Explain closures in JavaScript';
                      input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                  }}
                >
                  Explain closures in JavaScript
                </span>
                <span
                  className={styles.suggestionChip}
                  onClick={() => {
                    const input = document.querySelector('textarea');
                    if (input) {
                      input.value = 'Show me how to use async/await';
                      input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                  }}
                >
                  Show me async/await
                </span>
                <span
                  className={styles.suggestionChip}
                  onClick={() => {
                    const input = document.querySelector('textarea');
                    if (input) {
                      input.value = 'What is the difference between var, let, and const?';
                      input.dispatchEvent(new Event('input', { bubbles: true }));
                    }
                  }}
                >
                  var vs let vs const
                </span>
              </div>
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <MessageBubble
            key={message.id}
            message={message}
            style={{
              animationDelay: `${index * 50}ms`,
            }}
          />
        ))}

        {isLoading && (
          <div className={styles.loadingMessage} style={{ animationDelay: '100ms' }}>
            <div className={styles.loadingAvatar}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M16 18l2-2v-3l-2-2 2-2v-3l-2-2"/>
                <path d="M8 18l-2-2v-3l2-2-2-2 2-2v-3l2-2"/>
                <path d="M12 2v20"/>
              </svg>
            </div>
            <div className={styles.loadingContent}>
              <div className="loading-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}