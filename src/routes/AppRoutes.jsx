import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import Home from "../pages/public/Home";
import Login from "../pages/public/Login";
import SignUp from "../pages/public/SignUp";

import AppLayout from "../layouts/AppLayout";
import Feed from "../pages/app/Feed";
import MyJournals from "../pages/app/MyJournals";
// import ProtectedRoutes from "./ProtectedRoutes";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      {/* <Route
        element={
          <ProtectedRoutes>
            <AppLayout />
          </ProtectedRoutes>
        }
      > */}
      <Route element={<AppLayout />}>
        <Route path="/app" element={<Feed />} />
        <Route path="/app/myjournal" element={<MyJournals />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
