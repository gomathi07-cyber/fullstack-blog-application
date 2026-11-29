
import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <div className="group relative w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 sm:w-[350px]">

      {/* Post Image */}
      <Link to={`/post/${post.slug}`}>
        <img
          src={post.image}
          alt={post.title || 'Post cover'}
          className="h-[220px] w-full object-cover transition-all duration-300 group-hover:scale-105"
        />
      </Link>

      {/* Post Details */}
      <div className="flex flex-col gap-3 p-4">

        {/* Post Title */}
        <Link to={`/post/${post.slug}`}>
          <h3 className="line-clamp-2 text-lg font-semibold text-gray-900 transition-colors group-hover:text-teal-600 dark:text-white dark:group-hover:text-teal-400">
            {post.title}
          </h3>
        </Link>

        {/* Category */}
        <span className="w-fit rounded-md bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700 dark:bg-teal-900/40 dark:text-teal-300">
          {post.category}
        </span>

        {/* Read Article */}
        <Link
          to={`/post/${post.slug}`}
          className="mt-1 inline-flex items-center justify-center rounded-lg border border-teal-600 px-4 py-2 text-sm font-medium text-teal-600 transition-all duration-300 hover:bg-teal-600 hover:text-white dark:border-teal-400 dark:text-teal-400 dark:hover:bg-teal-500 dark:hover:text-white"
        >
          Read article →
        </Link>

      </div>
    </div>
  );
}
