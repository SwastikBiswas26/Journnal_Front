import { Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <div className="w-screen h-screen min-h-screen flex justify-center items-center bg-[#000000]">
      <Outlet />
    </div>
  );
};

export default PublicLayout;
