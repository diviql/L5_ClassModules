import { Book } from './book.js';

export class EBook extends Book {
  constructor(title, author, pages, fileSize) {
    super(title, author, pages);
    this.fileSize = fileSize; 
  }

  get fileSize() {
    return this._fileSize;
  }
  set fileSize(value) {
    this._fileSize = value;
  }

  show() {
    super.show();
    console.log(`Размер файла: ${this.fileSize} МБ`);
  }

  static clone(ebook) {
    return new EBook(ebook.title, ebook.author, ebook.pages, ebook.fileSize);
  }
}
