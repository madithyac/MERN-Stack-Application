import mongoose from "mongoose";

//create a schema
//create a model based of that schema

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            require: true,
        },
        content: {
            type: String,
            require: true,
        },
    },
    {timestamp: true}
);

const Note = mongoose.model("Note", noteSchema)
export default Note
