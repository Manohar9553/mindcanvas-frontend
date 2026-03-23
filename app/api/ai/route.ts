import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { action, notes } = await req.json();

    let result = { text: "", data: null as any };

    if (action === "summarize") {
      result.text = "### Board Summary\n\nBased on your notes, the key themes are centered around product development and user experience. Focus on onboarding, collaboration, and performance.";
    } else if (action === "organize") {
      result.text = "### Themes Identified\n\n1. **Onboarding** — High friction at signup\n2. **Collaboration** — Improve cursor tracking\n3. **Performance** — Large boards load slowly";
      result.data = {
        type: "categories",
        categories: [
          { label: "Onboarding", notes: ["High friction at signup", "Improve onboarding flow"] },
          { label: "Collaboration", notes: ["Cursor tracking", "Real-time editing"] },
          { label: "Performance", notes: ["Large boards load slowly", "Optimize rendering"] },
        ],
      };
    } else if (action === "diagram") {
      result.text = "### Mind Map\n\nMindCanvas AI → [Brainstorming, Collaboration, AI Analysis]\n\n- Brainstorming → [Sticky Notes, Diagrams]\n- Collaboration → [Cursors, Real-time Sync]\n- AI Analysis → [Summarize, Organize, Diagram]";
      result.data = {
        type: "mindmap",
        root: "MindCanvas AI",
        branches: [
          { label: "Brainstorming", children: ["Sticky Notes", "Diagrams"] },
          { label: "Collaboration", children: ["Cursors", "Real-time Sync"] },
          { label: "AI Analysis", children: ["Summarize", "Organize", "Diagram"] },
        ],
      };
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1200));

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Failed to process AI request" }, { status: 500 });
  }
}
