const recipes = [
  { id: 'lemon-chickpeas', name: 'Lemon chickpea salad', description: 'A bright, no-cook bowl with crunchy cucumber and herbs.', ingredients: ['chickpeas', 'cucumber', 'lemon', 'olive oil', 'parsley'], instructions: 'Rinse the chickpeas. Dice the cucumber and toss with lemon juice, olive oil, and parsley.', tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 15 },
  { id: 'sweet-potato', name: 'Roasted sweet potato bowls', description: 'Warm sweet potatoes and black beans with a fresh lime finish.', ingredients: ['sweet potato', 'black beans', 'lime', 'olive oil', 'cumin'], instructions: 'Dice and roast the sweet potato with oil and cumin at 425 degrees F until tender. Serve with warmed black beans and lime.', tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 35 },
  { id: 'berry-yogurt', name: 'Berry yogurt bowl', description: 'Creamy plain yogurt topped with fresh berries and seeds.', ingredients: ['plain yogurt', 'berries', 'pumpkin seeds'], instructions: 'Spoon yogurt into a bowl and top with berries and pumpkin seeds.', tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 5 },
  { id: 'lemon-chicken', name: 'Lemon herb chicken', description: 'Pan-seared chicken with lemon and herbs.', ingredients: ['chicken', 'lemon', 'olive oil', 'garlic', 'parsley'], instructions: 'Cook the chicken in olive oil with garlic until it reaches 165 degrees F internally. Finish with lemon juice and parsley.', tags: ['gluten-free', 'no-added-sugar'], minutes: 25 },
  { id: 'chicken-rice', name: 'Chicken and vegetable rice bowl', description: 'A satisfying bowl of chicken, rice, and vegetables.', ingredients: ['chicken', 'rice', 'carrot', 'broccoli', 'olive oil'], instructions: 'Cook rice according to its package. Cook chicken in oil until it reaches 165 degrees F internally, then serve with cooked carrots and broccoli.', tags: ['gluten-free', 'no-added-sugar'], minutes: 35 },
  { id: 'tomato-pasta', name: 'Tomato basil pasta', description: 'A simple pantry pasta with tomato and fresh basil.', ingredients: ['pasta', 'tomato', 'garlic', 'olive oil', 'basil'], instructions: 'Cook pasta according to its package. Simmer tomato and garlic in olive oil, then toss with pasta and basil.', tags: ['no-added-sugar', 'vegetarian'], minutes: 25 }
];

const revisedSteps = {
  'lemon-chickpeas': ['Drain and rinse the chickpeas. Wash the cucumber and parsley and cut the cucumber into small pieces.', 'Whisk lemon juice with olive oil in a bowl. Add chickpeas and cucumber, then toss to coat.', 'Chop the parsley, sprinkle it over the salad, and serve or refrigerate until ready to eat.'],
  'sweet-potato': ['Heat the oven to 425 degrees F. Wash and dice the sweet potato into small, evenly sized pieces.', 'Toss the sweet potato with olive oil and cumin. Spread on a baking sheet and roast for about 25 to 30 minutes, turning once, until tender.', 'Drain and rinse the black beans, then warm them in a saucepan. Serve with the roasted sweet potato and a squeeze of lime.'],
  'berry-yogurt': ['Wash the berries and drain them well. Slice any large berries into bite-size pieces.', 'Spoon the plain yogurt into a bowl. Add the berries and pumpkin seeds.', 'Serve immediately or keep refrigerated until ready to eat.'],
  'lemon-chicken': ['Mince the garlic and chop the parsley. Cut the lemon for squeezing.', 'Heat olive oil in a skillet over medium heat. Cook the chicken, turning as needed, until its thickest part reaches 165 degrees F on a food thermometer.', 'Transfer the chicken to a clean plate. Briefly cook the garlic in the pan, then add lemon juice and parsley.', 'Spoon the lemon mixture over the chicken and serve. Wash hands and surfaces after handling raw chicken.'],
  'chicken-rice': ['Cook the rice according to package directions. Wash and cut the carrot and broccoli into bite-size pieces.', 'Steam or simmer the vegetables until tender. Meanwhile, heat olive oil in a separate skillet.', 'Cook the chicken in the skillet, turning as needed, until the thickest part reaches 165 degrees F on a food thermometer.', 'Use clean utensils to slice the cooked chicken. Divide the rice, vegetables, and chicken between bowls and serve.'],
  'tomato-pasta': ['Bring a pot of water to a boil and cook the pasta according to its package. Reserve a little cooking water, then drain.', 'Wash and chop the tomato and basil. Mince the garlic.', 'Heat olive oil in a skillet over medium heat. Add tomato and cook until softened, then stir in the garlic briefly.', 'Toss the pasta with the tomato mixture, adding a splash of reserved water as needed. Finish with basil and serve.']
};
recipes.forEach(recipe => { recipe.instructions = revisedSteps[recipe.id]; });
recipes.push(...extraRecipes, {
  id: 'chicken-tomato-pasta', imageCategory: 'pasta', name: 'Chicken tomato basil pasta',
  description: 'Chicken and pasta tossed with tomato, garlic, and basil.',
  ingredients: ['chicken breast', 'pasta', 'tomato', 'garlic', 'basil', 'olive oil'],
  tags: ['no-added-sugar'], minutes: 35,
  instructions: ['Bring a pot of water to a boil. Cook the pasta according to its package directions, reserving a little cooking water before draining.', 'Wash and chop the tomato and basil, and mince the garlic. Keep produce separate from raw chicken.', 'Heat olive oil in a skillet over medium heat. Cook chicken until the thickest part reaches 165 degrees F on a food thermometer, then transfer it to a clean plate.', 'Cook the tomato in the skillet until softened, adding garlic near the end. Slice the cooked chicken with clean utensils.', 'Toss the pasta, chicken, tomato, and basil together. Add a splash of reserved pasta water if needed and serve.']
});

recipes.push(...mexicanRecipes);
recipes.forEach(recipe => { if (!recipe.amounts) { recipe.amounts = recipe.ingredients.map(ingredient => ingredientAmounts[ingredient] || ingredient); recipe.servings = 2; } });

const $ = selector => document.querySelector(selector);
const storageKey = 'recipebook-saved-v1';
let saved = [];
try { const data = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(data)) saved = data; } catch { /* Storage may be unavailable. */ }
function persist() { try { localStorage.setItem(storageKey, JSON.stringify(saved)); return true; } catch { $('#status').textContent = 'Browser storage is unavailable. Changes will not persist after this page closes.'; return false; } }
function element(tag, text, className) { const node = document.createElement(tag); if (text) node.textContent = text; if (className) node.className = className; return node; }
// These keyword checks are a caution, not a complete allergen analysis.
function possibleAllergens(recipe) {
  const ingredients = recipe.ingredients.join(' ').toLowerCase();
  const checks = [
    ['Milk', /\b(milk|yogurt|yoghurt|cheese|butter|cream|whey|casein)\b/],
    ['Egg', /\b(eggs?|mayonnaise|mayo)\b/],
    ['Wheat (check pasta and tortillas)', /\b(wheat|flour|bread|pasta|noodles?|tortillas?)\b/],
    ['Tree nuts', /\b(almonds?|walnuts?|cashews?|pecans?|pistachios?|hazelnuts?|brazil nuts?|macadamia)\b/],
    ['Peanuts', /\b(peanuts?|groundnuts?)\b/],
    ['Soy', /\b(soy|soya|tofu|edamame|tempeh)\b/],
    ['Fish', /\b(fish|salmon|tuna|anchov(?:y|ies)|cod)\b/],
    ['Crustacean shellfish', /\b(shrimp|prawns?|crab|lobster)\b/],
    ['Sesame', /\b(sesame|tahini)\b/]
  ];
  return checks.filter(([, pattern]) => pattern.test(ingredients)).map(([name]) => name);
}
function card(recipe, isSaved) {
  const article = element('article', '', 'card');
  const visual = element('div', '', 'card-art');
  const imageIds = ['lemon-chickpeas', 'sweet-potato', 'berry-yogurt', 'tomato-pasta', 'lemon-chicken', 'chicken-rice'];
  const categories = { chicken: 'chicken', pasta: 'pasta', bowl: 'bowl', salad: 'salad', breakfast: 'breakfast' };
  const category = recipe.cuisine ? 'mexican' : (categories[recipe.imageCategory] || 'bowl');
  const photo = document.createElement('img');
  photo.src = imageIds.includes(recipe.id) ? './images/' + recipe.id + '.jpg' : './images/category-' + category + '.jpg';
  const categoryDescriptions = { chicken: 'skillet chicken with herbs', pasta: 'pasta with tomato and vegetables', bowl: 'rice, beans, and vegetables', salad: 'vegetable and bean salad', breakfast: 'yogurt with fruit and seeds', mexican: 'Mexican-inspired dishes with tortillas and beans' };
  photo.alt = imageIds.includes(recipe.id) ? 'AI-generated serving suggestion for ' + recipe.name : 'AI-generated example of ' + categoryDescriptions[category] + '; actual ingredients may differ';
  photo.loading = 'lazy';
  visual.append(photo);
  const badges = element('div', '', 'diet-badges');
  recipe.tags.forEach(tag => {
    const label = ({ 'gluten-free': 'Gluten-free*', 'no-added-sugar': 'No added sugar*', 'vegetarian': 'Vegetarian*' })[tag];
    if (label) badges.append(element('span', label, 'diet-badge'));
  });
  const body = element('div', '', 'card-body'); const meta = element('div', `${recipe.minutes} MIN  /  ${recipe.tags.join(' � ') || 'PERSONAL RECIPE'}`, 'meta');
  body.append(meta, element('h3', recipe.name), element('p', recipe.description));
  const allergens = possibleAllergens(recipe);
  body.append(element('p', allergens.length ? 'Allergen caution: ' + allergens.join(', ') + '. Check all ingredients and packaging.' : 'Allergen information is incomplete. Check all ingredients and packaging.', 'allergen-note'));
  body.append(element('p', '*Dietary labels are unverified; check ingredients and cross-contact.', 'diet-note'));
  if (recipe.missing && recipe.missing.length) body.append(element('p', `Still needed: ${recipe.missing.join(', ')}`, 'missing'));
  else if (recipe.missing && $('#ingredients').value.trim()) body.append(element('p', 'You have the listed ingredients', 'missing'));
  const details = document.createElement('details');
  details.append(element('summary', 'View recipe'), element('h4', recipe.servings ? 'Ingredients (serves ' + recipe.servings + ')' : 'Ingredients'));
  const ingredientList = document.createElement('ul');
  (recipe.amounts || recipe.ingredients).forEach(ingredient => ingredientList.append(element('li', ingredient)));
  details.append(ingredientList, element('h4', 'Instructions'));
  const steps = document.createElement('ol');
  const instructions = Array.isArray(recipe.instructions) ? recipe.instructions : recipe.instructions.split(/\n+/).map(step => step.trim()).filter(Boolean);
  instructions.forEach(step => steps.append(element('li', step.replace(/^\d+[.)]\s*/, ''))));
  details.append(steps);
  const nutrition = element('section', '', 'nutrition');
  nutrition.append(element('h4', 'Nutrition per serving'));
  if (recipe.id === 'lemon-chickpeas' || recipe.id === 'catalog-chickpea-cucumber-salad') {
    nutrition.append(element('p', 'Approximately 252 kcal | Protein 9.6 g | Carbohydrates 33.5 g | Fat 10.0 g'));
    nutrition.append(element('p', 'Estimate for 2 servings using 250 g drained chickpeas, 200 g cucumber, 30 g lemon juice, 13.5 g olive oil, and 7.6 g parsley. Amounts and brands vary.'));
    const source = element('a', 'USDA FoodData Central: nutrition data');
    source.href = 'https://fdc.nal.usda.gov/download-datasets/';
    nutrition.append(source);
  } else {
    nutrition.append(element('p', 'Calories, protein, carbohydrates, and fat: not yet calculated.'), element('p', 'Reliable values depend on ingredient amounts, brands, and preparation.'));
  }
  details.append(nutrition); body.append(details);
  const button = element('button', isSaved ? 'Remove from cookbook -' : 'Save to cookbook +', 'save'); button.type = 'button'; button.addEventListener('click', () => { if (isSaved) saved = saved.filter(item => item.id !== recipe.id); else if (!saved.some(item => item.id === recipe.id)) saved.push(recipe); persist(); renderSaved(); search(); }); body.append(button); article.append(visual, badges, body); return article;
}
function renderSaved() { $('#saved').replaceChildren(...saved.map(recipe => card(recipes.find(item => item.id === recipe.id) || recipe, true))); $('#saved-empty').hidden = saved.length > 0; $('#saved-count').textContent = saved.length; }
function editDistance(a, b) {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    previous = current;
  }
  return previous[b.length];
}
function keywordMatches(recipe, query) {
  const text = (recipe.name + ' ' + recipe.description + ' ' + (recipe.cuisine || '') + ' ' + recipe.ingredients.join(' ')).toLowerCase();
  return query.split(/\s+/).every(term => text.includes(term) || (term.length >= 4 && text.split(/[^a-z]+/).some(word => word.length >= 4 && editDistance(term, word) <= (term.length >= 5 ? 2 : 1))));
}
function search() {
  const q = $('#query').value.trim().toLowerCase();
  const ingredients = $('#ingredients').value.split(',').map(item => item.trim().toLowerCase()).filter(Boolean);
  const restriction = $('#restriction').value;
  const results = recipes.filter(recipe => (!q || keywordMatches(recipe, q)) && (!restriction || recipe.tags.includes(restriction))).map(recipe => ({ ...recipe, missing: ingredients.length ? recipe.ingredients.filter(item => !ingredients.some(available => item.includes(available) || available.includes(item))) : [] }));
  if (ingredients.length) results.sort((a, b) => a.missing.length - b.missing.length);
  $('#recipes').replaceChildren(...results.map(recipe => card(recipe, saved.some(item => item.id === recipe.id))));
  $('#result-count').textContent = '(' + results.length + ')';
  $('#status').textContent = results.length ? '' : 'No recipes found. Try a different keyword or filter.';
}
$('#search-form').addEventListener('submit', event => { event.preventDefault(); search(); });
$('#search-form').addEventListener('reset', () => setTimeout(search, 0));
$('#add-form').addEventListener('submit', event => { event.preventDefault(); const form = event.currentTarget; const ingredients = $('#new-ingredients').value.split(',').map(item => item.trim()).filter(Boolean); const name = $('#name').value.trim(), description = $('#description').value.trim(), instructions = $('#instructions').value.trim(); if (!name || !description || !instructions || !ingredients.length) { $('#add-status').textContent = 'Please fill in each field with meaningful text.'; return; } const recipe = { id: `personal-${Date.now()}-${Math.random().toString(36).slice(2)}`, name, description, ingredients, instructions, minutes: Number($('#minutes').value), tags: [...form.querySelectorAll('fieldset input:checked')].map(input => input.value) }; saved.push(recipe); const stored = persist(); renderSaved(); form.reset(); $('#add-status').textContent = stored ? 'Recipe added to your cookbook.' : 'Recipe added for this session, but browser storage is unavailable.'; });
renderSaved(); search();
