import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import NoteCard from '../components/NoteCard';
import Modal from '../components/Modal';
import { useNotes } from '../contexts/NotesContext';
import './Dashboard.css';
import { FiPlus } from 'react-icons/fi';

const Dashboard = () => {
  const { notes, loading, fetchNotes, createNote, updateNote, deleteNote } = useNotes();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const colors = [
    '#ffffff',
    '#fff3cd',
    '#e3f2fd',
    '#f3e5f5',
    '#e8f5e9',
    '#fce4ec',
    '#fff9c4',
    '#e0f2f1',
  ];

  useEffect(() => {
    fetchNotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreateClick = () => {
    setEditingNote(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleSaveNote = async (noteData) => {
    if (editingNote) {
      await updateNote(editingNote._id, noteData.title, noteData.content, noteData.color);
    } else {
      await createNote(noteData.title, noteData.content, noteData.color);
    }
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id);
    }
  };

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>My Notes</h1>
          <input
            type="text"
            placeholder="Search notes..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button className="btn-create" onClick={handleCreateClick}>
            <FiPlus /> Create Note
          </button>
        </div>

        {loading ? (
          <div className="loading">
            <p>Loading your notes...</p>
          </div>
        ) : filteredNotes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <h2>{searchTerm ? 'No notes found' : 'No notes yet'}</h2>
            <p>
              {searchTerm
                ? 'Try a different search term'
                : 'Create your first note to get started!'}
            </p>
            {!searchTerm && (
              <button className="btn-create" onClick={handleCreateClick}>
                <FiPlus /> Create your first note
              </button>
            )}
          </div>
        ) : (
          <div className="notes-grid">
            {filteredNotes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={handleEditClick}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveNote}
        initialNote={editingNote}
        colors={colors}
      />
    </div>
  );
};

export default Dashboard;
