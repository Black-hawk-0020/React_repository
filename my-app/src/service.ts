export interface Iposts {
  id: number;
  title: string;
  body: string;
  tags: string[];
  reactions: { likes: number; dislikes: number };
  views: number;
  userId: number;
}
export type TypegetPosts = {
  posts: Iposts[];
  total: number;
  skip: number;
  limit: number;
};
export const getPosts = async (): Promise<TypegetPosts> => {
  const response = await fetch("https://dummyjson.com/posts");
  const data = await response.json();
  return data;
};
