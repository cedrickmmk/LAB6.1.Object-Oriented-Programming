import { Product } from "./Product.js";

export class DigitalProduct extends Product {
 private fileSize: number;


  constructor(sku: string, name: string, price: number, fileSize: number) {
    super(sku, name, price);
    this.fileSize = fileSize;
  }


  get formattedFileSize(): string {
    return `${this.fileSize} MB`;
  }


  getPriceWithTax(): number {
    return this.price; // Digital products have no tax
  }


  displayDetails(): string {
    return `${super.displayDetails()} | File Size: ${this.formattedFileSize}`;
  }
}
