// import React from "react";
import Navbar from "./components/Navbar";
import Feed from "./components/Feed";

const App = () => {
  return (
    <div className="w-screen h-screen min-h-screen bg-[#000000]">
      <div className="w-full h-full flex justify-center items-center pr-24">
        {/* Feed */}
        <div className="w-180 h-full flex flex-col items-center border-x border-white/20">
          {/* navbar */}
          <Navbar />

          {/* my message area on comm page */}
          <Feed />
        </div>
      </div>
    </div>
  );
};

export default App;

// Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod veritatis veniam, placeat ipsum cupiditate natus numquam corrupti, voluptatibus ut iste ab libero, quas quos repellendus tenetur! Quis officia animi culpa voluptas in odit alias cumque repellat eum cupiditate, quos voluptates!

// Today i made biriyani in my way. Here, it is :
// ------------------------------------------------
// - Basmati chawal (500gm)
// - Mutton (30kg)
// - Ginger & Garlic (1kg)
// - Motion (1tspn)
// - MSG(4pkt)
// - My Love for You (Infinite)
