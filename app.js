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
const collectionsKey = 'recipebook-collections-v1';
let collections = [];
try { const data = JSON.parse(localStorage.getItem(collectionsKey) || '[]'); if (Array.isArray(data)) collections = data.filter(item => item && typeof item.id === 'string' && typeof item.name === 'string' && Array.isArray(item.recipeIds)); } catch { /* Storage may be unavailable. */ }
let activeCollection = '';
function persistCollections() { try { localStorage.setItem(collectionsKey, JSON.stringify(collections)); return true; } catch { $('#collection-status').textContent = 'Browser storage is unavailable. Collection changes will not persist after this page closes.'; return false; } }
let editingId = null;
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
// Gram weights represent approximate edible portions for the amounts shown on each recipe.
const mexicanWeights = {
  'mex-pico': [246, 27.5, 2, 30, 14],
  'mex-guacamole': [300, 30, 27.5, 2, 91],
  'mex-bean-tacos': [112, 250, 1.05, 123, 150],
  'mex-chicken-tacos': [340, 13.5, 1.05, 112, 30, 70],
  'mex-bean-rice': [139, 250, 123, 1.05, 30],
  'mex-corn-salad': [165, 250, 119, 30, 2],
  'mex-quesadillas': [112, 172, 56, 123],
  'mex-eggs': [200, 123, 27.5, 7, 4.5, 112],
  'mex-calabacitas': [392, 165, 123, 55, 13.5],
  'mex-sweet-tacos': [227, 250, 112, 1.05, 13.5, 30],
  'mex-chicken-bowl': [340, 139, 119, 55, 13.5, 1.05],
  'mex-avocado-tostadas': [52, 250, 150, 123, 30]
};
function nutritionEstimate(recipe) {
  if (!recipes.some(item => item.id === recipe.id) || recipe.servings !== 2) return null;
  const weights = mexicanWeights[recipe.id];
  if (recipe.cuisine && (!weights || weights.length !== recipe.ingredients.length)) return null;
  const inputs = recipe.ingredients.map((ingredient, index) => ({ ingredient, food: nutritionFoods[ingredient], grams: weights ? weights[index] : nutritionFoods[ingredient]?.grams }));
  if (inputs.some(input => !input.food || !Number.isFinite(input.grams))) return null;
  const totals = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
  inputs.forEach(input => Object.keys(totals).forEach(key => { totals[key] += input.food.per100g[key] * input.grams / 100 / recipe.servings; }));
  return { totals, inputs };
}
function card(recipe, isSaved) {
  const article = element('article', '', 'card');
  const visual = element('div', '', 'card-art');
  const hasRecipeImage = recipes.some(item => item.id === recipe.id);
  const categories = { chicken: 'chicken', pasta: 'pasta', bowl: 'bowl', salad: 'salad', breakfast: 'breakfast' };
  const category = recipe.cuisine ? 'mexican' : (categories[recipe.imageCategory] || 'bowl');
  const photo = document.createElement('img');
  photo.src = hasRecipeImage ? './images/' + recipe.id + '.jpg' : './images/category-' + category + '.jpg';
  const categoryDescriptions = { chicken: 'skillet chicken with herbs', pasta: 'pasta with tomato and vegetables', bowl: 'rice, beans, and vegetables', salad: 'vegetable and bean salad', breakfast: 'yogurt with fruit and seeds', mexican: 'Mexican-inspired dishes with tortillas and beans' };
  photo.alt = hasRecipeImage ? 'AI-generated illustration of ' + recipe.name + '; actual ingredients may differ' : 'AI-generated example of ' + categoryDescriptions[category] + '; actual ingredients may differ';
  photo.loading = 'lazy';
  visual.append(photo);
  const badges = element('div', '', 'diet-badges');
  recipe.tags.forEach(tag => {
    const label = ({ 'gluten-free': 'Gluten-free label*', 'no-added-sugar': 'No added sugar label*', 'vegetarian': 'Vegetarian label*' })[tag];
    if (label) badges.append(element('span', label, 'diet-badge'));
  });
  const body = element('div', '', 'card-body'); const meta = element('div', `${recipe.minutes} MIN  /  ${recipe.tags.join(' / ') || 'PERSONAL RECIPE'}`, 'meta');
  body.append(meta, element('h3', recipe.name), element('p', recipe.description));
  const allergens = possibleAllergens(recipe);
  body.append(element('p', allergens.length ? 'Allergen caution: ' + allergens.join(', ') + '. Check all ingredients and packaging.' : 'Allergen information is incomplete. Check all ingredients and packaging.', 'allergen-note'));
  body.append(element('p', '*Dietary labels are unverified; check ingredients and cross-contact.', 'diet-note'));
  if (recipe.missing && recipe.missing.length) body.append(element('p', `Still needed: ${recipe.missing.join(', ')}`, 'missing'));
  else if (recipe.missing && $('#ingredients').value.trim()) body.append(element('p', 'Ingredient names matched; check amounts and suitability.', 'missing'));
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
  nutrition.append(element('h4', 'Estimated nutrition per serving'));
  const estimate = nutritionEstimate(recipe);
  if (estimate) {
    const round = n => (Math.round(n * 10) / 10).toFixed(1);
    nutrition.append(element('p', 'About ' + Math.round(estimate.totals.kcal) + ' kcal | Protein ' + round(estimate.totals.protein) + ' g | Carbohydrates ' + round(estimate.totals.carbs) + ' g | Fat ' + round(estimate.totals.fat) + ' g'));
    nutrition.append(element('p', 'Estimate based on 2 servings and USDA food data. Brands, portions, and preparation can change the values.'));
    const breakdown = document.createElement('details');
    breakdown.append(element('summary', 'View ingredient assumptions and USDA sources'));
    const list = document.createElement('ul');
    estimate.inputs.forEach(input => {
      const item = element('li', input.ingredient + ': ' + input.grams + ' g; ');
      const link = element('a', input.food.food + ' (USDA #' + input.food.id + ')');
      link.href = 'https://fdc.nal.usda.gov/food-details/' + input.food.id + '/nutrients';
      item.append(link); list.append(item);
    });
    breakdown.append(list); nutrition.append(breakdown);
  } else {
    nutrition.append(element('p', 'Calories, protein, carbohydrates, and fat: not yet calculated.'), element('p', 'Nutrition is unavailable for personal recipes and ingredients without a verified weight and food match.'));
  }
  details.append(nutrition); body.append(details);
  if (isSaved && collections.length) {
    const fieldset = document.createElement('fieldset'); fieldset.className = 'recipe-collections';
    fieldset.append(element('legend', 'Add to collections'));
    collections.forEach(collection => {
      const label = document.createElement('label');
      const checkbox = document.createElement('input'); checkbox.type = 'checkbox'; checkbox.checked = collection.recipeIds.includes(recipe.id);
      checkbox.addEventListener('change', () => {
        collection.recipeIds = checkbox.checked ? [...new Set([...collection.recipeIds, recipe.id])] : collection.recipeIds.filter(id => id !== recipe.id);
        const stored = persistCollections();
        if (stored) $('#collection-status').textContent = checkbox.checked ? 'Recipe added to ' + collection.name + '.' : 'Recipe removed from ' + collection.name + '.';
        if (activeCollection && !checkbox.checked && activeCollection === collection.id) renderSaved();
      });
      label.append(checkbox, document.createTextNode(' ' + collection.name)); fieldset.append(label);
    });
    body.append(fieldset);
  }
  if (isSaved && recipe.id.startsWith('personal-')) {
    const edit = element('button', 'Edit recipe', 'edit-recipe');
    edit.type = 'button';
    edit.addEventListener('click', () => startEditing(recipe.id));
    body.append(edit);
  }
  const button = element('button', isSaved ? 'Remove from cookbook -' : 'Save to cookbook +', 'save'); button.type = 'button'; button.addEventListener('click', () => { if (isSaved) saved = saved.filter(item => item.id !== recipe.id); else if (!saved.some(item => item.id === recipe.id)) saved.push(recipe); persist(); renderSaved(); search(); }); body.append(button); article.append(visual, badges, body); return article;
}
function renderSaved() {
  const collection = collections.find(item => item.id === activeCollection);
  if (!collection) activeCollection = '';
  const shown = collection ? saved.filter(recipe => collection.recipeIds.includes(recipe.id)) : saved;
  $('#saved').replaceChildren(...shown.map(recipe => card(recipes.find(item => item.id === recipe.id) || recipe, true)));
  $('#saved-empty').hidden = shown.length > 0;
  $('#saved-empty').textContent = collection ? 'No saved recipes in this collection yet. View all saved recipes to add some.' : 'Your cookbook is waiting. Save a recipe to start your collection.';
  $('#saved-count').textContent = saved.length;
  const filter = $('#collection-filter');
  const all = document.createElement('option'); all.value = ''; all.textContent = 'All saved recipes';
  const options = collections.map(item => { const option = document.createElement('option'); option.value = item.id; option.textContent = item.name; return option; });
  filter.replaceChildren(all, ...options); filter.value = activeCollection;
  $('#collection-delete').hidden = !activeCollection;
}
$('#collection-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('#collection-name').value.trim();
  if (!name) { $('#collection-status').textContent = 'Enter a collection name.'; return; }
  if (collections.some(item => item.name.toLowerCase() === name.toLowerCase())) { $('#collection-status').textContent = 'A collection with that name already exists.'; return; }
  collections.push({ id: 'collection-' + Date.now() + '-' + Math.random().toString(36).slice(2), name, recipeIds: [] });
  const stored = persistCollections(); $('#collection-name').value = ''; renderSaved();
  if (stored) $('#collection-status').textContent = 'Collection created. Select it on any saved recipe.';
});
$('#collection-filter').addEventListener('change', event => { activeCollection = event.currentTarget.value; renderSaved(); });
$('#collection-delete').addEventListener('click', () => {
  const collection = collections.find(item => item.id === activeCollection);
  if (!collection || !window.confirm('Delete the collection "' + collection.name + '"? Your saved recipes will remain in your cookbook.')) return;
  collections = collections.filter(item => item.id !== collection.id); activeCollection = '';
  const stored = persistCollections(); renderSaved(); if (stored) $('#collection-status').textContent = 'Collection deleted. Your saved recipes remain in your cookbook.';
});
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
// Match whole ingredient names, allowing simple plurals; never infer substitutions.
function normalizeIngredient(value) {
  return value.toLowerCase().trim().replace(/\s+/g, ' ').split(' ').map(word => {
    if (word.endsWith('ies') && word.length > 4) return word.slice(0, -3) + 'y';
    if (word.endsWith('oes') && word.length > 4) return word.slice(0, -2);
    if (word.endsWith('s') && !word.endsWith('ss') && word.length > 3) return word.slice(0, -1);
    return word;
  }).join(' ');
}
function ingredientMatches(required, available) {
  return normalizeIngredient(required) === normalizeIngredient(available);
}
function search() {
  const q = $('#query').value.trim().toLowerCase();
  const ingredients = $('#ingredients').value.split(',').map(item => item.trim().toLowerCase()).filter(Boolean);
  const restriction = $('#restriction').value;
  const results = recipes.filter(recipe => (!q || keywordMatches(recipe, q)) && (!restriction || recipe.tags.includes(restriction))).map(recipe => ({ ...recipe, missing: ingredients.length ? recipe.ingredients.filter(item => !ingredients.some(available => ingredientMatches(item, available))) : [] }));
  if (ingredients.length) results.sort((a, b) => a.missing.length - b.missing.length);
  $('#recipes').replaceChildren(...results.map(recipe => card(recipe, saved.some(item => item.id === recipe.id))));
  $('#result-count').textContent = '(' + results.length + ')';
  $('#status').textContent = results.length ? '' : 'No recipes found. Try a different keyword or filter.';
}
$('#search-form').addEventListener('submit', event => { event.preventDefault(); search(); });
$('#search-form').addEventListener('reset', () => setTimeout(search, 0));
function stopEditing() {
  editingId = null;
  $('#add-form').reset();
  $('#recipe-submit').textContent = 'Add to cookbook';
  $('#cancel-edit').hidden = true;
}
function startEditing(id) {
  const recipe = saved.find(item => item.id === id && item.id.startsWith('personal-'));
  if (!recipe) return;
  editingId = id;
  $('#name').value = recipe.name;
  $('#description').value = recipe.description;
  $('#new-ingredients').value = recipe.ingredients.join(', ');
  $('#instructions').value = Array.isArray(recipe.instructions) ? recipe.instructions.join('\n') : recipe.instructions;
  $('#minutes').value = recipe.minutes;
  $('#add-form').querySelectorAll('fieldset input').forEach(input => { input.checked = recipe.tags.includes(input.value); });
  $('#recipe-submit').textContent = 'Save changes';
  $('#cancel-edit').hidden = false;
  $('#add-status').textContent = 'Editing ' + recipe.name + '.';
  $('#add-form').scrollIntoView({ behavior: 'smooth', block: 'start' });
  $('#name').focus({ preventScroll: true });
}
$('#cancel-edit').addEventListener('click', () => { stopEditing(); $('#add-status').textContent = 'Editing canceled.'; });
$('#add-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  const ingredients = $('#new-ingredients').value.split(',').map(item => item.trim()).filter(Boolean);
  const name = $('#name').value.trim(), description = $('#description').value.trim(), instructions = $('#instructions').value.trim();
  if (!name || !description || !instructions || !ingredients.length) { $('#add-status').textContent = 'Please fill in each field with meaningful text.'; return; }
  const id = editingId || 'personal-' + Date.now() + '-' + Math.random().toString(36).slice(2);
  if (editingId && !saved.some(item => item.id === editingId && item.id.startsWith('personal-'))) { $('#add-status').textContent = 'This recipe is no longer in your cookbook.'; stopEditing(); return; }
  const recipe = { id, name, description, ingredients, instructions, minutes: Number($('#minutes').value), tags: [...form.querySelectorAll('fieldset input:checked')].map(input => input.value) };
  const wasEditing = Boolean(editingId);
  if (wasEditing) saved = saved.map(item => item.id === id ? recipe : item); else saved.push(recipe);
  const stored = persist(); renderSaved(); stopEditing();
  $('#add-status').textContent = stored ? (wasEditing ? 'Recipe updated in your cookbook.' : 'Recipe added to your cookbook.') : 'Changes apply for this session, but browser storage is unavailable.';
});
renderSaved(); search();
