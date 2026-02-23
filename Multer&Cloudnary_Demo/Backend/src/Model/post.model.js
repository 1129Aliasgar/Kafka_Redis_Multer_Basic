import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    images: {
        type: String,
        required: true,
    },
    caption: {
        type: String,
        required: true,
        maxlength: 100,
    },
},
{ timestamps: true}
)

const Post = mongoose.model('Post', postSchema);

export default Post ;