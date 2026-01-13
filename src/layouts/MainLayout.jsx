import { Outlet, Link } from "react-router-dom";
import ScrollToTop from "../utils/ScrollToTop";

const MainLayout = () => {
  return (
    <div>
       <ScrollToTop />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
