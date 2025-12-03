import { describe, it, expect, beforeEach } from 'vitest';
import { addNote, deleteNote, getAllNotes, clearNotes } from './notes.js';

describe('notes', () => {
  beforeEach(() => {
    clearNotes(); // Réinitialise les notes avant chaque test
  });

  it('ajouter une note', () => {
    const note = addNote('Titre test', 'Description test');
    
    expect(note).toBeDefined();
    expect(note.id).toBeDefined();
    expect(note.title).toBe('Titre test');
    expect(note.description).toBe('Description test');
    expect(note.createdAt).toBeInstanceOf(Date);
    expect(note.modifiedAt).toBeInstanceOf(Date);
  });

  it('supprimer une note', () => {
    const note = addNote('Titre à supprimer', 'Description');
    const noteId = note.id;
    
    const deleteResult = deleteNote(noteId);
    expect(deleteResult).toBe(true);
    
    const allNotes = getAllNotes();
    expect(allNotes).toHaveLength(0);
  });

  it('retourner toutes les notes', () => {
    addNote('Titre 1', 'Description 1');
    addNote('Titre 2', 'Description 2');
    
    const allNotes = getAllNotes();
    expect(allNotes).toHaveLength(2);
    expect(allNotes[0].title).toBe('Titre 1');
    expect(allNotes[1].title).toBe('Titre 2');
  });
});