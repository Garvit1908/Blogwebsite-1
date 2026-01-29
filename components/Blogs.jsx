import { useContext, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import Spinner from "./Spinner";

const Blogs = () => {
  const {posts,loading,fetchblog} = useContext(AppContext);

  useEffect(()=>{
    fetchblog();
  }, []);

  return(
    <div className="flex flex-col items-space-between gap-5">
      {loading ? (
        <Spinner />
      ) : posts.length===0?
      (
        <div>
          <p>No Post Found</p>
        </div>
      ):
      (
        posts.map((post, index)=>(
          <div key={index} >
            <p className="text-red-800 text-xl font-bold">{post.title}</p>
            <p>
              By <span className="font-bold">{post.author}</span> On {" "}
              <span className="font-bold">{post.category}</span>
            </p>
            <p>
              Posted On <span>{post.date}</span>
            </p>
            <p>{post.content}</p>
            <div>
              {post.tags?.map((tag, tagIndex) => (
                <span className="pr-3 text-blue-400 font-bold" key={tagIndex}>#{tag}</span>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Blogs;
