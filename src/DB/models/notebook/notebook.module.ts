import type { Note } from "../note/note.model.js";

export class Notebook {
    constructor(public notes:Note[]) {}

    addNote(note: Note) {
        this.notes.push(note);
    }

    removeNote(id: number){
        this.notes = this.notes.filter(note => note.note._id !== id)
        return this.notes
    }
}