import React, { createContext, useState, useContext } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const { token } = useAuth();

  const fetchNotes = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/notes', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNotes(response.data.notes);
    } catch (error) {
      console.error('Error fetching notes:', error);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (title, content, color) => {
    try {
      const response = await axios.post(
        '/api/notes',
        { title, content, color },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setNotes([response.data.note, ...notes]);
      return { success: true, note: response.data.note };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error creating note',
      };
    }
  };

  const updateNote = async (id, title, content, color) => {
    try {
      const response = await axios.put(
        `/api/notes/${id}`,
        { title, content, color },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setNotes(notes.map((note) => (note._id === id ? response.data.note : note)));
      return { success: true, note: response.data.note };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error updating note',
      };
    }
  };

  const deleteNote = async (id) => {
    try {
      await axios.delete(`/api/notes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setNotes(notes.filter((note) => note._id !== id));
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || 'Error deleting note',
      };
    }
  };

  return (
    <NotesContext.Provider value={{ notes, loading, fetchNotes, createNote, updateNote, deleteNote }}>
      {children}
    </NotesContext.Provider>
  );
};

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error('useNotes must be used within NotesProvider');
  }
  return context;
};
