import db from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(req, { params }) {
    try {
        const { id } = await params;
        const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);
        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 });
        }
        return NextResponse.json(post);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(req, { params }) {
    try {
        const { id } = await params;
        const { title, content, image_url } = await req.json();
        const stmt = db.prepare('UPDATE posts SET title = ?, content = ?, image_url = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        stmt.run(title, content, image_url || null, id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(req, { params }) {
    try {
        const { id } = await params;
        const stmt = db.prepare('DELETE FROM posts WHERE id = ?');
        stmt.run(id);
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
