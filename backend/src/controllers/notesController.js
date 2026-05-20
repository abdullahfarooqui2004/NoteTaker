import Note from "../models/Note.js"

export async function getAllNotes(_, res) {
    try{
        const notes = await Note.find().sort({createdAt: -1}) // Newest first
        res.status(200).json(notes)
    }
    catch(e){
        console.error("Error in getAllNotes controller : ", e)
        res.status(500).json({message: "Internal Server error"})
    }
}

export async function getNoteById(req, res){
    try{
        const note = await Note.findById(req.params.id)
        if(!note) res.status(404).json({message: "Note not found"})
        res.status(200).json(note)
    }
    catch(e){
        console.error("Error in getNoteById controller : ", e)
        res.status(500).json({message: "Internal Server error"})
        
    }
}

export async function createNote(req, res){
    try{
        const {title, content} = req.body
        const note = new Note({title: title, content: content})

        await note.save()
        res.status(201).json({message : "Note created"})
    }
    catch(e){
        console.error("Unable to create note : ", e)
    }
}

export async function updateNote(req, res) {
    try{
        const {title, content} = req.body
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new: true})

        if(!updatedNote) return res.status(404).json({message: "Note not found"})

        res.status(200).json({message : "Note updated"})
    }
    catch(e){
        console.error("Unable to update note : ", e)
        res.status(500).json({message: "Internal server error"})
    }
}

export async function deleteNote(req, res) {
    try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id)
        if(!deleteNote) return res.status(404).json({message: "Note not found"})
        res.status(200).json({message: "Note deleted"})
    } catch (e) {
        console.error("Unable to delete", e)
        res.status(500).json({message: "Internal Server error"})
    }
}