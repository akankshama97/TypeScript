const profile: { name: string; age: number; active: boolean } = {
  name: "Akanksha",
  age: 20,
  active: true,
};

type Student = {
  readonly id: number;
  name: string;
  email: string;
  verified: boolean;
};

const student: Student = {
  id: 1,
  name: "Akanksha Maurya",
  email: "akanksha@example.com",
  verified: true,
};
student.verified = false;

type Contact = {
  name: string;
  phone?: string;
  nickname?: string | undefined;
};

const riya: Contact = { name: "Riya" };
const rohan: Contact = { name: "Rohan", phone: "9876543210" };
const kabir: Contact = { name: "Kabir", nickname: undefined };

type Address = {
  city: string;
  pincode: number;
};

type Customer = {
  id: string;
  name: string;
  address: Address;
};

const customer: Customer = {
  id: "C-101",
  name: "Neha",
  address: { city: "Pune", pincode: 411001 },
};

const subjectMarks: Record<string, number> = {
  math: 94,
  science: 89,
  typescript: 98,
};

console.log({ profile, student, riya, rohan, kabir });
console.log("City:", customer.address.city, "| Bio:", subjectMarks["biology"] ?? "N/A");
