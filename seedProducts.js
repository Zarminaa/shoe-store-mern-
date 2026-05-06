const products = [
  // ===== 6 Men Shoes =====
  {
    name: "Air Runner",
    description: "Lightweight running shoes for men.",
    price: 120,
    category: "Running",
    gender: "Men",
    colors: [
      { name: "Black", images: ["https://via.placeholder.com/400?text=Air+Runner+Black"], sizes: [{size: 7, quantity: 10}, {size:8, quantity:10}, {size:9, quantity:10}] },
      { name: "Blue", images: ["https://via.placeholder.com/400?text=Air+Runner+Blue"], sizes: [{size: 7, quantity: 10}, {size:8, quantity:10}, {size:9, quantity:10}] }
    ]
  },
  {
    name: "Street Walker",
    description: "Casual sneakers for men.",
    price: 80,
    category: "Casual",
    gender: "Men",
    colors: [
      { name: "White", images: ["https://via.placeholder.com/400?text=Street+Walker+White"], sizes: [{size: 7, quantity: 10}, {size:8, quantity:10}, {size:9, quantity:10}] }
    ]
  },
  { name: "Mountain Climber", description: "Rugged hiking boots.", price: 150, category: "Hiking", gender: "Men", colors: [{ name:"Brown", images:["https://via.placeholder.com/400?text=Mountain+Climber+Brown"], sizes:[{size:8, quantity:10},{size:9, quantity:10}]}]},
  { name: "Classic Loafer", description:"Timeless loafer shoes", price: 90, category:"Casual", gender:"Men", colors:[{name:"Black", images:["https://via.placeholder.com/400?text=Classic+Loafer+Black"], sizes:[{size:7, quantity:10},{size:8, quantity:10}]}]},
  { name: "Sport Runner", description:"Fast running shoes", price:110, category:"Running", gender:"Men", colors:[{name:"Red", images:["https://via.placeholder.com/400?text=Sport+Runner+Red"], sizes:[{size:7, quantity:10},{size:8, quantity:10}]}]},
  { name: "Office Loafer", description:"Formal loafer shoes", price:100, category:"Formal", gender:"Men", colors:[{name:"Brown", images:["https://via.placeholder.com/400?text=Office+Loafer+Brown"], sizes:[{size:7, quantity:10},{size:8, quantity:10}]}]},

  // ===== 6 Women Shoes =====
  { name:"Elegant Heel", description:"Stylish high heels", price:130, category:"Formal", gender:"Women", colors:[{name:"Black", images:["https://via.placeholder.com/400?text=Elegant+Heel+Black"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Sporty Glide", description:"Performance sneakers", price:110, category:"Training", gender:"Women", colors:[{name:"Pink", images:["https://via.placeholder.com/400?text=Sporty+Glide+Pink"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Casual Steps", description:"Everyday casual shoes", price:85, category:"Casual", gender:"Women", colors:[{name:"White", images:["https://via.placeholder.com/400?text=Casual+Steps+White"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Runner Pro", description:"Lightweight running shoes", price:120, category:"Running", gender:"Women", colors:[{name:"Blue", images:["https://via.placeholder.com/400?text=Runner+Pro+Blue"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Comfort Sandal", description:"Open summer sandals", price:70, category:"Casual", gender:"Women", colors:[{name:"Beige", images:["https://via.placeholder.com/400?text=Comfort+Sandal+Beige"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Power Trainer", description:"Gym and sports sneakers", price:115, category:"Training", gender:"Women", colors:[{name:"Purple", images:["https://via.placeholder.com/400?text=Power+Trainer+Purple"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},

  // ===== 6 Unisex Shoes =====
  { name:"Urban Walker", description:"Stylish urban sneakers", price:95, category:"Casual", gender:"Unisex", colors:[{name:"Gray", images:["https://via.placeholder.com/400?text=Urban+Walker+Gray"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Trail Blazer", description:"Durable hiking shoes", price:140, category:"Hiking", gender:"Unisex", colors:[{name:"Green", images:["https://via.placeholder.com/400?text=Trail+Blazer+Green"], sizes:[{size:7, quantity:10},{size:8, quantity:10}]}]},
  { name:"Run Fast", description:"High performance running shoes", price:125, category:"Running", gender:"Unisex", colors:[{name:"Red", images:["https://via.placeholder.com/400?text=Run+Fast+Red"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Classic Sneaker", description:"Simple everyday sneaker", price:90, category:"Casual", gender:"Unisex", colors:[{name:"Black", images:["https://via.placeholder.com/400?text=Classic+Sneaker+Black"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"Gym Hero", description:"Unisex training shoes", price:110, category:"Training", gender:"Unisex", colors:[{name:"Blue", images:["https://via.placeholder.com/400?text=Gym+Hero+Blue"], sizes:[{size:6, quantity:10},{size:7, quantity:10}]}]},
  { name:"All Terrain", description:"Outdoor adventure shoes", price:145, category:"Hiking", gender:"Unisex", colors:[{name:"Brown", images:["https://via.placeholder.com/400?text=All+Terrain+Brown"], sizes:[{size:7, quantity:10},{size:8, quantity:10}]}]}
];

export default products;
