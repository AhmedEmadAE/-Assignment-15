import { Admin } from "./DB/models/admin/admin.model.js";
import { Note } from "./DB/models/note/note.model.js";
import { Notebook } from "./DB/models/notebook/notebook.module.js";
import { User } from "./DB/models/user/user.model.js";
// Part A

//1. Base Class – User (1 Mark)
// const user = new User({
//   _id: 1,
//   name: "mohamed",
//   email: "mohamed@.com",
//   password: "123456",
//   age: 26,
//   phone: "0123456789",
// });

// console.log(user.displayInfo());

//2. Inheritance – Admin User (1 Mark)
// export const admin = new Admin({
//   _id: 1,
//   name: "mohamed",
//   email: "mohamed@.com",
//   password: "123456",
//   age: 26,
//   phone: "0123456789",
//   isAdmin: false,
// });

// admin.manageNotes();

//3. Class - Note (1 Mark)
// const note = new Note({
//   _id: 1,
//   title: "title",
//   content: "content",
//   userId: 1,
// });

// console.log(note.preview());

//4. Composition– NoteBook and Notes (1 Mark)
// const notebook = new Notebook([]);
// notebook.addNote(note);
// notebook.addNote(note);
// console.log("notes",notebook.getNotes());

//5. Aggregation – User and Notebook (1 Mark)
// const note = new Note({
//   _id: 1,
//   title: "title",
//   content: "content",
//   userId: 1,
// });
// const notebook = new Notebook([]);
// notebook.addNote(note);

// const user1 = new User({
//   _id: 1,
//   name: "mohamed",
//   email: "mohamed@.com",
//   password: "123456",
//   age: 26,
//   phone: "0123456789",
// }, [notebook]);

// console.log(JSON.stringify(user1));
