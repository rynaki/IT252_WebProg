import { useState } from 'react';

const PROFILE_GALLERY = {
    Posts: [
        { id: 'p1', src: '/images/post1.jpg', alt: 'Journal post 1' },
        { id: 'p2', src: '/images/post2.jpg', alt: 'Journal post 2' },
        { id: 'p3', src: '/images/GradPic.jpg', alt: 'Graduation shoot' },
        { id: 'p4', src: '/images/GradPic2.jpg', alt: 'Graduation portrait' },
        { id: 'p5', src: '/images/picnic.jpg', alt: 'Afternoon picnic' },
        { id: 'p6', src: '/images/museum.jpg', alt: 'Museum visit' },
    ],
    Works: [
        { id: 'w1', src: '/images/Photogpraph.jpg', alt: 'Photography work' },
        { id: 'w2', src: '/images/blue1.jpg', alt: 'Blue aesthetic study 1' },
        { id: 'w3', src: '/images/blue2.jpg', alt: 'Blue aesthetic study 2' },
        { id: 'w4', src: '/images/blue3.jpg', alt: 'Blue aesthetic study 3' },
        { id: 'w5', src: '/images/fall.jpg', alt: 'Autumn palette' },
        { id: 'w6', src: '/images/china.jpg', alt: 'Travel photography' },
    ],
    Likes: [
        { id: 'l1', src: '/images/miffy.jpg', alt: 'Miffy aesthetic' },
        { id: 'l2', src: '/images/meimei.jpg', alt: 'Cute moment' },
        { id: 'l3', src: '/images/proposal.jpg', alt: 'Floral arrangement' },
    ],
    Tagged: [
        { id: 't1', src: '/images/beach.jpg', alt: 'Beach trip' },
        { id: 't2', src: '/images/AquariumDate.jpg', alt: 'Aquarium date' },
    ],
    Saved: [
        { id: 's1', src: '/images/Flowers.jpg', alt: 'Saved bouquet inspo' },
        { id: 's2', src: '/images/Flowerrrr.jpg', alt: 'Saved pastel bouquet' },
    ],
    Replies: [
        { id: 'r1', src: '/images/IDK.jpg', alt: 'Reply attachment' },
    ],
};

export default function ProfileView({ profile, setProfile, posts }) {
    const [profileTab, setProfileTab] = useState('Posts');
    const [isEditing, setIsEditing] = useState(false);

    const [nameInput, setNameInput] = useState(profile.name);
    const [usernameInput, setUsernameInput] = useState(profile.username);
    const [subtitleInput, setSubtitleInput] = useState(profile.subtitle);
    const [bioInput, setBioInput] = useState(profile.bio);
    const [avatarInput, setAvatarInput] = useState(profile.avatar);

    const tabs = ['Posts', 'Works', 'Likes', 'Tagged', 'Saved', 'Replies'];

    // Include any newly created posts authored by the current profile user at the top of Posts
    const userCreatedPosts = posts
        .filter((post) => post.username === profile.username)
        .map((post) => ({
            id: post.id,
            src: post.image,
            alt: post.caption,
        }));

    const currentPhotos =
        profileTab === 'Posts'
            ? [...userCreatedPosts, ...PROFILE_GALLERY.Posts]
            : PROFILE_GALLERY[profileTab] || [];

    const openEditor = () => {
        setNameInput(profile.name);
        setUsernameInput(profile.username);
        setSubtitleInput(profile.subtitle);
        setBioInput(profile.bio);
        setAvatarInput(profile.avatar);
        setIsEditing(true);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
            if (typeof reader.result === 'string') {
                setAvatarInput(reader.result);
            }
        };
        reader.readAsDataURL(file);
    };

    const handleSaveProfile = (e) => {
        e.preventDefault();
        const formattedUsername = usernameInput.startsWith('@')
            ? usernameInput.trim()
            : `@${usernameInput.trim()}`;

        setProfile({
            ...profile,
            name: nameInput.trim() || 'Thea',
            username: formattedUsername || '@AltheaKiel',
            subtitle: subtitleInput.trim(),
            bio: bioInput.trim(),
            avatar: avatarInput.trim() || profile.avatar,
        });
        setIsEditing(false);
    };

    return (
        <div>
            {/* Top Profile Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div className="flex items-center gap-5">
                    <img
                        src={profile.avatar}
                        alt={profile.name}
                        className="h-24 w-24 shrink-0 rounded-full border-2 border-plum object-cover shadow-sm"
                    />

                    <div>
                        <div className="flex flex-wrap items-baseline gap-2">
                            <h1 className="font-fredoka text-3xl font-bold text-plum dark:text-cream">
                                {profile.name}
                            </h1>
                            <span className="text-sm font-semibold text-taupe-border">
                {profile.username}
              </span>
                        </div>
                        <p className="text-xs font-semibold text-taupe dark:text-plum-muted">
                            {profile.subtitle}
                        </p>

                        {/* Stats Row */}
                        <div className="mt-2 flex gap-5 text-xs font-bold text-taupe dark:text-cream/80">
                            <span>100 posts</span>
                            <span>2.4k followers</span>
                            <span>587 following</span>
                        </div>

                        {/* Bio */}
                        <p className="mt-2 text-xs font-bold text-teal">{profile.bio}</p>
                    </div>
                </div>

                {/* Edit Profile Button */}
                <button
                    onClick={openEditor}
                    className="self-start rounded-xl bg-taupe px-4 py-2 text-xs font-bold text-cream shadow-sm transition hover:bg-plum"
                >
                    Edit Profile
                </button>
            </div>

            {/* Sub-Tabs Row */}
            <div className="mt-6 flex flex-wrap justify-center gap-6 border-b border-taupe-border/50 pb-3 dark:border-plum-muted/30">
                {tabs.map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setProfileTab(tab)}
                        className={`font-fredoka text-sm font-bold transition ${
                            profileTab === tab
                                ? 'text-teal'
                                : 'text-taupe hover:text-plum dark:text-plum-muted'
                        }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* 3-Column Photo Grid */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {currentPhotos.map((photo) => (
                    <div
                        key={photo.id}
                        className="aspect-[3/4] overflow-hidden rounded-2xl shadow-sm"
                    >
                        <img
                            src={photo.src}
                            alt={photo.alt}
                            className="h-full w-full object-cover transition duration-300 hover:scale-105"
                        />
                    </div>
                ))}
            </div>

            {/* Edit Profile Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
                    <div className="w-full max-w-md rounded-3xl border-2 border-taupe-border bg-cream p-6 shadow-xl dark:border-plum-muted/40 dark:bg-[#231722]">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 className="font-fredoka text-2xl font-bold text-plum dark:text-cream">
                                Edit Profile
                            </h2>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="rounded-full px-2.5 py-1 text-sm font-bold text-plum hover:bg-card-cream dark:text-cream"
                            >
                                ✕
                            </button>
                        </div>

                        <form onSubmit={handleSaveProfile} className="space-y-3.5">
                            {/* Avatar Preview + Upload */}
                            <div className="flex items-center gap-4">
                                <img
                                    src={avatarInput}
                                    alt="Preview"
                                    className="h-16 w-16 rounded-full border-2 border-plum object-cover"
                                />
                                <div className="flex-1">
                                    <label className="mb-1 block text-xs font-bold text-plum dark:text-cream">
                                        Change Profile Photo
                                    </label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileUpload}
                                        className="w-full text-xs text-taupe file:mr-2 file:rounded-full file:border-0 file:bg-plum file:px-3 file:py-1 file:text-xs file:font-bold file:text-cream"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-bold text-plum dark:text-cream">
                                    Profile Image URL (optional)
                                </label>
                                <input
                                    type="text"
                                    value={avatarInput}
                                    onChange={(e) => setAvatarInput(e.target.value)}
                                    className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-xs font-medium text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="mb-1 block text-xs font-bold text-plum dark:text-cream">
                                        Display Name
                                    </label>
                                    <input
                                        type="text"
                                        value={nameInput}
                                        onChange={(e) => setNameInput(e.target.value)}
                                        className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-sm font-semibold text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                                    />
                                </div>

                                <div>
                                    <label className="mb-1 block text-xs font-bold text-plum dark:text-cream">
                                        Username
                                    </label>
                                    <input
                                        type="text"
                                        value={usernameInput}
                                        onChange={(e) => setUsernameInput(e.target.value)}
                                        className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-sm font-semibold text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-bold text-plum dark:text-cream">
                                    Pronouns &amp; Age
                                </label>
                                <input
                                    type="text"
                                    value={subtitleInput}
                                    onChange={(e) => setSubtitleInput(e.target.value)}
                                    className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-sm font-medium text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                                />
                            </div>

                            <div>
                                <label className="mb-1 block text-xs font-bold text-plum dark:text-cream">
                                    Bio
                                </label>
                                <input
                                    type="text"
                                    value={bioInput}
                                    onChange={(e) => setBioInput(e.target.value)}
                                    className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-sm font-medium text-plum-dark focus:border-plum focus:outline-none dark:border-plum-muted/40 dark:bg-[#2d1d2b] dark:text-cream"
                                />
                            </div>

                            <div className="flex justify-end gap-2 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="rounded-full border border-taupe-border px-4 py-2 text-xs font-bold text-taupe"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="rounded-full bg-plum px-5 py-2 text-xs font-bold text-cream hover:bg-plum-dark"
                                >
                                    Save Changes
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}