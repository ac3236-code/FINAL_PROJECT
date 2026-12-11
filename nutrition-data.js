// USDA FoodData Central SR Legacy, nutrients per 100 g. See README for assumptions.
const nutritionFoods = {
  "chicken": {
    "id": 171509,
    "food": "Chicken, broilers or fryers, breast, skinless, boneless, meat only, with added solution, raw",
    "grams": 340,
    "per100g": {
      "kcal": 108,
      "protein": 20.3,
      "carbs": 0,
      "fat": 3
    }
  },
  "chicken breast": {
    "id": 171509,
    "food": "Chicken, broilers or fryers, breast, skinless, boneless, meat only, with added solution, raw",
    "grams": 340,
    "per100g": {
      "kcal": 108,
      "protein": 20.3,
      "carbs": 0,
      "fat": 3
    }
  },
  "olive oil": {
    "id": 171413,
    "food": "Oil, olive, salad or cooking",
    "grams": 13.5,
    "per100g": {
      "kcal": 884,
      "protein": 0,
      "carbs": 0,
      "fat": 100
    }
  },
  "chickpeas": {
    "id": 173801,
    "food": "Chickpeas (garbanzo beans, bengal gram), mature seeds, canned, drained, rinsed in tap water",
    "grams": 250,
    "per100g": {
      "kcal": 138,
      "protein": 7.04,
      "carbs": 22.9,
      "fat": 2.47
    }
  },
  "black beans": {
    "id": 173735,
    "food": "Beans, black, mature seeds, cooked, boiled, without salt",
    "grams": 250,
    "per100g": {
      "kcal": 132,
      "protein": 8.86,
      "carbs": 23.7,
      "fat": 0.54
    }
  },
  "white beans": {
    "id": 175203,
    "food": "Beans, white, mature seeds, cooked, boiled, without salt",
    "grams": 250,
    "per100g": {
      "kcal": 139,
      "protein": 9.73,
      "carbs": 25.1,
      "fat": 0.35
    }
  },
  "cooked lentils": {
    "id": 172421,
    "food": "Lentils, mature seeds, cooked, boiled, without salt",
    "grams": 297,
    "per100g": {
      "kcal": 116,
      "protein": 9.02,
      "carbs": 20.1,
      "fat": 0.38
    }
  },
  "rice": {
    "id": 168877,
    "food": "Rice, white, long-grain, regular, raw, enriched",
    "grams": 139,
    "per100g": {
      "kcal": 365,
      "protein": 7.13,
      "carbs": 80,
      "fat": 0.66
    }
  },
  "pasta": {
    "id": 168927,
    "food": "Pasta, dry, unenriched",
    "grams": 170,
    "per100g": {
      "kcal": 371,
      "protein": 13,
      "carbs": 74.7,
      "fat": 1.51
    }
  },
  "plain yogurt": {
    "id": 171284,
    "food": "Yogurt, plain, whole milk",
    "grams": 368,
    "per100g": {
      "kcal": 61,
      "protein": 3.47,
      "carbs": 4.66,
      "fat": 3.25
    }
  },
  "lemon": {
    "id": 167747,
    "food": "Lemon juice, raw",
    "grams": 30,
    "per100g": {
      "kcal": 22,
      "protein": 0.35,
      "carbs": 6.9,
      "fat": 0.24
    }
  },
  "lime": {
    "id": 168156,
    "food": "Lime juice, raw",
    "grams": 30,
    "per100g": {
      "kcal": 25,
      "protein": 0.42,
      "carbs": 8.42,
      "fat": 0.07
    }
  },
  "garlic": {
    "id": 169230,
    "food": "Garlic, raw",
    "grams": 6,
    "per100g": {
      "kcal": 149,
      "protein": 6.36,
      "carbs": 33.1,
      "fat": 0.5
    }
  },
  "ginger": {
    "id": 169231,
    "food": "Ginger root, raw",
    "grams": 2,
    "per100g": {
      "kcal": 80,
      "protein": 1.82,
      "carbs": 17.8,
      "fat": 0.75
    }
  },
  "cumin": {
    "id": 170923,
    "food": "Spices, cumin seed",
    "grams": 1.05,
    "per100g": {
      "kcal": 375,
      "protein": 17.8,
      "carbs": 44.2,
      "fat": 22.3
    }
  },
  "paprika": {
    "id": 171329,
    "food": "Spices, paprika",
    "grams": 1.15,
    "per100g": {
      "kcal": 282,
      "protein": 14.1,
      "carbs": 54,
      "fat": 12.9
    }
  },
  "cinnamon": {
    "id": 171320,
    "food": "Spices, cinnamon, ground",
    "grams": 0.65,
    "per100g": {
      "kcal": 247,
      "protein": 3.99,
      "carbs": 80.6,
      "fat": 1.24
    }
  },
  "oregano": {
    "id": 171328,
    "food": "Spices, oregano, dried",
    "grams": 0.5,
    "per100g": {
      "kcal": 265,
      "protein": 9,
      "carbs": 68.9,
      "fat": 4.28
    }
  },
  "rosemary": {
    "id": 173473,
    "food": "Rosemary, fresh",
    "grams": 1.2,
    "per100g": {
      "kcal": 131,
      "protein": 3.31,
      "carbs": 20.7,
      "fat": 5.86
    }
  },
  "thyme": {
    "id": 173470,
    "food": "Thyme, fresh",
    "grams": 0.8,
    "per100g": {
      "kcal": 101,
      "protein": 5.56,
      "carbs": 24.4,
      "fat": 1.68
    }
  },
  "parsley": {
    "id": 170416,
    "food": "Parsley, fresh",
    "grams": 7.6,
    "per100g": {
      "kcal": 36,
      "protein": 2.97,
      "carbs": 6.33,
      "fat": 0.79
    }
  },
  "cilantro": {
    "id": 169997,
    "food": "Coriander (cilantro) leaves, raw",
    "grams": 2,
    "per100g": {
      "kcal": 23,
      "protein": 2.13,
      "carbs": 3.67,
      "fat": 0.52
    }
  },
  "basil": {
    "id": 172232,
    "food": "Basil, fresh",
    "grams": 5,
    "per100g": {
      "kcal": 23,
      "protein": 3.15,
      "carbs": 2.65,
      "fat": 0.64
    }
  },
  "dill": {
    "id": 172233,
    "food": "Dill weed, fresh",
    "grams": 0.55,
    "per100g": {
      "kcal": 43,
      "protein": 3.46,
      "carbs": 7.02,
      "fat": 1.12
    }
  },
  "cucumber": {
    "id": 168409,
    "food": "Cucumber, with peel, raw",
    "grams": 200,
    "per100g": {
      "kcal": 15,
      "protein": 0.65,
      "carbs": 3.63,
      "fat": 0.11
    }
  },
  "tomato": {
    "id": 170457,
    "food": "Tomatoes, red, ripe, raw, year round average",
    "grams": 246,
    "per100g": {
      "kcal": 18,
      "protein": 0.88,
      "carbs": 3.89,
      "fat": 0.2
    }
  },
  "sweet potato": {
    "id": 168482,
    "food": "Sweet potato, raw, unprepared (Includes foods for USDA's Food Distribution Program)",
    "grams": 227,
    "per100g": {
      "kcal": 86,
      "protein": 1.57,
      "carbs": 20.1,
      "fat": 0.05
    }
  },
  "carrot": {
    "id": 170393,
    "food": "Carrots, raw",
    "grams": 61,
    "per100g": {
      "kcal": 41,
      "protein": 0.93,
      "carbs": 9.58,
      "fat": 0.24
    }
  },
  "broccoli": {
    "id": 170379,
    "food": "Broccoli, raw",
    "grams": 182,
    "per100g": {
      "kcal": 34,
      "protein": 2.82,
      "carbs": 6.64,
      "fat": 0.37
    }
  },
  "bell pepper": {
    "id": 170108,
    "food": "Peppers, sweet, red, raw",
    "grams": 119,
    "per100g": {
      "kcal": 26,
      "protein": 0.99,
      "carbs": 6.03,
      "fat": 0.3
    }
  },
  "onion": {
    "id": 170000,
    "food": "Onions, raw",
    "grams": 55,
    "per100g": {
      "kcal": 40,
      "protein": 1.1,
      "carbs": 9.34,
      "fat": 0.1
    }
  },
  "mushroom": {
    "id": 169251,
    "food": "Mushrooms, white, raw",
    "grams": 227,
    "per100g": {
      "kcal": 22,
      "protein": 3.09,
      "carbs": 3.26,
      "fat": 0.34
    }
  },
  "zucchini": {
    "id": 169291,
    "food": "Squash, summer, zucchini, includes skin, raw",
    "grams": 196,
    "per100g": {
      "kcal": 17,
      "protein": 1.21,
      "carbs": 3.11,
      "fat": 0.32
    }
  },
  "spinach": {
    "id": 168462,
    "food": "Spinach, raw",
    "grams": 60,
    "per100g": {
      "kcal": 23,
      "protein": 2.86,
      "carbs": 3.63,
      "fat": 0.39
    }
  },
  "peas": {
    "id": 170419,
    "food": "Peas, green, raw",
    "grams": 145,
    "per100g": {
      "kcal": 81,
      "protein": 5.42,
      "carbs": 14.4,
      "fat": 0.4
    }
  },
  "corn": {
    "id": 169998,
    "food": "Corn, sweet, yellow, raw",
    "grams": 165,
    "per100g": {
      "kcal": 86,
      "protein": 3.27,
      "carbs": 18.7,
      "fat": 1.35
    }
  },
  "cabbage": {
    "id": 169975,
    "food": "Cabbage, raw",
    "grams": 140,
    "per100g": {
      "kcal": 25,
      "protein": 1.28,
      "carbs": 5.8,
      "fat": 0.1
    }
  },
  "apple": {
    "id": 171688,
    "food": "Apples, raw, with skin (Includes foods for USDA's Food Distribution Program)",
    "grams": 182,
    "per100g": {
      "kcal": 52,
      "protein": 0.26,
      "carbs": 13.8,
      "fat": 0.17
    }
  },
  "banana": {
    "id": 173944,
    "food": "Bananas, raw",
    "grams": 118,
    "per100g": {
      "kcal": 89,
      "protein": 1.09,
      "carbs": 22.8,
      "fat": 0.33
    }
  },
  "peach": {
    "id": 169928,
    "food": "Peaches, yellow, raw",
    "grams": 150,
    "per100g": {
      "kcal": 39,
      "protein": 0.91,
      "carbs": 9.54,
      "fat": 0.25
    }
  },
  "pear": {
    "id": 167776,
    "food": "Pears, raw, bartlett (Includes foods for USDA's Food Distribution Program)",
    "grams": 178,
    "per100g": {
      "kcal": 63,
      "protein": 0.39,
      "carbs": 15,
      "fat": 0.16
    }
  },
  "mango": {
    "id": 169910,
    "food": "Mangos, raw",
    "grams": 165,
    "per100g": {
      "kcal": 60,
      "protein": 0.82,
      "carbs": 15,
      "fat": 0.38
    }
  },
  "berries": {
    "id": 167762,
    "food": "Strawberries, raw",
    "grams": 150,
    "per100g": {
      "kcal": 32,
      "protein": 0.67,
      "carbs": 7.68,
      "fat": 0.3
    }
  },
  "strawberries": {
    "id": 167762,
    "food": "Strawberries, raw",
    "grams": 150,
    "per100g": {
      "kcal": 32,
      "protein": 0.67,
      "carbs": 7.68,
      "fat": 0.3
    }
  },
  "blueberries": {
    "id": 171711,
    "food": "Blueberries, raw",
    "grams": 148,
    "per100g": {
      "kcal": 57,
      "protein": 0.74,
      "carbs": 14.5,
      "fat": 0.33
    }
  },
  "rasberries": {
    "id": 167755,
    "food": "Raspberries, raw",
    "grams": 123,
    "per100g": {
      "kcal": 52,
      "protein": 1.2,
      "carbs": 11.9,
      "fat": 0.65
    }
  },
  "raspberries": {
    "id": 167755,
    "food": "Raspberries, raw",
    "grams": 123,
    "per100g": {
      "kcal": 52,
      "protein": 1.2,
      "carbs": 11.9,
      "fat": 0.65
    }
  },
  "pumpkin seeds": {
    "id": 170556,
    "food": "Seeds, pumpkin and squash seed kernels, dried",
    "grams": 18,
    "per100g": {
      "kcal": 559,
      "protein": 30.2,
      "carbs": 10.7,
      "fat": 49
    }
  },
  "walnuts": {
    "id": 170187,
    "food": "Nuts, walnuts, english",
    "grams": 15,
    "per100g": {
      "kcal": 654,
      "protein": 15.2,
      "carbs": 13.7,
      "fat": 65.2
    }
  },
  "almonds": {
    "id": 170567,
    "food": "Nuts, almonds",
    "grams": 18,
    "per100g": {
      "kcal": 579,
      "protein": 21.2,
      "carbs": 21.6,
      "fat": 49.9
    }
  },
  "unsweetened coconut": {
    "id": 170170,
    "food": "Nuts, coconut meat, dried (desiccated), not sweetened",
    "grams": 10,
    "per100g": {
      "kcal": 660,
      "protein": 6.88,
      "carbs": 23.6,
      "fat": 64.5
    }
  },
  "avocado": {
    "id": 171705,
    "food": "Avocados, raw, all commercial varieties",
    "grams": 150,
    "per100g": {
      "kcal": 160,
      "protein": 2,
      "carbs": 8.53,
      "fat": 14.7
    }
  },
  "jalapeno": {
    "id": 168576,
    "food": "Peppers, jalapeno, raw",
    "grams": 14,
    "per100g": {
      "kcal": 29,
      "protein": 0.91,
      "carbs": 6.5,
      "fat": 0.37
    }
  },
  "corn tortillas": {
    "id": 175036,
    "food": "Tortillas, ready-to-bake or -fry, corn",
    "grams": 112,
    "per100g": {
      "kcal": 218,
      "protein": 5.7,
      "carbs": 44.6,
      "fat": 2.85
    }
  },
  "corn tostadas": {
    "id": 167525,
    "food": "Tostada shells, corn",
    "grams": 52,
    "per100g": {
      "kcal": 474,
      "protein": 6.15,
      "carbs": 64.4,
      "fat": 23.4
    }
  },
  "cheddar cheese": {
    "id": 173414,
    "food": "Cheese, cheddar (Includes foods for USDA's Food Distribution Program)",
    "grams": 56,
    "per100g": {
      "kcal": 403,
      "protein": 22.9,
      "carbs": 3.37,
      "fat": 33.3
    }
  },
  "eggs": {
    "id": 171287,
    "food": "Egg, whole, raw, fresh",
    "grams": 200,
    "per100g": {
      "kcal": 143,
      "protein": 12.6,
      "carbs": 0.72,
      "fat": 9.51
    }
  }
};
