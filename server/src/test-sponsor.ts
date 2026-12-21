
export {};
const response = await fetch("http://localhost:5000/api/sponsors", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    name: "Los Angeles Realty Group",
    logoUrl: "https://example.com/logo.png",
    websiteUrl: "https://example.com",
    description: "A local real estate business sponsor.",
  }),
});

const data = await response.json();

console.log("Status:", response.status);
console.log("Response:", data);
