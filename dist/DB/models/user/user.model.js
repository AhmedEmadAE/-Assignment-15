export class User {
    user;
    notebooks;
    constructor(user, notebooks) {
        this.user = user;
        this.notebooks = notebooks;
    }
    displayInfo() {
        return {
            users: this.user,
            notebooks: this.notebooks,
        };
    }
}
