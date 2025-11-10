//5 backend/src/models/Note.js
import mongoose from 'mongoose'

//1 - create a schema
//2 - model based off of that schema

const noteSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        content: {
            type: String,
            required: true,
        },

    },
    { timestamps: true } // to automatically create createdAt and updatedAt fields
);

const Note = mongoose.model('Note', noteSchema)

export default Note;