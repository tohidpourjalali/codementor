# CodeMentor AI - Intelligent Programming Teaching Assistant

## 1. Concept & Vision

CodeMentor AI is an intelligent programming teaching assistant that adapts to students' skill levels and provides personalized learning experiences. The interface feels like having a knowledgeable mentor who explains concepts clearly, generates relevant code examples, reviews projects, and creates structured learning paths—all within a sleek, focused conversation interface. The experience should feel premium, educational, and empowering.

## 2. Design Language

### Aesthetic Direction
**"Dark Academia meets Modern Tech"** — Deep, sophisticated dark theme with warm amber accents that evoke the feeling of late-night coding sessions with a knowledgeable mentor. Clean typography with generous spacing creates a calm, focused learning environment.

### Color Palette
```css
--bg-primary: #0f0f13;        /* Deep space background */
--bg-secondary: #1a1a24;       /* Card surfaces */
--bg-tertiary: #252533;        /* Input fields, hover states */
--border: #2d2d3a;             /* Subtle borders */
--text-primary: #f4f4f5;       /* Main text */
--text-secondary: #a1a1aa;     /* Muted text */
--text-tertiary: #71717a;      /* Placeholder, timestamps */
--accent-primary: #f59e0b;     /* Amber - primary actions */
--accent-secondary: #fbbf24;   /* Lighter amber - hover */
--accent-glow: rgba(245, 158, 11, 0.15); /* Glow effects */
--success: #22c55e;            /* Code success, correct answers */
--error: #ef4444;              /* Errors, wrong answers */
--info: #3b82f6;               /* Info, links */
--gradient-start: #f59e0b;
--gradient-end: #d97706;
```

### Typography
- **Headings**: `"Space Grotesk", system-ui, sans-serif` — Geometric, modern
- **Body**: `"Inter", system-ui, sans-serif` — Excellent readability
- **Code**: `"JetBrains Mono", "Fira Code", monospace` — Ligatures, clear syntax

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px
- Border radius: 8px (cards), 12px (buttons), 16px (modals)
- Max content width: 800px (chat area)

### Motion Philosophy
- **Message appearance**: Fade up + slide (300ms ease-out), staggered for multiple messages
- **Button interactions**: Scale 0.98 on press, subtle glow on hover
- **Tool panels**: Smooth slide-in from right (250ms)
- **Loading states**: Pulsing amber dots
- **Transitions**: All interactive elements have 150ms transitions

### Visual Assets
- **Icons**: Lucide React — consistent 24px, 1.5px stroke
- **Code highlighting**: Custom theme matching the dark palette
- **Decorative**: Subtle gradient orbs, grid patterns, ambient glows

## 3. Layout & Structure

### Main Layout
```
┌─────────────────────────────────────────────────────────┐
│  Header (Logo, Student Level Selector, Settings)        │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │                                                 │   │
│  │           Chat Interface (Main)                 │   │
│  │           - Messages with bubbles               │   │
│  │           - Code blocks with syntax             │   │
│  │           - Tool results                        │   │
│  │                                                 │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Tool Selection Bar (horizontal pills)          │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌─────────────────────────────────────────────────┐   │
│  │  Message Input (expandable textarea)            │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

### Sidebar (Context Panel)
- Shows current learning context
- Student profile summary
- Current topic & progress
- Tool invocation history

### Responsive Strategy
- Desktop (>1024px): Full layout with optional sidebar
- Tablet (768-1024px): Collapsed sidebar, full chat
- Mobile (<768px): Bottom tool bar, full-width chat

## 4. Features & Interactions

### 4.1 Quiz Generator Tool
**Trigger**: `/quiz [topic]` or clicking Quiz tool

**Flow**:
1. User specifies topic (or AI suggests based on context)
2. AI generates 5 questions tailored to student level
3. Questions displayed as interactive cards
4. User submits answers
5. AI provides feedback with explanations
6. Final score and topic mastery summary

**Question Types**:
- Multiple choice
- Code completion
- True/False with code snippets
- Debug the code

**Interactions**:
- Hover on options shows subtle highlight
- Click selects with amber border
- Submit button only active when all questions answered
- Results animate in with staggered reveal

### 4.2 Code Generator Tool
**Trigger**: `/code [request]` or clicking Code tool

**Flow**:
1. User specifies what code they need
2. AI generates code with explanations
3. Code displayed with syntax highlighting
4. Copy button on hover
5. Optional: Run sandbox preview for HTML/CSS

**Features**:
- Multiple language support (Python, JavaScript, TypeScript, etc.)
- Inline annotations explaining each section
- Complexity indicator (Easy/Medium/Hard)
- Related concepts links

**Interactions**:
- Hover reveals copy button
- Click copy shows "Copied!" toast
- "Explain this" button on any line
- Language tab switching for same example

### 4.3 GitHub Review Tool
**Trigger**: `/review [repo-url]` or clicking GitHub tool

**Flow**:
1. User provides GitHub repository URL
2. AI analyzes repo structure
3. Provides comprehensive review:
   - Code quality assessment
   - Best practices checklist
   - Security concerns
   - Improvement suggestions
   - Learning points for the student

**Display**:
- Summary cards for each category
- Inline code comments with suggestions
- File tree navigation
- Severity indicators (info, warning, critical)

### 4.4 Learning Roadmap Tool
**Trigger**: `/roadmap [topic]` or clicking Roadmap tool

**Flow**:
1. User specifies goal/topic
2. AI creates personalized learning path
3. Roadmap displayed as visual timeline
4. Each milestone is interactive
5. Progress can be tracked over time

**Roadmap Structure**:
- Milestones with estimated time
- Prerequisites marked
- Resources linked (YouTube, docs)
- Practice exercises at each step

### 4.5 YouTube Search Tool (Bonus)
**Trigger**: `/video [topic]` or clicking Video tool

**Flow**:
1. User requests video on topic
2. AI searches YouTube via API
3. Returns top 3-5 relevant videos
4. Displayed with thumbnails, duration, relevance

### 4.6 Context7 Integration (Bonus)
**Usage**: Enhance responses with up-to-date documentation
- Fetch latest docs for specified technologies
- Provide accurate API references
- Include code examples from official docs

## 5. Middlewares

### 5.1 Student Level Middleware
**Levels**: Beginner, Intermediate, Advanced

**Adaptations by Level**:

| Aspect | Beginner | Intermediate | Advanced |
|--------|----------|--------------|----------|
| Explanation depth | Detailed, step-by-step | Moderate | Concise, assumes basics |
| Code complexity | Simple, well-commented | Moderate, some abstraction | Complex, patterns |
| Terminology | Explain all terms | Common terms assumed | Technical jargon OK |
| Examples | Real-world analogies | Practical applications | Edge cases, optimizations |
| Errors | Detailed troubleshooting | Suggest approach | Point to source |

**Level Selector UI**: Dropdown in header with visual indicator

### 5.2 Conversation Summary Middleware
**Trigger**: After 15+ messages or explicit request

**Behavior**:
- Analyzes conversation for key points
- Generates structured summary:
  - Topics discussed
  - Questions asked
  - Tools used
  - Student level adjustments
- Stores in context for future reference
- Displays "Conversation summarized" indicator

### 5.3 Context Management Middleware
**Persisted Data**:
```typescript
interface StudentContext {
  level: 'beginner' | 'intermediate' | 'advanced';
  preferredTechnologies: string[];
  currentTopic: string;
  topicsStudied: string[];
  learningGoals: string[];
  preferences: {
    codeExamples: boolean;
    videos: boolean;
    exercises: boolean;
  };
  conversationHistory: Message[];
  summary: string;
}
```

**Storage**: LocalStorage + server session

## 6. Component Inventory

### Header
- **Default**: Logo left, level selector center, settings right
- **Hover**: Level selector shows dropdown with descriptions
- **Active**: Current level highlighted with amber accent

### Message Bubble
- **User**: Right-aligned, amber background, rounded corners
- **Assistant**: Left-aligned, secondary background, full-width code blocks
- **System**: Centered, muted style, smaller text

### Tool Card
- **Default**: Icon, title, brief description
- **Hover**: Subtle lift (translateY -2px), border glow
- **Active**: Amber border, filled background
- **Loading**: Pulsing animation

### Code Block
- **Default**: Dark background, syntax highlighting, language label
- **Hover**: Copy button appears top-right
- **Copied**: Button shows checkmark for 2s

### Quiz Question Card
- **Default**: Question text, options as pills
- **Selected**: Amber border, filled background
- **Correct**: Green border, checkmark icon
- **Incorrect**: Red border, X icon

### Input Area
- **Default**: Dark background, placeholder text, send button
- **Focus**: Amber border glow, expanded height
- **Typing**: Character count appears
- **Disabled**: Muted, no interactions

### Toast Notifications
- **Success**: Green left border, checkmark icon
- **Error**: Red left border, X icon
- **Info**: Blue left border, info icon
- **Position**: Bottom-right, stacked

### Sidebar Panel
- **Collapsed**: Icon-only strip
- **Expanded**: Full context display
- **Sections**: Profile, Current Topic, Tools Used, Resources

## 7. Technical Approach

### Stack
- **Framework**: Next.js 14 (App Router)
- **UI**: React 18, TypeScript
- **Styling**: CSS Modules + CSS Variables
- **AI**: Vercel AI SDK with OpenAI GPT-4
- **State**: Zustand for client state
- **Icons**: Lucide React
- **Code Highlighting**: Prism.js or Shiki

### Architecture

```
/app
├── layout.tsx           # Root layout with providers
├── page.tsx             # Main chat interface
├── globals.css          # Global styles + variables
├── components
│   ├── Header.tsx
│   ├── ChatInterface.tsx
│   ├── MessageBubble.tsx
│   ├── ToolBar.tsx
│   ├── InputArea.tsx
│   ├── ContextPanel.tsx
│   ├── QuizView.tsx
│   ├── CodeBlock.tsx
│   └── RoadmapView.tsx
├── lib
│   ├── ai.ts            # AI configuration
│   ├── context-store.ts # Zustand store
│   ├── middlewares.ts   # Middleware implementations
│   └── tools.ts         # Tool definitions
├── hooks
│   ├── useChat.ts
│   └── useContext.ts
└── api
    ├── chat/route.ts    # Chat completions endpoint
    ├── github/route.ts  # GitHub review
    ├── youtube/route.ts # YouTube search
    └── context7/route.ts # Context7 integration
```

### API Design

**POST /api/chat**
```typescript
Request: {
  messages: Message[];
  context: StudentContext;
  tool?: string;
}
Response: {
  content: string;
  toolCalls?: ToolCall[];
  contextUpdates?: Partial<StudentContext>;
}
```

**POST /api/github/review**
```typescript
Request: {
  repoUrl: string;
  studentLevel: string;
}
Response: {
  summary: ReviewSummary;
  comments: InlineComment[];
  files: FileAnalysis[];
}
```

**POST /api/youtube/search**
```typescript
Request: {
  query: string;
  maxResults: number;
}
Response: {
  videos: VideoResult[];
}
```

**POST /api/context7/query**
```typescript
Request: {
  tech: string;
  query: string;
}
Response: {
  context: DocumentationContext;
  examples: CodeExample[];
}
```

### Data Models

```typescript
interface Message {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  toolCalls?: ToolCall[];
}

interface ToolCall {
  id: string;
  tool: 'quiz' | 'code' | 'github' | 'roadmap' | 'youtube' | 'context7';
  params: Record<string, any>;
  result?: any;
}

interface QuizQuestion {
  id: string;
  type: 'multiple-choice' | 'code-completion' | 'true-false' | 'debug';
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

interface RoadmapMilestone {
  id: string;
  title: string;
  duration: string;
  prerequisites: string[];
  topics: string[];
  resources: Resource[];
  exercises: Exercise[];
}
```

## 8. Quality Checklist

- [ ] All tool commands work end-to-end
- [ ] Level selector affects all responses appropriately
- [ ] Conversation summary triggers correctly
- [ ] Context persists across sessions
- [ ] Code blocks have proper syntax highlighting
- [ ] Copy functionality works
- [ ] Responsive on all breakpoints
- [ ] Loading states on all async operations
- [ ] Error handling for all edge cases
- [ ] No console errors
- [ ] Accessible (ARIA labels, keyboard nav)