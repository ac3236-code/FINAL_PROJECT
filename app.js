const recipes = [
  { id: 'lemon-chickpeas', name: 'Lemon chickpea salad', description: 'A bright, no-cook bowl with crunchy cucumber and herbs.', ingredients: ['chickpeas', 'cucumber', 'lemon', 'olive oil', 'parsley'], instructions: 'Rinse the chickpeas. Dice the cucumber and toss with lemon juice, olive oil, and parsley.', tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 15 },
  { id: 'sweet-potato', name: 'Roasted sweet potato bowls', description: 'Warm sweet potatoes and black beans with a fresh lime finish.', ingredients: ['sweet potato', 'black beans', 'lime', 'olive oil', 'cumin'], instructions: 'Dice and roast the sweet potato with oil and cumin at 425 degrees F until tender. Serve with warmed black beans and lime.', tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 35 },
  { id: 'berry-yogurt', name: 'Berry yogurt bowl', description: 'Creamy plain yogurt topped with fresh berries and seeds.', ingredients: ['plain yogurt', 'berries', 'pumpkin seeds'], instructions: 'Spoon yogurt into a bowl and top with berries and pumpkin seeds.', tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 5 },
  { id: 'lemon-chicken', name: 'Lemon herb chicken', description: 'Pan-seared chicken with lemon and herbs.', ingredients: ['chicken', 'lemon', 'olive oil', 'garlic', 'parsley'], instructions: 'Cook the chicken in olive oil with garlic until it reaches 165 degrees F internally. Finish with lemon juice and parsley.', tags: ['gluten-free', 'no-added-sugar'], minutes: 25 },
  { id: 'chicken-rice', name: 'Chicken and vegetable rice bowl', description: 'A satisfying bowl of chicken, rice, and vegetables.', ingredients: ['chicken', 'rice', 'carrot', 'broccoli', 'olive oil'], instructions: 'Cook rice according to its package. Cook chicken in oil until it reaches 165 degrees F internally, then serve with cooked carrots and broccoli.', tags: ['gluten-free', 'no-added-sugar'], minutes: 35 },
  { id: 'tomato-pasta', name: 'Tomato basil pasta', description: 'A simple pantry pasta with tomato and fresh basil.', ingredients: ['pasta', 'tomato', 'garlic', 'olive oil', 'basil'], instructions: 'Cook pasta according to its package. Simmer tomato and garlic in olive oil, then toss with pasta and basil.', tags: ['no-added-sugar', 'vegetarian'], minutes: 25 }
];

const $ = selector => document.querySelector(selector);
const storageKey = 'recipebook-saved-v1';
let saved = [];
try { const data = JSON.parse(localStorage.getItem(storageKey) || '[]'); if (Array.isArray(data)) saved = data; } catch { /* Storage may be unavailable. */ }
function persist() { try { localStorage.setItem(storageKey, JSON.stringify(saved)); return true; } catch { $('#status').textContent = 'Browser storage is unavailable. Changes will not persist after this page closes.'; return false; } }
function element(tag, text, className) { const node = document.createElement(tag); if (text) node.textContent = text; if (className) node.className = className; return node; }
function card(recipe, isSaved) {
  const article = element('article', '', 'card');
  const visual = element('div', '', 'card-art');
  const imageIds = ['lemon-chickpeas', 'sweet-potato', 'berry-yogurt', 'tomato-pasta', 'lemon-chicken', 'chicken-rice'];
  if (imageIds.includes(recipe.id)) {
    const photo = document.createElement('img');
    photo.src = './images/' + recipe.id + '.jpg';
    photo.alt = 'Illustration of ' + recipe.name;
    photo.loading = 'lazy';
    visual.append(photo);
  } else {
    visual.setAttribute('aria-hidden', 'true');
    visual.append(element('span', '*'), element('small', 'FROM YOUR KITCHEN'));
  }
  const body = element('div', '', 'card-body'); const meta = element('div', `${recipe.minutes} MIN  /  ${recipe.tags.join(' � ') || 'PERSONAL RECIPE'}`, 'meta');
  body.append(meta, element('h3', recipe.name), element('p', recipe.description));
  if (recipe.missing && recipe.missing.length) body.append(element('p', `Still needed: ${recipe.missing.join(', ')}`, 'missing'));
  else if (recipe.missing && $('#ingredients').value.trim()) body.append(element('p', 'You have the listed ingredients', 'missing'));
  const details = document.createElement('details'); details.append(element('summary', 'View recipe')); details.append(element('h4', 'Ingredients'), element('p', recipe.ingredients.join(', ')), element('h4', 'Instructions'), element('p', recipe.instructions)); body.append(details);
  const button = element('button', isSaved ? 'Remove from cookbook -' : 'Save to cookbook +', 'save'); button.type = 'button'; button.addEventListener('click', () => { if (isSaved) saved = saved.filter(item => item.id !== recipe.id); else if (!saved.some(item => item.id === recipe.id)) saved.push(recipe); persist(); renderSaved(); search(); }); body.append(button); article.append(visual, body); return article;
}
function renderSaved() { $('#saved').replaceChildren(...saved.map(recipe => card(recipe, true))); $('#saved-empty').hidden = saved.length > 0; $('#saved-count').textContent = saved.length; }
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
  const text = (recipe.name + ' ' + recipe.description + ' ' + recipe.ingredients.join(' ')).toLowerCase();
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
