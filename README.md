# Inventory Tracker (LAB 6.1)

A TypeScript Object-Oriented Programming (OOP) application that models an inventory system containing physical and digital products, calculates product-specific taxes, and displays formatted product details.

## Project Structure

```text
inventory-tracker/
├── src/
│   ├── models/
│   │   ├── Product.ts
│   │   ├── PhysicalProduct.ts
│   │   └── DigitalProduct.ts
│   ├── utils/
│   │   └── taxCalculator.ts
│   └── main.ts
├── dist/
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

## Setup and Running the Project

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Compile TypeScript to JavaScript:**
   ```bash
   npx tsc
   ```
3. **Run the application:**
   ```bash
   node dist/main.js
   ```

---
## Critical Thinking Questions

### 1. How does TypeScript enforce type safety in this object-oriented program?
TypeScript enforces type safety at compile time by requiring explicit types for class properties, constructor parameters, and method return values (`string`, `number`). It ensures that arrays like `Product[]` and utility functions like `calculateTax(product: Product)` only accept valid `Product` instances or subclasses, catching typos, missing arguments, or invalid data types before the code ever runs.

### 2. How did inheritance reduce code duplication for `PhysicalProduct` and `DigitalProduct`?
By having both `PhysicalProduct` and `DigitalProduct` extend the base `Product` class, they automatically inherit shared properties (`sku`, `name`, `price`) and core methods (`displayDetails()`). Instead of rewriting those properties and formatting logic in both files, each subclass calls `super(...)` to reuse the parent setup and only defines its own unique attributes (`weight` or `fileSize`) and specialized behaviors.

### 3. What are the benefits of using encapsulation and access modifiers (`public`, `private`, `protected`) in this context?
Encapsulation bundles a product's data and behavior together while controlling how external code interacts with its internal state. Access modifiers protect data integrity: `public` exposes safe properties and methods like `displayDetails()` and `getPriceWithTax()` to the rest of the application, `protected` allows subclasses to access internal helper logic without exposing it publicly, and `private` prevents outside files from accidentally modifying sensitive internal values.

### 4. If you had to add a new type of product (e.g., a `SubscriptionProduct`), how would polymorphism make this extension straightforward?
Because the application relies on the base `Product` type through polymorphism, adding a `SubscriptionProduct` only requires creating a new class that extends `Product` and overrides `getPriceWithTax()` and `displayDetails()` for recurring billing logic. Existing code such as the `Product[]` inventory array in `main.ts` and the `calculateTax()` utility—will immediately work with `SubscriptionProduct` without needing any modifications.

## Author
**Cedrick Mbuyamba**
