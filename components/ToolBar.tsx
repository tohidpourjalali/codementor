'use client';

import { useContextStore, StudentLevel } from '@/lib/context-store';
import { BookOpen, Code, FolderOpen, Map, PlayCircle, FileText } from 'lucide-react';
import styles from './ToolBar.module.css';

interface Tool {
  id: string;
  name: string;
  icon: typeof BookOpen;
  description: string;
  command: string;
}

// Map level to CSS class name (CSS modules don't support dynamic keys directly)
const levelClassMap: Record<StudentLevel, string> = {
  beginner: 'beginner',
  intermediate: 'intermediate',
  advanced: 'advanced',
};

const tools: Tool[] = [
  {
    id: 'quiz',
    name: 'Quiz',
    icon: BookOpen,
    description: 'Generate programming quizzes',
    command: '/quiz',
  },
  {
    id: 'code',
    name: 'Code',
    icon: Code,
    description: 'Generate code examples',
    command: '/code',
  },
  {
    id: 'github',
    name: 'GitHub',
    icon: FolderOpen,
    description: 'Review repositories',
    command: '/review',
  },
  {
    id: 'roadmap',
    name: 'Roadmap',
    icon: Map,
    description: 'Create learning paths',
    command: '/roadmap',
  },
  {
    id: 'youtube',
    name: 'Videos',
    icon: PlayCircle,
    description: 'Find tutorials',
    command: '/video',
  },
  {
    id: 'docs',
    name: 'Docs',
    icon: FileText,
    description: 'Search documentation',
    command: '/docs',
  },
];

export default function ToolBar() {
  const { activeTool, setActiveTool, context } = useContextStore();

  const handleToolClick = (tool: Tool) => {
    setActiveTool(activeTool === tool.id ? null : tool.id);
    
    // Insert command into input (append to existing content)
    const input = document.querySelector('textarea') as HTMLTextAreaElement;
    if (input) {
      // If input is empty or cursor is at start, just set the command
      // Otherwise append the command
      if (!input.value.trim()) {
        input.value = `${tool.command} `;
      } else {
        input.value = input.value.trim() + ` ${tool.command} `;
      }
      input.focus();
    }
  };

  return (
    <div className={styles.toolBar}>
      <div className={styles.toolList}>
        {tools.map((tool) => {
          const Icon = tool.icon;
          const isActive = activeTool === tool.id;
          
          return (
            <button
              key={tool.id}
              className={`${styles.toolButton} ${isActive ? styles.active : ''}`}
              onClick={() => handleToolClick(tool)}
              title={tool.description}
              aria-pressed={isActive}
            >
              <Icon size={18} className={styles.toolIcon} />
              <span className={styles.toolName}>{tool.name}</span>
            </button>
          );
        })}
      </div>
      
      <div className={styles.levelIndicator}>
        <span className={styles.levelLabel}>Level:</span>
        <span className={`${styles.levelBadge} ${styles[levelClassMap[context.level]]}`}>
          {context.level}
        </span>
      </div>
    </div>
  );
}