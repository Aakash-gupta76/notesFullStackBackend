import React, { useState } from 'react';
import './NoteCard.css';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

const NoteCard = ({ note, onEdit, onDelete }) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    setIsDeleting(true);
    await onDelete(note._id);
    setIsDeleting(false);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="note-card" style={{ backgroundColor: note.color || '#ffffff' }}>
      <div className="note-header">
        <h3 className="note-title">{note.title}</h3>
        <div className="note-actions">
          <button className="btn-icon btn-edit" onClick={() => onEdit(note)} title="Edit">
            <FiEdit2 />
          </button>
          <button className="btn-icon btn-delete" onClick={handleDelete} disabled={isDeleting} title="Delete">
            <FiTrash2 />
          </button>
        </div>
      </div>
      <p className="note-content">{note.content.substring(0, 150)}...</p>
      <p className="note-date">{formatDate(note.updatedAt)}</p>
    </div>
  );
};

export default NoteCard;
