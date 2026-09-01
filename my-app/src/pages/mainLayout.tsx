import { Outlet } from "react-router-dom";
import { MainMenu } from "../components/mainMenu";
export function MainLayout() {
   return <>
   <MainMenu/>
   <Outlet/>
   </>
}