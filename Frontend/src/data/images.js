// All image assets are stored locally in /public so the site works offline.
export const FOOD_PHOTO = "/bfac3a2a3a37e08b436675283001e2df.jpg";
<<<<<<< HEAD
export const AUTH_PHOTOS = { login: "/login-photo.jpg", register: "/register-photo.jpg" };
export const BOT_LOGO = "/chatbot-logo.png";


export const REST_IMG = {
  "Punjabi": "/Gemini_Generated_Image (1).png",
  "Gujarati Thali": "/Gemini_Generated_Image (2).png",
  "Hyderabadi": "/Gemini_Generated_Image (3).png",
  "Himachali Tandoor & Kebab": "/Gemini_Generated_Image (4).png",
  "Maharashtrian Chaat": "/Gemini_Generated_Image (5).png",
  "South Indian": "/Gemini_Generated_Image (6).png",
=======

export const AUTH_PHOTOS = { login: "/login-photo.jpg", register: "/register-photo.jpg" };
export const BOT_LOGO = "/chatbot-logo.png";

export const REST_IMG = {
  "Punjabi": FOOD_PHOTO,
  "Gujarati Thali": FOOD_PHOTO,
  "Hyderabadi": FOOD_PHOTO,
  "Himachali Tandoor & Kebab": FOOD_PHOTO,
  "Maharashtrian Chaat": FOOD_PHOTO,
  "South Indian": FOOD_PHOTO,
>>>>>>> 60f7c1664ac4f7a2c0ab1371f42ddc019114f87d
};

// Local food photography fallback for every menu item.
const DISH_NAME = {
  "Veg Biryani": FOOD_PHOTO, "Hyderabadi Veg Dum Biryani": FOOD_PHOTO,
  "Paneer Biryani": FOOD_PHOTO, "Mushroom Biryani": FOOD_PHOTO,
  "Undhiyu": FOOD_PHOTO, "Dal Tadka": FOOD_PHOTO, "Rajma Chawal": FOOD_PHOTO,
  "Samosa": FOOD_PHOTO, "Dahi Puri": FOOD_PHOTO, "Pav Bhaji": FOOD_PHOTO,
  "Vada Pav": FOOD_PHOTO, "Aloo Tikki": FOOD_PHOTO, "Paneer Tikka": FOOD_PHOTO,
  "Paneer Butter Masala": FOOD_PHOTO, "Dal Makhani": FOOD_PHOTO,
  "Chole Bhature": FOOD_PHOTO, "Palak Paneer": FOOD_PHOTO, "Kadai Paneer": FOOD_PHOTO,
  "Malai Kofta": FOOD_PHOTO, "Baingan Bharta": FOOD_PHOTO, "Butter Naan": FOOD_PHOTO,
  "Garlic Naan": FOOD_PHOTO, "Tandoori Roti": FOOD_PHOTO, "Laccha Paratha": FOOD_PHOTO,
  "Kulcha": FOOD_PHOTO, "Missi Roti": FOOD_PHOTO, "Gulab Jamun": FOOD_PHOTO,
  "Rasmalai": FOOD_PHOTO, "Gajar Halwa": FOOD_PHOTO, "Jalebi": FOOD_PHOTO,
  "Kheer": FOOD_PHOTO, "Kulfi": FOOD_PHOTO, "Rasgulla": FOOD_PHOTO,
  "Masala Chai": FOOD_PHOTO, "Lassi": FOOD_PHOTO, "Mango Lassi": FOOD_PHOTO,
  "Jaljeera": FOOD_PHOTO, "Thandai": FOOD_PHOTO,
};
const DISH_CAT = { Starters: FOOD_PHOTO, Mains: FOOD_PHOTO, Breads: FOOD_PHOTO, Desserts: FOOD_PHOTO, Drinks: FOOD_PHOTO };
export const dishImg = (name, cat) => DISH_NAME[name] || DISH_CAT[cat] || FOOD_PHOTO;

// One local food photo is shared across the site. Until each dish and restaurant has its own
// photograph, show a different part of that spread per item instead of an identical tile.
// To use a real photo: drop it in /public and map it in REST_IMG or DISH_NAME above.
// A photo that is not FOOD_PHOTO is shown as-is, with no crop.
export const crop = (seed, src = FOOD_PHOTO) => {
  if (src !== FOOD_PHOTO) return undefined;
  let h = 7;
  for (const c of String(seed)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return { '--ox': (12 + (h % 77)) + '%', '--oy': (12 + ((h >>> 8) % 77)) + '%', '--zoom': 1.45 + ((h >>> 16) % 6) / 20 };
};
