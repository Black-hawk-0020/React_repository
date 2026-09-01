import { Outlet } from "react-router-dom";
import { UnderMenu } from "../components/underMenu";
export const Users = () => {
  return (
    <>
      <h4 className="m-2">Users</h4>
      <UnderMenu/>
      <Outlet />
    </>
  );
};
