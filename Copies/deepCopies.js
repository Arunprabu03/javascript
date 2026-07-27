let person1 = {
    name: "Arun",
    address: {
        city: "Chennai"
    }
};

// Using structuredClone to create a deep copy of an object

let person2 = structuredClone(person1);

// Change the copied object
person2.name = "Rahul";
person2.address.city = "Bangalore";

console.log(person1);
console.log(person2);