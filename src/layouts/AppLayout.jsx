import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const AppLayout = () => {
  return (
    <div className="w-180 h-screen min-h-screen flex flex-col justify-center items-center bg-[#000000]">
      <Navbar />
      <Outlet />
    </div>
  );
};

export default AppLayout;
