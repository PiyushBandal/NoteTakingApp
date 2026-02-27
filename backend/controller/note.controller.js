import Note from "../models/note.model.js"
export const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" })
    }
    const newNote = new Note({ title, content })
    await newNote.save()
    return res.status(201).json(newNote)
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }

}

export const getAllNotes = async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 })
    return res.status(200).json(notes)
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}

export const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body
    if (!title && !content) {
      return res.status(400).json({ message: "Please provide title or content to update" })
    }

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      { title, content },
      { new: true, runValidators: true }
    )

    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" })
    }
    return res.status(200).json(updatedNote)
  } catch (error) {
    // If the ID is an invalid format, mongoose throws a CastError
    if (error.name === 'CastError') {
      return res.status(400).json({ message: "Invalid note ID format" })
    }
    return res.status(500).json({ message: "Internal server error", error: error.message })
  }
}

export const deleteNote = async (req, res) => {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id)
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" })
    }
    return res.status(200).json({ message: "Note deleted successfully" })
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" })
  }
}
