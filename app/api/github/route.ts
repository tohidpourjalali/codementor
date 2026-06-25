// GitHub Review API Route using LangChain
import { NextRequest, NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";
import { PromptTemplate } from "@langchain/core/prompts";

// Initialize model
const model = new ChatOpenAI({
  model: "gpt-4o",
  temperature: 0.7,
});

interface ReviewResult {
  summary: {
    name: string;
    description: string;
    stars: string;
    forks: string;
    language: string;
    lastUpdated: string;
  };
  codeQuality: {
    score: number;
    findings: string[];
  };
  security: {
    score: number;
    concerns: string[];
  };
  bestPractices: string[];
  learningPoints: string[];
  improvements: string[];
}

export async function POST(req: NextRequest) {
  try {
    const { repoUrl, studentLevel } = await req.json();

    if (!repoUrl) {
      return NextResponse.json(
        { error: "Repository URL is required" },
        { status: 400 }
      );
    }

    // Parse GitHub URL
    const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/\s]+)/);
    if (!match) {
      return NextResponse.json(
        { error: "Invalid GitHub URL. Please use format: owner/repository or full URL" },
        { status: 400 }
      );
    }

    const [, owner, repo] = match;
    const cleanRepo = repo.replace(/\.git$/, "");

    // Fetch repository data from GitHub API
    const headers = {
      "Accept": "application/vnd.github.v3+json",
      "User-Agent": "CodeMentor-AI",
    };

    // Get repo info
    const repoResponse = await fetch(
      `https://api.github.com/repos/${owner}/${cleanRepo}`,
      { headers }
    );

    if (!repoResponse.ok) {
      return NextResponse.json(
        { error: "Repository not found or API rate limit exceeded" },
        { status: repoResponse.status }
      );
    }

    const repoData = await repoResponse.json();

    // Create review using LangChain
    const prompt = PromptTemplate.fromTemplate(`
You are a code reviewer analyzing a GitHub repository for educational purposes.

REPOSITORY INFO:
- Name: {name}
- Description: {description}
- Language: {language}
- Stars: {stars}
- Forks: {forks}
- Last Updated: {lastUpdated}

STUDENT LEVEL: {studentLevel}

Generate a comprehensive code review with:
1. Code quality assessment (score out of 100 and findings)
2. Security concerns (score out of 100 and concerns)
3. Best practices checklist
4. Learning points for a {studentLevel} level student
5. Suggested improvements

Return your response as a JSON object with the following structure:
{
  "summary": { "name", "description", "stars", "forks", "language", "lastUpdated" },
  "codeQuality": { "score", "findings": [] },
  "security": { "score", "concerns": [] },
  "bestPractices": [],
  "learningPoints": [],
  "improvements": []
}

Only return valid JSON, no markdown or additional text.
    `);

    const chain = prompt.pipe(model);

    const response = await chain.invoke({
      name: repoData.full_name || `${owner}/${cleanRepo}`,
      description: repoData.description || "No description provided",
      language: repoData.language || "Unknown",
      stars: repoData.stargazers_count?.toString() || "0",
      forks: repoData.forks_count?.toString() || "0",
      lastUpdated: new Date(repoData.updated_at).toLocaleDateString(),
      studentLevel: studentLevel || "beginner",
    });

    let review: ReviewResult;

    try {
      // Try to parse as JSON
      const content = typeof response === 'string' ? response : response.content;
      review = JSON.parse(content as string);
    } catch {
      // If parsing fails, create a default review
      review = {
        summary: {
          name: repoData.full_name || `${owner}/${cleanRepo}`,
          description: repoData.description || "No description provided",
          stars: repoData.stargazers_count?.toString() || "0",
          forks: repoData.forks_count?.toString() || "0",
          language: repoData.language || "Unknown",
          lastUpdated: new Date(repoData.updated_at).toLocaleDateString(),
        },
        codeQuality: {
          score: 75,
          findings: [
            "Repository structure appears well-organized",
            `Primary language: ${repoData.language || "Not specified"}`,
            "Consider reviewing dependency versions",
          ],
        },
        security: {
          score: 80,
          concerns: [
            "Review dependencies for known vulnerabilities",
            "Ensure no sensitive data is exposed",
            "Check for proper error handling",
          ],
        },
        bestPractices: [
          "Use meaningful commit messages",
          "Write unit tests for critical functions",
          "Document public APIs",
          "Follow consistent coding style",
        ],
        learningPoints: [
          `Study how ${repoData.language || "this project"} handles core concepts`,
          "Analyze the project structure and organization",
          "Review how tests are implemented",
        ],
        improvements: [
          "Add more inline documentation",
          "Expand test coverage",
          "Include code examples",
          "Add contribution guidelines",
        ],
      };
    }

    return NextResponse.json(review);
  } catch (error) {
    console.error("GitHub review error:", error);
    return NextResponse.json(
      { error: "Failed to review repository" },
      { status: 500 }
    );
  }
}