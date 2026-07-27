import db from '@/lib/db';
import Feed from '@/components/Feed';

export const dynamic = 'force-dynamic'; // Ensure we always get fresh data

export default function Home() {
  const posts = db.prepare('SELECT * FROM posts ORDER BY created_at DESC').all();

  return (
    <div className="container animate-fade-in">
      <Feed initialPosts={posts} />
    </div>
  );
}
