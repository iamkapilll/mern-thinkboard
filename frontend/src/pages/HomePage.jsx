//2 frontend/src/pages/HomePage.jsx
import React, { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitedUi'
// import axios from 'axios'
import toast from 'react-hot-toast'
import NoteCard from '../components/NoteCard'
import api from '../lib/axios'
import NotesNotFound from '../components/NotesNotFound'

const HomePage = () => {

  const [isRateLimited, setIsRateLimited] = useState(false) // initially not rate limited, and no need to show rate limited UI, false = no rate limit UI
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true) // cause when fetching notes it should show the notes cards in home page

  //## fetching using "fetch" method
  // useEffect(() => {
  //   const fetchNotes = async () => {
  //     try {
  //       const res = await fetch("http://localhost:5001/api/notes")
  //       const data = await res.json()
  //       console.log(data)
  //     } catch (error) {
  //       console.log("Error fetching notes", error)
  //     }
  //   }
  //   fetchNotes() //to remove warning underline in fetchNotes
  // }, [])


//## fetching using "axios" method
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get("/notes")  // making it easier to fetch using prefix value from the lib/axios.js
        console.log(res.data)
        setNotes(res.data) // setting the fetched notes data to notes state of array
        setIsRateLimited(false) // if fetch data is successful, set isRateLimited to false, there is no rate limit
      } catch (error) {
        console.log("Error fetching notes", error)
        if (error.response?.status === 429) { // checking if error status is 429 (too many requests)
          setIsRateLimited(true) // if error status is 429 set isRateLimited to true, to show rate limit UI
        } else {
          toast.error("Failed to load/fetch notes")
        }
      } finally {
        setLoading(false) // after fetching is done (either success or error), set isLoading to false
      }
    };
    fetchNotes() //to remove warning underline in fetchNotes
  }, [])

  return (
    <div className='min-h-screen'>
      <Navbar />

    {isRateLimited && <RateLimitedUI />}

    <div className='max-w-7xl mx-auto p-4 mt-6'>
      {loading  && <div className='text-center text-primary py-10'> Loading notes .....</div>} 


      {notes.length === 0 && !isRateLimited && <NotesNotFound /> } 

      
      {notes.length > 0 && !isRateLimited && ( // only show notes if there are notes and not rate limited
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {notes.map((note) =>(
            <NoteCard key={note._id} note={note} setNotes={setNotes} /> // rendering NoteCard.jsx component for each note and passing note as prop
          ))}
        </div>
      )} 

    </div>

    </div>
  )
}

export default HomePage