class BankAccount {
  public readonly accountNo: string;
  public owner: string;
  protected type: string;
  private balance: number;

  constructor(accountNo: string, owner: string, initialBalance: number, type = "Savings") {
    this.accountNo = accountNo;
    this.owner = owner;
    this.balance = initialBalance;
    this.type = type;
  }

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  withdraw(amount: number): boolean {
    if (amount <= 0 || amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }

  get currentBalance(): number {
    return this.balance;
  }
}

class Product {
  constructor(
    public readonly sku: string,
    public title: string,
    private price: number
  ) {}

  get salePrice(): number {
    return this.price * 0.9;
  }

  set updatePrice(value: number) {
    if (value > 0) this.price = value;
  }
}

const acc = new BankAccount("ACC-01", "Akanksha", 5000);
acc.deposit(1500);
acc.withdraw(2000);

const item = new Product("SKU-1", "Laptop Stand", 1200);
item.updatePrice = 1500;

console.log("Balance:", acc.currentBalance);
console.log(item.title, "sale price:", item.salePrice);
