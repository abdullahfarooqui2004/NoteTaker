import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { ArrowLeftIcon } from "lucide-react"
import {toast} from "react-hot-toast"
import api from "../lib/axios"

const CreatePage = () => {
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [loading, setLoading] = useState(false)

    const navigate =useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(!title.trim() || !content.trim()){
            toast.error("All fields are required")
            return;
        }

        setLoading(true)
        try{
            await api.post("/notes", {
                title,
                content
            })
            toast.success("Note created successfully")
            navigate("/")
        }catch(error){
            console.error("Note creation error : " ,error)
            toast.error("Failed to create Note")
        }
    }

    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-3xl">
            
            {/* Header Section */}
            <div className="mb-6 flex items-center gap-4">
              <Link 
                to="/" 
                className="btn btn-circle btn-ghost bg-base-100 shadow-sm hover:bg-base-300 transition-colors"
                aria-label="Go back"
              >
                <ArrowLeftIcon className="size-5" />
              </Link>
              <div>
                <h1 className="text-3xl font-bold text-base-content">Create Note</h1>
                <p className="text-base-content/60 text-sm mt-1">Capture your thoughts and ideas below.</p>
              </div>
            </div>
    
            {/* Main Form Card */}
            <div className="card bg-base-100 shadow-xl border border-base-content/5">
              <div className="card-body p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  
                  {/* Title Input */}
                  <div className="form-control w-full">
                    <label className="label pb-1">
                      <span className="label-text font-medium text-base-content/80">Title</span>
                    </label>
                    <input 
                      type="text" 
                      placeholder="E.g., Project Architecture Ideas..." 
                      className="input input-bordered w-full focus:input-primary transition-all text-lg font-medium"
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)} 
                      required
                    />
                  </div>
    
                  {/* Content Textarea */}
                  <div className="form-control w-full">
                    <label className="label pb-1">
                      <span className="label-text font-medium text-base-content/80">Content</span>
                    </label>
                    <textarea 
                      placeholder="Start writing your note here..." 
                      className="textarea textarea-bordered w-full h-48 focus:textarea-primary transition-all text-base leading-relaxed"
                      value={content} 
                      onChange={(e) => setContent(e.target.value)} 
                      required
                    />
                  </div>
    
                  {/* Action Buttons */}
                  <div className="card-actions justify-end items-center mt-2 border-t border-base-200 pt-6">
                    <Link to="/" className="btn btn-ghost">
                      Cancel
                    </Link>
                    <button 
                      type="submit" 
                      className="btn btn-primary min-w-[130px]" 
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <span className="loading loading-spinner loading-sm"></span>
                          Saving...
                        </>
                      ) : (
                        "Save Note"
                      )}
                    </button>
                  </div>
    
                </form>
              </div>
            </div>
    
          </div>
        </div>
      );
}

export default CreatePage