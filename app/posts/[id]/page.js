import db from '@/lib/db';
import FullPost from '@/components/FullPost';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default async function PostPage({ params }) {
    const { id } = await params;
    const post = db.prepare('SELECT * FROM posts WHERE id = ?').get(id);

    if (!post) {
        notFound();
    }

    return (
        <div className="container animate-fade-in">
            <Link href="/" className="inline-flex items-center text-muted hover:text-white mb-6 transition-colors">
                <ArrowLeft size={20} className="mr-2" />
                Back to Feed
            </Link>
            <FullPost post={post} />
        </div>
    );
}
