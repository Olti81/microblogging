import db from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
    try {
        const posts = db.prepare('SELECT * FROM posts ORDER BY created_at DESC').all();
        return NextResponse.json(posts);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(req) {
    try {
        const { title, content, image_url } = await req.json();
        const stmt = db.prepare('INSERT INTO posts (title, content, image_url) VALUES (?, ?, ?)');
        const info = stmt.run(title, content, image_url || null);
        return NextResponse.json({ id: info.lastInsertRowid }, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
