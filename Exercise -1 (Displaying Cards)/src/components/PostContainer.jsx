import React, { useEffect, useState } from "react";
import "./PostContainer.css";

const PostContainer = () => {
  const [posts, setPosts] = useState();

  const fetchData = async () => {
    let response = await fetch("https://jsonplaceholder.typicode.com/posts");
    let posts = await response.json();
    setPosts(posts);
    console.log(posts);
  };

  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="postContainer">
      {posts.map((post) => {
        return (
          <div key={post.id} className="cards">
            <div className="post-details">
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </div>

            <div className="user-details">
              <div>User Id : {post.userId}</div>
              <div>Post Id : {post.id}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default PostContainer;
