import type { TNote } from "../../../type/note.type.js";
import type { User } from "../user/user.model.js";

export class Note {
  constructor(
    public note: TNote,
    public user: User,
  ) {}

  preview() {
    return this.note;
  }

  getNoteOwner(authorId: number) {
     this.user.user._id === authorId ? this.user : null
  }
}
