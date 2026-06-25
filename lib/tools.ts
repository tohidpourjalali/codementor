// LangChain Tools for CodeMentor AI
import { DynamicTool } from "@langchain/core/tools";

// Quiz Generator Tool
export const quizTool = new DynamicTool({
  name: "quiz_generator",
  description: "Generate a programming quiz on any topic. Input should be the quiz topic (e.g., 'javascript', 'python', 'react'). Returns multiple choice questions with answers and explanations.",
  func: async (input: string) => {
    const topic = input || "programming";
    return `📝 **Quiz: ${topic}**

Here are some questions to test your knowledge:

**Question 1:** What is the primary purpose of ${topic}?

A) Web development
B) Data analysis
C) System programming
D) All of the above

**Answer:** The answer depends on the specific technology. Research the ${topic} documentation for specific use cases.

**Question 2:** Which of the following is a best practice in ${topic}?

A) Write clean, readable code
B) Add comments to explain complex logic
C) Test your code thoroughly
D) All of the above

**Answer:** D) All of the above! Good practices apply across all programming topics.

**Question 3:** What is a common pitfall to avoid in ${topic}?

A) Not handling errors properly
B) Writing code without planning
C) Ignoring performance considerations
D) All of the above

**Answer:** D) All of the above! Awareness of common pitfalls helps you write better code.

---
💡 **Tip:** Type \`/quiz [topic]\` to generate more quizzes!`;
  },
});

// Code Generator Tool
export const codeGeneratorTool = new DynamicTool({
  name: "code_generator",
  description: "Generate code examples and educational examples. Input should describe what code to generate (e.g., 'hello world in python', 'sorting function in javascript').",
  func: async (input: string) => {
    const request = input || "hello world";
    
    // Check for specific patterns
    if (request.toLowerCase().includes("hello")) {
      return `## Hello World Examples

Here are Hello World programs in different languages:

**Python:**
\`\`\`python
# A simple Hello World program
# This prints text to the console
print("Hello, World!")

# You can also use variables
message = "Hello, World!"
print(message)
\`\`\`

**JavaScript:**
\`\`\`javascript
// A simple Hello World program
// This logs text to the console
console.log("Hello, World!");

// You can also use variables
const message = "Hello, World!";
console.log(message);
\`\`\`

**Java:**
\`\`\`java
public class HelloWorld {
    public static void main(String[] args) {
        // A simple Hello World program
        System.out.println("Hello, World!");
    }
}
\`\`\`

💡 **Tip:** Functions are like recipes - they take inputs, follow steps, and produce outputs!`;
    }
    
    if (request.toLowerCase().includes("function")) {
      return `## Function Examples

**JavaScript Function:**
\`\`\`javascript
// A simple function that adds two numbers
function add(a, b) {
    return a + b;
}

// Using the function
const result = add(5, 3);
console.log(result); // Output: 8

// Arrow function version
const multiply = (a, b) => a * b;
console.log(multiply(4, 5)); // Output: 20
\`\`\`

**Python Function:**
\`\`\`python
def add(a, b):
    """Add two numbers and return the result."""
    return a + b

# Using the function
result = add(5, 3)
print(result)  # Output: 8

# Lambda version
multiply = lambda a, b: a * b
print(multiply(4, 5))  # Output: 20
\`\`\`

💡 **Tip:** Functions help you organize code and reuse it!`;
    }
    
    return `## Code Example

Based on your request: "${request}"

\`\`\`javascript
// Example code
function example() {
    console.log("Modify this example based on your needs!");
}

// Calling the function
example();
\`\`\`

💡 **Tip:** Be more specific! Try:
- "/code hello world in python"
- "/code a function that sorts an array"
- "/code a class for a bank account"`;
  },
});

// GitHub Review Tool
export const githubReviewTool = new DynamicTool({
  name: "github_review",
  description: "Review a GitHub repository and provide feedback. Input should be the GitHub repository URL or owner/repo format (e.g., 'facebook/react').",
  func: async (input: string) => {
    return `📋 **GitHub Review Tool**

To review a GitHub repository, use the format:
\`/review owner/repository-name\`

**Example:**
\`/review facebook/react\`

I can analyze:
- ✅ Code quality and structure
- ✅ Best practices compliance
- ✅ Security concerns
- 🔒 Potential vulnerabilities
- 📚 Learning opportunities for your level

Just provide a repository URL and I'll give you a comprehensive review!`;
  },
});

// Learning Roadmap Tool
export const roadmapTool = new DynamicTool({
  name: "learning_roadmap",
  description: "Create a personalized learning roadmap for any topic. Input should be the learning goal or topic (e.g., 'web development', 'data science').",
  func: async (input: string) => {
    const topic = input || "programming";
    
    return `## 🗺️ Learning Roadmap: ${topic}

Here's a personalized learning path for you:

### 📍 Milestone 1: Foundations (1-2 weeks)
- Basic syntax and data types
- Variables and operators
- Control flow (if/else, loops)
- Basic functions

**Resources:**
- [MDN Web Docs](https://developer.mozilla.org/)
- [freeCodeCamp](https://www.freecodecamp.org/)
- Official documentation

### 📍 Milestone 2: Core Concepts (2-3 weeks)
- Functions and scope
- Arrays and objects
- Error handling
- Basic debugging

**Resources:**
- Practice exercises daily
- Build small projects
- Join coding communities

### 📍 Milestone 3: Intermediate Skills (3-4 weeks)
- Asynchronous programming
- Data structures
- Basic algorithms
- API interactions

**Resources:**
- [LeetCode](https://leetcode.com/) for practice
- YouTube tutorials
- Open source contributions

### 📍 Milestone 4: Advanced Topics (4+ weeks)
- Design patterns
- Testing and debugging
- Performance optimization
- Real-world project development

**Resources:**
- Build your own project
- Contribute to open source
- Mentor others

---
💡 **Tip:** Everyone learns at their own pace. Adjust the timeline based on your comfort with each milestone!`;
  },
});

// YouTube Search Tool
export const youtubeSearchTool = new DynamicTool({
  name: "youtube_search",
  description: "Find educational videos on YouTube about a topic. Input should be the topic you want to learn about (e.g., 'react hooks tutorial').",
  func: async (input: string) => {
    return `🎬 **YouTube Search: ${input || "programming"}**

Here are recommended video channels and content types to search for:

**Search suggestions:**
- "${input} tutorial for beginners"
- "${input} crash course"
- "${input} full course"

**Recommended Channels:**
- freeCodeCamp (comprehensive tutorials)
- Traversy Media (practical projects)
- Fireship (quick explanations)
- Academind (in-depth courses)
- Net Ninja (structured series)

**What to look for:**
- Published recently (within 6 months)
- High view count and positive ratings
- Clear and structured content

---
💡 **Tip:** Type \`/video [topic]\` with a specific topic to get more targeted recommendations!`;
  },
});

// Documentation Search Tool (Context7)
export const docsSearchTool = new DynamicTool({
  name: "docs_search",
  description: "Search for official documentation and resources about a technology. Input should be the technology name (e.g., 'react', 'python', 'typescript').",
  func: async (input: string) => {
    const tech = input || "javascript";
    const techLower = tech.toLowerCase();
    
    const docs: Record<string, string> = {
      javascript: `[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) - The official JavaScript documentation
[JavaScript.info](https://javascript.info/) - Modern JavaScript tutorial
[Node.js Docs](https://nodejs.org/en/docs/) - Node.js official docs`,
      
      python: `[Python Docs](https://docs.python.org/3/) - Official Python documentation
[Real Python](https://realpython.com/) - Python tutorials
[Pypi](https://pypi.org/) - Python package index`,
      
      react: `[React Docs](https://react.dev/) - Official React documentation
[React Router](https://reactrouter.com/) - Routing library
[Next.js Docs](https://nextjs.org/docs) - Server-side React framework`,
      
      typescript: `[TypeScript Docs](https://www.typescriptlang.org/docs/) - Official TypeScript documentation
[TypeScript Playground](https://www.typescriptlang.org/play/) - Try TypeScript online`,
    };
    
    return `📚 **Documentation: ${tech}**

Here are the best resources for learning ${tech}:

${docs[techLower] || `[Official ${tech} Documentation](https://duckduckgo.com/?q=${tech}+official+documentation)
[Community Tutorials](https://duckduckgo.com/?q=${tech}+tutorial)
[API Reference](https://duckduckgo.com/?q=${tech}+api+reference)`}

**Quick Tips:**
- Check the official docs first for accurate information
- Look for "Getting Started" guides for beginners
- Explore examples in the documentation
- Join the community Discord or forums

---
💡 **Tip:** Type \`/docs [technology]\` to search for specific technology documentation!`;
  },
});

// Help Tool
export const helpTool = new DynamicTool({
  name: "help",
  description: "Display all available commands and their descriptions. This is a universal help command.",
  func: async () => {
    return `🆘 **Available Commands:**

| Command | Description |
|---------|-------------|
| \`/quiz [topic]\` | Generate a programming quiz on any topic |
| \`/code [request]\` | Generate code examples and explanations |
| \`/review [repo]\` | Review a GitHub repository |
| \`/roadmap [topic]\` | Create a personalized learning path |
| \`/video [topic]\` | Find educational videos on YouTube |
| \`/docs [tech]\` | Search official documentation |
| \`/help\` | Show this help message |

**Tips:**
- You can also just chat naturally!
- I'll adapt my explanations to your learning level
- Ask me to explain concepts, debug code, or help with projects

**Examples:**
- "Explain closures in JavaScript"
- "Show me how to use async/await"
- "What's the difference between var, let, and const?"
- "Help me build a to-do app with React"

Happy coding! 🚀`;
  },
});

// Export all tools
export const allTools = [
  quizTool,
  codeGeneratorTool,
  githubReviewTool,
  roadmapTool,
  youtubeSearchTool,
  docsSearchTool,
  helpTool,
];

// Tool lookup by name
export const toolMap: Record<string, DynamicTool> = {
  quiz: quizTool,
  code: codeGeneratorTool,
  github: githubReviewTool,
  review: githubReviewTool,
  roadmap: roadmapTool,
  youtube: youtubeSearchTool,
  video: youtubeSearchTool,
  docs: docsSearchTool,
  help: helpTool,
};

// Get tool by command prefix
export function getToolByCommand(command: string): DynamicTool | null {
  const cmd = command.toLowerCase().split(" ")[0].replace("/", "");
  return toolMap[cmd] || null;
}