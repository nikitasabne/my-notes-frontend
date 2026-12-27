import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Note } from '../models/note';

@Injectable({
    providedIn: 'root'
})

export class NoteService {
    private apiUrl = 'https://my-note-bxuk.onrender.com/api/notes/'; // Replace with your Django API URL

    constructor(private http: HttpClient) {} 

    getNotes(): Observable<Note[]> {
        console.log('Calling Django API:', this.apiUrl);
        return this.http.get<Note[]>(this.apiUrl);
    }

    getNoteById(id: number): Observable<Note> {
        return this.http.get<Note>(`${this.apiUrl}${id}`);
    }
    
    createNote(note: Note): Observable<Note> {
        return this.http.post<Note>(this.apiUrl, note);
    }

    updateNote(id: number, note: Note): Observable<Note> {
        return this.http.put<Note>(`${this.apiUrl}${id}`, note);
    }

    deleteNote(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}${id}`);
    }
}