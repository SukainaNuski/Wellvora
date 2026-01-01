
const recipesData = [
    {
        id: 1,
        name: "Avocado Toast with Poached Egg",
        category: "breakfast",
        description: "A nutritious and delicious breakfast packed with healthy fats and protein.",
        image: "images/avocado-toast.jpg",
        prepTime: "10 mins",
        calories: 320,
        servings: 1,
        ingredients: [
            "2 slices whole grain bread",
            "1 ripe avocado",
            "2 eggs",
            "1 tablespoon lemon juice",
            "Salt and pepper to taste",
            "Red pepper flakes (optional)",
            "Fresh herbs for garnish"
        ],
        instructions: [
            "Toast the bread slices until golden brown.",
            "Mash the avocado with lemon juice, salt, and pepper.",
            "Bring a pot of water to a gentle simmer and add a splash of vinegar.",
            "Crack eggs into the water and poach for 3-4 minutes.",
            "Spread the mashed avocado on the toast.",
            "Top with poached eggs and garnish with red pepper flakes and herbs.",
            "Serve immediately and enjoy!"
        ],
        nutrition: [
            { nutrient: "Protein", amount: "14g", dailyValue: "28%" },
            { nutrient: "Carbohydrates", amount: "28g", dailyValue: "9%" },
            { nutrient: "Fat", amount: "18g", dailyValue: "23%" },
            { nutrient: "Fiber", amount: "10g", dailyValue: "40%" },
            { nutrient: "Vitamin C", amount: "12mg", dailyValue: "13%" }
        ]
    },
    {
        id: 2,
        name: "Quinoa Buddha Bowl",
        category: "lunch",
        description: "A colorful and nutritious bowl filled with quinoa, roasted vegetables, and tahini dressing.",
        image: "images/buddha-bowl.jpg",
        prepTime: "35 mins",
        calories: 450,
        servings: 2,
        ingredients: [
            "1 cup quinoa",
            "2 cups water",
            "1 sweet potato, cubed",
            "1 cup chickpeas",
            "2 cups kale, chopped",
            "1 avocado, sliced",
            "2 tablespoons tahini",
            "1 tablespoon lemon juice",
            "2 tablespoons olive oil",
            "Salt, pepper, and cumin to taste"
        ],
        instructions: [
            "Rinse quinoa and cook in water for 15 minutes until fluffy.",
            "Preheat oven to 400°F (200°C).",
            "Toss sweet potato cubes and chickpeas with olive oil, salt, pepper, and cumin.",
            "Roast for 25 minutes until golden and crispy.",
            "Massage kale with a bit of olive oil and lemon juice.",
            "Mix tahini with lemon juice and water to create a dressing.",
            "Assemble bowls with quinoa, roasted vegetables, kale, and avocado.",
            "Drizzle with tahini dressing and serve warm."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "16g", dailyValue: "32%" },
            { nutrient: "Carbohydrates", amount: "58g", dailyValue: "19%" },
            { nutrient: "Fat", amount: "16g", dailyValue: "21%" },
            { nutrient: "Fiber", amount: "14g", dailyValue: "56%" },
            { nutrient: "Iron", amount: "6mg", dailyValue: "33%" }
        ]
    },
    {
        id: 3,
        name: "Grilled Salmon with Asparagus",
        category: "dinner",
        description: "Omega-3 rich salmon paired with tender asparagus for a perfect healthy dinner.",
        image: "images/salmon.jpg",
        prepTime: "25 mins",
        calories: 380,
        servings: 2,
        ingredients: [
            "2 salmon fillets (6 oz each)",
            "1 bunch asparagus",
            "2 tablespoons olive oil",
            "2 cloves garlic, minced",
            "1 lemon, sliced",
            "Fresh dill",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Preheat grill or oven to 400°F (200°C).",
            "Season salmon with salt, pepper, and minced garlic.",
            "Trim asparagus and toss with olive oil, salt, and pepper.",
            "Place salmon on grill or baking sheet with lemon slices on top.",
            "Arrange asparagus around the salmon.",
            "Cook for 12-15 minutes until salmon is cooked through and asparagus is tender.",
            "Garnish with fresh dill and serve with extra lemon wedges."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "34g", dailyValue: "68%" },
            { nutrient: "Carbohydrates", amount: "8g", dailyValue: "3%" },
            { nutrient: "Fat", amount: "22g", dailyValue: "28%" },
            { nutrient: "Omega-3", amount: "2.2g", dailyValue: "138%" },
            { nutrient: "Vitamin D", amount: "14mcg", dailyValue: "70%" }
        ]
    },
    {
        id: 4,
        name: "Berry Protein Smoothie",
        category: "smoothie",
        description: "A refreshing and protein-packed smoothie perfect for post-workout recovery.",
        image: "images/smoothie.jpg",
        prepTime: "5 mins",
        calories: 280,
        servings: 1,
        ingredients: [
            "1 cup mixed berries (frozen)",
            "1 banana",
            "1 scoop vanilla protein powder",
            "1 cup almond milk",
            "1 tablespoon chia seeds",
            "1 tablespoon honey",
            "Ice cubes (optional)"
        ],
        instructions: [
            "Add all ingredients to a blender.",
            "Blend on high speed for 30-60 seconds until smooth and creamy.",
            "Add more almond milk if too thick, or ice if you prefer it colder.",
            "Pour into a glass and enjoy immediately.",
            "Optional: top with extra berries and chia seeds for garnish."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "25g", dailyValue: "50%" },
            { nutrient: "Carbohydrates", amount: "42g", dailyValue: "14%" },
            { nutrient: "Fat", amount: "4g", dailyValue: "5%" },
            { nutrient: "Fiber", amount: "8g", dailyValue: "32%" },
            { nutrient: "Vitamin C", amount: "45mg", dailyValue: "50%" }
        ]
    },
    {
        id: 5,
        name: "Greek Yogurt Parfait",
        category: "breakfast",
        description: "Layers of creamy Greek yogurt, fresh berries, and crunchy granola.",
        image: "images/parfait.jpg",
        prepTime: "5 mins",
        calories: 290,
        servings: 1,
        ingredients: [
            "1 cup Greek yogurt",
            "1/2 cup mixed berries",
            "1/4 cup granola",
            "1 tablespoon honey",
            "1 tablespoon sliced almonds",
            "Fresh mint for garnish"
        ],
        instructions: [
            "In a glass or bowl, add a layer of Greek yogurt.",
            "Add a layer of mixed berries.",
            "Sprinkle granola on top.",
            "Repeat layers until all ingredients are used.",
            "Drizzle with honey and top with sliced almonds.",
            "Garnish with fresh mint and serve immediately."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "20g", dailyValue: "40%" },
            { nutrient: "Carbohydrates", amount: "38g", dailyValue: "13%" },
            { nutrient: "Fat", amount: "6g", dailyValue: "8%" },
            { nutrient: "Calcium", amount: "250mg", dailyValue: "25%" },
            { nutrient: "Probiotics", amount: "Live cultures", dailyValue: "N/A" }
        ]
    },
    {
        id: 6,
        name: "Chickpea Salad Wrap",
        category: "lunch",
        description: "A protein-rich vegetarian wrap filled with seasoned chickpeas and fresh vegetables.",
        image: "images/wrap.jpg",
        prepTime: "15 mins",
        calories: 340,
        servings: 2,
        ingredients: [
            "1 can chickpeas, drained",
            "2 whole wheat tortillas",
            "1/4 cup Greek yogurt",
            "1 tablespoon lemon juice",
            "1 cucumber, diced",
            "1 tomato, diced",
            "1/4 red onion, sliced",
            "Lettuce leaves",
            "Cumin, paprika, salt, and pepper"
        ],
        instructions: [
            "Mash chickpeas lightly with a fork.",
            "Mix chickpeas with Greek yogurt, lemon juice, and spices.",
            "Warm tortillas slightly to make them pliable.",
            "Lay lettuce leaves on each tortilla.",
            "Spread chickpea mixture down the center.",
            "Top with cucumber, tomato, and red onion.",
            "Roll tightly, slice in half, and serve."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "14g", dailyValue: "28%" },
            { nutrient: "Carbohydrates", amount: "52g", dailyValue: "17%" },
            { nutrient: "Fat", amount: "6g", dailyValue: "8%" },
            { nutrient: "Fiber", amount: "12g", dailyValue: "48%" },
            { nutrient: "Iron", amount: "4mg", dailyValue: "22%" }
        ]
    },
    {
        id: 7,
        name: "Zucchini Noodles with Pesto",
        category: "dinner",
        description: "A low-carb alternative to pasta with fresh basil pesto and cherry tomatoes.",
        image: "images/zoodles.jpg",
        prepTime: "20 mins",
        calories: 260,
        servings: 2,
        ingredients: [
            "3 medium zucchinis, spiralized",
            "2 cups fresh basil",
            "1/3 cup pine nuts",
            "1/2 cup parmesan cheese",
            "2 cloves garlic",
            "1/2 cup olive oil",
            "1 cup cherry tomatoes, halved",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Spiralize zucchinis into noodle shapes.",
            "In a food processor, blend basil, pine nuts, parmesan, and garlic.",
            "Slowly add olive oil while blending until smooth pesto forms.",
            "Heat a pan over medium heat and lightly sauté zucchini noodles for 2-3 minutes.",
            "Remove from heat and toss with pesto.",
            "Add cherry tomatoes and mix gently.",
            "Season with salt and pepper, and serve immediately."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "12g", dailyValue: "24%" },
            { nutrient: "Carbohydrates", amount: "14g", dailyValue: "5%" },
            { nutrient: "Fat", amount: "20g", dailyValue: "26%" },
            { nutrient: "Fiber", amount: "4g", dailyValue: "16%" },
            { nutrient: "Vitamin A", amount: "850IU", dailyValue: "17%" }
        ]
    },
    {
        id: 8,
        name: "Energy Balls",
        category: "snack",
        description: "No-bake energy balls packed with oats, dates, and nuts for a quick energy boost.",
        image: "images/energy-balls.jpg",
        prepTime: "15 mins",
        calories: 150,
        servings: 12,
        ingredients: [
            "1 cup dates, pitted",
            "1 cup rolled oats",
            "1/2 cup almond butter",
            "1/4 cup honey",
            "1/4 cup dark chocolate chips",
            "2 tablespoons chia seeds",
            "1 teaspoon vanilla extract",
            "Pinch of salt"
        ],
        instructions: [
            "Add dates to a food processor and pulse until they form a paste.",
            "Add oats, almond butter, honey, vanilla, and salt. Blend until combined.",
            "Transfer mixture to a bowl and fold in chocolate chips and chia seeds.",
            "Roll mixture into 12 equal-sized balls using your hands.",
            "Place on a parchment-lined tray.",
            "Refrigerate for at least 30 minutes to firm up.",
            "Store in an airtight container in the fridge for up to 2 weeks."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "4g", dailyValue: "8%" },
            { nutrient: "Carbohydrates", amount: "22g", dailyValue: "7%" },
            { nutrient: "Fat", amount: "6g", dailyValue: "8%" },
            { nutrient: "Fiber", amount: "3g", dailyValue: "12%" },
            { nutrient: "Sugar", amount: "14g", dailyValue: "N/A" }
        ]
    },
    {
        id: 9,
        name: "Green Detox Smoothie",
        category: "smoothie",
        description: "A nutrient-dense green smoothie to help detoxify and energize your body.",
        image: "images/green-smoothie.jpg",
        prepTime: "5 mins",
        calories: 180,
        servings: 1,
        ingredients: [
            "2 cups spinach",
            "1 green apple, chopped",
            "1/2 cucumber",
            "1/2 lemon, juiced",
            "1 inch ginger, peeled",
            "1 cup coconut water",
            "Ice cubes"
        ],
        instructions: [
            "Wash all produce thoroughly.",
            "Add spinach, apple, cucumber, and ginger to blender.",
            "Pour in coconut water and lemon juice.",
            "Add ice cubes for a refreshing chill.",
            "Blend on high for 45-60 seconds until completely smooth.",
            "Pour into a glass and drink immediately for maximum nutrients."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "3g", dailyValue: "6%" },
            { nutrient: "Carbohydrates", amount: "38g", dailyValue: "13%" },
            { nutrient: "Fat", amount: "1g", dailyValue: "1%" },
            { nutrient: "Fiber", amount: "6g", dailyValue: "24%" },
            { nutrient: "Vitamin K", amount: "340mcg", dailyValue: "283%" }
        ]
    },
    {
        id: 10,
        name: "Hummus and Veggie Sticks",
        category: "snack",
        description: "Creamy homemade hummus served with colorful fresh vegetable sticks.",
        image: "images/hummus.jpg",
        prepTime: "10 mins",
        calories: 200,
        servings: 4,
        ingredients: [
            "1 can chickpeas, drained",
            "3 tablespoons tahini",
            "2 tablespoons lemon juice",
            "2 cloves garlic",
            "3 tablespoons olive oil",
            "Assorted vegetables (carrots, celery, bell peppers, cucumber)",
            "Paprika for garnish",
            "Salt to taste"
        ],
        instructions: [
            "In a food processor, combine chickpeas, tahini, lemon juice, and garlic.",
            "Blend while slowly adding olive oil until smooth and creamy.",
            "Add water if needed to reach desired consistency.",
            "Season with salt to taste.",
            "Transfer to a serving bowl and drizzle with olive oil.",
            "Sprinkle with paprika for color.",
            "Cut vegetables into sticks and arrange around the hummus.",
            "Serve immediately or refrigerate until ready to eat."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "6g", dailyValue: "12%" },
            { nutrient: "Carbohydrates", amount: "24g", dailyValue: "8%" },
            { nutrient: "Fat", amount: "10g", dailyValue: "13%" },
            { nutrient: "Fiber", amount: "6g", dailyValue: "24%" },
            { nutrient: "Vitamin A", amount: "6000IU", dailyValue: "120%" }
        ]
    },
    {
        id: 11,
        name: "Overnight Oats",
        category: "breakfast",
        description: "Prepare the night before for a quick, nutritious breakfast ready when you wake up.",
        image: "images/overnight-oats.jpg",
        prepTime: "5 mins + overnight",
        calories: 310,
        servings: 1,
        ingredients: [
            "1/2 cup rolled oats",
            "1/2 cup almond milk",
            "1/4 cup Greek yogurt",
            "1 tablespoon chia seeds",
            "1 tablespoon maple syrup",
            "1/2 teaspoon vanilla extract",
            "Fresh berries for topping",
            "Sliced almonds for topping"
        ],
        instructions: [
            "In a jar or container, combine oats, almond milk, and Greek yogurt.",
            "Add chia seeds, maple syrup, and vanilla extract.",
            "Stir well to combine all ingredients.",
            "Cover and refrigerate overnight (or at least 4 hours).",
            "In the morning, stir the oats.",
            "Top with fresh berries and sliced almonds.",
            "Enjoy cold or warm it up in the microwave for 30 seconds."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "12g", dailyValue: "24%" },
            { nutrient: "Carbohydrates", amount: "48g", dailyValue: "16%" },
            { nutrient: "Fat", amount: "8g", dailyValue: "10%" },
            { nutrient: "Fiber", amount: "10g", dailyValue: "40%" },
            { nutrient: "Calcium", amount: "200mg", dailyValue: "20%" }
        ]
    },
    {
        id: 12,
        name: "Sweet Potato Fries",
        category: "snack",
        description: "Crispy baked sweet potato fries seasoned to perfection - a healthier alternative to regular fries.",
        image: "images/sweet-potato-fries.jpg",
        prepTime: "30 mins",
        calories: 180,
        servings: 3,
        ingredients: [
            "2 large sweet potatoes",
            "2 tablespoons olive oil",
            "1 teaspoon paprika",
            "1/2 teaspoon garlic powder",
            "1/2 teaspoon salt",
            "1/4 teaspoon black pepper",
            "Fresh parsley for garnish"
        ],
        instructions: [
            "Preheat oven to 425°F (220°C).",
            "Cut sweet potatoes into thin fry-shaped sticks.",
            "Toss fries with olive oil and all seasonings in a large bowl.",
            "Arrange in a single layer on a baking sheet lined with parchment paper.",
            "Bake for 15 minutes, then flip the fries.",
            "Bake for another 10-15 minutes until crispy and golden.",
            "Garnish with fresh parsley and serve hot with your favorite dipping sauce."
        ],
        nutrition: [
            { nutrient: "Protein", amount: "2g", dailyValue: "4%" },
            { nutrient: "Carbohydrates", amount: "28g", dailyValue: "9%" },
            { nutrient: "Fat", amount: "7g", dailyValue: "9%" },
            { nutrient: "Fiber", amount: "4g", dailyValue: "16%" },
            { nutrient: "Vitamin A", amount: "14000IU", dailyValue: "280%" }
        ]
    }
];
let currentFilter = 'all';
let currentSearch = '';
function displayRecipes(recipes) {
    const recipesGrid = document.getElementById('recipesGrid');
    if (recipes.length === 0) {
        recipesGrid.innerHTML = `
      <div class="no-results">
        <h3>No recipes found</h3>
        <p>Try adjusting your search or filter criteria</p>
      </div>
    `;
        return;
    }
    recipesGrid.innerHTML = recipes.map(recipe => `
    <div class="recipe-card" data-recipe-id="${recipe.id}">
      <img src="${recipe.image}" alt="${recipe.name}" class="recipe-card-image" onerror="this.src='images/placeholder.jpg'">
      <div class="recipe-card-content">
        <h3 class="recipe-card-title">${recipe.name}</h3>
        <p class="recipe-card-description">${recipe.description}</p>
        <div class="recipe-card-meta">
          <span class="recipe-card-category">${recipe.category}</span>
          <span class="recipe-card-time">${recipe.prepTime}</span>
        </div>
      </div>
    </div>
  `).join('');
    document.querySelectorAll('.recipe-card').forEach(card => {
        card.addEventListener('click', () => {
            const recipeId = parseInt(card.dataset.recipeId);
            openRecipeModal(recipeId);
        });
    });
}
function filterRecipes() {
    let filtered = recipesData;
    if (currentFilter !== 'all') {
        filtered = filtered.filter(recipe => recipe.category === currentFilter);
    }
    if (currentSearch) {
        filtered = filtered.filter(recipe =>
            recipe.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            recipe.description.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    displayRecipes(filtered);
}
function openRecipeModal(recipeId) {
    const recipe = recipesData.find(r => r.id === recipeId);
    if (!recipe) return;
    document.getElementById('modalRecipeTitle').textContent = recipe.name;
    document.getElementById('modalRecipeImage').src = recipe.image;
    document.getElementById('modalRecipeImage').alt = recipe.name;
    document.getElementById('modalRecipeDescription').textContent = recipe.description;
    document.getElementById('modalPrepTime').textContent = recipe.prepTime;
    document.getElementById('modalCalories').textContent = recipe.calories;
    document.getElementById('modalServings').textContent = recipe.servings;
    const ingredientsList = document.getElementById('modalIngredients');
    ingredientsList.innerHTML = recipe.ingredients.map(ingredient =>
        `<li>${ingredient}</li>`
    ).join('');
    const instructionsList = document.getElementById('modalInstructions');
    instructionsList.innerHTML = recipe.instructions.map(instruction =>
        `<li>${instruction}</li>`
    ).join('');
    const nutritionTable = document.getElementById('modalNutrition');
    nutritionTable.innerHTML = recipe.nutrition.map(item => `
    <tr>
      <td>${item.nutrient}</td>
      <td>${item.amount}</td>
      <td>${item.dailyValue}</td>
    </tr>
  `).join('');
    const modal = document.getElementById('recipeModal');
    modal.classList.add('active');
    const saveBtn = document.getElementById('saveRecipeBtn');
    saveBtn.onclick = () => saveRecipe(recipe);
}
function closeRecipeModal() {
    const modal = document.getElementById('recipeModal');
    modal.classList.remove('active');
}
function saveRecipe(recipe) {
    const savedRecipes = getFromLocalStorage('saved_recipes', []);
    if (savedRecipes.find(r => r.id === recipe.id)) {
        showNotification('Recipe already saved!', 'info');
        return;
    }
    savedRecipes.push(recipe);
    saveToLocalStorage('saved_recipes', savedRecipes);
    showNotification('Recipe saved successfully!', 'success');
}
document.addEventListener('DOMContentLoaded', () => {
    displayRecipes(recipesData);
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.category;
            filterRecipes();
        });
    });
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        filterRecipes();
    });
    const closeBtn = document.getElementById('closeModal');
    closeBtn.addEventListener('click', closeRecipeModal);
    const modal = document.getElementById('recipeModal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeRecipeModal();
        }
    });
});

