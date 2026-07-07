// import React from "react";

const Post = () => {
  const msg =
    "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Pariatur labore at ut mollitia harum rem cupiditate quaerat modi alias cum!";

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
        <div className="w-full flex justify-between items-center px-2 pb-2">
          <button className="flex justify-center items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-2">
            <span>Share As</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Post;
