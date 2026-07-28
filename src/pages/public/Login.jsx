import { MdOutlineAlternateEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { Link } from "react-router-dom";
import { motion } from "motion/react";

const Login = () => {
  return (
    <div className="w-100 h-120 flex flex-col font-outfit justify-center items-center text-white gap-14  rounded-md shadow-2xl shadow-gray-700">
      <div className="text-4xl font-extrabold tracking-wider text-shadow-white">
        LOG IN
      </div>
      <form
        action=""
        className="flex flex-col justify-center items-center gap-14"
      >
        <div className="flex flex-col justify-center items-center gap-6">
          <div className="relative flex justify-center items-center">
            {/* EMAIL */}
            <input
              type="email"
              placeholder="Email"
              className="w-72 p-3 pr-9 bg-gray-400/35 text-white text-lg rounded-md shadow-lg shadow-inherit outline-none"
              required
            />
            <MdOutlineAlternateEmail className="absolute right-3 text-xl text-gray-400" />
          </div>
          <div className="relative flex justify-center items-center">
            {/* PASSWORD */}
            <input
              type="password"
              placeholder="Password"
              className="w-72 p-3 pr-9 bg-gray-400/35 text-white text-lg rounded-md shadow-lg shadow-inherit outline-none tracking-wide"
              required
            />
            <FaLock className="absolute right-3 text-gray-400" />
          </div>
        </div>

        <motion.div
          whileTap={{ scale: 0.9, y: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
        >
          <button className="w-72 p-3 bg-[#345696ea] text-white text-2xl rounded-md tracking-wider shadow-lg outline-none cursor-pointer transiton ease-in-out duration-350 hover:bg-[#3968bfea]">
            Login
          </button>
        </motion.div>
      </form>

      <div className="flex gap-0.5">
        <span>Already have an account?</span>
        <Link to="/signup" className="text-blue-500 hover:underline">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;
