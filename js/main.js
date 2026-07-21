var meals = [
  {
    rate: 4.9,
    reviews: 478,
    img: "img/meal1.png",
    prepTime: 20,
    cookTime: 15,
    serving: 2,
    difficulty: "Intermediate",
    category: "Asian",
    mealTitle: "Thai Green Curry",
    mealDec: "Vibrant and aromatic curry with vegetables and coconut milk",
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
    ],
    nutrition: {
      calories: 420,
      carbohydrates: 22,
      fiber: 5,
      protein: 26,
      fat: 26,
      Sodium: 889,
    },
    chefTips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
  },
  {
    rate: 4.8,
    reviews: 312,
    img: "img/meal2.png",
    prepTime: 15,
    cookTime: 25,
    serving: 4,
    difficulty: "Easy",
    category: "Italian",
    mealTitle: "Classic Margherita Pizza",
    mealDec:
      "Traditional Italian pizza with fresh mozzarella, tomatoes, and basil",
    ingredients: [
      "1 pizza dough",
      "200g fresh mozzarella, sliced",
      "2 ripe tomatoes, sliced",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt and pepper to taste",
      "1 teaspoon dried oregano",
    ],
    instructions: [
      "Preheat oven to 250°C (480°F).",
      "Roll out pizza dough on a floured surface.",
      "Transfer to a baking sheet or pizza stone.",
      "Arrange tomato slices and mozzarella on top.",
      "Drizzle with olive oil and sprinkle with oregano, salt, and pepper.",
      "Bake for 12-15 minutes until crust is golden and cheese is bubbly.",
      "Top with fresh basil before serving.",
    ],
    nutrition: {
      calories: 350,
      carbohydrates: 40,
      fiber: 3,
      protein: 15,
      fat: 14,
      Sodium: 620,
    },
    chefTips: [
      "Use San Marzano tomatoes for the best flavor",
      "Let dough come to room temperature before stretching",
      "Less is more — don't overload the toppings",
      "A pizza stone gives the crispiest crust",
    ],
  },
  {
    rate: 4.7,
    reviews: 215,
    img: "img/meal3.png",
    prepTime: 30,
    cookTime: 45,
    serving: 6,
    difficulty: "Intermediate",
    category: "Mexican",
    mealTitle: "Chicken Enchiladas",
    mealDec:
      "Tortillas filled with shredded chicken and smothered in red enchilada sauce",
    ingredients: [
      "8 flour tortillas",
      "500g shredded cooked chicken",
      "2 cups red enchilada sauce",
      "200g shredded cheddar cheese",
      "1 onion, diced",
      "1 bell pepper, diced",
      "1 teaspoon cumin",
      "1 teaspoon chili powder",
      "Sour cream for serving",
    ],
    instructions: [
      "Preheat oven to 180°C (350°F).",
      "Mix shredded chicken with half the enchilada sauce, cumin, and chili powder.",
      "Fill each tortilla with chicken mixture and roll up.",
      "Place in a greased baking dish seam-side down.",
      "Pour remaining sauce over enchiladas and top with cheese.",
      "Bake for 25-30 minutes until cheese is melted and bubbly.",
      "Serve with sour cream and chopped cilantro.",
    ],
    nutrition: {
      calories: 480,
      carbohydrates: 38,
      fiber: 4,
      protein: 32,
      fat: 22,
      Sodium: 950,
    },
    chefTips: [
      "Use rotisserie chicken to save time",
      "Warm tortillas before rolling to prevent cracking",
      "Add black beans for extra protein and fiber",
      "Top with pickled jalapeños for extra heat",
    ],
  },
  {
    rate: 4.6,
    reviews: 189,
    img: "img/meal4.png",
    prepTime: 10,
    cookTime: 12,
    serving: 2,
    difficulty: "Easy",
    category: "Japanese",
    mealTitle: "Ramen Noodle Soup",
    mealDec:
      "Comforting Japanese noodle soup with rich broth and soft-boiled egg",
    ingredients: [
      "2 packs instant ramen noodles",
      "1 liter chicken or pork broth",
      "2 soft-boiled eggs",
      "100g sliced pork belly or chicken",
      "2 green onions, sliced",
      "1 sheet nori, cut in half",
      "1 tablespoon soy sauce",
      "1 teaspoon sesame oil",
      "Corn kernels for garnish",
    ],
    instructions: [
      "Bring broth to a simmer in a large pot.",
      "Add soy sauce and sesame oil to the broth.",
      "Cook noodles according to package instructions.",
      "Divide noodles into bowls and pour hot broth over them.",
      "Top with sliced pork, soft-boiled egg, green onions, nori, and corn.",
      "Serve immediately while hot.",
    ],
    nutrition: {
      calories: 520,
      carbohydrates: 48,
      fiber: 3,
      protein: 28,
      fat: 24,
      Sodium: 1100,
    },
    chefTips: [
      "Simmer broth for hours for deeper flavor",
      "Marinate the soft-boiled eggs in soy sauce overnight",
      "Use fresh ramen noodles if available",
      "Add chili oil for a spicy kick",
    ],
  },
  {
    rate: 4.9,
    reviews: 567,
    img: "img/meal5.png",
    prepTime: 20,
    cookTime: 30,
    serving: 4,
    difficulty: "Intermediate",
    category: "Indian",
    mealTitle: "Butter Chicken",
    mealDec: "Creamy tomato-based curry with tender chicken pieces",
    ingredients: [
      "500g chicken thighs, cubed",
      "1 cup tomato puree",
      "1/2 cup heavy cream",
      "3 tablespoons butter",
      "1 onion, finely chopped",
      "2 teaspoons garam masala",
      "1 teaspoon turmeric",
      "1 teaspoon cumin",
      "2 tablespoons ginger-garlic paste",
    ],
    instructions: [
      "Marinate chicken in yogurt and spices for 30 minutes.",
      "Sear chicken in a hot pan until browned, then set aside.",
      "In the same pan, sauté onions in butter until golden.",
      "Add ginger-garlic paste and cook for 1 minute.",
      "Stir in tomato puree and spices, simmer for 10 minutes.",
      "Add cream and chicken, simmer for 15 minutes.",
      "Serve with naan or basmati rice.",
    ],
    nutrition: {
      calories: 580,
      carbohydrates: 18,
      fiber: 3,
      protein: 38,
      fat: 38,
      Sodium: 720,
    },
    chefTips: [
      "Use kasuri methi (dried fenugreek leaves) for authentic flavor",
      "Don't skip the marination step for tender chicken",
      "Add a pinch of sugar to balance the acidity of tomatoes",
      "Finish with a drizzle of cream for presentation",
    ],
  },
];

var lastIndex = -1;

genRandomNum();

function genRandomNum() {
  // pick a random meal index
  var randomNum = Math.floor(Math.random() * meals.length);

  // avoid repeating the last meal
  while (lastIndex === randomNum) {
    randomNum = Math.floor(Math.random() * meals.length);
  }

  lastIndex = randomNum;
  displayMeal(randomNum);
}

function displayMeal(index) {
  var meal = meals[index];

  // show warning if total time is long
  if (meal.prepTime + meal.cookTime > 45) {
    document.getElementById("alert").classList.add("d-flex");
    document.getElementById("alert").classList.remove("d-none");
  } else {
    document.getElementById("alert").classList.add("d-none");
    document.getElementById("alert").classList.remove("d-flex");
  }

  // loop through meal fields and render each one
  for (var key in meal) {
    if (key === "img") {
      document.getElementById(key).src = meal[key];
    } else if (
      key === "ingredients" ||
      key === "chefTips" ||
      key === "instructions"
    ) {
      // build list items for these array-based fields
      var cartona = "";
      for (var i = 0; i < meal[key].length; i++) {
        if (key === "ingredients") {
          cartona += ` 
            <li class="d-flex align-items-center column-gap-2 mb-3">
              
              <span class="numbering ts-10 fw-7 text-white bg-color-primary d-flex align-items-center justify-content-center rounded-circle">
                ${i + 1}
              </span>
              <span class="ingredient-Content ts-8 fw-4 t-color-gray-700">
                ${meal[key][i]}
              </span>
            </li>
          `;
        } else if (key == "chefTips") {
          cartona += `
            <li class="item d-flex align-items-start column-gap-2 mb-3 p-4 rounded-4 bg-amber-50">
           
              <span class="icon d-flex align-items-center justify-content-center rounded-circle bg-amber-600 ts-10">
               
                <i class="fa-solid fa-check text-white"></i>
              </span>
              <p class="t-color-gray-700 ts-8 mb-0">${meal[key][i]}</p>
            </li>
          `;
        } else {
          cartona += `
            <li class="d-flex align-items-center column-gap-2 mb-3">
              
              <span class="numbering ts-7 fw-7 text-white bg-color-primary d-flex align-items-center justify-content-center rounded-4">
                ${i + 1}
              </span>
              <span class="instruction-Content ts-8 fw-4 t-color-gray-700">
                ${meal[key][i]}
              </span>
            </li>
          `;
        }
      }
      document.getElementById(key).innerHTML = cartona;
    } else if (key === "nutrition") {
      // fill each nutrition value into its own element
      for (var z in meal[key]) {
        document.getElementById(z).innerHTML = meal[key][z];
      }
    } else {
      // simple text fields (title, description, etc.)
      document.getElementById(key).innerHTML = meal[key];
    }
  }
}