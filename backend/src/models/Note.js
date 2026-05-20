import mongoose from "mongoose";

// Schema
const noteSchema = new mongoose.Schema({
    title : {
        type:String,
        require : true
    },
    content : {
        type:String,
        require : true
    },
}, {timestamps: true})


// Model

const Note = mongoose.model("Note", noteSchema)

export default Note