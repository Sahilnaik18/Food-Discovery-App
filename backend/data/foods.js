// In-memory storage for food items
let foods = [
  {
    id: "1",
    name: "Ramesh Dosa Corner",
    description: "Crispy masala dosas made fresh every morning. A local favorite for 20+ years.",
    priceRange: "₹30-₹80",
    rating: 4.5,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Masala_Dosa.jpg/1280px-Masala_Dosa.jpg",
    latitude: 12.9716,
    longitude: 77.5946,
    addedBy: "Arjun",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Fatima's Biryani",
    description: "Home-cooked dum biryani. Only available on weekends. Worth every rupee.",
    priceRange: "₹100-₹150",
    rating: 5,
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Biryani_at_Hyderabad.jpg/1280px-Biryani_at_Hyderabad.jpg",
    latitude: 17.385,
    longitude: 78.4867,
    addedBy: "Meera",
    createdAt: new Date().toISOString(),
  },
];

module.exports = foods;
