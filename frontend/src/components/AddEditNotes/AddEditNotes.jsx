import React, { useState } from 'react'
import TagInput from '../../components/Input/TagInput'
import { MdClose } from 'react-icons/md';
import axiosInstance from '../../utils/axiosInstance';

function AddEditNotes({ noteData, type, getAllNotes, onClose, showToastMessage }) {
    const [title, setTitle] = useState(noteData?.title || "");
    const [content, setContent] = useState(noteData?.content || "");
    const [tags, setTags] = useState(noteData?.tags || []);
    const [error, setError] = useState(null);

    // adding new note 
    const addNewNote = async () => {
        try {
            const response = await axiosInstance.post("/add-note", {
                title,
                content,
                tags,

            });
            if (response.data && response.data.note) {
                showToastMessage("Note added successfully")
                getAllNotes()
                onClose()
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.messagae) {
                setError(error.response.data.message)
            }

        }
    };


    // editing new note 
    const editNote = async () => {
        const noteId = noteData._id
        try {
            const response = await axiosInstance.put("/edit-note/" + noteId, {
                title,
                content,
                tags,

            });
            if (response.data && response.data.note) {
                showToastMessage("Note updated successfully")
                getAllNotes()
                onClose()
            }
        } catch (error) {
            if (error.response && error.response.data && error.response.data.messagae) {
                setError(error.response.data.message)
            }

        }
    };


    // handling error in note 
    const handleAddNote = () => {
        if (!title) { setError("Please enter the title!"); return; }
        if (!content) { setError("Please add content first."); return; }
        setError("");
        if (type === "edit") {
            editNote()
        } else {
            addNewNote()
        }

    }
    return (
        <div className='relative p-6 sm:p-8'>

            {/* Header: Title Label + Close Button */}
            <div className='flex items-center justify-between mb-4'>
                <h5 className='text-xl font-medium text-slate-700 dark:text-slate-200'>
                    {type === 'edit' ? 'Edit Note' : 'New Note'}
                </h5>
                <button className='w-10 h-10 rounded-full flex items-center justify-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors' onClick={onClose}>
                    <MdClose className='text-xl text-slate-500 hover:text-slate-900 dark:hover:text-slate-100' />
                </button>
            </div>

            <div className='flex flex-col gap-4'>

                {/* Title Input */}
                <div className='flex flex-col gap-2'>
                    <label className='input-label text-xs text-slate-400 font-bold uppercase tracking-wider'>Title</label>
                    <input
                        type="text"
                        className='text-2xl text-slate-950 dark:text-slate-100 outline-none bg-slate-50 dark:bg-slate-800 p-2 rounded-lg border border-slate-100 dark:border-slate-700'
                        placeholder='Go to Gym At 5'
                        value={title}
                        onChange={({ target }) => setTitle(target.value)}
                    />
                </div>

                {/* Content Textarea */}
                <div className='flex flex-col gap-2'>
                    <label className='input-label text-xs text-slate-400 font-bold uppercase tracking-wider'>Content</label>
                    <textarea
                        className='text-sm text-slate-950 dark:text-slate-300 outline-none bg-slate-50 dark:bg-slate-800 p-4 rounded-lg resize-none leading-relaxed border border-slate-100 dark:border-slate-700'
                        placeholder='Content'
                        rows={10}
                        value={content}
                        onChange={({ target }) => setContent(target.value)}>
                    </textarea>
                </div>

                {/* Footer Section */}
                <div className='mt-0'>
                    <div className="mb-4">
                        <label className='text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block'>Tags</label>
                        <TagInput tags={tags} setTags={setTags} />
                    </div>

                    {error && <p className='text-red-500 text-sm mb-4 font-medium'>{error}</p>}

                    <div className="flex justify-end">
                        <button className='btn-primary w-fit px-8 py-3 rounded-full font-semibold text-base shadow-lg hover:shadow-xl transition-all' onClick={handleAddNote}>
                            {type === 'edit' ? "Save Changes" : 'Add Note'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AddEditNotes