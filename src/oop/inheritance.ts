interface Printable {
  summary(): string;
}

class Account {
  constructor(
    public readonly owner: string,
    protected type: string,
    protected balance: number
  ) {}

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }
}

class SavingsAccount extends Account implements Printable {
  constructor(
    owner: string,
    balance: number,
    private rate: number
  ) {
    super(owner, "High-Yield Savings", balance);
  }

  addInterest(): void {
    this.deposit((this.balance * this.rate) / 100);
  }

  summary(): string {
    return `[${this.type}] ${this.owner}: Rs.${this.balance}`;
  }
}

abstract class Notifier {
  constructor(protected sender: string) {}
  abstract send(to: string, message: string): void;
}

class EmailNotifier extends Notifier {
  send(to: string, message: string): void {
    console.log(`[${this.sender}] Email to ${to}: ${message}`);
  }
}

const savings = new SavingsAccount("Akanksha", 10000, 6);
savings.addInterest();
console.log(savings.summary());

const mailer = new EmailNotifier("StudyApp");
mailer.send("akanksha@example.com", "Keep practicing!");
