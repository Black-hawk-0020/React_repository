import { Link } from "react-router-dom";
const listyle = "border-2 w-outo p-1 text-center cursor-pointer";
export const UnderMenu = () => {
  return (
    <ul className="flex gap-2 m-2">
      <li className={listyle}> <Link to={"dummyjson"}>dummyjson</Link></li>
      <li className={listyle}>
        <Link to={"Jsonplaceholder"}>jsonplaceholder</Link> 
      </li>
    </ul>
  );
};
