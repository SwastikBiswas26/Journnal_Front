import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useState } from "react";
import { signupUser } from "../../api/authApi";

const SignUp = () => {
  const navigate = useNavigate();

  const [signUpFormData, setSignUpFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventdefault();

    const res = await signupUser(signUpFormData);

    localStorage.setItem("user", JSON.stringify(res.data));
    localStorage.setItem("token", res.token);

    navigate("/app", {
      state: { message: res.message },
    });

    setSignUpFormData({
      fullName: "",
      email: "",
      password: "",
      phoneNumber: "",
    });
  };

  const handleChange = (e) => {
    const updatedSignUpFormData = {
      ...signUpFormData,
      [e.target.name]: e.target.value,
    };
    console.log(updatedSignUpFormData);

    setSignUpFormData(updatedSignUpFormData);
  };

  return (
    <div className="w-100 h-136 flex flex-col font-outfit justify-center items-center text-white gap-10  rounded-md shadow-2xl shadow-gray-700">
      <div className="text-4xl font-extrabold tracking-wider text-shadow-white">
        SIGN UP
      </div>
      <form
        className="flex flex-col justify-center items-center gap-14"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col justify-center items-center gap-4">
          <div className="relative flex justify-center items-center">
            {/* Username */}
            <input
              name="username"
              type="text"
              value={signUpFormData.username}
              placeholder="Username"
              onChange={handleChange}
              className="w-72 p-3 pr-9 bg-gray-400/35 text-white text-lg rounded-md shadow-lg shadow-inherit outline-none tracking-wide"
              required
            />
            <FaUser className="absolute right-3 text-gray-400" />
          </div>
          <div className="relative flex justify-center items-center">
            {/* Email*/}
            <input
              name="email"
              type="email"
              value={signUpFormData.email}
              placeholder="Email"
              onChange={handleChange}
              className="w-72 p-3 pr-9 bg-gray-400/35 text-white text-lg rounded-md shadow-lg shadow-inherit outline-none tracking-wide"
              required
            />
            <MdOutlineAlternateEmail className="absolute right-3 text-xl text-gray-400" />
          </div>
          <div className="relative flex justify-center items-center">
            {/* Password*/}
            <input
              name="password"
              type="password"
              value={signUpFormData.password}
              placeholder="Password"
              onChange={handleChange}
              className="w-72 p-3 pr-9 bg-gray-400/35 text-white text-lg rounded-md shadow-lg shadow-inherit outline-none tracking-wide"
              required
            />
            <FaLock className="absolute right-3 text-xl text-gray-400" />
          </div>
        </div>

        <motion.div
          whileTap={{ scale: 0.9, y: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 12 }}
        >
          <button
            type="submit"
            className="w-72 p-3 text-white text-2xl rounded-md tracking-wider shadow-lg outline-none cursor-pointer transiton ease-in-out duration-350 bg-[#345696ea] hover:bg-[#3968bfea]"
          >
            Sign Up
          </button>
        </motion.div>
      </form>

      <div className="flex gap-0.5">
        <span>Didn't have an account?</span>
        <Link to="/login" className="text-blue-500 hover:underline">
          Log In
        </Link>
      </div>
    </div>
  );
};

export default SignUp;
