// Using spread operator to create a shallow copy of an object

let person1 = {
    name: "Arun",
    address: {
        city: "Chennai"
    }
};

let person2 = { ...person1 };

person2.name = "Rahul";
person2.address.city = "Bangalore";

console.log(person1.name);
console.log(person1.address.city);