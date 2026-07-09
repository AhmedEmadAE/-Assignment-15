import type { TUser } from "../../../type/user.type.js";
import type { Notebook } from "../notebook/notebook.module.js";

export class User {
  constructor(public user: TUser, public notebooks?: Notebook[]) {}

  displayInfo() {
    return {
      users: this.user,
      notebooks: this.notebooks,
    };
  }
}



