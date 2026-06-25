// useChat hook using LangChain
import { useCallback, useRef } from 'react';
import { useContextStore, Message, adaptForLevel, StudentLevel } from '@/lib/context-store';

// Extract tool from message (LangChain compatible)
function extractToolFromMessage(content: string): {
  tool: string | null;
  params: Record<string, string>;
} {
  const toolPatterns: Record<string, RegExp> = {
    quiz: /^\/quiz\s*(.*)$/i,
    code: /^\/code\s+(.*)$/i,
    github: /^\/review\s+(.*)$/i,
    roadmap: /^\/roadmap\s+(.*)$/i,
    youtube: /^\/video\s+(.*)$/i,
    docs: /^\/docs\s+(.*)$/i,
    help: /^\/help$/i,
  };

  for (const [tool, pattern] of Object.entries(toolPatterns)) {
    const match = content.match(pattern);
    if (match) {
      return { tool, params: { query: match[1] || '' } };
    }
  }

  return { tool: null, params: {} };
}

// Generate tool response (LangChain-style)
function generateToolResponse(tool: string, params: Record<string, string>, level: string): string {
  const levelAdjustment = adaptForLevel(level as StudentLevel);
  
  switch (tool) {
    case 'quiz':
      return generateQuizResponse(params.query || 'programming', level);
    case 'code':
      return generateCodeResponse(params.query || '', level);
    case 'github':
      return `📋 **GitHub Review Tool**

To review a GitHub repository, please provide the repository URL:

\`/review owner/repository-name\`

Example: \`/review facebook/react\`

I'll analyze and provide:
- ✅ Code quality assessment
- 🔒 Security concerns
- 📚 Learning opportunities for your level
- 💡 Improvement suggestions`;
    case 'roadmap':
      return generateRoadmapResponse(params.query || 'programming', level);
    case 'youtube':
      return `🎬 **YouTube Search Tool**

To find educational videos on a topic:

\`/video [topic]\`

Example: \`/video react hooks tutorial\`

I'll search for the most relevant and high-quality programming videos!`;
    case 'docs':
      return `📚 **Documentation Search**

To search for documentation on a technology:

\`/docs [technology]\`

Example: \`/docs react hooks\`

I'll provide official documentation and resources!`;
    case 'help':
      return `🆘 **Available Commands**

| Command | Description |
|---------|-------------|
| \`/quiz [topic]\` | Generate a programming quiz |
| \`/code [request]\` | Generate code examples |
| \`/review [repo]\` | Review a GitHub repository |
| \`/roadmap [topic]\` | Create a learning path |
| \`/video [topic]\` | Find educational videos |
| \`/docs [tech]\` | Search documentation |
| \`/help\` | Show this help message |

You can also chat naturally and I'll help with any programming question!`;
    default:
      return 'Unknown command. Type /help for available commands.';
  }
}

function generateQuizResponse(topic: string, level: string): string {
  const levelAdjustment = adaptForLevel(level as StudentLevel);
  
  const quizzes: Record<string, string[]> = {
    javascript: [
      `**JavaScript Quiz - ${level.charAt(0).toUpperCase() + level.slice(1)} Level**

**Question 1:** What is the difference between \`let\` and \`const\`?

A) \`let\` can be reassigned, \`const\` cannot
B) They are exactly the same
C) \`const\` can be reassigned, \`let\` cannot
D) \`let\` is for numbers only

**Answer:** A) \`let\` can be reassigned to a new value, while \`const\` creates a read-only reference.

**Explanation:** Think of \`const\` as setting something in stone - it can't be changed. But \`let\` is like a whiteboard - you can erase and write something new.`,
      `**Question 2:** What does \`typeof null\` return in JavaScript?

A) "null"
B) "undefined"
C) "object"
D) "boolean"

**Answer:** C) "object" - This is a known JavaScript quirk that was never fixed for backward compatibility.`,
    ],
    python: [
      `**Python Quiz - ${level.charAt(0).toUpperCase() + level.slice(1)} Level**

**Question 1:** What is the output of \`[1, 2, 3] + [4, 5, 6]\`?

A) [1, 2, 3, 4, 5, 6]
B) [[1, 2, 3], [4, 5, 6]]
C) Error
D) None

**Answer:** A) Lists can be concatenated using \`+\`, resulting in a new combined list.

**Explanation:** It's like combining two stacks of papers - they just stack together!`,
    ],
    default: [
      `**Programming Fundamentals Quiz - ${level.charAt(0).toUpperCase() + level.slice(1)} Level**

**Question 1:** What is a variable?

A) A fixed value that never changes
B) A container for storing data
C) A type of function
D) A programming language

**Answer:** B) Variables are named containers that hold data that can be changed.

${levelAdjustment.includeAnalogies ? '**Explanation:** Think of a variable like a labeled box - you can put different things in it, but the label stays the same.' : ''}`,
    ],
  };

  const topicKey = Object.keys(quizzes).find((k) =>
    topic.toLowerCase().includes(k)
  ) || 'default';

  const selectedQuizzes = quizzes[topicKey];

  return `## 📝 Quiz: ${topic}

${levelAdjustment.explanationStyle}

---

${selectedQuizzes.join('\n\n---\n\n')}

---

💡 **Tip:** Type \`/quiz [topic]\` to generate more quizzes!`;
}

function generateCodeResponse(request: string, level: string): string {
  const levelAdjustment = adaptForLevel(level as StudentLevel);
  
  if (request.toLowerCase().includes('hello') || request === '') {
    return `## Hello World Examples

Here are Hello World programs in different languages:

**Python:**
\`\`\`python
# A simple Hello World program
# This is a comment - Python ignores this
print("Hello, World!")  # This prints text to the screen
\`\`\`

**JavaScript:**
\`\`\`javascript
// A simple Hello World program
// This logs text to the console
console.log("Hello, World!");
\`\`\`

**Java:**
\`\`\`java
public class HelloWorld {
    public static void main(String[] args) {
        // This prints text to the screen
        System.out.println("Hello, World!");
    }
}
\`\`\`

${levelAdjustment.includeAnalogies ? '💡 **Explanation:** "Hello, World!" is the programming equivalent of saying your first words. It confirms everything is set up correctly!' : ''}`;
  }

  if (request.toLowerCase().includes('function')) {
    return `## Function Examples

**JavaScript Function:**
\`\`\`javascript
// A function that adds two numbers
function add(a, b) {
    return a + b;  // Returns the sum
}

// Using the function
const result = add(5, 3);
console.log(result); // Output: 8

// Arrow function version (modern JS)
const multiply = (a, b) => a * b;
\`\`\`

**Python Function:**
\`\`\`python
def add(a, b):
    """Add two numbers and return the result."""
    return a + b

result = add(5, 3)
print(result)  # Output: 8
\`\`\`

${levelAdjustment.includeAnalogies ? '💡 **Explanation:** Functions are like recipes - they take ingredients (parameters), follow steps (code), and produce a dish (return value).' : ''}`;
  }

  return `## Code Example

Based on your request: "${request}"

\`\`\`javascript
// Example code
function example() {
    console.log("Modify this example based on your needs!");
}

example();
\`\`\`

💡 **Tip:** Be more specific! Try:
- "/code hello world in python"
- "/code a function that sorts an array"
- "/code a class for a bank account"`;
}

function generateRoadmapResponse(topic: string, level: string): string {
  return `## 🗺️ Learning Roadmap: ${topic}

Here's a personalized learning path for you:

### 📍 Milestone 1: Foundations (1-2 weeks)
- Basic syntax and data types
- Variables and operators
- Control flow (if/else, loops)

**Resources:**
- [MDN Web Docs](https://developer.mozilla.org/)
- [freeCodeCamp](https://www.freecodecamp.org/)

### 📍 Milestone 2: Core Concepts (2-3 weeks)
- Functions and scope
- Arrays and objects
- Error handling

**Resources:**
- Practice exercises daily
- Build small projects

### 📍 Milestone 3: Intermediate Skills (3-4 weeks)
- Asynchronous programming
- Data structures
- Basic algorithms

**Resources:**
- [LeetCode](https://leetcode.com/) for practice
- YouTube tutorials

### 📍 Milestone 4: Advanced Topics (4+ weeks)
- Design patterns
- Testing and debugging
- Real-world project development

**Resources:**
- Build your own project
- Contribute to open source

---
💡 **Tip:** Everyone learns at their own pace. Adjust the timeline based on your comfort!`;
}

// useChat hook
export function useChat() {
  const {
    messages,
    context,
    addMessage,
    setIsLoading,
    incrementMessageCount,
    setActiveTool,
    setCurrentTopic,
    addTopicsStudied,
  } = useContextStore();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim()) return;

      // Add user message
      addMessage({ role: 'user', content });
      incrementMessageCount();

      // Check for tool commands
      const { tool, params } = extractToolFromMessage(content);
      
      if (tool) {
        setActiveTool(tool);
        
        // Generate tool response (LangChain-style)
        const response = generateToolResponse(tool, params, context.level);
        addMessage({ role: 'assistant', content: response });
        setActiveTool(null);
        return;
      }

      setIsLoading(true);

      // Prepare messages for API
      const apiMessages = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      try {
        const response = await fetch('/api/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messages: [...apiMessages, { role: 'user', content }],
            context: {
              level: context.level,
              currentTopic: context.currentTopic,
              topicsStudied: context.topicsStudied,
              preferredTechnologies: context.preferredTechnologies,
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Add assistant message placeholder
        const assistantMessageId = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
        const assistantMessage: Message = {
          id: assistantMessageId,
          role: 'assistant',
          content: '',
          timestamp: new Date(),
        };
        
        // Add message to store
        useContextStore.setState((state) => ({
          messages: [...state.messages, assistantMessage],
        }));

        // Process streaming response
        const reader = response.body?.getReader();
        const decoder = new TextDecoder();
        let assistantMessageContent = '';

        if (reader) {
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;

            const chunk = decoder.decode(value);
            assistantMessageContent += chunk;

            // Update message in real-time
            useContextStore.setState((state) => ({
              messages: state.messages.map((m) =>
                m.id === assistantMessageId
                  ? { ...m, content: assistantMessageContent }
                  : m
              ),
            }));
          }
        }

        // Extract topics from response
        const topicMatch = assistantMessageContent.match(/\*\*Topic:\*\*\s*(.+)/i);
        if (topicMatch) {
          setCurrentTopic(topicMatch[1]);
        }

        incrementMessageCount();
      } catch (error) {
        console.error('Chat error:', error);
        
        // Show a helpful error message
        const errorMessage = error instanceof Error 
          ? error.message 
          : 'An unexpected error occurred';
        
        addMessage({
          role: 'assistant',
          content: `⚠️ **Error:** ${errorMessage}\n\nPlease check:\n1. Is your OpenAI API key set correctly?\n2. Are you connected to the internet?\n3. Try refreshing the page and try again.\n\nIf the problem persists, type \`/help\` to see available commands.`,
        });
      } finally {
        setIsLoading(false);
      }
    },
    [messages, context, addMessage, setIsLoading, incrementMessageCount, setActiveTool, setCurrentTopic, addTopicsStudied]
  );

  return { sendMessage, messages };
}

// Conversation summary hook
export function useConversationSummary() {
  const { messages, messageCount, setConversationSummary, context } = useContextStore();

  const shouldSummarize = messageCount >= 15 && messages.length > 0;

  const generateSummary = useCallback(async () => {
    if (!shouldSummarize) return;

    const summary = {
      topics: new Set<string>(),
      toolsUsed: new Set<string>(),
      questionCount: 0,
      currentLevel: context.level,
    };

    messages.forEach((msg) => {
      if (msg.toolCalls) {
        msg.toolCalls.forEach((tc) => summary.toolsUsed.add(tc.tool));
      }
      if (msg.role === 'user') {
        summary.questionCount++;
      }
      // Extract topics from content
      const topicMatches = msg.content.match(/\*\*([^*]+)\*\*/g);
      if (topicMatches) {
        topicMatches.forEach(match => {
          const topic = match.replace(/\*\*/g, '');
          if (topic.length > 2 && topic.length < 50) {
            summary.topics.add(topic);
          }
        });
      }
    });

    const summaryText = `Topics: ${Array.from(summary.topics).join(', ') || 'Various'}. Tools: ${Array.from(summary.toolsUsed).join(', ') || 'None'}. Questions: ${summary.questionCount}.`;

    setConversationSummary(summaryText);
  }, [shouldSummarize, messages, context.level, setConversationSummary]);

  return { shouldSummarize, generateSummary };
}