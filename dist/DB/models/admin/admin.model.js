import { User } from "../user/user.model.js";
export class Admin extends User {
    admin;
    constructor(admin) {
        super(admin);
        this.admin = admin;
    }
    manageNotes() {
        this.admin.isAdmin === true ? console.log("manage notes") : console.log("not allowed");
    }
}
