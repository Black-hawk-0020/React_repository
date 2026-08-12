import { Menu } from "../components/menu/Menu";
import { Outlet } from "react-router-dom";
export const MainLayout = () => {
  return (
    <>
      <Menu />
      <Outlet />
    </>
  );
};
