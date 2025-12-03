import { Note } from './noteModel.js';

let notes = [];

export function addNote(title, description) {
  const note = new Note(
    Date.now().toString(), // ID unique
    title,
    description,
    new Date(), // createdAt
    new Date()  // modifiedAt
  );
  
  notes.push(note);
  return note;
}

export function deleteNote(id) {
  const initialLength = notes.length;
  notes = notes.filter(note => note.id !== id);
  return notes.length < initialLength; // Retourne true si une note a été supprimée
}

export function getAllNotes() {
  return [...notes]; // Retourne une copie pour éviter la mutation directe
}

export function getNoteById(id) {
  return notes.find(note => note.id === id);
}

export function updateNote(id, updates) {
  const noteIndex = notes.findIndex(note => note.id === id);
  
  if (noteIndex === -1) {
    return null;
  }
  
  const note = notes[noteIndex];
  
  // Mettre à jour les propriétés autorisées
  if (updates.title !== undefined) {
    note.title = updates.title;
  }
  
  if (updates.description !== undefined) {
    note.description = updates.description;
  }
  
  return note;
}

export function clearNotes() {
  notes = [];
}

export function getNotesCount() {
  return notes.length;
}