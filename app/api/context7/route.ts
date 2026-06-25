// Context7 Documentation Search API Route using LangChain
import { NextRequest, NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";

// Initialize model
const model = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.5,
});

interface DocumentationSection {
  title: string;
  content: string;
  codeExamples: string[];
}

interface DocumentationResult {
  technology: string;
  version: string;
  description: string;
  sections: DocumentationSection[];
  relatedTopics: string[];
  resources: {
    title: string;
    url: string;
    type: string;
  }[];
  lastUpdated: string;
}

export async function POST(req: NextRequest) {
  try {
    const { tech, query, studentLevel } = await req.json();

    if (!tech) {
      return NextResponse.json(
        { error: "Technology name is required" },
        { status: 400 }
      );
    }

    // Generate documentation using LangChain
    const prompt = PromptTemplate.fromTemplate(`
You are a documentation search assistant. Generate comprehensive documentation for the technology "{tech}".

STUDENT LEVEL: {level}
QUERY: {query}

Return your response as a JSON object with this structure:
{
  "technology": "{tech}",
  "version": "latest or version number",
  "description": "Brief description of the technology",
  "sections": [
    {
      "title": "Section Title",
      "content": "Explanation of the concept",
      "codeExamples": ["example1", "example2"]
    }
  ],
  "relatedTopics": ["related", "technologies"],
  "resources": [
    { "title": "Resource Name", "url": "https://...", "type": "documentation|tutorial|api" }
  ],
  "lastUpdated": "2024-01-01"
}

Make the content appropriate for a {level} level student.
Only return valid JSON, no markdown or additional text.
    `);

    const chain = prompt.pipe(model);

    const response = await chain.invoke({
      tech,
      level: studentLevel || "beginner",
      query: query || "general overview",
    });

    let documentation: DocumentationResult;

    try {
      const content = typeof response === 'string' ? response : response.content;
      documentation = JSON.parse(content as string);
    } catch {
      // Fallback to generated documentation if parsing fails
      documentation = generateFallbackDocumentation(tech);
    }

    return NextResponse.json(documentation);
  } catch (error) {
    console.error("Context7 API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch documentation" },
      { status: 500 }
    );
  }
}

// Fallback documentation generator
function generateFallbackDocumentation(tech: string): DocumentationResult {
  const techLower = tech.toLowerCase();
  
  const documentation: Record<string, DocumentationResult> = {
    javascript: {
      technology: "JavaScript",
      version: "ECMAScript 2024",
      description: "JavaScript is a versatile programming language commonly used for web development.",
      sections: [
        {
          title: "Variables",
          content: "JavaScript has three ways to declare variables: var, let, and const. let and const are block-scoped, while var is function-scoped.",
          codeExamples: [
            "let x = 10; // Block-scoped, can be reassigned",
            "const y = 20; // Block-scoped, cannot be reassigned",
            "var z = 30; // Function-scoped, avoid in modern code",
          ],
        },
        {
          title: "Functions",
          content: "Functions can be declared in multiple ways: function declarations, expressions, and arrow functions.",
          codeExamples: [
            "function greet(name) { return 'Hello, ' + name; }",
            "const add = (a, b) => a + b;",
          ],
        },
        {
          title: "Async/Await",
          content: "Async/await is modern syntax for handling Promises. It makes asynchronous code look synchronous.",
          codeExamples: [
            "async function fetchData() {\n  const response = await fetch(url);\n  return response.json();\n}",
          ],
        },
      ],
      relatedTopics: ["TypeScript", "Node.js", "React", "ES6+"],
      resources: [
        { title: "MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", type: "documentation" },
        { title: "JavaScript.info", url: "https://javascript.info/", type: "tutorial" },
      ],
      lastUpdated: "2024-06-15",
    },
    python: {
      technology: "Python",
      version: "3.12",
      description: "Python is a high-level programming language known for its readability and versatility.",
      sections: [
        {
          title: "Data Types",
          content: "Python has several built-in data types including int, float, str, list, dict, tuple, and set.",
          codeExamples: [
            "x = 10  # int",
            "name = 'Python'  # str",
            "numbers = [1, 2, 3]  # list",
          ],
        },
        {
          title: "Functions",
          content: "Functions are defined using the def keyword. They can have default parameters and type hints.",
          codeExamples: [
            "def greet(name: str) -> str:\n    return f'Hello, {name}'",
            "def add(a, b=0):\n    return a + b",
          ],
        },
        {
          title: "Classes",
          content: "Python supports object-oriented programming with classes. Use __init__ for constructors.",
          codeExamples: [
            "class Person:\n    def __init__(self, name):\n        self.name = name",
          ],
        },
      ],
      relatedTopics: ["Django", "FastAPI", "Data Science", "Machine Learning"],
      resources: [
        { title: "Python Docs", url: "https://docs.python.org/3/", type: "documentation" },
        { title: "Real Python", url: "https://realpython.com/", type: "tutorial" },
      ],
      lastUpdated: "2024-06-10",
    },
    react: {
      technology: "React",
      version: "18.x",
      description: "React is a JavaScript library for building user interfaces with components.",
      sections: [
        {
          title: "Components",
          content: "React components can be functions or classes. Modern React uses function components with hooks.",
          codeExamples: [
            "function Button({ onClick, children }) {\n  return <button onClick={onClick}>{children}</button>;\n}",
          ],
        },
        {
          title: "Hooks",
          content: "Hooks let you use state and other React features in function components. Common hooks: useState, useEffect, useContext.",
          codeExamples: [
            "const [count, setCount] = useState(0);",
            "useEffect(() => { document.title = `Count: ${count}`; }, [count]);",
          ],
        },
        {
          title: "State Management",
          content: "State can be local (useState), shared (useContext), or managed (Zustand, Redux).",
          codeExamples: [
            "// Local state with useState",
            "// Shared state with Context",
            "// Global state with Zustand",
          ],
        },
      ],
      relatedTopics: ["Next.js", "TypeScript", "Tailwind CSS", "React Native"],
      resources: [
        { title: "React Docs", url: "https://react.dev/", type: "documentation" },
        { title: "React Router", url: "https://reactrouter.com/", type: "api" },
      ],
      lastUpdated: "2024-06-18",
    },
  };

  return documentation[techLower] || {
    technology: tech,
    version: "Latest",
    description: `Documentation for ${tech}. Check official documentation for detailed information.`,
    sections: [
      {
        title: "Getting Started",
        content: `Documentation for ${tech}. Start by exploring the official documentation and tutorials.`,
        codeExamples: [`// Example for ${tech}`, "// Add your own code here"],
      },
    ],
    relatedTopics: ["Documentation", "Tutorials", "Community"],
    resources: [
      { title: "Official Documentation", url: `https://duckduckgo.com/?q=${encodeURIComponent(tech)}+official+documentation`, type: "documentation" },
    ],
    lastUpdated: new Date().toISOString().split("T")[0],
  };
}