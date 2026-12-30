let user = {    firstName: "John",
    lastName: "Doe",
    age: 30,
    address: {
        street: "123 Main Street",
        city: "Anytown",
        country: "USA",
        postalCode: "12345",
        state: "California",
        coordinates: {
            latitude: 37.7749,
            longitude: -122.4194
        }
    },
    contacts: {
        email: "john.doe@example.com",
        phone: "123-456-7890",
        social: {
            facebook: "john.doe.123",
            twitter: "@johndoe",
            instagram: "@johndoe123"
        }
    },
    hobbies: ["reading", "traveling", "hiking"],
    education: {
        degree: "Bachelor's",
        field: "Computer Science",
        university: "University of California, Berkeley"
    },
    work: {
        company: "ABC Corp",
        position: "Software Engineer",
        experience: "5 years"
    },
    family: {
        spouse: {
            firstName: "Jane",
            lastName: "Doe",
            age: 28
        },
        children: [
            { name: "Emily", age: 5 },
            { name: "Michael", age: 3 }
        ]
    }
};

const { address, contacts, hobbies, education, family } = user;
const { city, coordinates } = address;
const { latitude } = coordinates;
const { email: userEmail } = contacts;
const [, secondHobbie] = hobbies;
const { university } = education;
const [firstChild] = family.children;
const firstChildName = firstChild.name;

console.log('city :>> ', city);
console.log('latitude :>> ', latitude);
console.log('userEmail :>> ', userEmail);
console.log('secondHobbie :>> ', secondHobbie);
console.log('university :>> ', university);
console.log('firstChildName :>> ', firstChildName);