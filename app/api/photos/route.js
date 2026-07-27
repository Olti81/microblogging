import db from '@/lib/db';
import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const photos = db.prepare("SELECT * FROM posts WHERE image_url IS NOT NULL AND image_url NOT LIKE '%.gif' ORDER BY created_at DESC").all();
        return NextResponse.json(photos);
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
