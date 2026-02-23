import React, { useState , useEffect } from "react";
import axios from 'axios'
import "../styles/Post.css";

const Post = () => {
  const [post , setPost] = useState([]);

  useEffect(() =>{
    axios.get('http://localhost:3000/api/post')
    .then((res)=>{
        setPost(res.data)
    })
    .catch((err)=>{
      console.log(err)
    })
  },[])

  return (
    <section className="post-section">
      <h1 className="post-title">Posts</h1>

      {post.length > 0 ? (
        <div className="post-grid">
          {post.map((post) => (
            <div key={post._id} className="post-card">
              <img src={post.images} alt="Post" className="post-image" />
              <p className="post-caption">{post.caption}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="no-post">No Post Yet</p>
      )}
    </section>
  );
};

export default Post;
