import pool from "@/lib/db";

export async function POST(req) {
    try {
        const { phone } = await req.json();

        if (!phone) {
            return new Response(JSON.stringify({ error: "Phone number is required." }), { status: 400 });
        }

        const [rows] = await pool.query("SELECT * FROM farmers WHERE phone = ?", [phone]);

        if (rows.length > 0) {
            return new Response(JSON.stringify({ exists: true }), { status: 200 });
        } else {
            return new Response(JSON.stringify({ exists: false }), { status: 200 });
        }
    } catch (error) {
        console.error("DB Check Error:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
    }
}
