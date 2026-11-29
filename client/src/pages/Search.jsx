import { Button, Select, Spinner, TextInput } from "flowbite-react";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PostCard from "../components/PostCard";

export default function Search() {
  const location = useLocation();
  const navigate = useNavigate();

  const [sidebarData, setSidebarData] = useState({
    searchTerm: "",
    sort: "desc",
    category: "uncategorized",
  });

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [error, setError] = useState(false);

  // Read filters from URL and fetch posts
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);

    const searchTermFromUrl = urlParams.get("searchTerm") || "";
    const sortFromUrl = urlParams.get("sort") || "desc";
    const categoryFromUrl = urlParams.get("category") || "uncategorized";

    setSidebarData({
      searchTerm: searchTermFromUrl,
      sort: sortFromUrl,
      category: categoryFromUrl,
    });

    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(false);

        const res = await fetch(`/api/post/getposts?${urlParams.toString()}`);

        if (!res.ok) {
          throw new Error("Failed to fetch posts");
        }

        const data = await res.json();
        const fetchedPosts = data.posts || [];

        setPosts(fetchedPosts);
        setShowMore(fetchedPosts.length === 9);
      } catch (err) {
        console.error("Error fetching posts:", err);
        setPosts([]);
        setShowMore(false);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [location.search]);

  // Handle filter changes
  const handleChange = (e) => {
    const { id, value } = e.target;

    setSidebarData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Apply filters
  const handleSubmit = (e) => {
    e.preventDefault();

    const urlParams = new URLSearchParams();

    if (sidebarData.searchTerm.trim()) {
      urlParams.set("searchTerm", sidebarData.searchTerm.trim());
    }

    urlParams.set("sort", sidebarData.sort);
    urlParams.set("category", sidebarData.category);

    navigate(`/search?${urlParams.toString()}`);
  };

  // Load more posts
  const handleShowMore = async () => {
    try {
      setLoadingMore(true);

      const urlParams = new URLSearchParams(location.search);
      urlParams.set("startIndex", posts.length);

      const res = await fetch(`/api/post/getposts?${urlParams.toString()}`);

      if (!res.ok) {
        throw new Error("Failed to load more posts");
      }

      const data = await res.json();
      const newPosts = data.posts || [];

      setPosts((prevPosts) => [...prevPosts, ...newPosts]);
      setShowMore(newPosts.length === 9);
    } catch (err) {
      console.error("Error loading more posts:", err);
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <main className="min-h-screen flex flex-col md:flex-row bg-gray-50 dark:bg-gray-950">
      {/* Sidebar */}
      <aside className="w-600px md:w-80 md:min-h-screen p-5 sm:p-7 border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">
          Search Filters
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Search Term */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="searchTerm"
              className="font-semibold text-gray-700 dark:text-gray-200"
            >
              Search Term
            </label>

            <TextInput
              id="searchTerm"
              type="text"
              placeholder="Search posts..."
              value={sidebarData.searchTerm}
              onChange={handleChange}
            />
          </div>

          {/* Sort */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="sort"
              className="font-semibold text-gray-700 dark:text-gray-200"
            >
              Sort By
            </label>

            <Select id="sort" value={sidebarData.sort} onChange={handleChange}>
              <option value="desc">Latest</option>
              <option value="asc">Oldest</option>
            </Select>
          </div>

          {/* Category */}
          <div className="flex flex-col gap-2">
            <label
              htmlFor="category"
              className="font-semibold text-gray-700 dark:text-gray-200"
            >
              Category
            </label>

            <Select
              id="category"
              value={sidebarData.category}
              onChange={handleChange}
            >
              <option value="uncategorized">Uncategorized</option>
              <option value="reactjs">React.js</option>
              <option value="nextjs">Next.js</option>
              <option value="javascript">JavaScript</option>
            </Select>
          </div>

          {/* Apply Filters */}
          <Button
            type="submit"
            className="w-full !bg-gradient-to-r !from-purple-500 !to-pink-500 !text-white hover:!from-purple-600 hover:!to-pink-600"
          >
            Apply Filters
          </Button>
        </form>
      </aside>

      {/* Search Results */}
      <section className="flex-1 min-w-0 p-5 sm:p-7 lg:p-10">
        <div className="border-b border-gray-200 dark:border-gray-700  mb-6">
          <h1 className="text-2xl mb-3  sm:text-3xl font-semibold text-gray-800 dark:text-white">
            Posts Results
          </h1>
        </div>

        {/* Posts */}
        <div className="flex flex-wrap justify-center md:justify-start gap-5">
          {loading && (
            <div className="w-full flex justify-center py-16">
              <Spinner size="xl" />
            </div>
          )}

          {!loading && error && (
            <p className="w-full text-center text-red-500 py-10">
              Something went wrong while fetching posts.
            </p>
          )}

          {!loading && !error && posts.length === 0 && (
            <p className="w-full text-center text-gray-500 dark:text-gray-400 py-10">
              No posts found.
            </p>
          )}

          {!loading &&
            !error &&
            posts.map((post) => <PostCard key={post._id} post={post} />)}
        </div>

        {/* Show More */}
        {showMore && !loading && !error && (
          <div className="flex justify-center mt-10">
            <button
              onClick={handleShowMore}
              disabled={loadingMore}
              className="font-semibold text-purple-600 dark:text-purple-400 hover:underline disabled:opacity-50"
            >
              {loadingMore ? "Loading..." : "Show More"}
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
