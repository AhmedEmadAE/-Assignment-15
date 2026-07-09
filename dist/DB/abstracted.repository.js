class DataStorage {
    model;
    constructor(model) {
        this.model = model;
    }
    addItem(doc) {
        return this.model.push(doc);
    }
    removeItem(filter) {
        let index = this.model.findIndex((doc) => doc._id == filter.id);
        return this.model.splice(index, 1);
    }
    getAllItems() {
        return this.model;
    }
}
export {};
