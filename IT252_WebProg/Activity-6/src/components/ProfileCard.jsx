import { useState } from 'react';

export default function ProfileCard({ user, totalEntries, savedCount, onOpenLogin }) {
    const [isEditingBio, setIsEditingBio] = useState(false);
    const [bio, setBio] = useState(
        'IT student, illustrator, and cozy web builder sketching foxes and journaling daily logs on Memento.'
    );

    return (
        <section className="rounded-2xl border-2 border-taupe-border bg-card-cream p-6 shadow-sm dark:border-plum-muted/30 dark:bg-[#2e1f2c]">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-plum bg-teal/25 text-3xl shadow-inner">
                        🦊
                    </div>
                    <div>
                        <div className="flex items-center gap-2">
                            <h2 className="font-fredoka text-2xl font-bold text-plum dark:text-cream">
                                {user ? user.name : 'Reyna Cristobal'}
                            </h2>
                            <span className="rounded-full bg-teal/25 px-2.5 py-0.5 text-xs font-bold text-plum-dark dark:text-teal">
                {user ? 'Logged In' : 'Guest View'}
              </span>
                        </div>
                        <p className="text-xs font-semibold text-taupe dark:text-plum-muted">
                            {user ? user.email : '@reynacristobal • Memento Creator'}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setIsEditingBio(!isEditingBio)}
                        className="rounded-full border border-plum px-4 py-1.5 text-xs font-bold text-plum transition hover:bg-plum/10 dark:border-plum-muted dark:text-cream dark:hover:bg-plum/30"
                    >
                        {isEditingBio ? 'Done Editing' : 'Edit Bio'}
                    </button>
                    <button
                        onClick={onOpenLogin}
                        className="rounded-full bg-plum px-4 py-1.5 text-xs font-bold text-cream shadow-sm transition hover:bg-plum-dark"
                    >
                        {user ? 'Switch Account' : 'Log In'}
                    </button>
                </div>
            </div>

            {/* Editable Bio Section */}
            <div className="mt-4">
                {isEditingBio ? (
                    <textarea
                        rows="2"
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        className="w-full rounded-xl border border-taupe-border bg-cream p-3 text-sm font-medium text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#231722] dark:text-cream"
                    />
                ) : (
                    <p className="text-sm font-medium leading-relaxed text-plum-dark/85 dark:text-cream/85">
                        {bio}
                    </p>
                )}
            </div>

            {/* Quick Stats */}
            <div className="mt-5 grid grid-cols-3 gap-3 border-t border-taupe-border/70 pt-4 text-center dark:border-plum-muted/25">
                <div className="rounded-xl bg-cream p-3 dark:bg-[#231722]">
                    <p className="font-fredoka text-xl font-bold text-plum dark:text-cream">
                        {totalEntries}
                    </p>
                    <p className="text-xs font-bold text-taupe dark:text-plum-muted">Journals</p>
                </div>
                <div className="rounded-xl bg-cream p-3 dark:bg-[#231722]">
                    <p className="font-fredoka text-xl font-bold text-teal">{savedCount}</p>
                    <p className="text-xs font-bold text-taupe dark:text-plum-muted">Archived</p>
                </div>
                <div className="rounded-xl bg-cream p-3 dark:bg-[#231722]">
                    <p className="font-fredoka text-xl font-bold text-plum-muted">2026</p>
                    <p className="text-xs font-bold text-taupe dark:text-plum-muted">Member Since</p>
                </div>
            </div>
        </section>
    );
}