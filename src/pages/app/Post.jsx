import { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";

const Post = () => {
  const msg =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur labore at ut mollitia harum rem cupiditate quaerat modi alias cum!";

  const [isLiked, setIsLiked] = useState(false);
  const [noOfLike, SetNoOfLike] = useState(0);

  const handleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      SetNoOfLike((prev) => prev - 1);
    } else {
      SetNoOfLike((prev) => prev + 1);
      setIsLiked(true);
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
        <div className="w-full bg-amber-500/0 flex text-white/80 p-2">
          <textarea
            value={msg}
            rows={1}
            className="w-full flex flex-start rounded-xl border border-white/20 px-2 pt-2 pb-30 tracking-wide outline-none resize-none scrollbar-none [&::-webkit-scrollbar]:hidden"
          />
        </div>
        {isLiked ? (
          <div className="w-full flex justify-between items-center px-2 pb-2">
            <button
              className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl p-2 cursor-pointer"
              onClick={handleLike}
            >
              <span>
                <FaHeart className="text-red-600" />
              </span>
              <span>{noOfLike}</span>
            </button>
          </div>
        ) : (
          <div className="w-full flex justify-between items-center px-2 pb-2">
            <button
              className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl p-2 cursor-pointer"
              onClick={handleLike}
            >
              <span>
                <FaRegHeart />
              </span>
              <span>{noOfLike}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Post;
