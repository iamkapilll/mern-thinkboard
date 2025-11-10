//2 // backend/routes/notesRoutes.js
// in this file we defined all the routes function related to notes so that "server.js" file will be clean and also the "notesRouter.js" will be clean and everything is controlled from "notesController.js" as functions are defined there
import express from 'express'
import { createNote, deleteNote, getAllNotes, updateNote, getNoteById } from '../controllers/notesController.js' // imported all functioins from noteController.js
const router = express.Router()


router.get('/', getAllNotes)  // the '/' here means '/api/notes' because in server.js we have already prefixed it as: app.use('/api/notes', notesRoutes) and these are defined and controlled from notesController.js as functions
router.get('/:id', getNoteById)// to get a single note by id
router.post('/', createNote) 
router.put('/:id', updateNote)
router.delete('/:id', deleteNote)



export default router









































// previousle used code looks like this:

// router.get('/something', (req,res) =>{ // this is for /api/notes because in server.js it is already included and prefixed as: app.use('/api/notes', notesRoutes)
//     res.status(200).send('you just fetched the notes')
// })

// router.post('/', (req,res) =>{
//     res.status(201).json({message: 'note created successfully from routes file'})
// })


// router.put('/:id', (req,res) =>{ // :id is used to specify which note is updated, so put needs id of note to be updated
//     res.status(200).json({message: 'note updated successfully'}) // put is used to update existing data on server
// })
// router.delete('/:id', (req,res) =>{
//     res.status(200).json({message: 'note deleted successfully'}) // delete is used to delete existing data on server
// })