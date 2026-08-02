import { Outlet } from "react-router-dom";
import { TopNav } from "./TopNav";
import { CustomCursor } from "./CustomCursor";

export const Layout = () => {
  return (
    <div className="relative min-h-screen bg-background text-white overflow-x-hidden">
      <CustomCursor />
      <TopNav />
      
      {/* Content wrapper */}
      <div className="relative z-10 pt-16">
        <Outlet />
      </div>
    </div>
  );
};
