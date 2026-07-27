import db from '@/lib/db';
import DynamicPhotoGrid from '@/components/DynamicPhotoGrid';
import PhotoUploader from '@/components/PhotoUploader';

export const dynamic = 'force-dynamic';

export default function PhotosPage() {
    const photos = db.prepare('SELECT * FROM posts WHERE image_url IS NOT NULL ORDER BY created_at DESC').all();

    return (
        <div className="animate-fade-in px-6 md:px-16 lg:px-24 w-full">
            <header className="mb-8 border-b border-glass-border pb-4 mt-8">
                <h1 className="text-4xl font-bold mb-2">Portfolio</h1>
            </header>

            <section className="mb-12">
                <DynamicPhotoGrid photos={photos} />
            </section>

            <div className="flex items-center gap-4 mb-8">
                <div className="h-px bg-glass-border flex-1"></div>
                <span className="text-muted text-sm uppercase tracking-widest">Contribute</span>
                <div className="h-px bg-glass-border flex-1"></div>
            </div>

            <div className="max-w-2xl mx-auto">
                <PhotoUploader />
                <p className="text-center text-muted text-sm mt-4">
                    Upload your photos here to add them to the grid.
                </p>
            </div>
        </div>
    );
}
