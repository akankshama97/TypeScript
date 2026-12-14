class Account {
    owner;
    type;
    balance;
    constructor(owner, type, balance) {
        this.owner = owner;
        this.type = type;
        this.balance = balance;
    }
    deposit(amount) {
        if (amount > 0)
            this.balance += amount;
    }
}
class SavingsAccount extends Account {
    rate;
    constructor(owner, balance, rate) {
        super(owner, "High-Yield Savings", balance);
        this.rate = rate;
    }
    addInterest() {
        this.deposit((this.balance * this.rate) / 100);
    }
    summary() {
        return `[${this.type}] ${this.owner}: Rs.${this.balance}`;
    }
}
class Notifier {
    sender;
    constructor(sender) {
        this.sender = sender;
    }
}
class EmailNotifier extends Notifier {
    send(to, message) {
        console.log(`[${this.sender}] Email to ${to}: ${message}`);
    }
}
const savings = new SavingsAccount("Akanksha", 10000, 6);
savings.addInterest();
console.log(savings.summary());
const mailer = new EmailNotifier("StudyApp");
mailer.send("akanksha@example.com", "Keep practicing!");
export {};
//# sourceMappingURL=inheritance.js.map