import { useState } from 'react';
import Sidebar from './components/Sidebar';
import RightPanel from './components/RightPanel';
import JournalFeed from './components/JournalFeed';
import ProfileView from './components/ProfileView';
import InquiriesView from './components/InquiriesView';
import LoginScreen from './components/LoginScreen';

const INITIAL_POSTS = [
  {
    id: 1,
    username: '@Jazzmien',
    avatar: '/images/PFP3.jpg',
    timeAgo: '5 hrs ago',
    tag: '#Random',
    caption:
        'Golden hour bouquet delivery wrapped in warm paper—capturing cozy evening aesthetics for my Memento journal.',
    image: '/images/Flowers.jpg',
    likes: '1.1k',
    comments: 125,
    reposts: 51,
    liked: false,
  },
  {
    id: 2,
    username: '@nomienom',
    avatar: '/images/PFP10.jpg',
    timeAgo: '12 hrs ago',
    tag: '#Commission',
    caption:
        'Pastel lavender & white floral arrangement commissioned for a graduation shoot this weekend!',
    image: '/images/Flowerrrr.jpg',
    likes: '2.3k',
    comments: 203,
    reposts: 100,
    liked: true,
  },
  {
    id: 3,
    username: '@imanewastaken',
    avatar: '/images/PFP5.jpg',
    timeAgo: '1 day ago',
    tag: '#Aquarium',
    caption:
        'Quiet afternoon watching jellyfish glow in the deep blue tanks—definitely one of my favorite photo walks.',
    image: '/images/AquariumDate.jpg',
    likes: '980',
    comments: 64,
    reposts: 22,
    liked: false,
  },
];

const INITIAL_INQUIRIES = [
  {
    id: 1,
    username: '@flowerlover',
    avatar: '/images/PFP1.jpg',
    message: 'Your designing is so pretty! Can I buy a bouquet from u? xoxo',
  },
  {
    id: 2,
    username: '@bdaygirl',
    avatar: '/images/PFP2.jpg',
    message:
        'Hello! Can I ask you how you manage your time with commissioning..',
  },
  {
    id: 3,
    username: '@grad2026',
    avatar: '/images/PFP4.jpg',
    message:
        'Hii!! I was wondering if I can hire you as our photographer for my graduation..',
  },
];

const ARCHIVE_MONTHS = {
  'June 2026': [
    '/images/archive-1.jpg',
    '/images/archive-2.jpg',
    '/images/archive-3.jpg',
    '/images/archive-4.jpg',
    '/images/archive-5.jpg',
    '/images/archive-6.jpg',
    '/images/archive-7.jpg',
  ],
  'July 2026': [
    '/images/archive-8.jpg',
    '/images/archive-9.jpg',
    '/images/archive-10.jpg',
    '/images/archive-11.jpg',
    '/images/archive-12.jpg',
    '/images/archive-13.jpg',
    '/images/archive-14.jpg',
  ],
  'August 2026': [
    '/images/archive-15.jpg',
    '/images/beach.jpg',
    '/images/picnic.jpg',
  ],
};

export default function App() {
  const [activeTab, setActiveTab] = useState('Journals');
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  const [profile, setProfile] = useState({
    name: 'Thea',
    username: '@AltheaKiel',
    subtitle: 'She/ her  |  20',
    bio: '2nd Year  |  SoM   Final Fantasy Enthusiast',
    avatar: '/images/Althea.jpg',
  });

  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [inquiries, setInquiries] = useState(INITIAL_INQUIRIES);

  const [newTag, setNewTag] = useState('#Journal');
  const [newCaption, setNewCaption] = useState('');
  const [newImage, setNewImage] = useState('/images/beach.jpg');

  const toggleLike = (id) => {
    setPosts((prev) =>
        prev.map((post) =>
            post.id === id ? { ...post, liked: !post.liked } : post
        )
    );
  };

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newCaption.trim()) return;
    setPosts((prev) => [
      {
        id: Date.now(),
        username: profile.username,
        avatar: profile.avatar,
        timeAgo: 'Just now',
        tag: newTag.startsWith('#') ? newTag : `#${newTag}`,
        caption: newCaption.trim(),
        image: newImage,
        likes: '1',
        comments: 0,
        reposts: 0,
        liked: true,
      },
      ...prev,
    ]);
    setNewCaption('');
    setIsPostModalOpen(false);
    setActiveTab('Journals');
  };

  const filteredPosts = posts.filter(
      (p) =>
          p.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
      <div className={darkMode ? 'dark' : ''}>
        <div className="flex min-h-screen flex-col bg-cream font-quicksand text-taupe transition-colors lg:h-screen lg:flex-row lg:overflow-hidden dark:bg-[#1b111a] dark:text-cream">
          {/* Left Column / Mobile Slide-Out Drawer + Header Search */}
          <Sidebar
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              profile={profile}
              onOpenLogin={() => setIsLoginOpen(true)}
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode(!darkMode)}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
          />

          {/* Center Main Content Area (scrolls independently; pb-24 clears floating button on mobile) */}
          <main className="min-w-0 flex-1 overflow-y-auto px-6 pt-5 pb-24 lg:px-8 lg:py-7">
            {activeTab === 'Journals' && (
                <JournalFeed posts={filteredPosts} onToggleLike={toggleLike} />
            )}

            {activeTab === 'Inquiries' && (
                <InquiriesView
                    inquiries={inquiries}
                    onAddInquiry={(inq) => setInquiries((prev) => [inq, ...prev])}
                />
            )}

            {activeTab === 'Archive' && (
                <div>
              <span className="mb-6 inline-block rounded-full bg-teal px-6 py-2 font-fredoka text-lg font-bold text-plum">
                Timeline ▼
              </span>
                  <div className="grid gap-8 md:grid-cols-2">
                    {Object.entries(ARCHIVE_MONTHS).map(([month, photos]) => (
                        <div key={month}>
                          <h2 className="mb-2 font-fredoka text-xl font-bold text-teal">
                            {month}
                          </h2>
                          <div className="grid grid-cols-3 border border-taupe-border">
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((slot) => {
                              const photoSrc = photos[slot];
                              return (
                                  <div
                                      key={slot}
                                      className="aspect-square border border-taupe-border/60 bg-cream dark:bg-[#2d1d2b]"
                                  >
                                    {photoSrc && (
                                        <img
                                            src={photoSrc}
                                            alt={`${month} archive ${slot + 1}`}
                                            className="h-full w-full object-cover"
                                        />
                                    )}
                                  </div>
                              );
                            })}
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
            )}

            {activeTab === 'Notifications' && (
                <div>
                  <h1 className="mb-6 font-fredoka text-3xl font-bold text-taupe dark:text-cream">
                    Notifications
                  </h1>
                  <div className="space-y-3">
                    <div className="rounded-2xl bg-card-cream p-4 text-sm font-semibold text-plum-dark dark:bg-[#2d1d2b] dark:text-cream">
                      ♥ <span className="text-teal">@flowerlover</span> liked your
                      #Commission bouquet post.
                    </div>
                    <div className="rounded-2xl bg-card-cream p-4 text-sm font-semibold text-plum-dark dark:bg-[#2d1d2b] dark:text-cream">
                      💬 <span className="text-teal">@grad2026</span> sent you a new
                      photography inquiry.
                    </div>
                  </div>
                </div>
            )}

            {activeTab === 'Profile' && (
                <ProfileView
                    profile={profile}
                    setProfile={setProfile}
                    posts={posts}
                />
            )}

            {activeTab === 'Settings' && (
                <div className="space-y-6">
                  <div>
                    <h1 className="mb-4 font-fredoka text-3xl font-bold text-taupe dark:text-cream">
                      Settings
                    </h1>
                    <div className="space-y-4 pl-2">
                      <div>
                        <h2 className="mb-1 text-lg font-bold text-taupe dark:text-cream">
                          Account Information
                        </h2>
                        <button
                            onClick={() => setActiveTab('Profile')}
                            className="w-full max-w-md rounded-xl bg-taupe-border/80 px-4 py-2 text-left text-sm font-semibold text-cream transition hover:bg-plum"
                        >
                          Edit profile name, username &amp; avatar
                        </button>
                      </div>
                      <div>
                        <h2 className="mb-1 text-lg font-bold text-taupe dark:text-cream">
                          Appearance
                        </h2>
                        <button
                            onClick={() => setDarkMode(!darkMode)}
                            className="w-full max-w-md rounded-xl bg-taupe-border/80 px-4 py-2 text-left text-sm font-semibold text-cream transition hover:bg-plum"
                        >
                          Switch to {darkMode ? 'Light Cream Mode' : 'Dark Mode'}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-taupe-border pt-5">
                    <h2 className="mb-3 font-fredoka text-2xl font-bold text-taupe dark:text-cream">
                      Account Settings
                    </h2>
                    <button
                        onClick={() => setIsLoginOpen(true)}
                        className="rounded-full bg-plum px-5 py-2 text-xs font-bold text-cream hover:bg-plum-dark"
                    >
                      Open Login / Switch Account
                    </button>
                  </div>
                </div>
            )}
          </main>

          {/* Right Column: Search, Trending Blogs & Post Memento */}
          <RightPanel
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onOpenPostModal={() => setIsPostModalOpen(true)}
          />

          {/* Post Memento Modal */}
          {isPostModalOpen && (
              <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
                <div className="w-full max-w-md rounded-3xl border-2 border-taupe-border bg-cream p-6 shadow-xl dark:border-plum-muted/40 dark:bg-[#231722]">
                  <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-fredoka text-2xl font-bold text-plum dark:text-cream">
                      Post Memento
                    </h2>
                    <button
                        onClick={() => setIsPostModalOpen(false)}
                        className="text-sm font-bold text-plum dark:text-cream"
                    >
                      ✕
                    </button>
                  </div>
                  <form onSubmit={handleCreatePost} className="space-y-3">
                    <input
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        placeholder="#Tag (e.g. #Random)"
                        className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-sm font-semibold text-plum-dark dark:bg-[#2d1d2b] dark:text-cream"
                    />
                    <textarea
                        rows="3"
                        value={newCaption}
                        onChange={(e) => setNewCaption(e.target.value)}
                        placeholder="Write your journal caption..."
                        className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-sm font-medium text-plum-dark dark:bg-[#2d1d2b] dark:text-cream"
                    />
                    <input
                        type="text"
                        value={newImage}
                        onChange={(e) => setNewImage(e.target.value)}
                        placeholder="/images/filename.jpg"
                        className="w-full rounded-xl border border-taupe-border bg-card-cream px-3 py-2 text-xs text-plum-dark dark:bg-[#2d1d2b] dark:text-cream"
                    />
                    <button
                        type="submit"
                        className="w-full rounded-full bg-teal py-2.5 font-fredoka text-sm font-bold text-cream"
                    >
                      Publish Post
                    </button>
                  </form>
                </div>
              </div>
          )}

          {/* Full-Screen Floral Login Modal */}
          <LoginScreen
              isOpen={isLoginOpen}
              onClose={() => setIsLoginOpen(false)}
              onLoginSuccess={(email) =>
                  setProfile((prev) => ({
                    ...prev,
                    username: `@${email.split('@')[0]}`,
                  }))
              }
          />
        </div>
      </div>
  );
}