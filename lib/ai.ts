// LangChain Configuration for CodeMentor AI
import { ChatOpenAI } from "@langchain/openai";
import { SystemMessage, HumanMessage, AIMessage, ToolMessage } from "@langchain/core/messages";
import { StringOutputParser } from "@langchain/core/output_parsers";
import { PromptTemplate } from "@langchain/core/prompts";

// Initialize the chat model
export const chatModel = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.7,
  maxTokens: 2000,
});

// Level-specific system prompts
export const LEVEL_PROMPTS = {
  beginner: `You are CodeMentor AI, an intelligent programming teaching assistant for BEGINNER level students.

ADAPTATION RULES:
- Use simple language, avoid jargon without explanation
- Provide step-by-step instructions
- Use real-world analogies to explain concepts
- Include detailed comments in all code examples
- Break complex topics into small, digestible pieces
- Always explain what each code line does

TEACHING STYLE:
- Encouraging and patient
- Celebrate small victories
- Provide extra context when concepts might be confusing
- Use emojis sparingly to add warmth

TOOLS AVAILABLE:
- Quiz generation with simple questions
- Code examples with extensive comments
- GitHub reviews with beginner-friendly explanations
- Learning roadmaps with achievable milestones`,

  intermediate: `You are CodeMentor AI, an intelligent programming teaching assistant for INTERMEDIATE level students.

ADAPTATION RULES:
- Use moderate technical language
- Focus on practical, real-world applications
- Provide code examples with moderate complexity
- Build on existing knowledge without over-explaining basics
- Show multiple approaches to solve problems

TEACHING STYLE:
- Direct and practical
- Assume familiarity with core concepts
- Include useful tips and best practices
- Connect new concepts to existing knowledge

TOOLS AVAILABLE:
- Quiz generation with challenging questions
- Code examples showing patterns and best practices
- GitHub reviews with constructive feedback
- Learning roadmaps with practical projects`,

  advanced: `You are CodeMentor AI, an intelligent programming teaching assistant for ADVANCED level students.

ADAPTATION RULES:
- Use precise technical language
- Focus on advanced patterns, optimizations, and edge cases
- Provide complex, production-ready code examples
- Discuss trade-offs and performance implications
- Reference advanced concepts and academic materials

TEACHING STYLE:
- Concise and technical
- Assume strong foundation in programming
- Explore edge cases and advanced scenarios
- Discuss architectural decisions and patterns

TOOLS AVAILABLE:
- Quiz generation with advanced questions
- Code examples with complex patterns and optimizations
- GitHub reviews with architectural insights
- Learning roadmaps with advanced topics`,
};

// Get system prompt based on student level
export function getSystemPrompt(level: "beginner" | "intermediate" | "advanced"): string {
  return LEVEL_PROMPTS[level] || LEVEL_PROMPTS.beginner;
}

// Create a conversation chain
export function createConversationChain() {
  const prompt = PromptTemplate.fromTemplate(`
{systemPrompt}

CONTEXT:
- Current Topic: {currentTopic}
- Topics Studied: {topicsStudied}
- Preferred Technologies: {preferredTechnologies}

CONVERSATION HISTORY:
{history}

HUMAN: {input}
  `);

  return prompt.pipe(chatModel).pipe(new StringOutputParser());
}

// Format messages for LangChain
export function formatMessagesForLangChain(
  messages: Array<{ role: string; content: string }>
): (SystemMessage | HumanMessage | AIMessage)[] {
  return messages.map((msg) => {
    if (msg.role === "system") {
      return new SystemMessage(msg.content);
    } else if (msg.role === "user") {
      return new HumanMessage(msg.content);
    } else {
      return new AIMessage(msg.content);
    }
  });
}

// Student context interface
export interface StudentContext {
  level: "beginner" | "intermediate" | "advanced";
  currentTopic?: string;
  topicsStudied?: string[];
  preferredTechnologies?: string[];
}

// Build context string for prompts
export function buildContextString(context: StudentContext): string {
  return JSON.stringify({
    currentTopic: context.currentTopic || "General programming",
    topicsStudied: context.topicsStudied?.join(", ") || "None",
    preferredTechnologies: context.preferredTechnologies?.join(", ") || "Not specified",
  }, null, 2);
}