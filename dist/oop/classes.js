class BankAccount {
    accountNo;
    owner;
    type;
    balance;
    constructor(accountNo, owner, initialBalance, type = "Savings") {
        this.accountNo = accountNo;
        this.owner = owner;
        this.balance = initialBalance;
        this.type = type;
    }
    deposit(amount) {
        if (amount > 0)
            this.balance += amount;
    }
    withdraw(amount) {
        if (amount <= 0 || amount > this.balance)
            return false;
        this.balance -= amount;
        return true;
    }
    get currentBalance() {
        return this.balance;
    }
}
class Product {
    sku;
    title;
    price;
    constructor(sku, title, price) {
        this.sku = sku;
        this.title = title;
        this.price = price;
    }
    get salePrice() {
        return this.price * 0.9;
    }
    set updatePrice(value) {
        if (value > 0)
            this.price = value;
    }
}
const acc = new BankAccount("ACC-01", "Akanksha", 5000);
acc.deposit(1500);
acc.withdraw(2000);
const item = new Product("SKU-1", "Laptop Stand", 1200);
item.updatePrice = 1500;
console.log("Balance:", acc.currentBalance);
console.log(item.title, "sale price:", item.salePrice);
export {};
//# sourceMappingURL=classes.js.map