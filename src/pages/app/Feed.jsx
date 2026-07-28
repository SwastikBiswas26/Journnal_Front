import Post from "./Post";

const Feed = () => {
  return (
    <div className="w-full h-full border-x-2 border-white/20 overflow-y-auto [&::-webkit-scrollbar]:hidden">
      {/* Comm Posts */}
      {/* className="h-110 overflow-y-auto [&::-webkit-scrollbar]:hidden" */}
      <Post />
      <Post />
      <Post />
      <Post />
      <Post />
      <Post />
    </div>
  );
};

export default Feed;
