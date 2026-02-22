import pool from "@/lib/db";

export async function POST(req) {
    try {
        const { phone, password } = await req.json();

        if (!phone || !password) {
            return new Response(JSON.stringify({ error: "Missing required fields." }), { status: 400 });
        }

        const [rows] = await pool.query("SELECT * FROM farmers WHERE phone = ? AND password = ?", [phone, password]);

        if (rows.length > 0) {
            const user = rows[0];
            // Don't send password back
            delete user.password;
            return new Response(JSON.stringify({ success: true, user }), { status: 200 });
        } else {
            return new Response(JSON.stringify({ error: "Invalid credentials." }), { status: 401 });
        }
    } catch (error) {
        console.error("Login Error:", error);
        return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
    }
}
