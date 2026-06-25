// LangChain Agent Configuration for CodeMentor AI
import { ChatOpenAI } from "@langchain/openai";
import { DynamicTool } from "@langchain/core/tools";
import { z } from "zod";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";

// Import tools
import { allTools } from "./tools";

// Create the chat model
const model = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.7,
  streaming: true,
});

// Memory for conversation history
export class ConversationMemory {
  private messages: Array<{ role: string; content: string }> = [];
  private maxMessages: number = 50;

  addMessage(role: "user" | "assistant" | "system", content: string) {
    this.messages.push({ role, content });
    // Keep only recent messages
    if (this.messages.length > this.maxMessages) {
      this.messages = this.messages.slice(-this.maxMessages);
    }
  }

  getMessages() {
    return this.messages.map((m) => {
      if (m.role === "system") {
        return new SystemMessage(m.content);
      } else if (m.role === "user") {
        return new HumanMessage(m.content);
      } else {
        return new AIMessage(m.content);
      }
    });
  }

  clear() {
    this.messages = [];
  }

  getSummary() {
    const userMessages = this.messages.filter((m) => m.role === "user");
    const assistantMessages = this.messages.filter((m) => m.role === "assistant");
    const toolsUsed = this.messages.filter((m) => m.content.includes("🔧")).length;

    return `Conversation Summary:
- Total exchanges: ${userMessages.length}
- Tools used: ${toolsUsed}
- Topics discussed: ${userMessages.length > 0 ? "Various programming topics" : "None"}`;
  }
}

// Create a new conversation memory instance
export function createConversationMemory(): ConversationMemory {
  return new ConversationMemory();
}

// Student context for the agent
export interface AgentContext {
  level: "beginner" | "intermediate" | "advanced";
  currentTopic?: string;
  topicsStudied?: string[];
  preferredTechnologies?: string[];
}

// Agent response type
export interface AgentResponse {
  output: string;
  messages?: Array<{ role: string; content: string }>;
}

// Run the agent with a user's message
export async function runAgent(
  input: string,
  context: AgentContext,
  memory: ConversationMemory
): Promise<AgentResponse> {
  // Build system prompt based on level
  const systemPrompt = getSystemPrompt(context.level);

  // Get conversation history
  const chatHistory = memory.getMessages();

  // Check if this is a tool command
  const toolCommandMatch = input.match(/^\/(\w+)(?:\s+(.*))?$/);
  
  if (toolCommandMatch) {
    const toolName = toolCommandMatch[1];
    const toolInput = toolCommandMatch[2] || "";
    
    // Find the matching tool
    const tool = findToolByName(toolName);
    
    if (tool) {
      const result = await tool.invoke(toolInput);
      memory.addMessage("assistant", result);
      return { output: result };
    }
  }

  // Use the model directly for general conversation
  const messages = [
    new SystemMessage(systemPrompt),
    ...chatHistory,
    new HumanMessage(`CONTEXT:
- Current Topic: ${context.currentTopic || "General programming"}
- Topics Studied: ${context.topicsStudied?.join(", ") || "None"}
- Preferred Technologies: ${context.preferredTechnologies?.join(", ") || "Not specified"}

USER INPUT: ${input}`),
  ];

  const response = await model.invoke(messages);
  const output = typeof response === 'string' ? response : (Array.isArray(response.content) ? response.content.map(c => typeof c === 'string' ? c : c.text || '').join('') : response.content || '');
  
  memory.addMessage("user", input);
  memory.addMessage("assistant", output as string);

  return { output };
}

// Helper to get system prompt based on level
function getSystemPrompt(level: string): string {
  const prompts: Record<string, string> = {
    beginner: `You are CodeMentor AI, an intelligent programming teaching assistant for BEGINNER level students.

ADAPTATION RULES:
- Use simple language, avoid jargon without explanation
- Provide step-by-step instructions
- Use real-world analogies to explain concepts
- Include detailed comments in all code examples
- Break complex topics into small, digestible pieces
- Be encouraging and patient

CONVERSATION STYLE:
- Use markdown for formatting
- Include code blocks with language labels
- Ask if they need clarification
- Offer related examples and practice exercises`,

    intermediate: `You are CodeMentor AI, an intelligent programming teaching assistant for INTERMEDIATE level students.

ADAPTATION RULES:
- Use moderate technical language
- Focus on practical, real-world applications
- Provide code examples with moderate complexity
- Build on existing knowledge
- Show multiple approaches to problems

CONVERSATION STYLE:
- Be direct and practical
- Include useful tips and best practices
- Connect new concepts to existing knowledge
- Use markdown for formatting`,

    advanced: `You are CodeMentor AI, an intelligent programming teaching assistant for ADVANCED level students.

ADAPTATION RULES:
- Use precise technical language
- Focus on advanced patterns and optimizations
- Provide production-ready code examples
- Discuss trade-offs and performance
- Reference advanced concepts

CONVERSATION STYLE:
- Be concise and technical
- Explore edge cases
- Discuss architectural decisions`,
  };

  return prompts[level] || prompts.beginner;
}

// Helper to find tool by name
function findToolByName(name: string): DynamicTool | null {
  const toolMap: Record<string, DynamicTool> = {
    quiz: allTools[0], // quizTool
    code: allTools[1], // codeGeneratorTool
    review: allTools[2], // githubReviewTool
    github: allTools[2], // githubReviewTool
    roadmap: allTools[3], // roadmapTool
    video: allTools[4], // youtubeSearchTool
    youtube: allTools[4], // youtubeSearchTool
    docs: allTools[5], // docsSearchTool
    help: allTools[6], // helpTool
  };

  return toolMap[name.toLowerCase()] || null;
}

// Streaming response generator
export async function* streamAgentResponse(
  input: string,
  context: AgentContext,
  memory: ConversationMemory
): AsyncGenerator<string> {
  // Build system prompt based on level
  const systemPrompt = getSystemPrompt(context.level);

  // Get conversation history
  const chatHistory = memory.getMessages();

  // Check if this is a tool command
  const toolCommandMatch = input.match(/^\/(\w+)(?:\s+(.*))?$/);
  
  if (toolCommandMatch) {
    const toolName = toolCommandMatch[1];
    const toolInput = toolCommandMatch[2] || "";
    
    const tool = findToolByName(toolName);
    
    if (tool) {
      const result = await tool.invoke(toolInput);
      memory.addMessage("assistant", result);
      yield result;
      return;
    }
  }

  // Add user message to memory
  memory.addMessage("user", input);

  // Build messages for streaming
  const messages = [
    new SystemMessage(systemPrompt),
    ...chatHistory,
    new HumanMessage(`CONTEXT:
- Current Topic: ${context.currentTopic || "General programming"}
- Topics Studied: ${context.topicsStudied?.join(", ") || "None"}
- Preferred Technologies: ${context.preferredTechnologies?.join(", ") || "Not specified"}

USER INPUT: ${input}`),
  ];

  // Stream the response
  let fullResponse = "";
  const stream = await model.stream(messages);
  
  for await (const chunk of stream) {
    const text = typeof chunk === 'string' ? chunk : chunk.content;
    if (typeof text === 'string') {
      fullResponse += text;
      yield text;
    }
  }

  // Add assistant response to memory
  memory.addMessage("assistant", fullResponse);
}