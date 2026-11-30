import { Button, Spinner } from "flowbite-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import PostCard from "../components/PostCard";
export default function PostPage() {
  const { postSlug } = useParams();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [post, setPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState([]);
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        setError(false);

        const res = await fetch(
          `/api/post/getposts?slug=${encodeURIComponent(postSlug)}`,
        );

        const data = await res.json();

        if (!res.ok || !data.posts || data.posts.length === 0) {
          setError(true);
          setPost(null);
          return;
        }

        setPost(data.posts[0]);
      } catch (err) {
        console.error("Error fetching post:", err);
        setError(true);
        setPost(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postSlug]);

  useEffect(() => {
    const fetchRecentPosts = async () => {
      try {
        const res = await fetch("/api/post/getposts?limit=3");

        const data = await res.json();

        if (res.ok) {
          setRecentPosts(data.posts || []);
        }
      } catch (error) {
        console.log("Error fetching recent posts:", error.message);
      }
    };

    fetchRecentPosts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-950">
        <Spinner size="xl" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen gap-4 bg-gray-100 dark:bg-gray-950">
        <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-200">
          Post not found
        </h2>
        <Link to="/">
          <Button color="purple">Go to Home</Button>
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-950 transition-colors duration-300">
      <article className="max-w-5xl mx-auto">
        {/* Post Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-center leading-tight text-gray-900 dark:text-white mt-6 mb-6">
          {post.title}
        </h1>

        {/* Category */}
        <div className="flex justify-center">
          <Link to={`/search?category=${encodeURIComponent(post.category)}`}>
            <Button color="purple" pill size="xs" className="font-medium">
              {post.category}
            </Button>
          </Link>
        </div>

        {/* Published Date and Author */}
        <div className="flex flex-wrap justify-center items-center gap-3 mt-6 mb-8 text-sm text-gray-600 dark:text-gray-400">
          <span>
            📅{"Published: "}
            {new Date(post.createdAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>

          <span className="text-gray-400 dark:text-gray-600">•</span>

          <span>
            📅{"Updated: "}
            {new Date(post.updatedAt).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </div>

        {/* Post Image */}
        <div className="w-full mb-10">
          <img
            src={post.image}
            alt={post.title}
            className="w-full max-h-[550px] object-cover rounded-xl border border-gray-200 dark:border-gray-800 shadow-md"
          />
        </div>

        {/* Post Content */}
        <section className="max-w-4xl mx-auto w-full mt-4 mb-12 bg-white dark:bg-gray-900 p-5 sm:p-8 lg:p-10 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
          <div
            className="post-content text-[16px] sm:text-[17px] leading-8 sm:leading-9 text-gray-700 dark:text-gray-300 tracking-[0.01em]"
            dangerouslySetInnerHTML={{
              __html: post.content || "",
            }}
          />
        </section>
      </article>

      {/* Recent Articles */}
      {recentPosts.length > 0 && (
        <section className="mx-auto mt-12 mb-10 max-w-6xl px-4">
          {/* Section Heading */}
          <div className="mb-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
              Recent Articles
            </h2>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Explore more articles from our blog.
            </p>
          </div>

          {/* Recent Posts */}
          <div className="flex flex-wrap justify-center gap-6">
            {recentPosts.map((recentPost) => (
              <PostCard key={recentPost._id} post={recentPost} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
