import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaUserCircle } from "react-icons/fa";
import Post from "./Post";
import { fetchFeed } from "../../api/journalApi";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFeed = async () => {
    setLoading(true);
    const res = await fetchFeed();
    setLoading(false);
    if (res.success && Array.isArray(res.data)) {
      setPosts(res.data);
    }
  };

  useEffect(() => {
    loadFeed();
  }, []);

  return (
    <div className="w-full h-full border-x-2 border-white/20 overflow-y-auto [&::-webkit-scrollbar]:hidden flex flex-col">
      {/* Top Header Bar with Go to user profile button */}
      <div className="w-full border-b border-white/20 p-3 flex justify-between items-center text-white bg-white/5">
        <span className="text-sm font-semibold tracking-wide text-white/80">Community Feed</span>
        <Link
          to="/app/profile"
          className="flex items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-3 cursor-pointer hover:bg-white/10 text-xs transition"
        >
          <FaUserCircle className="text-sm text-blue-400" />
          <span>Go to user profile</span>
        </Link>
      </div>

      <div className="w-full flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden">
        {loading ? (
          <div className="p-8 text-center text-white/50">Loading community journals...</div>
        ) : posts.length > 0 ? (
          posts.map((post) => <Post key={post.id || post._id} post={post} />)
        ) : (
          <div className="p-8 text-center text-white/50">
            No public community journals yet. Be the first to publish one in "My Journals"!
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
