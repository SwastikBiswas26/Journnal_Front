import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaTrash, FaSignOutAlt, FaExclamationTriangle, FaCheck } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { fetchMyJournals, deleteJournal } from "../../api/journalApi";

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: user?.username || "",
    email: user?.email || "",
  });
  const [journals, setJournals] = useState([]);
  const [loadingJournals, setLoadingJournals] = useState(true);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const loadUserJournals = async () => {
    setLoadingJournals(true);
    const res = await fetchMyJournals();
    setLoadingJournals(false);
    if (res.success && Array.isArray(res.data)) {
      setJournals(res.data);
    }
  };

  useEffect(() => {
    loadUserJournals();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    setErrorMsg("");
    if (!formData.username.trim() || !formData.email.trim()) {
      setErrorMsg("Username and email cannot be empty.");
      return;
    }

    updateUser({
      username: formData.username.trim(),
      email: formData.email.trim(),
    });

    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleDeleteJournal = async (journalId) => {
    if (window.confirm("Are you sure you want to delete this journal entry?")) {
      const res = await deleteJournal(journalId);
      if (res.success) {
        setJournals((prev) => prev.filter((j) => (j.id || j._id) !== journalId));
      } else {
        alert(res.error || "Failed to delete journal.");
      }
    }
  };

  const handleDeleteAccount = () => {
    const confirmation = window.confirm(
      "Are you sure you want to delete your account? This action will remove your session and log you out."
    );
    if (confirmation) {
      logout();
      navigate("/signup");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-full h-full border-x-2 border-white/20 overflow-y-auto [&::-webkit-scrollbar]:hidden text-white font-outfit p-4 flex flex-col gap-6">
      {/* Profile Header */}
      <div className="w-full flex items-center justify-between border-b border-white/20 pb-4">
        <div className="flex items-center gap-3">
          <img
            src="/FareRent.svg"
            alt="User Avatar"
            className="w-12 h-12 aspect-square rounded-full border border-white/20"
          />
          <div>
            <h2 className="text-xl font-bold text-white tracking-wide">
              @{user?.username || "User"}
            </h2>
            <p className="text-xs text-white/50">{user?.email || "user@example.com"}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 border border-white/20 text-white/80 rounded-4xl py-1 px-3 cursor-pointer hover:bg-white/10 text-xs"
        >
          <FaSignOutAlt />
          <span>Log Out</span>
        </button>
      </div>

      {/* Edit Details Section */}
      <div className="flex flex-col gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
        <h3 className="text-lg font-semibold border-b border-white/10 pb-2 text-white/90">
          User Details
        </h3>

        {savedSuccess && (
          <div className="flex items-center gap-2 text-green-400 text-xs bg-green-950/40 p-2 rounded border border-green-500/30">
            <FaCheck /> Profile details updated successfully!
          </div>
        )}

        {errorMsg && (
          <div className="text-red-400 text-xs bg-red-950/40 p-2 rounded border border-red-500/30">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleUpdateProfile} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/60 font-medium">Username</label>
            <div className="relative flex items-center">
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="w-full p-2.5 pr-9 bg-gray-400/20 text-white text-sm rounded-md border border-white/20 outline-none focus:border-white/50"
                required
              />
              <FaUser className="absolute right-3 text-xs text-gray-400" />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs text-white/60 font-medium">Email Address</label>
            <div className="relative flex items-center">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-2.5 pr-9 bg-gray-400/20 text-white text-sm rounded-md border border-white/20 outline-none focus:border-white/50"
                required
              />
              <FaEnvelope className="absolute right-3 text-xs text-gray-400" />
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              className="border border-white/20 text-white/90 rounded-4xl py-1.5 px-4 cursor-pointer hover:bg-white/10 text-xs font-semibold"
            >
              Save Profile Details
            </button>
          </div>
        </form>
      </div>

      {/* Manage Journals Section */}
      <div className="flex flex-col gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-lg font-semibold text-white/90">My Journals</h3>
          <span className="text-xs text-white/50">Total: {journals.length}</span>
        </div>

        {loadingJournals ? (
          <div className="text-xs text-white/50 py-2">Loading journals...</div>
        ) : journals.length > 0 ? (
          <div className="flex flex-col gap-2 max-h-56 overflow-y-auto pr-1 [&::-webkit-scrollbar]:hidden">
            {journals.map((journal) => {
              const jId = journal.id || journal._id;
              return (
                <div
                  key={jId}
                  className="flex items-center justify-between bg-black/40 p-2.5 rounded-lg border border-white/10 text-xs"
                >
                  <div className="flex flex-col gap-0.5 max-w-[75%]">
                    <span className="font-semibold text-white/90 truncate">
                      {journal.title || "Untitled Journal"}
                    </span>
                    <span className="text-white/50 truncate text-[11px]">
                      {journal.content}
                    </span>
                  </div>
                  <button
                    onClick={() => handleDeleteJournal(jId)}
                    className="flex items-center gap-1 border border-red-500/40 text-red-400 rounded-4xl py-1 px-2.5 hover:bg-red-950/50 cursor-pointer text-xs"
                    title="Delete Journal Entry"
                  >
                    <FaTrash className="text-[10px]" />
                    <span>Delete</span>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-xs text-white/50 py-2">
            No journal entries created yet.
          </div>
        )}
      </div>

      {/* Danger Zone: Account Deletion */}
      <div className="flex flex-col gap-3 bg-red-950/20 p-4 rounded-xl border border-red-500/30">
        <h3 className="text-base font-semibold text-red-400 flex items-center gap-2">
          <FaExclamationTriangle className="text-xs" /> Danger Zone
        </h3>
        <p className="text-xs text-white/60">
          Once you delete your account, all your data will be permanently cleared from your active session.
        </p>
        <div>
          <button
            onClick={handleDeleteAccount}
            className="flex items-center gap-2 border border-red-500/60 bg-red-900/30 text-red-400 hover:bg-red-800/40 rounded-4xl py-1.5 px-4 cursor-pointer text-xs font-semibold"
          >
            <FaTrash className="text-xs" />
            <span>Delete Account</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
