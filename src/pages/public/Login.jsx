import { MdOutlineAlternateEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useState } from "react";
import { loginUser } from "../../api/authApi";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loginFormData, setLoginFormData] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await loginUser(loginFormData);
    setLoading(false);

    if (res.success && res.token) {
      login(res.token, res.data);
      navigate("/app", {
        state: { message: res.message },
      });
    } else {
      setError(res.error || "Login failed. Please check your credentials.");
    }
  };

  const handleChange = (e) => {
    setLoginFormData({
      ...loginFormData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-100 h-120 flex flex-col font-outfit justify-center items-center text-white gap-14 rounded-md shadow-2xl shadow-gray-700">
      <div className="text-4xl font-extrabold tracking-wider text-shadow-white">
        LOG IN
      </div>
      {error && (
        <div className="text-red-400 text-sm px-4 py-1 text-center bg-red-950/40 rounded border border-red-500/30 max-w-xs">
          {error}
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col justify-center items-center gap-14"
      >
        <div className="flex flex-col justify-center items-center gap-6">
          <div className="relative flex justify-center items-center">
            {/* EMAIL */}
            <input
              name="email"
              type="email"
              placeholder="Email"
              value={loginFormData.email}
              onChange={handleChange}
              className="w-72 p-3 pr-9 bg-gray-400/35 text-white text-lg rounded-md shadow-lg shadow-inherit outline-none"
              required
            />
            <MdOutlineAlternateEmail className="absolute right-3 text-xl text-gray-400" />
          </div>
          <div className="relative flex justify-center items-center">
            {/* PASSWORD */}
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={loginFormData.password}
              onChange={handleChange}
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
          <button
            type="submit"
            disabled={loading}
            className="w-72 p-3 bg-[#345696ea] text-white text-2xl rounded-md tracking-wider shadow-lg outline-none cursor-pointer transiton ease-in-out duration-350 hover:bg-[#3968bfea]"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </motion.div>
      </form>

      <div className="flex gap-0.5">
        <span>Didn't have an account?</span>
        <Link to="/signup" className="text-blue-500 hover:underline ml-1">
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Login;
