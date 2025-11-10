//3 bacekend/controllers/notesController.js
//here we define all the functions that were imported in notesRoutes.js file

import Note from '../models/Note.js' //importing Note model to interact with notes collection in mongodb

export async function getAllNotes(req,res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 }) // fetching all notes from notes collection in descending order as (-1) means descending order (newest one at first place)
        res.status(200).json(notes) // sending the fetched notes as json response with status 200
    } catch (error) {
        console.error("Error in getAllNotes controller", error)
        res.status(500).json({message: 'Internal Server Error'}) // sending status 500 in case of error
        
    }
}

//get single note by id:
export async function getNoteById(req,res){
    try {
        const note = await Note.findById(req.params.id)// fetching note by id from notes collection
        if(!note) return res.status(404).json({message: 'Note not found'})
        res.status(200).json(note) // sending the fetched note as json response with status 200
    } catch (error) {
       console.error("Error in getNoteById controller", error)
        res.status(500).json({message: 'Internal Server Error'})
    }
}

//simple version:
// export async function createNote(req,res){
//     try {
//         const {title, content} = req.body
//         // console.log("Received data:", title, content)
//         const newNote = new Note({title, content})

//         await newNote.save()
//         res.status(201).json({message: 'Note Created Successfully'})
//     } catch (error) {
//         console.error("Error in createNote controller", error)
//         res.status(500).json({message: 'Internal Server Error'}) // sending status 500 in case of error
//     }
// }

//create:
//tutors version optional:
export async function createNote(req,res){
    try {
        const {title, content} = req.body
        // console.log("Received data:", title, content)
        const note = new Note({title, content})

        const savedNote = await note.save()
        res.status(201).json(savedNote)  // so in this way it will directly return the json file instead of message as: Note created successfully
    } catch (error) {
        console.error("Error in createNote controller", error)
        res.status(500).json({message: 'Internal Server Error'}) // sending status 500 in case of error
    }
}

//update:
export async function updateNote(req,res){
    try {
        const {title, content} = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id,
             {title, content}, { new: true} // to return the updated document instead of the old one
            )

        if(!updatedNote) return res.status(404).json({message: "Note not found"})  // in case if the note id is not found then send the "note not found" message

        // res.status(200).json({message: "Note Updated Successfully"})
        res.status(200).json(updatedNote) // sending the updated note as response
    } catch (error) {
        console.error("Error in createNote controller", error)
        res.status(500).json({message: 'Internal Server Error'}) // sending status 500 in case of error
    }
}

//delete:
export async function deleteNote(req,res){
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id) // finding note by id and deleting it, the req.params is used to get the id from the url

        if(!deletedNote) return res.status(404).json({message: 'Note not found'})

        res.status(200).json({message: 'Note Deleted Successfully'})

    } catch (error) {
        console.error("Error in deleteNote controller", error)
        res.status(500).json({message: 'Internal Server Error'})
    }

}