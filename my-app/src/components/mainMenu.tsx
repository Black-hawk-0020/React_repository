// import { Posts } from '../pages/posts';
import { Link } from "react-router-dom";
// import { Users } from '../pages/users';
// import { Comments } from '../pages/comments';
const listyle = "border-2 w-20 text-center cursor-pointer";
export const MainMenu = () => {
  return (
    <>
      <div className="m-2.5">
        <ul className="flex gap-2 ">
          <li className={listyle}>
            <Link to={"posts"}>post</Link>
          </li>
          <li className={listyle}>
            <Link to={"Users"}>users</Link>
          </li>
          <li className={listyle}>
            <Link to={"Comments"}>comments</Link>
          </li>
        </ul>
      </div>
      <hr />
    </>
  );
};
