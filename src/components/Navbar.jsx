// import React from 'react'

const Navbar = () => {
  return (
    <nav className="w-full h-16 flex justify-around items-center border-b border-white/20 text-white/50">
      <a
        href="#"
        // className="w-1/2 h-full flex justify-center items-center cursor-pointer hover:text-white hover:bg-white/10 hover:font-semibold"
        className="w-1/2 h-full flex justify-center items-center cursor-pointer text-white bg-white/10 hover:font-semibold"
      >
        Community
      </a>
      <a
        href="#"
        className="w-1/2 h-full flex justify-center items-center cursor-pointer hover:text-white hover:bg-white/10 hover:font-semibold"
      >
        My Journals
      </a>
    </nav>
  );
};

export default Navbar;
