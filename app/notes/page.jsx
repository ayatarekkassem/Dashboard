"use client";
import { useState } from "react";
import { CiFileOn } from "react-icons/ci";
import { FaRegStar } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";

export default function Notes() {
  const [notes, setNotes] = useState([
    { id: 1, title: "Book a Ticket for Movie", date:"11 March 2009" , content: "Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis." },
    { id: 2, title: "Go for Lunch", date:"01 April 2002" , content: "Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis." },
    { id: 3, title: "Meeting with Mr.Jojo", date:"19 October 2021" , content: "Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis." },
    { id: 4, title: "Give Review for Design", date:"18 December 2021" , content: "Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis." },
    { id:5, title: "Lunch new template", date:"15 Fabruary 2021" , content: "Blandit tempus porttitor aasfs. Integer posuere erat a ante venenatis." },
  ]);

  const [newNote, setNewNote] = useState({ title: "", content: "" });
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddNote = () => {
    if (!newNote.title.trim() || !newNote.content.trim()) return;

    const note = { id: Date.now(), ...newNote };
    setNotes([note, ...notes]);
    setNewNote({ title: "", content: "" });
    setIsModalOpen(false);
  };

  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen p-8 bg-gray-900 text-white">
      <div className="flex justify-between items-center mb-8">
       

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow flex items-center gap-2"
        >
          <CiFileOn className="text-[1.2rem]" />
          Add Notes
        </button>
      </div>

      {/* Notes */}
      {notes.length === 0 ? (
        <p className="text-gray-400">No notes yet. Click “Add Note” to create one.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((note, index) => (
            <div
              key={note.id}
              className="bg-transparent border border-[#28313e] rounded-xl shadow-lg p-5 hover:shadow-xl transition"
            >
              <h6 className="text-[.875rem] text-[#eaeff4]">{note.title}</h6>
               <p className="text-[#7c8fac] text-sm mb-2">{note.date}</p>
              <p className="text-[#7c8fac] text-[.75rem] mb-2 ">{note.content}</p>

            <div className="flex gap-1">
              <button
                onClick={() => deleteNote(index)}
                className="text-red-500 mt-4 px-4 py-1 rounded-md hover:text-red-600"
              >
                <RiDeleteBin6Line />
              </button>
              <button className=" mt-4 px-4 py-1 rounded-md"><FaRegStar /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50">
          <div className="bg-gray-800 rounded-xl w-11/12 max-w-md p-6 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              ✕
            </button>

            <h2 className="text-xl font-semibold mb-4">Add New Note</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1">Title</label>
                <input
                  type="text"
                  value={newNote.title}
                  onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                  className="w-full p-2 rounded-md bg-gray-700 text-white border border-gray-600"
                />
              </div>

              <div>
                <label className="block text-gray-300 mb-1">Content</label>
                <textarea
                  rows="4"
                  value={newNote.content}
                  onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  className="w-full p-2 rounded-md bg-gray-700 text-white border border-gray-600"
                ></textarea>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md"
              >
                Cancel
              </button>

              <button
                onClick={handleAddNote}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-md"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
