import { createSlice } from "@reduxjs/toolkit";

const recipes = [
  {
    id: 1,
    name: "Paneer Butter Masala",
    ingredients: [
      "Paneer",
      "Butter",
      "Tomatoes",
      "Onions",
      "Cream",
      "Spices"
    ],
    process: [
      "Step 1: Heat butter in a pan.",
      "Step 2: Add onions and sauté until golden.",
      "Step 3: Add tomato puree and cook with spices.",
      "Step 4: Add cream and mix well.",
      "Step 5: Add paneer cubes and simmer.",
      "Step 6: Serve hot with naan."
    ]
  },
  {
    id: 2,
    name: "Chole Bhature",
    ingredients: ["Chickpeas", "Onions", "Tomatoes", "Spices", "Flour", "Yogurt"],
    process: [
      "Step 1: Soak chickpeas overnight.",
      "Step 2: Pressure cook with spices until soft.",
      "Step 3: Prepare curry with onion-tomato gravy.",
      "Step 4: Make dough using flour and yogurt.",
      "Step 5: Roll and deep fry into bhature.",
      "Step 6: Serve hot with chole."
    ]
  },
  {
    id: 3,
    name: "Aloo Paratha",
    ingredients: ["Wheat Flour", "Potatoes", "Onions", "Green Chilies", "Spices", "Butter"],
    process: [
      "Step 1: Boil and mash potatoes with spices.",
      "Step 2: Prepare dough with wheat flour.",
      "Step 3: Stuff mashed potato mixture into dough balls.",
      "Step 4: Roll paratha and cook on tawa.",
      "Step 5: Apply butter and serve with curd or pickle."
    ]
  },
  {
    id: 4,
    name: "Vegetable Pulao",
    ingredients: ["Basmati Rice", "Mixed Vegetables", "Onions", "Spices", "Ghee"],
    process: [
      "Step 1: Wash and soak basmati rice.",
      "Step 2: Fry onions and spices in ghee.",
      "Step 3: Add vegetables and sauté.",
      "Step 4: Mix rice and water, cook until done.",
      "Step 5: Serve hot with raita."
    ]
  },
  {
    id: 5,
    name: "Masala Dosa",
    ingredients: ["Rice", "Urad Dal", "Potatoes", "Onions", "Spices"],
    process: [
      "Step 1: Prepare dosa batter by fermenting rice and urad dal.",
      "Step 2: Make potato masala stuffing.",
      "Step 3: Spread dosa batter on hot tawa.",
      "Step 4: Fill with potato masala and fold.",
      "Step 5: Serve with chutney and sambar."
    ]
  },
  {
    id: 6,
    name: "Palak Paneer",
    ingredients: ["Spinach", "Paneer", "Onions", "Tomatoes", "Spices", "Cream"],
    process: [
      "Step 1: Blanch spinach and make puree.",
      "Step 2: Sauté onions, tomatoes, and spices.",
      "Step 3: Add spinach puree and cook.",
      "Step 4: Add paneer cubes and simmer.",
      "Step 5: Finish with cream and serve hot."
    ]
  },
  {
    id: 7,
    name: "Rajma Chawal",
    ingredients: ["Rajma (Kidney Beans)", "Onions", "Tomatoes", "Spices", "Rice"],
    process: [
      "Step 1: Soak rajma overnight.",
      "Step 2: Cook rajma with spices and onion-tomato gravy.",
      "Step 3: Boil rice separately.",
      "Step 4: Serve rajma with hot rice."
    ]
  },
  {
    id: 8,
    name: "Idli Sambhar",
    ingredients: ["Rice", "Urad Dal", "Toor Dal", "Tamarind", "Vegetables", "Spices"],
    process: [
      "Step 1: Prepare idli batter from rice and urad dal.",
      "Step 2: Steam the idlis.",
      "Step 3: Cook sambhar using toor dal, tamarind, and vegetables.",
      "Step 4: Serve idlis with sambhar and chutney."
    ]
  },
  {
    id: 9,
    name: "Chicken Biryani",
    ingredients: ["Chicken", "Basmati Rice", "Onions", "Yogurt", "Spices", "Mint Leaves"],
    process: [
      "Step 1: Marinate chicken with yogurt and spices.",
      "Step 2: Cook rice till half done.",
      "Step 3: Layer chicken and rice alternately.",
      "Step 4: Cook on dum until flavors blend.",
      "Step 5: Serve with raita."
    ]
  },
  {
    id: 10,
    name: "Pav Bhaji",
    ingredients: ["Mixed Vegetables", "Potatoes", "Onions", "Tomatoes", "Pav Buns", "Butter"],
    process: [
      "Step 1: Boil and mash vegetables.",
      "Step 2: Cook with onion-tomato masala and pav bhaji spices.",
      "Step 3: Toast pav buns with butter.",
      "Step 4: Serve bhaji with pav, onions, and lemon."
    ]
  },
  {
    id: 11,
    name: "Shahi Paneer",
    ingredients: ["Paneer", "Cashews", "Onions", "Tomatoes", "Cream", "Spices"],
    process: [
      "Step 1: Make paste of onions and cashews.",
      "Step 2: Cook with tomato puree and spices.",
      "Step 3: Add cream for richness.",
      "Step 4: Add paneer cubes and simmer.",
      "Step 5: Serve with naan or rice."
    ]
  },
  {
    id: 12,
    name: "Fish Curry",
    ingredients: ["Fish", "Coconut Milk", "Onions", "Tomatoes", "Spices"],
    process: [
      "Step 1: Marinate fish with spices.",
      "Step 2: Prepare curry base with onion-tomato masala.",
      "Step 3: Add coconut milk and simmer.",
      "Step 4: Add fish pieces and cook until tender.",
      "Step 5: Serve with steamed rice."
    ]
  },
  {
    id: 13,
    name: "Egg Curry",
    ingredients: ["Eggs", "Onions", "Tomatoes", "Spices", "Coriander"],
    process: [
      "Step 1: Boil and peel eggs.",
      "Step 2: Make curry base with onions, tomatoes, and spices.",
      "Step 3: Add eggs into curry.",
      "Step 4: Simmer for a few minutes.",
      "Step 5: Garnish with coriander and serve."
    ]
  },
  {
    id: 14,
    name: "Veg Manchurian",
    ingredients: ["Cabbage", "Carrots", "Capsicum", "Soy Sauce", "Cornflour", "Spices"],
    process: [
      "Step 1: Make veggie balls using cabbage, carrots, and cornflour.",
      "Step 2: Deep fry until golden.",
      "Step 3: Prepare sauce with soy sauce, garlic, and capsicum.",
      "Step 4: Mix balls into sauce and serve."
    ]
  },
  {
    id: 15,
    name: "Matar Paneer",
    ingredients: ["Paneer", "Green Peas", "Onions", "Tomatoes", "Spices"],
    process: [
      "Step 1: Sauté onions and tomatoes with spices.",
      "Step 2: Add peas and cook for a while.",
      "Step 3: Add paneer cubes and simmer.",
      "Step 4: Serve with roti or rice."
    ]
  },
  {
    id: 16,
    name: "Dal Tadka",
    ingredients: ["Toor Dal", "Onions", "Tomatoes", "Garlic", "Spices", "Ghee"],
    process: [
      "Step 1: Cook dal with turmeric and water.",
      "Step 2: Prepare tadka with ghee, garlic, onions, and spices.",
      "Step 3: Add tadka to cooked dal.",
      "Step 4: Serve hot with rice."
    ]
  },
  {
    id: 17,
    name: "Hyderabadi Biryani",
    ingredients: ["Basmati Rice", "Mutton/Chicken", "Yogurt", "Onions", "Spices", "Mint"],
    process: [
      "Step 1: Marinate meat with yogurt and spices.",
      "Step 2: Fry onions till golden.",
      "Step 3: Layer rice and meat alternately.",
      "Step 4: Cook on dum until done.",
      "Step 5: Serve with mirchi ka salan."
    ]
  },
  {
    id: 18,
    name: "Dhokla",
    ingredients: ["Gram Flour (Besan)", "Curd", "Eno", "Green Chilies", "Mustard Seeds"],
    process: [
      "Step 1: Make batter using besan, curd, and eno.",
      "Step 2: Steam the batter into fluffy dhoklas.",
      "Step 3: Prepare tempering with mustard seeds and chilies.",
      "Step 4: Pour over dhokla and cut into pieces."
    ]
  },
  {
    id: 19,
    name: "Kadhi Pakora",
    ingredients: ["Gram Flour", "Yogurt", "Onions", "Spices", "Curry Leaves"],
    process: [
      "Step 1: Make pakora batter with besan and onions.",
      "Step 2: Fry into small fritters.",
      "Step 3: Prepare kadhi with yogurt and besan mixture.",
      "Step 4: Add pakoras into simmering kadhi.",
      "Step 5: Serve with rice."
    ]
  },
  {
    id: 20,
    name: "Pani Puri",
    ingredients: ["Semolina", "Potatoes", "Chickpeas", "Tamarind Water", "Spices"],
    process: [
      "Step 1: Make puris using semolina and deep fry.",
      "Step 2: Prepare spicy tangy water with tamarind and spices.",
      "Step 3: Make stuffing with potatoes and chickpeas.",
      "Step 4: Serve by filling puris with stuffing and water."
    ]
  }
];


const RecipeSlice = createSlice({
    name:"Recipe",
    initialState:recipes,
    reducers:{

    }
})

export default RecipeSlice.reducer
