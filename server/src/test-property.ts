
export {};
const response = await fetch("http://localhost:5000/api/properties", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: "Modern Family Home",
    price: 650000,
    address: "123 Main Street",
    city: "Los Angeles",
    state: "CA",
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1800,
    imageUrl: "https://example.com/house.jpg",
    description: "A beautiful modern family home.",
  }),
});

const data = await response.json();

console.log("Status:", response.status);
console.log("Response:", data);