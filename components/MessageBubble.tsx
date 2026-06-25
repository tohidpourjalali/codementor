'use client';

import React, { useState, useMemo } from 'react';
import { Message } from '@/lib/context-store';
import { Copy, Check, User, MessageSquare } from 'lucide-react';
import styles from './MessageBubble.module.css';

interface MessageBubbleProps {
  message: Message;
  style?: React.CSSProperties;
}

export default function MessageBubble({ message, style }: MessageBubbleProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const parsedContent = useMemo(() => {
    // Handle empty or whitespace-only content
    if (!message.content || message.content.trim() === '') {
      return [{ type: 'text' as const, content: '' }];
    }
    const parsed = parseMarkdown(message.content);
    // If parsing returns empty, return the original content as text
    return parsed.length > 0 ? parsed : [{ type: 'text' as const, content: message.content }];
  }, [message.content]);

  const handleCopy = async (code: string, index: number) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (message.role === 'system') {
    return (
      <div className={styles.systemMessage} style={style}>
        <MessageSquare size={14} />
        <span>{message.content}</span>
      </div>
    );
  }

  return (
    <div
      className={`${styles.message} ${message.role === 'user' ? styles.user : styles.assistant}`}
      style={style}
    >
      {message.role === 'assistant' && (
        <div className={styles.avatar}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M16 18l2-2v-3l-2-2 2-2v-3l-2-2"/>
            <path d="M8 18l-2-2v-3l2-2-2-2 2-2v-3l2-2"/>
            <path d="M12 2v20"/>
          </svg>
        </div>
      )}
      
      {message.role === 'user' && (
        <div className={styles.avatar}>
          <User size={16} />
        </div>
      )}

      <div className={styles.content}>
        <div className={styles.bubble}>
          {parsedContent.map((block, index) => {
            if (block.type === 'code') {
              return (
                <div key={index} className={styles.codeBlock}>
                  <div className={styles.codeHeader}>
                    <span className={styles.codeLanguage}>{block.language}</span>
                    <button
                      className={styles.copyButton}
                      onClick={() => handleCopy(block.content || '', index)}
                      aria-label="Copy code"
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check size={14} />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className={styles.codeContent}>
                    <code>{block.content}</code>
                  </pre>
                </div>
              );
            }

            if (block.type === 'inlineCode') {
              return (
                <code key={index} className={styles.inlineCode}>
                  {block.content}
                </code>
              );
            }

            if (block.type === 'heading') {
              const HeadingTag = `h${block.level}` as keyof React.JSX.IntrinsicElements;
              return (
                <HeadingTag key={index} className={styles.heading}>
                  {block.content}
                </HeadingTag>
              );
            }

            if (block.type === 'list') {
              return (
                <ul key={index} className={styles.list}>
                  {block.items?.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              );
            }

            if (block.type === 'table') {
              return (
                <div key={index} className={styles.tableWrapper}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        {(block.headers || []).map((header, i) => (
                          <th key={i}>{header}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(block.rows || []).map((row, i) => (
                        <tr key={i}>
                          {row.map((cell, j) => (
                            <td key={j}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }

            if (block.type === 'blockquote') {
              return (
                <blockquote key={index} className={styles.blockquote}>
                  {block.content}
                </blockquote>
              );
            }

            if (block.type === 'divider') {
              return <hr key={index} className={styles.divider} />;
            }

            return (
              <p key={index} className={styles.paragraph}>
                {block.content}
              </p>
            );
          })}
        </div>

        <span className={styles.timestamp}>
          {formatTime(message.timestamp)}
        </span>
      </div>
    </div>
  );
}

interface ParsedBlock {
  type: 'text' | 'code' | 'inlineCode' | 'heading' | 'list' | 'table' | 'blockquote' | 'divider';
  content?: string;
  language?: string;
  level?: number;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

function parseMarkdown(text: string): ParsedBlock[] {
  const blocks: ParsedBlock[] = [];
  const lines = text.split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code blocks
    if (line.startsWith('```')) {
      const language = line.slice(3).trim() || 'text';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({
        type: 'code',
        language,
        content: codeLines.join('\n'),
      });
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,6})\s+(.+)/);
    if (headingMatch) {
      blocks.push({
        type: 'heading',
        level: headingMatch[1].length,
        content: headingMatch[2],
      });
      i++;
      continue;
    }

    // Dividers
    if (line.match(/^---$/)) {
      blocks.push({ type: 'divider' });
      i++;
      continue;
    }

    // Blockquotes
    if (line.startsWith('>')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('>')) {
        quoteLines.push(lines[i].slice(1).trim());
        i++;
      }
      blocks.push({
        type: 'blockquote',
        content: quoteLines.join(' '),
      });
      continue;
    }

    // Tables
    if (line.includes('|') && line.trim().startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].includes('|')) {
        tableLines.push(lines[i]);
        i++;
      }

      const rows: string[][] = [];
      const headers = tableLines[0]
        .split('|')
        .map((h) => h.trim())
        .filter(Boolean);

      for (let j = 2; j < tableLines.length; j++) {
        if (!tableLines[j].match(/^\|[\s-|]+\|$/)) {
          const row = tableLines[j]
            .split('|')
            .map((c) => c.trim())
            .filter(Boolean);
          rows.push(row);
        }
      }

      blocks.push({
        type: 'table',
        headers,
        rows,
      });
      continue;
    }

    // Lists
    const listMatch = line.match(/^[-*]\s+(.+)/) || line.match(/^\d+\.\s+(.+)/);
    if (listMatch) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].match(/^[-*]\s+/) || lines[i].match(/^\d+\.\s+/))) {
        const match = lines[i].match(/^[-*]\s+(.+)(\s+|$)/) || lines[i].match(/^\d+\.\s+(.+)(\s+|$)/);
        if (match) items.push(match[1]);
        i++;
      }
      blocks.push({
        type: 'list',
        items,
      });
      continue;
    }

    // Text paragraphs
    if (line.trim()) {
      // Process inline code
      let processedLine = line;
      const inlineCodePattern = /`([^`]+)`/g;
      const parts: ParsedBlock[] = [];
      let lastIndex = 0;
      let match;

      while ((match = inlineCodePattern.exec(processedLine)) !== null) {
        if (match.index > lastIndex) {
          parts.push({
            type: 'text',
            content: processedLine.slice(lastIndex, match.index),
          });
        }
        parts.push({
          type: 'inlineCode',
          content: match[1],
        });
        lastIndex = inlineCodePattern.lastIndex;
      }

      if (lastIndex < processedLine.length) {
        parts.push({
          type: 'text',
          content: processedLine.slice(lastIndex),
        });
      }

      if (parts.length > 0) {
        blocks.push(...parts);
      } else {
        blocks.push({
          type: 'text',
          content: line,
        });
      }
    }

    i++;
  }

  return blocks;
}

function formatTime(date: Date): string {
  const d = new Date(date);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}