import { motion } from "motion/react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="w-full h-full flex flex-col justify-center items-center gap-14">
      <div className="text-white text-7xl font-tangerine tracking-wider flex flex-col justify-center items-center">
        <span>Track Your</span>
        <span>Day</span>
      </div>
      <div className="text-white text-4xl font-tangerine tracking-wider flex flex-col justify-center items-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero,
        commodi.
      </div>

      <div className="flex justify-center items-center gap-16">
        <motion.div
          whileHover={{ scale: 1.11, y: -2 }}
          whileTap={{ scale: 0.9, y: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
        >
          <Link
            to="/login"
            className="text-4xl text-white font-tangerine font-medium tracking-wider flex justify-center items-center border-2 border-white rounded px-7 py-3 gap-2 hover:bg-white hover:text-black"
          >
            Log In
          </Link>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.11, y: -2 }}
          whileTap={{ scale: 0.9, y: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
        >
          <Link
            to="/signup"
            className="text-4xl text-white font-tangerine font-medium tracking-wider flex justify-center items-center border-2 border-white rounded px-7 py-3 gap-2 hover:bg-white hover:text-black"
          >
            Sign Up
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
