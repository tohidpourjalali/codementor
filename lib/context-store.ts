// Context Store using LangChain-compatible structures
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { SystemMessage, HumanMessage, AIMessage, BaseMessage } from '@langchain/core/messages';

// Student level type
export type StudentLevel = 'beginner' | 'intermediate' | 'advanced';

// Theme type
export type Theme = 'light' | 'dark' | 'system';

// Message interface
export interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  toolCalls?: ToolCall[];
}

// Tool call interface
export interface ToolCall {
  id: string;
  tool: 'quiz' | 'code' | 'github' | 'roadmap' | 'youtube' | 'docs';
  params: Record<string, unknown>;
  result?: unknown;
}

// Quiz question interface
export interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'code-completion' | 'true-false' | 'debug';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

// Resource interface
export interface Resource {
  title: string;
  url: string;
  type: 'video' | 'documentation' | 'exercise';
}

// Roadmap milestone interface
export interface RoadmapMilestone {
  id: string;
  title: string;
  duration: string;
  description: string;
  prerequisites: string[];
  topics: string[];
  resources: Resource[];
}

// User profile interface
export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  joinedDate: string;
}

// Student context interface (LangChain compatible)
export interface StudentContext {
  level: StudentLevel;
  preferredTechnologies: string[];
  currentTopic: string;
  topicsStudied: string[];
  learningGoals: string[];
  preferences: {
    codeExamples: boolean;
    videos: boolean;
    exercises: boolean;
  };
  conversationSummary: string;
}

// UI preferences interface
export interface UIPreferences {
  theme: Theme;
  fontSize: 'small' | 'medium' | 'large';
  codeFontSize: 'small' | 'medium' | 'large';
  compactMode: boolean;
  showTimestamps: boolean;
  enableAnimations: boolean;
}

// Full app state interface
export interface AppState {
  // User
  user: UserProfile;
  
  // Context
  context: StudentContext;
  
  // UI Preferences
  ui: UIPreferences;
  
  // Messages
  messages: Message[];
  messageCount: number;
  
  // UI State
  activeTool: string | null;
  isLoading: boolean;
  sidebarOpen: boolean;
  settingsOpen: boolean;
}

// LangChain message converter
export function toLangChainMessages(messages: Message[]): BaseMessage[] {
  return messages.map((msg) => {
    if (msg.role === 'system') {
      return new SystemMessage(msg.content);
    } else if (msg.role === 'user') {
      return new HumanMessage(msg.content);
    } else {
      return new AIMessage(msg.content);
    }
  });
}

// Context store interface
interface ContextStore extends AppState {
  // Actions - User
  setUserName: (name: string) => void;
  setUserEmail: (email: string) => void;
  setUserAvatar: (avatar: string) => void;
  
  // Actions - Context
  setLevel: (level: StudentLevel) => void;
  setCurrentTopic: (topic: string) => void;
  addTopicsStudied: (topics: string[]) => void;
  setPreferredTechnologies: (techs: string[]) => void;
  setLearningGoals: (goals: string[]) => void;
  updatePreferences: (prefs: Partial<StudentContext['preferences']>) => void;
  setConversationSummary: (summary: string) => void;
  
  // Actions - UI
  setTheme: (theme: Theme) => void;
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  setCodeFontSize: (size: 'small' | 'medium' | 'large') => void;
  setCompactMode: (compact: boolean) => void;
  setShowTimestamps: (show: boolean) => void;
  setEnableAnimations: (enable: boolean) => void;
  
  // Actions - Messages
  addMessage: (message: Omit<Message, 'id' | 'timestamp'>) => void;
  setMessages: (messages: Message[]) => void;
  clearMessages: () => void;
  
  // Actions - UI State
  setActiveTool: (tool: string | null) => void;
  setIsLoading: (loading: boolean) => void;
  setSidebarOpen: (open: boolean) => void;
  setSettingsOpen: (open: boolean) => void;
  
  // Actions - Count
  incrementMessageCount: () => void;
  resetMessageCount: () => void;
  
  // LangChain helpers
  getLangChainMessages: () => BaseMessage[];
}

// Default user profile
const defaultUser: UserProfile = {
  name: 'Learner',
  email: '',
  avatar: '',
  joinedDate: new Date().toISOString(),
};

// Default context
const defaultContext: StudentContext = {
  level: 'beginner',
  preferredTechnologies: [],
  currentTopic: '',
  topicsStudied: [],
  learningGoals: [],
  preferences: {
    codeExamples: true,
    videos: true,
    exercises: true,
  },
  conversationSummary: '',
};

// Default UI preferences
const defaultUI: UIPreferences = {
  theme: 'dark',
  fontSize: 'medium',
  codeFontSize: 'medium',
  compactMode: false,
  showTimestamps: true,
  enableAnimations: true,
};

// Create the store
export const useContextStore = create<ContextStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: defaultUser,
      context: defaultContext,
      ui: defaultUI,
      messages: [],
      messageCount: 0,
      activeTool: null,
      isLoading: false,
      sidebarOpen: false,
      settingsOpen: false,

      // User actions
      setUserName: (name) => set((state) => ({
        user: { ...state.user, name }
      })),

      setUserEmail: (email) => set((state) => ({
        user: { ...state.user, email }
      })),

      setUserAvatar: (avatar) => set((state) => ({
        user: { ...state.user, avatar }
      })),

      // Context actions
      setLevel: (level) => set((state) => ({
        context: { ...state.context, level }
      })),

      setCurrentTopic: (topic) => set((state) => ({
        context: { ...state.context, currentTopic: topic }
      })),

      addTopicsStudied: (topics) => set((state) => ({
        context: {
          ...state.context,
          topicsStudied: [...new Set([...state.context.topicsStudied, ...topics])]
        }
      })),

      setPreferredTechnologies: (techs) => set((state) => ({
        context: { ...state.context, preferredTechnologies: techs }
      })),

      setLearningGoals: (goals) => set((state) => ({
        context: { ...state.context, learningGoals: goals }
      })),

      updatePreferences: (prefs) => set((state) => ({
        context: {
          ...state.context,
          preferences: { ...state.context.preferences, ...prefs }
        }
      })),

      setConversationSummary: (summary) => set((state) => ({
        context: { ...state.context, conversationSummary: summary }
      })),

      // UI actions
      setTheme: (theme) => set((state) => ({
        ui: { ...state.ui, theme }
      })),

      setFontSize: (fontSize) => set((state) => ({
        ui: { ...state.ui, fontSize }
      })),

      setCodeFontSize: (codeFontSize) => set((state) => ({
        ui: { ...state.ui, codeFontSize }
      })),

      setCompactMode: (compactMode) => set((state) => ({
        ui: { ...state.ui, compactMode }
      })),

      setShowTimestamps: (showTimestamps) => set((state) => ({
        ui: { ...state.ui, showTimestamps }
      })),

      setEnableAnimations: (enableAnimations) => set((state) => ({
        ui: { ...state.ui, enableAnimations }
      })),

      // Message actions
      addMessage: (message) => {
        const newMessage: Message = {
          ...message,
          id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
          timestamp: new Date(),
        };
        set((state) => ({
          messages: [...state.messages, newMessage]
        }));
      },

      setMessages: (messages) => set({ messages }),

      clearMessages: () => set({ messages: [], messageCount: 0 }),

      // UI State actions
      setActiveTool: (tool) => set({ activeTool: tool }),
      setIsLoading: (loading) => set({ isLoading: loading }),
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      setSettingsOpen: (open) => set({ settingsOpen: open }),

      // Count actions
      incrementMessageCount: () => set((state) => ({
        messageCount: state.messageCount + 1
      })),

      resetMessageCount: () => set({ messageCount: 0 }),

      // LangChain helpers
      getLangChainMessages: () => toLangChainMessages(get().messages),
    }),
    {
      name: 'codementor-context',
      partialize: (state) => ({ 
        user: state.user,
        context: state.context,
        ui: state.ui,
      }),
    }
  )
);

// Middleware: Generate conversation summary using LangChain concepts
export async function generateConversationSummary(messages: Message[]): Promise<string> {
  if (messages.length < 8) return '';
  
  const recentMessages = messages.slice(-15);
  const topics = new Set<string>();
  const toolsUsed = new Set<string>();
  
  recentMessages.forEach(msg => {
    if (msg.toolCalls) {
      msg.toolCalls.forEach(tc => toolsUsed.add(tc.tool));
    }
    // Extract potential topics from content
    const topicMatches = msg.content.match(/\*\*([^*]+)\*\*/g);
    if (topicMatches) {
      topicMatches.forEach(match => {
        const topic = match.replace(/\*\*/g, '');
        if (topic.length > 2 && topic.length < 50) {
          topics.add(topic);
        }
      });
    }
  });

  const summary = {
    topicsDiscussed: Array.from(topics).slice(0, 5),
    toolsUsed: Array.from(toolsUsed),
    totalMessages: messages.length,
    lastActivity: recentMessages[recentMessages.length - 1]?.timestamp,
  };

  return JSON.stringify(summary);
}

// Level adapter for AI responses (LangChain style)
export function adaptForLevel(level: StudentLevel): {
  explanationStyle: string;
  codeComplexity: string;
  includeAnalogies: boolean;
  systemPrompt: string;
} {
  switch (level) {
    case 'beginner':
      return {
        explanationStyle: 'Detailed, step-by-step with real-world analogies',
        codeComplexity: 'Simple, well-commented, single-purpose',
        includeAnalogies: true,
        systemPrompt: 'You are teaching a beginner. Use simple language, provide analogies, and explain every concept thoroughly.',
      };
    case 'intermediate':
      return {
        explanationStyle: 'Moderate detail, practical applications',
        codeComplexity: 'Moderate complexity, some abstraction',
        includeAnalogies: false,
        systemPrompt: 'You are teaching an intermediate student. Focus on practical applications and assume basic knowledge.',
      };
    case 'advanced':
      return {
        explanationStyle: 'Concise, technical, assumes foundation knowledge',
        codeComplexity: 'Complex patterns, optimizations, edge cases',
        includeAnalogies: false,
        systemPrompt: 'You are teaching an advanced student. Be concise and technical, focus on complex patterns.',
      };
  }
}