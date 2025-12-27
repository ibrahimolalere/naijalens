import { NextResponse } from "next/server";
import { runAIScheduler } from "@/lib/ai-agent";

export async function POST() {
    try {
        await runAIScheduler();
        return NextResponse.json({ success: true, message: "AI Scan completed. New drafts added to queue." });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to run AI scanner" }, { status: 500 });
    }
}

export async function GET() {
    return NextResponse.json({ message: "Use POST to trigger the AI scanner." });
}
