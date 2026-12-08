import { useState } from 'react';

const COLLECTIONS = [
    {
        id: 1,
        title: 'Beach Photoshoots',
        image:
            'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 2,
        title: 'Chinese Photoshoots',
        image:
            'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 3,
        title: 'Graduation Photos',
        image:
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 4,
        title: 'Bouquets',
        image:
            'https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 5,
        title: 'Museum Photoshoot',
        image:
            'https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=600&q=80',
    },
    {
        id: 6,
        title: 'Aquarium Photos',
        image:
            'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80',
    },
];

export default function JournalFeed({ posts, onToggleLike }) {
    const [subView, setSubView] = useState('Featured Posts');

    return (
        <div>
            {/* Top Sub-Navigation: Featured Posts | Collections ▼ */}
            <div className="mb-6 flex items-center justify-center gap-8">
                <button
                    onClick={() => setSubView('Featured Posts')}
                    className={`font-fredoka text-xl font-bold transition ${
                        subView === 'Featured Posts'
                            ? 'text-teal'
                            : 'text-taupe hover:text-plum dark:text-plum-muted'
                    }`}
                >
                    Featured Posts
                </button>

                <button
                    onClick={() => setSubView('Collections')}
                    className={`flex items-center gap-1.5 font-fredoka text-xl font-bold transition ${
                        subView === 'Collections'
                            ? 'text-teal'
                            : 'text-taupe hover:text-plum dark:text-plum-muted'
                    }`}
                >
                    <span>Collections</span>
                    <span className="text-sm">▼</span>
                </button>
            </div>

            {subView === 'Collections' ? (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {COLLECTIONS.map((col) => (
                        <div
                            key={col.id}
                            onClick={() => setSubView('Featured Posts')}
                            className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg shadow-sm"
                        >
                            <img
                                src={col.image}
                                alt={col.title}
                                className="h-full w-full object-cover brightness-75 transition duration-300 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 flex items-center justify-center p-3 text-center">
                <span className="font-quicksand text-base font-bold text-white drop-shadow sm:text-lg">
                  {col.title}
                </span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="grid gap-6 md:grid-cols-2">
                    {posts.map((post) => (
                        <article
                            key={post.id}
                            className="flex flex-col justify-between rounded-3xl bg-card-cream p-4 shadow-sm dark:bg-[#2d1d2b]"
                        >
                            <div>
                                {/* Author Row */}
                                <div className="mb-2.5 flex items-center gap-3">
                                    <img
                                        src={post.avatar}
                                        alt={post.username}
                                        className="h-11 w-11 rounded-full object-cover"
                                    />
                                    <div>
                                        <div className="flex items-center gap-1.5">
                      <span className="font-fredoka text-base font-bold text-plum dark:text-cream">
                        {post.username}
                      </span>
                                            <span className="text-xs text-teal">• {post.timeAgo}</span>
                                        </div>
                                        <span className="text-xs font-semibold text-teal underline">
                      {post.tag}
                    </span>
                                    </div>
                                </div>

                                {/* Caption */}
                                <p className="mb-3 text-xs font-medium leading-relaxed text-taupe dark:text-cream/85">
                                    {post.caption}
                                </p>

                                {/* Post Image */}
                                <div className="overflow-hidden rounded-2xl">
                                    <img
                                        src={post.image}
                                        alt={post.tag}
                                        className="h-64 w-full object-cover"
                                    />
                                </div>
                            </div>

                            {/* Bottom Engagement Bar */}
                            <div className="mt-3 flex items-center justify-between px-1 text-xs font-bold text-plum dark:text-cream">
                                <button
                                    onClick={() => onToggleLike(post.id)}
                                    className="flex items-center gap-1 transition hover:scale-105"
                                >
                  <span className={post.liked ? 'text-plum' : 'text-taupe-border'}>
                    ♥
                  </span>
                                    <span>{post.likes}</span>
                                </button>
                                <span className="flex items-center gap-1 text-taupe dark:text-plum-muted">
                  💬 {post.comments}
                </span>
                                <span className="flex items-center gap-1 text-taupe dark:text-plum-muted">
                  🔁 {post.reposts}
                </span>
                                <span className="text-taupe dark:text-plum-muted">➦</span>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </div>
    );
}