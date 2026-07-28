import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full h-16 flex justify-around items-center border-x-2 border-b border-white/20 text-white/50">
      <Link
        to="/app"
        // className="w-1/2 h-full flex justify-center items-center cursor-pointer hover:text-white hover:bg-white/10 hover:font-semibold"
        className="w-1/2 h-full flex justify-center items-center cursor-pointer text-white bg-white/10 font-semibold hover:font-semibold"
      >
        Community
      </Link>
      <Link
        to="/app/myjournal"
        className="w-1/2 h-full flex justify-center items-center cursor-pointer hover:text-white hover:bg-white/10 hover:font-semibold"
      >
        My Journals
      </Link>
    </nav>
  );
};

export default Navbar;
