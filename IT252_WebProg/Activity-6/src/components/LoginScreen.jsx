import { useState } from 'react';

export default function LoginScreen({ isOpen, onClose, onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!email.trim() || !email.includes('@')) {
            setError('Please enter a valid email address.');
            return;
        }

        if (password.trim().length < 4) {
            setError('Password must be at least 4 characters long.');
            return;
        }

        setError('');
        onLoginSuccess(email.trim());
        setEmail('');
        setPassword('');
        onClose();
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-cover bg-center px-4"
            style={{
                backgroundImage:
                    "linear-gradient(rgba(30, 22, 18, 0.55), rgba(30, 22, 18, 0.65)), url('https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1400&q=80')",
            }}
        >
            <button
                onClick={onClose}
                className="absolute top-5 right-6 rounded-full bg-cream/90 px-3.5 py-1.5 text-xs font-bold text-plum shadow hover:bg-cream"
            >
                ✕ Back to Memento
            </button>

            <div className="w-full max-w-md text-center">
                <h1 className="memento-logo mb-6 text-5xl font-bold sm:text-6xl">
                    Memento
                </h1>

                <form onSubmit={handleSubmit} noValidate className="space-y-4 text-left">
                    {error && (
                        <div className="rounded-2xl border border-red-300 bg-red-50/95 px-4 py-2.5 text-center text-xs font-bold text-red-700 shadow">
                            {error}
                        </div>
                    )}

                    <div>
                        <label className="mb-1 block font-fredoka text-lg font-bold text-teal drop-shadow">
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full rounded-full bg-cream px-5 py-3 text-sm font-semibold text-plum-dark shadow focus:ring-2 focus:ring-teal focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1 block font-fredoka text-lg font-bold text-teal drop-shadow">
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
                            className="w-full rounded-full bg-cream px-5 py-3 text-sm font-semibold text-plum-dark shadow focus:ring-2 focus:ring-teal focus:outline-none"
                        />
                    </div>

                    <p className="px-2 text-[11px] leading-snug text-cream/90">
                        By clicking log in, or continuing with the other options below, you
                        agree to Memento&apos;s Terms of Service and have read the Privacy
                        Policy.
                    </p>

                    <div className="pt-2 text-center">
                        <button
                            type="submit"
                            className="w-56 rounded-full bg-plum py-2.5 font-fredoka text-base font-bold text-cream shadow-md transition hover:bg-plum-dark"
                        >
                            Log in
                        </button>
                    </div>
                </form>

                <div className="my-5 flex items-center gap-3 text-xs font-bold text-cream">
                    <div className="h-px flex-1 bg-cream/50" />
                    <span>Or</span>
                    <div className="h-px flex-1 bg-cream/50" />
                </div>

                <div className="space-y-3">
                    <button
                        type="button"
                        onClick={() => {
                            setError('');
                            onLoginSuccess('google@memento.app');
                            onClose();
                        }}
                        className="w-full rounded-full bg-cream py-3 text-sm font-bold text-taupe shadow transition hover:bg-card-cream"
                    >
                        Log in with Google
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setError('');
                            onLoginSuccess('facebook@memento.app');
                            onClose();
                        }}
                        className="w-full rounded-full bg-cream py-3 text-sm font-bold text-taupe shadow transition hover:bg-card-cream"
                    >
                        Log in with Facebook
                    </button>
                </div>
            </div>
        </div>
    );
}