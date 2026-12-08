export default function RightPanel({
                                       searchQuery,
                                       setSearchQuery,
                                       onOpenPostModal,
                                   }) {
    const trendingTopics = [
        'How do you start blogging in Memento?',
        'In id cursus mi pretium tellus duis convallis.',
        'Pulvinar vivamus fringilla lacus nec metus bibendum egestas.',
    ];

    return (
        <aside className="flex w-full shrink-0 flex-col justify-between border-t border-taupe-border bg-cream p-5 xl:min-h-screen xl:w-72 xl:border-t-0 xl:border-l dark:border-plum-muted/30 dark:bg-[#1f141e]">
            <div className="space-y-6">
                {/* Plum Search Pill */}
                <div className="relative">
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search mento"
                        className="w-full rounded-full bg-plum px-5 py-2.5 text-center text-sm font-semibold text-cream placeholder-cream/70 shadow-sm focus:ring-2 focus:ring-teal focus:outline-none"
                    />
                </div>

                {/* Trending Blogs Plum Box */}
                <div className="rounded-3xl bg-plum p-4 shadow-md">
                    <h2 className="mb-3 border-b border-teal/50 pb-2 text-center font-fredoka text-lg font-bold text-teal">
                        Trending Blogs
                    </h2>
                    <div className="space-y-3">
                        {trendingTopics.map((topic, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSearchQuery(topic.split(' ')[0])}
                                className="block w-full rounded-xl bg-cream p-3 text-left text-xs font-semibold leading-snug text-taupe transition hover:bg-card-cream dark:bg-[#2d1d2b] dark:text-cream/85"
                            >
                                {topic}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Teal "Post Memento" Button */}
            <button
                onClick={onOpenPostModal}
                className="mt-6 w-full rounded-full bg-teal py-3 font-fredoka text-base font-bold text-cream shadow-md transition hover:brightness-95"
            >
                Post Memento
            </button>
        </aside>
    );
}