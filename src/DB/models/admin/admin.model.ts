import type { TUser } from "../../../type/user.type.js";
import { User } from "../user/user.model.js";

export class Admin extends User {
  constructor(public admin: TUser & { isAdmin: boolean }) {
    super(admin);
  }

  manageNotes(){
    this.admin.isAdmin === true ? console.log("manage notes") : console.log("not allowed")
    
  }
}

