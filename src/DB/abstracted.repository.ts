import type { IDocument } from "../interface/document.interface.js";

abstract class DataStorage<T> {
  constructor(public model: (T & IDocument)[]) {}
  addItem(doc: Partial<T>) {
    return this.model.push(doc as T & Document);
  }
  removeItem(filter: {id: number}) {
     let index = this.model.findIndex((doc) => doc._id == filter.id);
   return this.model.splice(index, 1)
  }
  getAllItems(): T[] {
    return this.model;
  }
}
