import { Outlet } from "react-router-dom";
import { UnderMenu } from "../components/underMenu";
export const Posts = () => {
  return (
    <>
      <h4 className="m-2">Posts</h4>
      <UnderMenu/>
      <Outlet />
    </>
  );
};
