import { useState } from 'react';

export default function InquiriesView({ inquiries, onAddInquiry }) {
    const [username, setUsername] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username.trim() || !message.trim()) {
            setError('Please enter both your @username and your inquiry message.');
            setSuccess(false);
            return;
        }

        onAddInquiry({
            id: Date.now(),
            username: username.startsWith('@')
                ? username.trim()
                : `@${username.trim()}`,
            avatar:
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
            message: message.trim(),
        });

        setUsername('');
        setMessage('');
        setError('');
        setSuccess(true);
    };

    return (
        <div>
            <h1 className="mb-6 font-fredoka text-3xl font-bold text-taupe dark:text-cream">
                Inquiries
            </h1>

            {/* Inquiries List */}
            <div className="space-y-5">
                {inquiries.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center gap-4 border-b border-taupe-border pb-4 dark:border-plum-muted/30"
                    >
                        <img
                            src={item.avatar}
                            alt={item.username}
                            className="h-16 w-16 shrink-0 rounded-full object-cover"
                        />
                        <div>
                            <p className="font-fredoka text-base font-bold text-teal">
                                {item.username}
                            </p>
                            <p className="mt-0.5 text-sm font-medium text-taupe dark:text-cream/85">
                                {item.message}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Controlled Form with Validation */}
            <form
                onSubmit={handleSubmit}
                className="mt-8 rounded-3xl bg-card-cream p-5 shadow-sm dark:bg-[#2d1d2b]"
            >
                <h2 className="mb-3 font-fredoka text-lg font-bold text-plum dark:text-teal">
                    Send a New Inquiry
                </h2>

                {error && (
                    <p className="mb-3 rounded-xl border border-red-300 bg-red-50 px-3.5 py-2 text-xs font-bold text-red-700 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-300">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="mb-3 rounded-xl border border-teal bg-teal/20 px-3.5 py-2 text-xs font-bold text-plum-dark dark:text-teal">
                        Inquiry sent and added to the feed above!
                    </p>
                )}

                <div className="space-y-3">
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Your @username (required)"
                        className="w-full rounded-xl border border-taupe-border bg-cream px-3.5 py-2 text-sm font-medium text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#231722] dark:text-cream"
                    />
                    <textarea
                        rows="2"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Write your inquiry or commission question..."
                        className="w-full rounded-xl border border-taupe-border bg-cream px-3.5 py-2 text-sm font-medium text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#231722] dark:text-cream"
                    />
                    <button
                        type="submit"
                        className="rounded-full bg-plum px-5 py-2 text-xs font-bold text-cream hover:bg-plum-dark"
                    >
                        Send Inquiry
                    </button>
                </div>
            </form>
        </div>
    );
}