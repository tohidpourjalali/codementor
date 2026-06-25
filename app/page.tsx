'use client';

import { useEffect } from 'react';
import { useConversationSummary } from '@/hooks/useChat';
import Header from '@/components/Header';
import ChatInterface from '@/components/ChatInterface';
import ToolBar from '@/components/ToolBar';
import InputArea from '@/components/InputArea';
import ContextPanel from '@/components/ContextPanel';
import SettingsPanel from '@/components/SettingsPanel';
import styles from './page.module.css';

export default function Home() {
  const { shouldSummarize, generateSummary } = useConversationSummary();

  useEffect(() => {
    if (shouldSummarize) {
      generateSummary();
    }
  }, [shouldSummarize, generateSummary]);

  return (
    <div className={styles.container}>
      {/* Background decorations */}
      <div className={styles.bgDecor}>
        <div className={`${styles.gradientOrb} ${styles.orb1}`} />
        <div className={`${styles.gradientOrb} ${styles.orb2}`} />
        <div className={styles.gridPattern} />
      </div>

      {/* Header */}
      <Header />

      {/* Main content */}
      <main className={styles.main}>
        <ChatInterface />
        <ToolBar />
        <InputArea />
      </main>

      {/* Context Panel */}
      <ContextPanel />

      {/* Settings Panel */}
      <SettingsPanel />
    </div>
  );
}