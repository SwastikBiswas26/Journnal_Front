import { useRef } from "react";
import { IoIosArrowDown } from "react-icons/io";
import Post from "./Post";

const MyJournals = () => {
  const textareaRef = useRef(null);

  const handleInput = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      // 1. Reset the height to 'auto' first so it can shrink if text is deleted
      textarea.style.height = "auto";

      // 2. Set the height to match the internal scroll height of the text
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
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
              placeholder="What's on your mind ?"
              onInput={handleInput}
              rows={1}
              className="w-full flex flex-start rounded-xl border border-white/20 px-2 pt-2 pb-30 tracking-wide outline-none resize-none scrollbar-none [&::-webkit-scrollbar]:hidden"
            />
          </div>
          <div className="w-full flex justify-between items-center px-2 pb-2">
            <button className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-2 cursor-pointer">
              <span>Share As</span>
              <IoIosArrowDown />
            </button>
            <button className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-2 cursor-pointer">
              Post
            </button>
          </div>
        </div>
      </div>
      {/* Comm Posts */}
      <div className="h-110 overflow-y-auto [&::-webkit-scrollbar]:hidden">
        <Post />
        <Post />
        <Post />
        <Post />
        <Post />
        <Post />
        <Post />
      </div>
    </div>
  );
};

export default MyJournals;
