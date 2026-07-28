import { useRef, useState, useEffect } from "react";
import { IoIosArrowDown } from "react-icons/io";
import { FaGlobe, FaLock } from "react-icons/fa";
import Post from "./Post";
import { fetchMyJournals, createJournal } from "../../api/journalApi";

const MyJournals = () => {
  const textareaRef = useRef(null);
  const [content, setContent] = useState("");
  const [isPublic, setIsPublic] = useState(false);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);

  const loadMyPosts = async () => {
    setLoading(true);
    const res = await fetchMyJournals();
    setLoading(false);
    if (res.success && Array.isArray(res.data)) {
      setPosts(res.data);
    }
  };

  useEffect(() => {
    loadMyPosts();
  }, []);

  const handleInput = (e) => {
    setContent(e.target.value);
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  };

  const handleCreatePost = async () => {
    if (!content.trim()) return;
    setPosting(true);

    // Default title from first few words or "Journal Entry"
    const firstLine = content.trim().split("\n")[0];
    const derivedTitle = firstLine.length > 30 ? firstLine.slice(0, 30) + "..." : firstLine;

    const res = await createJournal({
      title: derivedTitle || "Journal Entry",
      content: content.trim(),
      is_public: isPublic,
      tags: [],
    });

    setPosting(false);
    if (res.success) {
      setContent("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "auto";
      }
      loadMyPosts();
    } else {
      alert(res.error || "Failed to create journal post");
    }
  };

  const handlePostUpdate = (updatedPost) => {
    setPosts((prev) =>
      prev.map((p) => ((p.id || p._id) === (updatedPost.id || updatedPost._id) ? updatedPost : p))
    );
  };

  const handlePostDelete = (deletedId) => {
    setPosts((prev) => prev.filter((p) => (p.id || p._id) !== deletedId));
  };

  return (
    <div className="w-full h-full border-x-2 border-white/20 scroll-auto">
      <div className="w-full min-h-44 flex border-b border-white/20 text-white">
        <div className="flex justify-center items-start p-2">
          <img
            src="/FareRent.svg"
            alt="a"
            className="w-10 aspect-square rounded-full"
          />
        </div>
        <div className="w-full flex flex-col justify-center items-center">
          <div className="w-full bg-amber-500/0 flex text-white/80 p-2">
            <textarea
              ref={textareaRef}
              value={content}
              onChange={handleInput}
              placeholder="What's on your mind ?"
              rows={1}
              className="w-full flex flex-start rounded-xl border border-white/20 px-2 pt-2 pb-30 tracking-wide outline-none resize-none scrollbar-none [&::-webkit-scrollbar]:hidden"
            />
          </div>
          <div className="w-full flex justify-between items-center px-2 pb-2">
            <button
              type="button"
              onClick={() => setIsPublic(!isPublic)}
              className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-2 cursor-pointer hover:bg-white/10"
              title="Click to toggle Public / Private"
            >
              {isPublic ? (
                <>
                  <FaGlobe className="text-blue-400 text-xs" />
                  <span>Public</span>
                </>
              ) : (
                <>
                  <FaLock className="text-yellow-400 text-xs" />
                  <span>Private</span>
                </>
              )}
              <IoIosArrowDown />
            </button>
            <button
              type="button"
              disabled={posting || !content.trim()}
              onClick={handleCreatePost}
              className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-2 cursor-pointer hover:bg-white/10 disabled:opacity-50"
            >
              {posting ? "Posting..." : "Post"}
            </button>
          </div>
        </div>
      </div>
      {/* Comm Posts */}
      <div className="h-110 overflow-y-auto [&::-webkit-scrollbar]:hidden">
        {loading ? (
          <div className="p-8 text-center text-white/50">Loading your journals...</div>
        ) : posts.length > 0 ? (
          posts.map((post) => (
            <Post
              key={post.id || post._id}
              post={post}
              isOwner={true}
              onPostUpdate={handlePostUpdate}
              onPostDelete={handlePostDelete}
            />
          ))
        ) : (
          <div className="p-8 text-center text-white/50">
            You have no journal entries yet. Write your first thought above!
          </div>
        )}
      </div>
    </div>
  );
};

export default MyJournals;
