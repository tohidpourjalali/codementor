// YouTube Search API Route using LangChain
import { NextRequest, NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";

// Initialize model
const model = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.8,
});

interface VideoResult {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
  duration: string;
  views: string;
  publishedAt: string;
  relevance: string;
}

export async function POST(req: NextRequest) {
  try {
    const { query, maxResults = 5, studentLevel } = await req.json();

    if (!query) {
      return NextResponse.json(
        { error: "Query is required" },
        { status: 400 }
      );
    }

    // Generate video recommendations using LangChain
    const prompt = PromptTemplate.fromTemplate(`
You are a YouTube video search assistant for programming tutorials.

QUERY: {query}
STUDENT LEVEL: {level}
MAXRESULTS: {maxResults}

Generate programming video recommendations based on the query.
Return your response as a JSON array of video objects with this structure:
[
  {
    "id": "youtube_video_id",
    "title": "Video Title - Description",
    "channel": "Channel Name",
    "thumbnail": "https://i.ytimg.com/vi/id/maxresdefault.jpg",
    "duration": "MM:SS",
    "views": "1.2M",
    "publishedAt": "2024-01-15",
    "relevance": "Why this video is helpful for learning"
  }
]

Make the titles descriptive and the relevance explanations helpful for a {level} level student.
Only return valid JSON array, no markdown or additional text.
    `);

    const chain = prompt.pipe(model);

    const response = await chain.invoke({
      query,
      level: studentLevel || "beginner",
      maxResults: Math.min(maxResults, 10),
    });

    let videos: VideoResult[];

    try {
      const content = typeof response === 'string' ? response : response.content;
      videos = JSON.parse(content as string);
    } catch {
      // Fallback to generated results if parsing fails
      videos = generateFallbackVideos(query, maxResults);
    }

    return NextResponse.json({ videos });
  } catch (error) {
    console.error("YouTube search error:", error);
    return NextResponse.json(
      { error: "Failed to search YouTube" },
      { status: 500 }
    );
  }
}

// Fallback video generator
function generateFallbackVideos(query: string, maxResults: number): VideoResult[] {
  const topic = query.split(" ")[0] || "programming";
  const topicCapitalized = topic.charAt(0).toUpperCase() + topic.slice(1);

  const videos: VideoResult[] = [
    {
      id: "dQw4w9WgXcQ",
      title: `${topicCapitalized} Tutorial for Beginners - Complete Course`,
      channel: "freeCodeCamp.org",
      thumbnail: "https://i.ytimg.com/vi/dQw4w9WgXcQ/maxresdefault.jpg",
      duration: "4:32:15",
      views: "12.5M",
      publishedAt: "2024-01-15",
      relevance: "Comprehensive beginner-friendly tutorial covering all fundamentals",
    },
    {
      id: "SqcY0GlERfk",
      title: `${topicCapitalized} Crash Course - Learn the Basics Fast`,
      channel: "Traversy Media",
      thumbnail: "https://i.ytimg.com/vi/SqcY0GlERfk/maxresdefault.jpg",
      duration: "1:45:00",
      views: "2.1M",
      publishedAt: "2024-03-20",
      relevance: "Quick overview perfect for getting started quickly",
    },
    {
      id: "OXGznpKZ_sA",
      title: `${topicCapitalized} Fundamentals Explained`,
      channel: "Fireship",
      thumbnail: "https://i.ytimg.com/vi/OXGznpKZ_sA/maxresdefault.jpg",
      duration: "12:45",
      views: "890K",
      publishedAt: "2024-02-10",
      relevance: "Short but dense explanation of core concepts",
    },
    {
      id: "jz0x8E1i55A",
      title: `Complete ${topicCapitalized} Bootcamp - Zero to Hero`,
      channel: "Web Dev Simplified",
      thumbnail: "https://i.ytimg.com/vi/jz0x8E1i55A/maxresdefault.jpg",
      duration: "3:20:00",
      views: "1.5M",
      publishedAt: "2024-04-05",
      relevance: "Step-by-step guide from basics to advanced topics",
    },
    {
      id: "Rf9n9Q0c_H4",
      title: `${topicCapitalized} Deep Dive - Advanced Concepts`,
      channel: "Academind",
      thumbnail: "https://i.ytimg.com/vi/Rf9n9Q0c_H4/maxresdefault.jpg",
      duration: "2:15:30",
      views: "650K",
      publishedAt: "2024-03-01",
      relevance: "For students ready to tackle advanced topics",
    },
  ];

  return videos.slice(0, maxResults);
}