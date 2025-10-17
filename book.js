export class Book {
  #isAvailable;

  constructor(title, author, pages) {
    this.titleValue = title;   
    this.authorValue = author; 
    this.pagesValue = pages;   
    this.#isAvailable = true;
  }

  get title() {
    return this.titleValue;
  }
  set title(value) {
    this.titleValue = value;
  }

  get author() {
    return this.authorValue;
  }
  set author(value) {
    this.authorValue = value;
  }

  get pages() {
    return this.pagesValue;
  }
  set pages(value) {
    this.pagesValue = value;
  }

  #markAsUnavailable() {
    this.#isAvailable = false;
  }


  show() {
    console.log(`Название: ${this.title}`);
    console.log(`Автор: ${this.author}`);
    console.log(`Страниц: ${this.pages}`);
    console.log(`Доступна: ${this.#isAvailable}`);
  }

  delete() {
    this.#markAsUnavailable();
    for (let key in this) {
      delete this[key];
    }
    console.log("Экземпляр книги удалён.");
  }

  copy() {
    return this;
  }

  static clone(book) {
    return new Book(book.title, book.author, book.pages);
  }
}