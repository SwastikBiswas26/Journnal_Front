import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const isCommunityActive = location.pathname === "/app";
  const isMyJournalActive = location.pathname === "/app/myjournal";
  const isProfileActive = location.pathname === "/app/profile";

  return (
    <nav className="w-full h-16 flex justify-around items-center border-x-2 border-b border-white/20 text-white/50 text-sm">
      <Link
        to="/app"
        className={`w-1/3 h-full flex justify-center items-center cursor-pointer ${
          isCommunityActive
            ? "text-white bg-white/10 font-semibold"
            : "hover:text-white hover:bg-white/10 hover:font-semibold"
        }`}
      >
        Community
      </Link>
      <Link
        to="/app/myjournal"
        className={`w-1/3 h-full flex justify-center items-center cursor-pointer ${
          isMyJournalActive
            ? "text-white bg-white/10 font-semibold"
            : "hover:text-white hover:bg-white/10 hover:font-semibold"
        }`}
      >
        My Journals
      </Link>
      <Link
        to="/app/profile"
        className={`w-1/3 h-full flex justify-center items-center cursor-pointer ${
          isProfileActive
            ? "text-white bg-white/10 font-semibold"
            : "hover:text-white hover:bg-white/10 hover:font-semibold"
        }`}
      >
        Profile
      </Link>
    </nav>
  );
};

export default Navbar;
