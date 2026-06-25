'use client';

import { useContextStore, Theme } from '@/lib/context-store';
import { X, Sun, Moon, Monitor, User, Palette, Type, Bell, Shield } from 'lucide-react';
import styles from './SettingsPanel.module.css';

const themeOptions: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export default function SettingsPanel() {
  const {
    settingsOpen,
    setSettingsOpen,
    ui,
    setTheme,
    setFontSize,
    setCodeFontSize,
    setCompactMode,
    setShowTimestamps,
    setEnableAnimations,
    user,
    setUserName,
    setUserEmail,
  } = useContextStore();

  if (!settingsOpen) return null;

  return (
    <>
      <div className="settings-overlay" onClick={() => setSettingsOpen(false)} />
      <div className="settings-panel">
        <div className="settings-header">
          <h2 className="settings-title">Settings</h2>
          <button 
            className="settings-close"
            onClick={() => setSettingsOpen(false)}
            aria-label="Close settings"
          >
            <X size={20} />
          </button>
        </div>

        <div className="settings-content">
          {/* Profile Section */}
          <section className="settings-section">
            <h3 className="settings-section-title">
              <User size={14} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Profile
            </h3>
            
            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Display Name</div>
                <div className="settings-description">Your name shown in the chat</div>
              </div>
              <input
                type="text"
                className="settings-input"
                value={user.name}
                onChange={(e) => setUserName(e.target.value)}
                style={{ width: '150px' }}
              />
            </div>

            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Email (optional)</div>
                <div className="settings-description">For notifications and updates</div>
              </div>
              <input
                type="email"
                className="settings-input"
                value={user.email}
                onChange={(e) => setUserEmail(e.target.value)}
                placeholder="your@email.com"
                style={{ width: '180px' }}
              />
            </div>
          </section>

          {/* Appearance Section */}
          <section className="settings-section">
            <h3 className="settings-section-title">
              <Palette size={14} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Appearance
            </h3>
            
            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Theme</div>
                <div className="settings-description">Choose your preferred color scheme</div>
              </div>
              <div className="theme-selector">
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button
                      key={option.value}
                      className={`theme-option ${ui.theme === option.value ? 'active' : ''}`}
                      onClick={() => setTheme(option.value)}
                      title={option.label}
                    >
                      <Icon size={16} style={{ marginBottom: 4 }} />
                      <br />
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Font Size</div>
                <div className="settings-description">Adjust text size for readability</div>
              </div>
              <div className="font-size-selector">
                {(['small', 'medium', 'large'] as const).map((size) => (
                  <button
                    key={size}
                    className={`font-size-option ${ui.fontSize === size ? 'active' : ''}`}
                    onClick={() => setFontSize(size)}
                  >
                    {size.charAt(0).toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Code Font Size</div>
                <div className="settings-description">Adjust code block text size</div>
              </div>
              <div className="font-size-selector">
                {(['small', 'medium', 'large'] as const).map((size) => (
                  <button
                    key={size}
                    className={`font-size-option ${ui.codeFontSize === size ? 'active' : ''}`}
                    onClick={() => setCodeFontSize(size)}
                  >
                    {size.charAt(0).toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Compact Mode</div>
                <div className="settings-description">Reduce spacing for more content</div>
              </div>
              <button
                className={`toggle-switch ${ui.compactMode ? 'active' : ''}`}
                onClick={() => setCompactMode(!ui.compactMode)}
                role="switch"
                aria-checked={ui.compactMode}
              />
            </div>

            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Animations</div>
                <div className="settings-description">Enable smooth transitions</div>
              </div>
              <button
                className={`toggle-switch ${ui.enableAnimations ? 'active' : ''}`}
                onClick={() => setEnableAnimations(!ui.enableAnimations)}
                role="switch"
                aria-checked={ui.enableAnimations}
              />
            </div>
          </section>

          {/* Chat Section */}
          <section className="settings-section">
            <h3 className="settings-section-title">
              <Type size={14} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              Chat
            </h3>
            
            <div className={styles.settingsRow}>
              <div>
                <div className="settings-label">Show Timestamps</div>
                <div className="settings-description">Display time on each message</div>
              </div>
              <button
                className={`toggle-switch ${ui.showTimestamps ? 'active' : ''}`}
                onClick={() => setShowTimestamps(!ui.showTimestamps)}
                role="switch"
                aria-checked={ui.showTimestamps}
              />
            </div>
          </section>

          {/* About Section */}
          <section className="settings-section">
            <h3 className="settings-section-title">
              <Shield size={14} style={{ marginRight: 8, verticalAlign: 'middle' }} />
              About
            </h3>
            
            <div className={styles.aboutSection}>
              <div className={styles.aboutLogo}>
                <span style={{ fontSize: 24 }}>⌨️</span>
                <div>
                  <div className={styles.aboutTitle}>CodeMentor AI</div>
                  <div className={styles.aboutVersion}>Version 1.0.0</div>
                </div>
              </div>
              <p className={styles.aboutDescription}>
                An intelligent programming teaching assistant powered by LangChain and OpenAI.
                Built with Next.js, Vercel AI SDK, and Zustand.
              </p>
              <div className={styles.aboutFeatures}>
                <span className={styles.featureTag}>LangChain</span>
                <span className={styles.featureTag}>GPT-4</span>
                <span className={styles.featureTag}>Next.js</span>
                <span className={styles.featureTag}>TypeScript</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}