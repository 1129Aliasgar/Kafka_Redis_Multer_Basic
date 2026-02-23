import "../styles/CreatePost.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();

    const formdata = new FormData(e.target);

    axios.post("http://localhost:3000/api/post", formdata)
    .then((res)=>{
        navigate('/')
    })
    .catch((err)=>{
      console.log(err);
      alert("Something went wrong")
    })
  };

  return (
    <div className="create-post-container">
      <form className="create-post-form" onSubmit={handleSubmit}>
        <h2>Create Post</h2>

        <div className="form-group">
          <label>Upload Image</label>
          <input
            type="file"
            name="image"
            accept="image/*"
          />
        </div>

        <div className="form-group">
          <label>Caption</label>
          <textarea
            placeholder="Write a caption..."
            name="caption"
            required
          />
        </div>

        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default CreatePost;
