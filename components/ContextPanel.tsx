'use client';

import { useContextStore } from '@/lib/context-store';
import { 
  X, 
  User, 
  Target, 
  BookOpen, 
  Code2, 
  MessageSquare,
  ChevronRight,
  Sun,
  Moon,
  Monitor,
  Settings,
  Calendar
} from 'lucide-react';
import styles from './ContextPanel.module.css';

export default function ContextPanel() {
  const { 
    context, 
    sidebarOpen, 
    setSidebarOpen, 
    messages,
    user,
    ui,
    setSettingsOpen,
  } = useContextStore();

  if (!sidebarOpen) return null;

  const themeIcons = {
    light: Sun,
    dark: Moon,
    system: Monitor,
  };

  const ThemeIcon = themeIcons[ui.theme];

  return (
    <div className={styles.overlay} onClick={() => setSidebarOpen(false)}>
      <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>Context</h2>
          <button 
            className={styles.closeButton}
            onClick={() => setSidebarOpen(false)}
            aria-label="Close panel"
          >
            <X size={20} />
          </button>
        </div>

        <div className={styles.content}>
          {/* User Profile */}
          <section className={styles.section}>
            <div className={styles.userProfile}>
              <div className={styles.avatar}>
                <User size={24} />
              </div>
              <div className={styles.userInfo}>
                <div className={styles.userName}>{user.name}</div>
                <div className={styles.userEmail}>{user.email || 'No email set'}</div>
              </div>
            </div>
          </section>

          {/* Theme */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <ThemeIcon size={18} />
              <h3>Theme</h3>
            </div>
            <div className={`${styles.themeBadge} ${styles[ui.theme]}`}>
              {ui.theme.charAt(0).toUpperCase() + ui.theme.slice(1)}
            </div>
          </section>

          {/* Student Level */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <Target size={18} />
              <h3>Level</h3>
            </div>
            <div className={`${styles.levelBadge} ${styles[context.level]}`}>
              {context.level.charAt(0).toUpperCase() + context.level.slice(1)}
            </div>
          </section>

          {/* Current Topic */}
          {context.currentTopic && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <Target size={18} />
                <h3>Current Topic</h3>
              </div>
              <p className={styles.value}>{context.currentTopic}</p>
            </section>
          )}

          {/* Preferred Technologies */}
          {context.preferredTechnologies.length > 0 && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <Code2 size={18} />
                <h3>Technologies</h3>
              </div>
              <div className={styles.tags}>
                {context.preferredTechnologies.map((tech) => (
                  <span key={tech} className={styles.tag}>
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Topics Studied */}
          {context.topicsStudied.length > 0 && (
            <section className={styles.section}>
              <div className={styles.sectionHeader}>
                <BookOpen size={18} />
                <h3>Topics Studied</h3>
              </div>
              <ul className={styles.list}>
                {context.topicsStudied.slice(0, 5).map((topic) => (
                  <li key={topic} className={styles.listItem}>
                    <ChevronRight size={14} />
                    {topic}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Stats */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <MessageSquare size={18} />
              <h3>Stats</h3>
            </div>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span className={styles.statValue}>{messages.length}</span>
                <span className={styles.statLabel}>Messages</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>{context.topicsStudied.length}</span>
                <span className={styles.statLabel}>Topics</span>
              </div>
            </div>
          </section>

          {/* Quick Actions */}
          <section className={styles.section}>
            <button 
              className={styles.settingsButton}
              onClick={() => {
                setSidebarOpen(false);
                setSettingsOpen(true);
              }}
            >
              <Settings size={16} />
              <span>Open Settings</span>
            </button>
          </section>

          {/* Member Since */}
          <section className={styles.section}>
            <div className={styles.memberInfo}>
              <Calendar size={14} />
              <span>Member since {new Date(user.joinedDate).toLocaleDateString()}</span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}