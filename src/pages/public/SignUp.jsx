import { FaUser } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useState } from "react";
import { signupUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

const SignUp = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [signUpFormData, setSignUpFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signupUser(signUpFormData);
    setLoading(false);

    if (res.success && res.token) {
      login(res.token, res.data);
      navigate("/app", {
        state: { message: res.message },
      });
      setSignUpFormData({
        username: "",
        email: "",
        password: "",
      });
    } else {
      setError(res.error || "Sign up failed. Please try again.");
    }
  };

  const handleChange = (e) => {
    const updatedSignUpFormData = {
      ...signUpFormData,
      [e.target.name]: e.target.value,
    };

    setSignUpFormData(updatedSignUpFormData);
  };

  return (
    <div className="w-100 h-136 flex flex-col font-outfit justify-center items-center text-white gap-10 rounded-md shadow-2xl shadow-gray-700">
      <div className="text-4xl font-extrabold tracking-wider text-shadow-white">
        SIGN UP
      </div>
      {error && (
        <div className="text-red-400 text-sm px-4 py-1 text-center bg-red-950/40 rounded border border-red-500/30 max-w-xs">
          {error}
        </div>
      )}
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
            disabled={loading}
            className="w-72 p-3 text-white text-2xl rounded-md tracking-wider shadow-lg outline-none cursor-pointer transiton ease-in-out duration-350 bg-[#345696ea] hover:bg-[#3968bfea]"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </button>
        </motion.div>
      </form>

      <div className="flex gap-0.5">
        <span>Already have an account?</span>
        <Link to="/login" className="text-blue-500 hover:underline ml-1">
          Log In
        </Link>
      </div>
    </div>
  );
};

export default SignUp;
