
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PostCard from '../components/PostCard';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/post/getPosts');
        const data = await res.json();

        if (res.ok) {
          setPosts(data.posts || []);
        }
      } catch (error) {
        console.log('Error fetching posts:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-white">

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-800">

        {/* Background Effects */}
        <div className="absolute -top-32 -left-32 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-24 text-center sm:py-32">

          <span className="rounded-full border border-teal-500/30 bg-teal-500/10 px-4 py-2 text-xs font-semibold tracking-wider text-teal-400 sm:text-sm">
            WELCOME TO BLOGSPACE
          </span>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
            Explore Ideas,
            <span className="block bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Learn Something New.
            </span>
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            Discover articles and tutorials about web development,
            software engineering, programming languages and technology.
            Learn, explore and grow your knowledge with every article.
          </p>

          <div className="mt-3 flex flex-wrap justify-center gap-4">

            <Link
              to="/search"
              className="rounded-lg bg-teal-500 px-6 py-3 text-sm font-semibold text-gray-950 transition-all hover:bg-teal-400 hover:shadow-lg hover:shadow-teal-500/20"
            >
              Explore Articles →
            </Link>

            <a
              href="#recent-posts"
              className="rounded-lg border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 transition-all hover:border-teal-500 hover:text-teal-400"
            >
              Recent Posts
            </a>

          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section
        id="recent-posts"
        className="mx-auto max-w-6xl px-5 py-16 sm:py-20"
      >

        {/* Section Heading */}
        <div className="mb-10 flex flex-col items-center gap-3 text-center">

          <span className="text-xs font-bold uppercase tracking-[0.2em] text-teal-400">
            Discover More
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Recent Articles
          </h2>

          <p className="max-w-xl text-sm leading-6 text-gray-400">
            Explore our latest articles, tutorials and insights.
          </p>

          <div className="mt-2 h-1 w-16 rounded-full bg-teal-500" />
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-10 text-center text-gray-400">
            Loading articles...
          </p>
        )}

        {/* Posts Grid */}
        {!loading && posts.length > 0 && (
          <>
            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                />
              ))}
            </div>

            {/* View All Posts */}
            <div className="mt-12 text-center">
              <Link
                to="/search"
                className="inline-flex items-center gap-2 rounded-lg border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 transition-all hover:border-teal-500 hover:bg-teal-500/10 hover:text-teal-400"
              >
                View All Articles
                <span>→</span>
              </Link>
            </div>
          </>
        )}

        {/* Empty State */}
        {!loading && posts.length === 0 && (
          <p className="py-10 text-center text-gray-400">
            No articles available yet.
          </p>
        )}

      </section>
    </main>
  );
}
