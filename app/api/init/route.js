import { initDB } from "@/lib/db";

export async function GET() {
    try {
        await initDB();
        return new Response(JSON.stringify({ message: "Database initialized successfully." }), { status: 200 });
    } catch (error) {
        console.error("Init Error:", error);
        return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }
}
