import type { Iproduct } from "../service";

export function ProductDetailsComponent(prop: Iproduct) {
  const list = [];
  for (const key in prop) {
    const element = prop[key as keyof Iproduct];
    if (key == "images") {
      list.push(<p>{createImages(element as string[])}</p>);
    } else if (Array.isArray(element)) {
      list.push(
        <p>
          {key}: {element.join(",")}
        </p>,
      );
    } else if (typeof element === "object" && element !== null) {
      list.push(
        <p key={key}>
          {key}: {JSON.stringify(element)}
        </p>,
      );
    } else
      list.push(
        <p key={key}>
          {key}: {element}
        </p>,
      );
  }
  return <div>{list}</div>;
}
function createImages(params: string[]) {
  const listImages = [];
  for (const element of params) {
    listImages.push(<img key={element} src={element}></img>);
  }
  return listImages;
}
