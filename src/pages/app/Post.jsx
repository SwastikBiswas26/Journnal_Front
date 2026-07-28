import { useState, useEffect } from "react";
import { FaRegHeart, FaHeart, FaLock, FaGlobe, FaTrash } from "react-icons/fa";
import { toggleReaction, updateJournalPrivacy, deleteJournal } from "../../api/journalApi";

const Post = ({ post, isOwner = false, onPostUpdate, onPostDelete }) => {
  const defaultMsg =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur labore at ut mollitia harum rem cupiditate quaerat modi alias cum!";

  const postContent = post?.content || defaultMsg;
  const authorName = post?.author_username || "Anonymous";
  const postTitle = post?.title && post?.title !== "Untitled Journal" ? post.title : null;
  const initialLikes = post?.total_reactions ?? (post?.reaction_counts?.like || 0);
  const initialUserLiked = post?.user_reaction === "like" || Boolean(post?.user_has_liked);
  const isPublic = post?.is_public ?? true;

  const [isLiked, setIsLiked] = useState(initialUserLiked);
  const [noOfLike, setNoOfLike] = useState(initialLikes);
  const [privacyStatus, setPrivacyStatus] = useState(isPublic);

  useEffect(() => {
    if (post) {
      setIsLiked(post.user_reaction === "like" || Boolean(post.user_has_liked));
      setNoOfLike(post.total_reactions ?? (post.reaction_counts?.like || 0));
      setPrivacyStatus(post.is_public ?? true);
    }
  }, [post]);

  const handleLike = async () => {
    const prevLiked = isLiked;
    const prevCount = noOfLike;

    // Optimistic UI update
    setIsLiked(!prevLiked);
    setNoOfLike(prevLiked ? Math.max(0, prevCount - 1) : prevCount + 1);

    if (post?.id) {
      const res = await toggleReaction(post.id, "like");
      if (res.success && res.data) {
        setNoOfLike(res.data.total_reactions);
        setIsLiked(res.data.user_reaction === "like");
      } else {
        // Revert on failure
        setIsLiked(prevLiked);
        setNoOfLike(prevCount);
      }
    }
  };

  const handlePrivacyToggle = async () => {
    if (!post?.id) return;
    const newPrivacy = !privacyStatus;
    setPrivacyStatus(newPrivacy);
    const res = await updateJournalPrivacy(post.id, newPrivacy);
    if (res.success && onPostUpdate) {
      onPostUpdate(res.data);
    }
  };

  const handleDelete = async () => {
    if (!post?.id) return;
    if (window.confirm("Are you sure you want to delete this journal post?")) {
      const res = await deleteJournal(post.id);
      if (res.success && onPostDelete) {
        onPostDelete(post.id);
      }
    }
  };

  return (
    <div className="w-full min-h-46 flex border-b border-white/20 text-white/50">
      <div className="flex justify-center items-start p-2">
        <img
          src="/FareRent.svg"
          alt="a"
          className="w-10 aspect-square rounded-full"
        />
      </div>
      <div className="w-full flex flex-col justify-center items-center">
        <div className="w-full flex justify-between items-center px-2 pt-2 text-xs text-white/60">
          <span className="font-semibold text-white/90">@{authorName}</span>
          <div className="flex items-center gap-2">
            {isOwner && (
              <>
                <button
                  onClick={handlePrivacyToggle}
                  className="flex items-center gap-1 hover:text-white cursor-pointer px-1 py-0.5 rounded border border-white/10"
                  title="Toggle Privacy"
                >
                  {privacyStatus ? (
                    <>
                      <FaGlobe className="text-blue-400 text-xs" /> Public
                    </>
                  ) : (
                    <>
                      <FaLock className="text-yellow-400 text-xs" /> Private
                    </>
                  )}
                </button>
                <button
                  onClick={handleDelete}
                  className="hover:text-red-400 cursor-pointer p-1"
                  title="Delete Post"
                >
                  <FaTrash className="text-xs" />
                </button>
              </>
            )}
            {!isOwner && (
              <span className="flex items-center gap-1 text-white/40">
                {privacyStatus ? <FaGlobe className="text-xs" /> : <FaLock className="text-xs" />}
              </span>
            )}
          </div>
        </div>

        {postTitle && (
          <div className="w-full px-2 pt-1 font-semibold text-white/90 text-sm">
            {postTitle}
          </div>
        )}

        <div className="w-full bg-amber-500/0 flex text-white/80 p-2">
          <textarea
            value={postContent}
            readOnly
            rows={2}
            className="w-full flex flex-start rounded-xl border border-white/20 px-2 pt-2 pb-10 tracking-wide outline-none resize-none scrollbar-none [&::-webkit-scrollbar]:hidden"
          />
        </div>

        <div className="w-full flex justify-between items-center px-2 pb-2">
          <button
            className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl p-2 cursor-pointer"
            onClick={handleLike}
          >
            <span>
              {isLiked ? (
                <FaHeart className="text-red-600" />
              ) : (
                <FaRegHeart />
              )}
            </span>
            <span>{noOfLike}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Post;
