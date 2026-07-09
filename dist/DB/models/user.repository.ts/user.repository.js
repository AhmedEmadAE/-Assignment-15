class UserRepository {
    users;
    constructor(users) {
        this.users = users;
    }
    displayInfo() {
        return this.users;
    }
}
export const userRepository = new UserRepository([
    {
        _id: 1,
        name: "mohamed",
        email: "mohamed@.com",
        password: "123456",
        age: 26,
        phone: "0123456789",
    },
]);
