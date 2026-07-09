// ===== Mugiez Hotel & Apartments — Default Data =====
// This is the starting menu. Admin edits are saved on top of this in localStorage,
// so editing this file only changes the "factory defaults" a browser starts with.

const DEFAULT_CATEGORIES = [
  { id: "cat_breakfast", name: "Breakfast" },
  { id: "cat_local", name: "Local Dishes" },
  { id: "cat_grill", name: "Grills & Roasts" },
  { id: "cat_drinks", name: "Drinks" },
  { id: "cat_desserts", name: "Desserts" }
];

const DEFAULT_MENU = [
  { id: "m001", name: "Rolex with Chapati", price: 6000, categoryId: "cat_breakfast", emoji: "🌯" },
  { id: "m002", name: "Uji (Millet Porridge)", price: 3000, categoryId: "cat_breakfast", emoji: "🥣" },
  { id: "m003", name: "Katogo", price: 7000, categoryId: "cat_breakfast", emoji: "🍲" },
  { id: "m004", name: "Luwombo (Chicken)", price: 15000, categoryId: "cat_local", emoji: "🍛" },
  { id: "m005", name: "Matooke & Groundnut Sauce", price: 10000, categoryId: "cat_local", emoji: "🍌" },
  { id: "m006", name: "Posho & Beans", price: 6000, categoryId: "cat_local", emoji: "🍚" },
  { id: "m007", name: "Malewa (Bamboo Shoots)", price: 9000, categoryId: "cat_local", emoji: "🥘" },
  { id: "m008", name: "Grilled Tilapia", price: 20000, categoryId: "cat_grill", emoji: "🐟" },
  { id: "m009", name: "Pork Ribs on Charcoal", price: 18000, categoryId: "cat_grill", emoji: "🍖" },
  { id: "m010", name: "Whole Grilled Chicken", price: 25000, categoryId: "cat_grill", emoji: "🍗" },
  { id: "m011", name: "Fresh Passion Juice", price: 4000, categoryId: "cat_drinks", emoji: "🧃" },
  { id: "m012", name: "Ugandan Waragi & Mixer", price: 8000, categoryId: "cat_drinks", emoji: "🍸" },
  { id: "m013", name: "Bottled Water", price: 2000, categoryId: "cat_drinks", emoji: "💧" },
  { id: "m014", name: "Mandazi (3 pcs)", price: 3000, categoryId: "cat_desserts", emoji: "🍩" },
  { id: "m015", name: "Fruit Salad", price: 5000, categoryId: "cat_desserts", emoji: "🍉" }
];

// Restaurant contact + settings
const RESTAURANT = {
  name: "Mugiez Hotel & Apartments",
  whatsappNumber: "256700000000", // TODO: replace with real WhatsApp number, digits only, country code first
  deliveryFee: 5000,
  currency: "UGX"
};
