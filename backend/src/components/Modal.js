import React, { useState, useEffect } from 'react';
import './Modal.css';
import { FiX } from 'react-icons/fi';

const Modal = ({ isOpen, onClose, onSave, initialNote, colors }) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState('#ffffff');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (initialNote) {
      setTitle(initialNote.title);
      setContent(initialNote.content);
      setColor(initialNote.color || '#ffffff');
    } else {
      setTitle('');
      setContent('');
      setColor('#ffffff');
    }
  }, [initialNote, isOpen]);

  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      alert('Please fill in title and content');
      return;
    }

    setIsSaving(true);
    await onSave({ title, content, color });
    setIsSaving(false);
    handleClose();
  };

  const handleClose = () => {
    setTitle('');
    setContent('');
    setColor('#ffffff');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initialNote ? 'Edit Note' : 'Create Note'}</h2>
          <button className="btn-close" onClick={handleClose}>
            <FiX size={24} />
          </button>
        </div>

        <div className="modal-body">
          <input
            type="text"
            placeholder="Note Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-field"
            maxLength="100"
          />

          <textarea
            placeholder="Note Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="textarea-field"
            rows="10"
          />

          <div className="color-picker">
            <label>Note Color:</label>
            <div className="color-options">
              {colors.map((c) => (
                <button
                  key={c}
                  className={`color-btn ${color === c ? 'active' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => setColor(c)}
                  title={c}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={handleClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSave} disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Note'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
