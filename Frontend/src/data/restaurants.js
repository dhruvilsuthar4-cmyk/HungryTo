

export const RESTS = [
{id:2001,name:"Punjab Dhaba",cat:"Punjabi",area:"Sector 21",rating:4.7,din:90,open:10,close:23,emoji:"🍛",blurb:"Dal makhani, paneer tikka and tandoori breads from Punjab."},
{id:2002,name:"Gujarati Thali House",cat:"Gujarati Thali",area:"Sector 28",rating:4.5,din:75,open:11,close:23,emoji:"🥘",blurb:"Unlimited thalis, undhiyu and sweet kadhi, served family style."},
{id:2003,name:"Hyderabad Biryani Co.",cat:"Hyderabadi",area:"GIFT City",rating:4.8,din:90,open:12,close:23,emoji:"🍚",blurb:"Dum biryani sealed in a pot, served with raita and mirchi ka salan."},
{id:2004,name:"Tandoor Grill",cat:"Tandoor & Kebab",area:"Sector 11",rating:4.4,din:120,open:12,close:24,emoji:"🍢",blurb:"Paneer tikka, veg platters and hot naan from the clay oven."},
{id:2005,name:"Chaat Corner",cat:"Chaat & Snacks",area:"Sector 16",rating:4.6,din:60,open:9,close:22,emoji:"🥟",blurb:"Pani puri, dahi puri, vada pav and masala chai all day."},
{id:2006,name:"South Spice Kitchen",cat:"South Indian",area:"Sector 24",rating:4.3,din:80,open:10,close:23,emoji:"🥞",blurb:"Dosas, idli sambar and Chettinad dishes from South India."}
];

export const DISHES = {
2001:[["Starters","Paneer Tikka",260,1],["Mains","Dal Makhani",240,1]],
2002:[["Mains","Undhiyu",240,1],["Mains","Dal Tadka",200,1],["Desserts","Gajar Halwa",160,1],["Drinks","Masala Chai",50,1]],
2003:[["Mains","Veg Biryani",260,1],["Mains","Hyderabadi Veg Dum Biryani",280,1],["Mains","Paneer Biryani",290,1],["Mains","Mushroom Biryani",270,1],["Desserts","Kheer",130,1]],
2004:[["Breads","Garlic Naan",90,1],["Breads","Tandoori Roti",40,1]],
2005:[["Starters","Samosa",60,1],["Starters","Vada Pav",50,1],["Starters","Pav Bhaji",180,1],["Drinks","Lassi",110,1]],
2006:[["Breads","Laccha Paratha",80,1],["Drinks","Masala Chai",50,1]]
};

export const FOOD = Object.entries(DISHES).flatMap(([rid,l]) => l.map((d,i) => ({id:+rid*10+i+1, rid:+rid, cat:d[0], name:d[1], price:d[2], veg:!!d[3]})));

export const TABLES = [["T-01",2,"Window"],["T-02",2,"Window"],["T-03",4,"Family"],["T-04",4,"Family"],["T-05",4,"Family"],["T-06",6,"Booth"],["T-07",6,"Booth"],["T-08",8,"Private"]];

export const INDIAN = [["Samosa","Starters",1,60,"🥟"],["Paneer Tikka","Starters",1,260,"🧀"],["Onion Pakora","Starters",1,120,"🧅"],["Dahi Puri","Starters",1,110,"🥣"],["Pav Bhaji","Starters",1,180,"🍞"],["Vada Pav","Starters",1,50,"🍔"],["Aloo Tikki","Starters",1,90,"🥔"],["Dal Makhani","Mains",1,240,"🫘"],["Paneer Butter Masala","Mains",1,280,"🧈"],["Chole Bhature","Mains",1,200,"🫓"],["Palak Paneer","Mains",1,260,"🥬"],["Kadai Paneer","Mains",1,270,"🍲"],["Malai Kofta","Mains",1,280,"🍡"],["Veg Biryani","Mains",1,260,"🍚"],["Hyderabadi Veg Dum Biryani","Mains",1,280,"🍛"],["Paneer Biryani","Mains",1,290,"🍚"],["Mushroom Biryani","Mains",1,270,"🍄"],["Dal Tadka","Mains",1,200,"🫘"],["Rajma Chawal","Mains",1,210,"🫘"],["Baingan Bharta","Mains",1,230,"🍆"],["Undhiyu","Mains",1,240,"🥘"],["Butter Naan","Breads",1,70,"🫓"],["Garlic Naan","Breads",1,90,"🧄"],["Tandoori Roti","Breads",1,40,"🫓"],["Laccha Paratha","Breads",1,80,"🥞"],["Kulcha","Breads",1,90,"🫓"],["Missi Roti","Breads",1,70,"🫓"],["Gulab Jamun","Desserts",1,120,"🟤"],["Rasmalai","Desserts",1,150,"🥛"],["Gajar Halwa","Desserts",1,160,"🥕"],["Jalebi","Desserts",1,110,"🌀"],["Kheer","Desserts",1,130,"🍮"],["Kulfi","Desserts",1,120,"🍦"],["Rasgulla","Desserts",1,110,"⚪"],["Masala Chai","Drinks",1,50,"☕"],["Lassi","Drinks",1,110,"🥛"],["Mango Lassi","Drinks",1,130,"🥭"],["Jaljeera","Drinks",1,80,"🍹"],["Thandai","Drinks",1,140,"🥛"]];

export const COUPONS = {HUNGRY20:{pct:20,label:"20% off food"}, FIRST50:{flat:50,label:"₹50 off food"}};