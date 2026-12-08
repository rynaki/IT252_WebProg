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
        <>
            {/* Mobile Top Trending Blogs Section (order-first puts it at top on mobile) */}
            <section className="order-first px-6 pt-5 lg:hidden">
                <div className="rounded-3xl bg-plum p-4 shadow-md">
                    <h2 className="mb-2.5 border-b border-teal/50 pb-1.5 text-center font-fredoka text-base font-bold text-teal">
                        Trending Blogs
                    </h2>
                    <div className="flex gap-2.5 overflow-x-auto pb-1">
                        {trendingTopics.map((topic, idx) => (
                            <button
                                key={idx}
                                onClick={() => setSearchQuery(topic.split(' ')[0])}
                                className="min-w-[210px] flex-1 rounded-xl bg-cream p-2.5 text-left text-xs font-semibold leading-snug text-taupe transition hover:bg-card-cream dark:bg-[#2d1d2b] dark:text-cream/85"
                            >
                                {topic}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mobile Fixed Floating "Post Memento" Button */}
            <button
                onClick={onOpenPostModal}
                className="fixed right-5 bottom-5 z-30 flex items-center gap-2 rounded-full bg-teal px-5 py-3 font-fredoka text-sm font-bold text-cream shadow-lg transition hover:brightness-95 active:scale-95 lg:hidden"
            >
                <span className="text-lg leading-none">+</span>
                <span>Post Memento</span>
            </button>

            {/* Desktop Right Sidebar */}
            <aside className="hidden w-72 shrink-0 flex-col justify-between border-l border-taupe-border bg-cream p-5 lg:flex lg:h-screen dark:border-plum-muted/30 dark:bg-[#1f141e]">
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
        </>
    );
}