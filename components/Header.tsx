'use client';

import { useState, useRef, useEffect } from 'react';
import { useContextStore, StudentLevel, Theme } from '@/lib/context-store';
import { Settings, ChevronDown, User, BookOpen, Zap, Sun, Moon, Monitor, MessageSquare } from 'lucide-react';
import styles from './Header.module.css';

const levelDescriptions: Record<StudentLevel, string> = {
  beginner: 'Just starting out - I\'ll explain everything in detail',
  intermediate: 'Some experience - I\'ll focus on practical examples',
  advanced: 'Experienced - I\'ll dive deep into complex topics',
};

const levelIcons: Record<StudentLevel, typeof User> = {
  beginner: BookOpen,
  intermediate: Zap,
  advanced: MessageSquare,
};

const themeOptions: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
];

export default function Header() {
  const { 
    context, 
    setLevel, 
    ui, 
    setTheme, 
    sidebarOpen, 
    setSidebarOpen,
    settingsOpen,
    setSettingsOpen,
    user,
    setUserName,
  } = useContextStore();
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [nameEditing, setNameEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user.name);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLevelChange = (level: StudentLevel) => {
    setLevel(level);
    setDropdownOpen(false);
  };

  const handleThemeChange = (theme: Theme) => {
    setTheme(theme);
  };

  const handleNameSubmit = () => {
    if (nameInput.trim()) {
      setUserName(nameInput.trim());
    } else {
      setNameInput(user.name);
    }
    setNameEditing(false);
  };

  const LevelIcon = levelIcons[context.level];

  return (
    <header className={styles.header}>
      {/* Minimal Logo - just icon */}
      <div className={styles.miniLogo}>
        <MessageSquare size={20} className={styles.miniLogoIcon} />
      </div>

      {/* User Name Display/Edit */}
      <div className={styles.userSection}>
        {nameEditing ? (
          <input
            type="text"
            className={styles.nameInput}
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            onBlur={handleNameSubmit}
            onKeyDown={(e) => e.key === 'Enter' && handleNameSubmit()}
            autoFocus
            placeholder="Your name"
          />
        ) : (
          <button 
            className={styles.userName} 
            onClick={() => setNameEditing(true)}
            title="Click to edit your name"
          >
            <User size={16} />
            <span>{user.name}</span>
          </button>
        )}
      </div>

      {/* Level Selector */}
      <div className={styles.levelSelector} ref={dropdownRef}>
        <button
          className={styles.levelButton}
          onClick={() => setDropdownOpen(!dropdownOpen)}
          aria-expanded={dropdownOpen}
          aria-haspopup="listbox"
        >
          <LevelIcon size={16} className={styles.levelIcon} />
          <span className={styles.levelText}>
            {context.level.charAt(0).toUpperCase() + context.level.slice(1)}
          </span>
          <ChevronDown
            size={14}
            className={`${styles.chevron} ${dropdownOpen ? styles.chevronOpen : ''}`}
          />
        </button>

        {dropdownOpen && (
          <div className={styles.dropdown} role="listbox">
            {(['beginner', 'intermediate', 'advanced'] as StudentLevel[]).map((level) => {
              const Icon = levelIcons[level];
              return (
                <button
                  key={level}
                  className={`${styles.dropdownItem} ${context.level === level ? styles.active : ''}`}
                  onClick={() => handleLevelChange(level)}
                  role="option"
                  aria-selected={context.level === level}
                >
                  <Icon size={16} />
                  <div className={styles.dropdownItemContent}>
                    <span className={styles.dropdownItemTitle}>
                      {level.charAt(0).toUpperCase() + level.slice(1)}
                    </span>
                    <span className={styles.dropdownItemDesc}>
                      {levelDescriptions[level]}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Theme Toggle */}
      <div className={styles.themeToggle}>
        {themeOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              key={option.value}
              className={`${styles.themeButton} ${ui.theme === option.value ? styles.active : ''}`}
              onClick={() => handleThemeChange(option.value)}
              title={`${option.label} mode`}
              aria-pressed={ui.theme === option.value}
            >
              <Icon size={16} />
            </button>
          );
        })}
      </div>

      {/* Settings Button */}
      <button
        className={`${styles.settingsButton} ${settingsOpen ? styles.active : ''}`}
        onClick={() => setSettingsOpen(!settingsOpen)}
        aria-label="Open settings"
      >
        <Settings size={18} />
      </button>
    </header>
  );
}