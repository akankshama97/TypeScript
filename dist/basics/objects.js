const profile = {
    name: "Akanksha",
    age: 20,
    active: true,
};
const student = {
    id: 1,
    name: "Akanksha Maurya",
    email: "akanksha@example.com",
    verified: true,
};
student.verified = false;
const riya = { name: "Riya" };
const rohan = { name: "Rohan", phone: "9876543210" };
const kabir = { name: "Kabir", nickname: undefined };
const customer = {
    id: "C-101",
    name: "Neha",
    address: { city: "Pune", pincode: 411001 },
};
const subjectMarks = {
    math: 94,
    science: 89,
    typescript: 98,
};
console.log({ profile, student, riya, rohan, kabir });
console.log("City:", customer.address.city, "| Bio:", subjectMarks["biology"] ?? "N/A");
export {};
//# sourceMappingURL=objects.js.map