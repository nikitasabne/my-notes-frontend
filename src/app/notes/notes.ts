import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Note } from '../models/note';
import { NoteService } from '../services/note';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-notes',
  styleUrl: './notes.css',
  templateUrl: './notes.html',
})
export class Notes implements OnInit {
  notes: Note[] = [];
  editingNoteId: number | null = null;
  isEditPopupOpen = false;
  isAddNoteSubmitted = false;
  isLoading = false;
  errorMessage = '';
  successMessage = '';

  newNote: Note = {
    title: '',
    content: '',
  };

  editNote: Note = {
    title: '',
    content: '',
  };

  constructor(
    private noteService: NoteService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadNotes();
  }

  loadNotes(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.noteService.getNotes().subscribe({
      next: (data: Note[]) => {
        this.notes = data;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error fetching notes:', error);        
        this.errorMessage = 'Failed to load notes. Please try again.';
        this.isLoading = false;
      },
    });
  }

  addNote(): void {
    this.isAddNoteSubmitted = true;
    if(this.newNote.title.trim() === '' || this.newNote.content.trim() === '') {
      return;
    }
    this.noteService.createNote(this.newNote).subscribe({
      next: (data: Note) => {
        this.notes.push(data);
        this.newNote = {
          title: '',
          content: '',
        };
        this.isAddNoteSubmitted = false;
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error creating note:', error);
      },
    });
  }

  deleteNote(id: number): void {
    this.noteService.deleteNote(id).subscribe({
      next: () => {
        this.loadNotes();
      },
      error: (error) => {
        console.error('Error deleting note:', error);
      },
    });
  }

  startEdit(note: Note): void {
    this.editingNoteId = note.id!;
    this.editNote = {
      title: note.title,
      content: note.content,
    };
    this.isEditPopupOpen = true;
  }

  updateNote(): void {
    if (this.editingNoteId === null) {
      return;
    }

    const noteId = this.editingNoteId;

    this.noteService.updateNote(noteId, this.editNote).subscribe({
      next: (data: Note) => {
        const index = this.notes.findIndex(note => note.id === noteId);
        if (index !== -1) {
          this.notes[index] = data;
        }

        // Close popup
        this.isEditPopupOpen = false;
        this.editingNoteId = null;

        // Reset edit model
        this.editNote = {
          title: '',
          content: '',
        };

        // Force Angular to immediately update the UI
        this.cdr.detectChanges();
      },

      error: (error) => {
        console.error('Error updating note:', error);
      },
    });
  }

  cancelEdit(): void {
    this.isEditPopupOpen = false;
    this.editingNoteId = null;

    this.editNote = {
      title: '',
      content: '',
    };
  }
}
