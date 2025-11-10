//4 frontend/src/components/NoteCard.jsx
import { PenSquareIcon, Trash2Icon } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'
import { formatDate } from '../lib/utils.js'
import toast from 'react-hot-toast'
import api from '../lib/axios.js'

//Props it receives 
const NoteCard = ({ note, setNotes }) => { // destructuring note prop ,, i mean getting note prop from HomePage.jsx where NoteCard is used
  
  const handleDelete = async (e, id) =>{ // function called with arguments from button below
    e.preventDefault(); // get rid of  the navigation behavior


    if (!window.confirm("Are you sure you want to delete this note?")) return; // it will give a popup in the window for yes/no, if yes then proceed to delete , if no, then it will return out of hte function without doing anything

    try {
      await api.delete(`/notes/${id}`)
      setNotes((prev) => prev.filter(note => note._id != id)) // get rid of the deleted one an update in the ui
      toast.success("Note deleted successfully")
    } catch (error) {
      console.log("Error in handleDelete", error);
      toast.error("Failed to delete note");
    }

  }
  
  
  return (
    // if we click on this NoteCard component, it should take us to note detail page of that specific note using note._id 
    <Link to={`/note/${note._id}`}  // the note._id is send from homepage and received by the NoteCard function on the line 10 above::  
    className="card bg-base-100 hover:shadow-lg transition-all duration-200 
      border-t-4 border-solid border-[#00FF9D]">
        
        <div className='card-body'>
          <h3 className='card-title text-base-content'>{note.title}</h3>
          <p className='text-base-content/70 line-clamp-3'>{note.content}</p>
          <div className='card-actions justify-between items-center mt-4'>
            <span className='text-sm text-base-content/60'>{formatDate(new Date(note.createdAt))}</span> 
            <div className='flex item center gap-1'>
              <PenSquareIcon className='size-4' />
              <button className='btn btn-ghost btn-xs text-error'
              onClick={(e) => handleDelete(e,note._id)}>
                <Trash2Icon className='size-4' />
              </button>
            </div>

          </div>
        </div>
        
         </Link> 
  )
}

export default NoteCard
    



//formatDate function is imported from utils.js file to format the date in a readable format, by calling formatDate(note.createdAt) function