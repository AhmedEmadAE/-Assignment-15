export class Notebook {
    notes;
    constructor(notes) {
        this.notes = notes;
    }
    addNote(note) {
        this.notes.push(note);
    }
    removeNote(id) {
        this.notes = this.notes.filter(note => note.note._id !== id);
        return this.notes;
    }
}
