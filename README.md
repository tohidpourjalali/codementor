# CodeMentor AI - Intelligent Programming Teaching Assistant

An intelligent programming teaching assistant built with **LangChain** that adapts to students' skill levels and provides personalized learning experiences.

![CodeMentor AI](https://via.placeholder.com/1200x600/0f0f13/f59e0b?text=CodeMentor+AI)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **AI/LangChain**: `@langchain/openai`, `@langchain/core`
- **State Management**: Zustand with localStorage persistence
- **Styling**: CSS Modules + CSS Variables
- **Icons**: Lucide React

## LangChain Architecture

### Core LangChain Components Used

| Component | Usage |
|-----------|-------|
| `ChatOpenAI` | Main language model (GPT-4o) |
| `SystemMessage`, `HumanMessage`, `AIMessage` | Conversation memory structure |
| `PromptTemplate` | Dynamic prompt composition |
| `DynamicTool` | Custom tool creation |
| `StringOutputParser` | Output parsing |

### Files Using LangChain

- **`lib/ai.ts`** - LangChain model initialization and prompt templates
- **`lib/tools.ts`** - LangChain `DynamicTool` implementations
- **`lib/chain.ts`** - LangChain agent chain with conversation memory
- **`app/api/chat/route.ts`** - Chat API with LangChain streaming
- **`app/api/github/route.ts`** - GitHub review with LangChain prompts
- **`app/api/youtube/route.ts`** - YouTube search with LangChain
- **`app/api/context7/route.ts`** - Documentation search with LangChain

## Features

### Core Features (LangChain Tools)

- **📝 Quiz Generator** (`/quiz [topic]`)
  - `DynamicTool` implementation
  - Adaptive questions based on student level

- **💻 Code Generator** (`/code [request]`)
  - `DynamicTool` implementation
  - Multi-language support with explanations

- **📁 GitHub Review** (`/review [repo]`)
  - LangChain prompt template for code review
  - API integration with GitHub

- **🗺️ Learning Roadmap** (`/roadmap [topic]`)
  - `DynamicTool` with milestone generation
  - Resource linking

### Middlewares (LangChain Memory)

- **Conversation Memory**: `ConversationMemory` class using LangChain messages
- **Student Level Context**: Dynamic system prompts per level
- **Context Persistence**: Zustand with LangChain message conversion

## Getting Started

### Prerequisites

- Node.js 18+
- OpenAI API key

### Installation

```bash
# Navigate to project
cd codementor

# Install dependencies (includes LangChain)
npm install

# Create environment file
cp .env.example .env.local

# Add your OpenAI API key to .env.local
echo "OPENAI_API_KEY=your_api_key_here" > .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## LangChain Code Examples

### Creating a Tool

```typescript
// lib/tools.ts
import { DynamicTool } from "@langchain/core/tools";
import { z } from "zod";

export const quizTool = new DynamicTool({
  name: "quiz_generator",
  description: "Generate a programming quiz on any topic...",
  func: async (input: string) => {
    // Generate quiz logic
    return quizContent;
  },
});
```

### Using Prompt Templates

```typescript
// lib/ai.ts
import { PromptTemplate } from "@langchain/core/prompts";
import { ChatOpenAI } from "@langchain/openai";

const prompt = PromptTemplate.fromTemplate(`
CONTEXT: {context}
USER: {input}
`);

const chain = prompt.pipe(new ChatOpenAI({ model: "gpt-4o" }));
const response = await chain.invoke({ context, input });
```

### Conversation Memory

```typescript
// lib/chain.ts
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";

const messages = [
  new SystemMessage(systemPrompt),
  new HumanMessage(userInput),
  // ... history
];

const response = await model.invoke(messages);
```

## Available Commands

| Command | Description |
|---------|-------------|
| `/quiz [topic]` | Generate a quiz |
| `/code [request]` | Generate code examples |
| `/review [repo]` | Review a GitHub repository |
| `/roadmap [topic]` | Create a learning path |
| `/video [topic]` | Find educational videos |
| `/docs [tech]` | Search documentation |
| `/help` | Show all commands |

## Project Structure

```
codementor/
├── app/
│   ├── api/
│   │   ├── chat/route.ts         # LangChain chat with streaming
│   │   ├── github/route.ts       # LangChain code review
│   │   ├── youtube/route.ts      # LangChain video search
│   │   └── context7/route.ts     # LangChain docs search
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/                   # React UI components
├── hooks/
│   └── useChat.ts                # Chat with LangChain integration
├── lib/
│   ├── ai.ts                     # LangChain model & prompts
│   ├── tools.ts                  # LangChain DynamicTools
│   ├── chain.ts                  # LangChain agent & memory
│   └── context-store.ts          # Zustand + LangChain messages
├── SPEC.md
└── README.md
```

## Environment Variables

```env
OPENAI_API_KEY=your_openai_api_key_here
```

---

Built with ❤️ using **LangChain**, Next.js, and Vercel AI SDK