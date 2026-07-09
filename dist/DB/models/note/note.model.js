export class Note {
    note;
    user;
    constructor(note, user) {
        this.note = note;
        this.user = user;
    }
    preview() {
        return this.note;
    }
    getNoteOwner(authorId) {
        this.user.user._id === authorId ? this.user : null;
    }
}
