import { useState } from 'react';

export default function Sidebar({
                                    activeTab,
                                    setActiveTab,
                                    profile,
                                    onOpenLogin,
                                    darkMode,
                                    onToggleDarkMode,
                                }) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        'Journals',
        'Inquiries',
        'Archive',
        'Notifications',
        'Profile',
        'Settings',
    ];

    const handleSelect = (tab) => {
        setActiveTab(tab);
        setMobileOpen(false);
    };

    return (
        <>
            {/* Mobile Top Bar */}
            <div className="flex items-center justify-between border-b border-taupe-border bg-cream px-4 py-3 lg:hidden dark:border-plum-muted/30 dark:bg-[#1f141e]">
                <button
                    onClick={() => handleSelect('Journals')}
                    className="memento-logo text-2xl font-bold"
                >
                    Memento
                </button>
                <div className="flex items-center gap-2">
                    <button
                        onClick={onToggleDarkMode}
                        className="rounded-full border border-taupe-border bg-card-cream px-3 py-1 text-xs font-bold text-plum dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                    >
                        {darkMode ? '☀️' : '🌙'}
                    </button>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="rounded-xl bg-plum px-3 py-1.5 text-sm font-bold text-cream"
                    >
                        {mobileOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>

            {/* Left Column Sidebar */}
            <aside
                className={`${
                    mobileOpen ? 'flex' : 'hidden'
                } w-full shrink-0 flex-col border-b border-taupe-border bg-cream p-5 lg:flex lg:min-h-screen lg:w-64 lg:border-r lg:border-b-0 dark:border-plum-muted/30 dark:bg-[#1f141e]`}
            >
                {/* Memento Header */}
                <div className="mb-5 hidden items-center justify-between lg:flex">
                    <button
                        onClick={() => handleSelect('Journals')}
                        className="memento-logo text-3xl font-bold tracking-wide transition hover:scale-105"
                    >
                        Memento
                    </button>
                    <button
                        onClick={onToggleDarkMode}
                        title="Toggle Dark Mode"
                        className="rounded-full border border-taupe-border bg-card-cream px-2.5 py-1 text-xs font-bold text-plum transition hover:bg-teal/20 dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                    >
                        {darkMode ? '☀️' : '🌙'}
                    </button>
                </div>

                {/* Plum Rounded Navigation Card */}
                <div className="flex flex-1 flex-col justify-between rounded-3xl bg-plum p-5 text-cream shadow-md">
                    <nav className="space-y-3 pt-2">
                        {navItems.map((item) => {
                            const isActive = activeTab === item;
                            return (
                                <button
                                    key={item}
                                    onClick={() => handleSelect(item)}
                                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left font-fredoka text-lg transition ${
                                        isActive
                                            ? 'font-bold text-teal'
                                            : 'font-medium text-cream/65 hover:text-cream'
                                    }`}
                                >
                                    <span>{item}</span>
                                    {isActive && <span className="text-sm text-teal">◀</span>}
                                </button>
                            );
                        })}
                    </nav>

                    {/* Bottom User Pill */}
                    <div className="mt-8">
                        <button
                            onClick={onOpenLogin}
                            title="Switch Account or Log In"
                            className="flex w-full items-center justify-between rounded-full bg-cream px-3 py-2 text-left shadow transition hover:scale-[1.02] dark:bg-[#2d1d2b]"
                        >
                            <div className="flex items-center gap-2.5 overflow-hidden">
                                <img
                                    src={profile.avatar}
                                    alt={profile.name}
                                    className="h-10 w-10 shrink-0 rounded-full border border-plum object-cover"
                                />
                                <div className="truncate">
                                    <p className="truncate font-fredoka text-base font-bold leading-tight text-plum dark:text-cream">
                                        {profile.name}
                                    </p>
                                    <p className="truncate text-[11px] font-semibold text-taupe dark:text-plum-muted">
                                        {profile.username}
                                    </p>
                                </div>
                            </div>
                            <span className="pr-1 text-xs text-taupe-border">▼</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
}