'use client';

import { useState, useRef, useEffect, KeyboardEvent, ChangeEvent } from 'react';
import { useChat } from '@/hooks/useChat';
import { useContextStore } from '@/lib/context-store';
import { Send, Square } from 'lucide-react';
import styles from './InputArea.module.css';

export default function InputArea() {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage } = useChat();
  const { isLoading, setIsLoading } = useContextStore();

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSubmit = async () => {
    if (!input.trim() || isLoading) return;
    
    const message = input.trim();
    setInput('');
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
    
    await sendMessage(message);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
  };

  const stopGeneration = () => {
    setIsLoading(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputWrapper}>
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything about programming, or use commands like /quiz, /code, /roadmap..."
          disabled={isLoading}
          rows={1}
          aria-label="Message input"
        />
        
        <div className={styles.actions}>
          {isLoading ? (
            <button
              className={styles.stopButton}
              onClick={stopGeneration}
              aria-label="Stop generation"
            >
              <Square size={18} />
            </button>
          ) : (
            <button
              className={`${styles.sendButton} ${!input.trim() ? styles.disabled : ''}`}
              onClick={handleSubmit}
              disabled={!input.trim()}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          )}
        </div>
      </div>

      <div className={styles.hints}>
        <span className={styles.hint}>
          <kbd>Enter</kbd> to send
        </span>
        <span className={styles.hint}>
          <kbd>Shift + Enter</kbd> for new line
        </span>
      </div>
    </div>
  );
}