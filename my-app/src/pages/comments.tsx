import { Outlet } from "react-router-dom";
import { UnderMenu } from "../components/underMenu";
export const Comments = () => {
  return (
    <>
      <h4 className="m-2">Comments</h4>
      <UnderMenu/>
      <Outlet />
    </>
  );
};
