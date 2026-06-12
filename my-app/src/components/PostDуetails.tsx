import type { Iposts } from "../service";

export function PostDetails(props: Iposts) {
  const pArr = [];
  for (const key in props) {
    const element = props[key as keyof Iposts];
    if (Array.isArray(element)) {
      pArr.push(
        <p key={key}>
          {key}:{element.join(", ")}
        </p>,
      );
    } else if (typeof element === "object" && element !== null) {
      pArr.push(
        <p key={key}>
          {key}:{JSON.stringify(element)}
        </p>,
      );
    } else {
      pArr.push(
        <p>
          {key}:{JSON.stringify(element)}
        </p>,
      );
    }
  }
  return <div className="w-1/2 m-2">{pArr}</div>;
}
