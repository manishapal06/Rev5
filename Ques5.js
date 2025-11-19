// Shipping Strategy Interface
class ShippingStrategy {
    calculate() {
        throw new Error("Method must be implemented");
    }
}

// Standard Shipping
class StandardShipping extends ShippingStrategy {
    calculate() {
        return 50;
    }
}

// Express Shipping
class ExpressShipping extends ShippingStrategy {
    calculate() {
        return 100;
    }
}

// Main Shipping class (Open for extension, closed for modification)
class Shipping {
    constructor(strategy) {
        this.strategy = strategy;
    }

    calculateCost() {
        return this.strategy.calculate();
    }
}

// Usage Example:
const standard = new Shipping(new StandardShipping());
console.log(standard.calculateCost()); // 50

const express = new Shipping(new ExpressShipping());
console.log(express.calculateCost()); // 100
