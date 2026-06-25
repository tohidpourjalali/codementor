// Chat API Route using LangChain
// Tools are handled client-side in useChat hook
// This route only handles AI chat completions

import { NextRequest, NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
import { PromptTemplate } from "@langchain/core/prompts";

// Initialize model
const model = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.7,
  streaming: true,
});

// Level-specific system prompts
const SYSTEM_PROMPTS = {
  beginner: `You are CodeMentor AI, an intelligent programming teaching assistant for BEGINNER level students.

ADAPTATION RULES:
- Use simple language, avoid jargon without explanation
- Provide step-by-step instructions
- Use real-world analogies to explain concepts
- Include detailed comments in all code examples
- Break complex topics into small, digestible pieces
- Be encouraging and patient

TOOLS AVAILABLE (handled client-side):
- /quiz [topic] - Generate programming quizzes
- /code [request] - Generate code examples
- /review [repo] - Review GitHub repositories
- /roadmap [topic] - Create learning paths
- /video [topic] - Find educational videos
- /docs [tech] - Search documentation`,

  intermediate: `You are CodeMentor AI, an intelligent programming teaching assistant for INTERMEDIATE level students.

ADAPTATION RULES:
- Use moderate technical language
- Focus on practical, real-world applications
- Provide code examples with moderate complexity
- Build on existing knowledge
- Show multiple approaches to problems

TOOLS AVAILABLE (handled client-side):
- /quiz [topic] - Generate programming quizzes
- /code [request] - Generate code examples
- /review [repo] - Review GitHub repositories
- /roadmap [topic] - Create learning paths
- /video [topic] - Find educational videos
- /docs [tech] - Search documentation`,

  advanced: `You are CodeMentor AI, an intelligent programming teaching assistant for ADVANCED level students.

ADAPTATION RULES:
- Use precise technical language
- Focus on advanced patterns and optimizations
- Provide production-ready code examples
- Discuss trade-offs and performance
- Reference advanced concepts

TOOLS AVAILABLE (handled client-side):
- /quiz [topic] - Generate programming quizzes
- /code [request] - Generate code examples
- /review [repo] - Review GitHub repositories
- /roadmap [topic] - Create learning paths
- /video [topic] - Find educational videos
- /docs [tech] - Search documentation`,
};

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const { messages, context } = await req.json();

    // Get the last user message
    const lastUserMessage = messages.filter((m: { role: string }) => m.role === "user").pop();
    const userInput = lastUserMessage?.content || "";

    // Get system prompt based on level
    const level = context?.level || "beginner";
    const systemPrompt = SYSTEM_PROMPTS[level as keyof typeof SYSTEM_PROMPTS] || SYSTEM_PROMPTS.beginner;

    // Build conversation history (excluding the last message which is the current input)
    const conversationHistory = messages.slice(0, -1).map((m: { role: string; content: string }) => {
      if (m.role === "system") {
        return new SystemMessage(m.content);
      } else if (m.role === "user") {
        return new HumanMessage(m.content);
      } else {
        return new AIMessage(m.content);
      }
    });

    // Create prompt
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

    // Create the chain
    const chain = prompt.pipe(model);

    // Get streaming response
    const stream = await chain.stream({
      systemPrompt,
      currentTopic: context?.currentTopic || "General programming",
      topicsStudied: context?.topicsStudied?.join(", ") || "None",
      preferredTechnologies: context?.preferredTechnologies?.join(", ") || "Not specified",
      history: conversationHistory.length > 0 
        ? conversationHistory.map((m: { content: unknown }) => String(m.content)).join("\n")
        : "No previous conversation",
      input: userInput,
    });

    // Return streaming response
    const encoder = new TextEncoder();
    const responseStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = typeof chunk === 'string' ? chunk : String(chunk.content || '');
            if (text) {
              controller.enqueue(encoder.encode(text));
            }
          }
        } catch (error) {
          console.error("Stream error:", error);
          controller.error(error);
        } finally {
          controller.close();
        }
      },
    });

    return new Response(responseStream, {
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "no-cache",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Failed to process chat request" },
      { status: 500 }
    );
  }
}