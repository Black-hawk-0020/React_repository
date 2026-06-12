import { useEffect, useState } from "react";
import { getPosts } from "../service";
import type { Iposts } from "../service";
import{PostDetails} from "./PostDуetails"

export const PostsComponent = () => {
  const [post, setPosts] = useState<Iposts[]>([]);
  useEffect(() => {
   getPosts().then((data)=>{
      setPosts(data.posts)
   })
  },[]);
  return post.map((value,index)=>(
    <PostDetails key={index} {...value} />
  ))

};
