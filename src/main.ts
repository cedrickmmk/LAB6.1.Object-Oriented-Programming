import { Product } from "./models/Product.js";
import { PhysicalProduct } from "./models/PhysicalProduct.js";
import { DigitalProduct } from "./models/DigitalProduct.js";
import { calculateTax } from "./utils/taxCalculator.js";


///////////////////////
// Inventory Testing //
///////////////////////


const inventory: Product[] = [
  new PhysicalProduct("PHY-01", "Laptop", 999.99, 2.5),
  new DigitalProduct("DIG-01", "TypeScript Course", 49.99, 500),
];

for (const item of inventory) {
  console.log(item.displayDetails());
  console.log(`Final Price: $${calculateTax(item).toFixed(2)}`);
}

