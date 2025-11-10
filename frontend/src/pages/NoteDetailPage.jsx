// //9
 

// ✅ NoteDetailPage.jsx
import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'  // useNavigate → for redirecting | useParams → to extract :id from URL
import { Link } from 'react-router'                // ✅ Corrected import for Link
import api from '../lib/axios'                         // Custom Axios instance (base URL setup)
import toast from 'react-hot-toast'                    // For beautiful toast messages
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react' // Lucide icons for UI visuals

const NoteDetailPage = () => {

  // State variables for note data, loading spinner, and saving progress
  const [note, setNote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const navigate = useNavigate()  // To redirect after delete/update
  const { id } = useParams()      // Extracts dynamic note ID from URL (like /notes/:id)

  // ⏳ Fetch note details from backend when page loads or id changes
  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`)  // GET request to fetch note by ID
        setNote(res.data)                         // Save the fetched note data
      } catch (error) {
        console.log("Error in fetching note", error)
        toast.error("Failed to fetch the note")   // Show error toast if fetching fails
      } finally {
        setLoading(false)                         // Stop loading spinner either way
      }
    }

    fetchNote()
  }, [id])

  // 🗑️ Handle deleting a note
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return // Confirm delete

    try {
      await api.delete(`/notes/${id}`)           // DELETE request
      toast.success("Note deleted")              // Success message
      navigate('/')                              // Redirect to home after delete
    } catch (error) {
      console.log("Error deleting the note:", error)
      toast.error("Failed to delete note")       // Error toast
    }
  }

  // 💾 Handle updating a note
  const handleSave = async () => {
    // Validation: ensure title and content aren’t empty
    if (!note.title.trim() || !note.content.trim()) {
      toast.error("Please add a title or content")
      return
    }

    setSaving(true) // Disable button and show "Saving..."

    try {
      await api.put(`/notes/${id}`, note)        // PUT request to update note
      toast.success("Note updated successfully")
      navigate("/")                              // Go back to main page after saving
    } catch (error) {
      console.log("Error saving the note:", error)
      toast.error("Failed to update note")
    } finally {
      setSaving(false) // Re-enable save button
    }
  }

  console.log({ note }) // Optional: to see fetched note in console

  // ⏳ Show spinner while loading note
  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    )
  }

  // ✅ Main UI when note is loaded
  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">

          {/* 🔙 Back + Delete buttons */}
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h-5 w-5" />
              Back to Notes
            </Link>

            <button onClick={handleDelete} className="btn btn-error btn-outline">
              <Trash2Icon className="h-5 w-5" />
              Delete Note
            </button>
          </div>

          {/* 📝 Note Edit Form */}
          <div className="card bg-base-100">
            <div className="card-body">
              
              {/* Title Input */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Title</span>
                </label>
                <input
                  type="text"
                  placeholder="Note title"
                  className="input input-bordered"
                  value={note.title}
                  onChange={(e) => setNote({ ...note, title: e.target.value })} // Update state
                />
              </div>

              {/* Content Textarea */}
              <div className="form-control mb-4">
                <label className="label">
                  <span className="label-text">Content</span>
                </label>
                <textarea
                  placeholder="Write your note here..."
                  className="textarea textarea-bordered h-32"
                  value={note.content}
                  onChange={(e) => setNote({ ...note, content: e.target.value })}
                />
              </div>

              {/* Save Button */}
              <div className="card-actions justify-end">
                <button
                  className="btn btn-primary"
                  disabled={saving}
                  onClick={handleSave}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NoteDetailPage
















































// import React, { useState } from 'react'
// import { useNavigate, useParams } from 'react-router';
// import api from '../lib/axios';
// import toast from 'react-hot-toast';
// import { useEffect } from 'react';
// import { Link } from 'react-router';
// import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from 'lucide-react';

// const NoteDetailPage = () => {

//   const [note, setNote] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);

//   const navigate = useNavigate();

//   const { id } = useParams(); // this is used to extract the /:id from the url

//   // console.log({id}) // to show the demo on the terminnal

//   useEffect(() => {
//     const fetchNote = async () => {
//       try {
//         const res = await api.get(`/notes/${id}`)
//         setNote(res.data)
//       } catch (error) {
//         console.log("Error in fetching note", error)
//         toast.error("Failed to fetch the note")
//       } finally {
//         setLoading(false) // either note fetched or error fetchng note , the loading will be false i.e no ...loading
//       }
//     }

//     fetchNote();
//   }, [id])

//   const handleDelete = async () => {
//     if (!window.confirm("Are you sure you want to delete this note?")) return;
    
//     try {
//       await api.delete(`/notes/${id}`);
//       toast.success("Note deleted");
//       navigate('/'); // right after deletion, it will navigate to the home page '/'
//     } catch (error) {
//       console.log("Error deleting the note:", error)
//       toast.error("Failed to delete note");
//     }

// }

// const handleSave = async () =>{
//   if(!note.title.trim() || !note.content.trim()) {
//     toast.error("Please add a title or content");
//     return;
//   }

//   setSaving(true) //

//   try {
//     await api.put(`/notes/${id}`, note); // here note is passed because to update note
//     toast.success("Notes updated successfully")
//     navigate("/")
//   } catch (error) {
//     console.log("Error saving the note:", error)
//     toast.error("Failed to update note ")
//   }finally{ 
//     setSaving(false)
//   }
// }


// console.log({ note })


// if (loading) { // if the loading is true then it will show spin animations
//   return (
//     <div className="min-h-screen bg-base-200 flex items-center justify-center">
//       <LoaderIcon className="animate-spin size-10" />
//     </div>
//   );
// }

// return (
//   <div className="min-h-screen bg-base-200">
//     <div className="container mx-auto px-4 py-8">
//       <div className="max-w-2xl mx-auto">
//         <div className="flex items-center justify-between mb-6">
//           <Link to="/" className="btn btn-ghost">
//             <ArrowLeftIcon className="h-5 w-5" />
//             Back to Notes
//           </Link>
//           <button onClick={handleDelete} className="btn btn-error btn-outline">
//             <Trash2Icon className="h-5 w-5" />
//             Delete Note
//           </button>
//         </div>

//         <div className="card bg-base-100">
//           <div className="card-body">
//             <div className="form-control mb-4">
//               <label className="label">
//                 <span className="label-text">Title</span>
//               </label>
//               <input
//                 type="text"
//                 placeholder="Note title"
//                 className="input input-bordered"
//                 value={note.title}
//                 onChange={(e) => setNote({ ...note, title: e.target.value })}
//               />
//             </div>

//             <div className="form-control mb-4">
//               <label className="label">
//                 <span className="label-text">Content</span>
//               </label>
//               <textarea
//                 placeholder="Write your note here..."
//                 className="textarea textarea-bordered h-32"
//                 value={note.content}
//                 onChange={(e) => setNote({ ...note, content: e.target.value })}
//               />
//             </div>

//             <div className="card-actions justify-end">
//               <button className="btn btn-primary" disabled={saving} onClick={handleSave}>
//                 {saving ? "Saving..." : "Save Changes"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   </div>
// );
// };
// export default NoteDetailPage;