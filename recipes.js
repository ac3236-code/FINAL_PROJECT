// Starter recipes are illustrative; check every ingredient for your dietary needs.
const catalogGroups = [
  {
    kind: 'chicken', base: ['chicken breast', 'olive oil'], tags: ['gluten-free', 'no-added-sugar'], minutes: 30,
    items: [
      ['Lemon garlic chicken', ['lemon', 'garlic', 'parsley']],
      ['Lime cumin chicken', ['lime', 'cumin', 'cilantro']],
      ['Rosemary chicken', ['rosemary', 'garlic', 'lemon']],
      ['Paprika chicken', ['paprika', 'garlic', 'lemon']],
      ['Ginger chicken', ['ginger', 'garlic', 'lime']],
      ['Basil tomato chicken', ['tomato', 'basil', 'garlic']],
      ['Chicken and broccoli skillet', ['broccoli', 'garlic', 'lemon']],
      ['Chicken and pepper skillet', ['bell pepper', 'onion', 'cumin']],
      ['Chicken and mushroom skillet', ['mushroom', 'onion', 'thyme']],
      ['Chicken and zucchini skillet', ['zucchini', 'garlic', 'oregano']]
    ]
  },
  {
    kind: 'pasta', base: ['pasta', 'olive oil'], tags: ['no-added-sugar', 'vegetarian'], minutes: 25,
    items: [
      ['Garlic tomato pasta', ['tomato', 'garlic', 'basil']],
      ['Lemon broccoli pasta', ['broccoli', 'lemon', 'garlic']],
      ['Mushroom thyme pasta', ['mushroom', 'thyme', 'garlic']],
      ['Zucchini basil pasta', ['zucchini', 'basil', 'garlic']],
      ['Spinach garlic pasta', ['spinach', 'garlic', 'lemon']],
      ['Roasted pepper pasta', ['bell pepper', 'garlic', 'basil']],
      ['Pea lemon pasta', ['peas', 'lemon', 'parsley']],
      ['Tomato spinach pasta', ['tomato', 'spinach', 'garlic']],
      ['Mushroom spinach pasta', ['mushroom', 'spinach', 'garlic']],
      ['Broccoli basil pasta', ['broccoli', 'basil', 'garlic']]
    ]
  },
  {
    kind: 'bowl', base: ['rice', 'olive oil'], tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 30,
    items: [
      ['Black bean rice bowl', ['black beans', 'bell pepper', 'cumin']],
      ['Chickpea rice bowl', ['chickpeas', 'tomato', 'lemon']],
      ['Broccoli rice bowl', ['broccoli', 'carrot', 'ginger']],
      ['Mushroom rice bowl', ['mushroom', 'spinach', 'garlic']],
      ['Sweet potato rice bowl', ['sweet potato', 'black beans', 'lime']],
      ['Zucchini rice bowl', ['zucchini', 'tomato', 'basil']],
      ['Pea and carrot rice bowl', ['peas', 'carrot', 'parsley']],
      ['Lentil rice bowl', ['cooked lentils', 'spinach', 'lemon']],
      ['Corn and bean rice bowl', ['corn', 'black beans', 'lime']],
      ['Tomato chickpea rice bowl', ['tomato', 'chickpeas', 'cumin']]
    ]
  },
  {
    kind: 'salad', base: ['olive oil', 'lemon'], tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 15,
    items: [
      ['Cucumber tomato salad', ['cucumber', 'tomato', 'parsley']],
      ['Chickpea cucumber salad', ['chickpeas', 'cucumber', 'parsley']],
      ['Black bean corn salad', ['black beans', 'corn', 'bell pepper']],
      ['Spinach apple salad', ['spinach', 'apple', 'pumpkin seeds']],
      ['Carrot chickpea salad', ['carrot', 'chickpeas', 'parsley']],
      ['Tomato basil salad', ['tomato', 'basil', 'cucumber']],
      ['Lentil pepper salad', ['cooked lentils', 'bell pepper', 'parsley']],
      ['Cucumber bean salad', ['cucumber', 'white beans', 'dill']],
      ['Apple cabbage salad', ['apple', 'cabbage', 'pumpkin seeds']],
      ['Spinach berry salad', ['spinach', 'berries', 'pumpkin seeds']]
    ]
  },
  {
    kind: 'breakfast', base: ['plain yogurt'], tags: ['gluten-free', 'no-added-sugar', 'vegetarian'], minutes: 10,
    items: [
      ['Berry seed yogurt bowl', ['berries', 'pumpkin seeds']],
      ['Apple cinnamon yogurt bowl', ['apple', 'cinnamon']],
      ['Banana walnut yogurt bowl', ['banana', 'walnuts']],
      ['Peach almond yogurt bowl', ['peach', 'almonds']],
      ['Pear cinnamon yogurt bowl', ['pear', 'cinnamon']],
      ['Strawberry almond yogurt bowl', ['strawberries', 'almonds']],
      ['Blueberry walnut yogurt bowl', ['blueberries', 'walnuts']],
      ['Mango coconut yogurt bowl', ['mango', 'unsweetened coconut']],
      ['Raspberry seed yogurt bowl', ['raspberries', 'pumpkin seeds']],
      ['Apple walnut yogurt bowl', ['apple', 'walnuts']]
    ]
  }
];
function catalogSteps(kind, extras) {
  const list = extras.join(', ');
  if (kind === 'chicken') return [
    'Wash and prepare the produce and herbs: ' + list + '. Cut any vegetables into bite-size pieces and mince any garlic or ginger.',
    'Pat the chicken dry with a paper towel. Use a separate board and utensils for raw chicken, and wash your hands afterward.',
    'Heat olive oil in a skillet over medium heat. Add the chicken and cook, turning as needed, until the thickest part reaches 165 degrees F on a food thermometer.',
    'Transfer the chicken to a clean plate. Cook any vegetables in the same pan until tender; add minced garlic or ginger near the end so it does not burn.',
    'Return the chicken to the pan and add the remaining herbs, spices, or citrus. Heat briefly, then serve.'
  ];
  if (kind === 'pasta') return [
    'Bring a pot of water to a boil. Add the pasta and cook according to the package directions until tender; reserve a little cooking water and drain.',
    'While the pasta cooks, wash and chop the produce and herbs: ' + list + '. Mince any garlic.',
    'Heat olive oil in a large skillet over medium heat. Cook any firm vegetables until tender, adding garlic near the end.',
    'Add any leafy greens, herbs, or citrus and stir briefly. Toss in the drained pasta and a splash of reserved water until coated, then serve.'
  ];
  if (kind === 'bowl') return [
    'Cook the rice in water according to the package directions. Let it rest covered, then fluff with a fork.',
    'Wash and prepare the produce and other ingredients: ' + list + '. Drain and rinse canned beans or lentils; cut vegetables into small pieces.',
    'Heat olive oil in a skillet over medium heat. Cook firm vegetables until tender; warm any beans, lentils, corn, or peas through.',
    'Add leafy greens and seasonings, if included, and cook briefly. Spoon over the rice and finish with any citrus before serving.'
  ];
  if (kind === 'salad') return [
    'Wash and dry the fresh produce: ' + list + '. Cut fruit and vegetables into bite-size pieces.',
    'Drain and rinse any canned beans or lentils. Add the prepared ingredients to a clean bowl.',
    'Whisk lemon juice with olive oil, pour over the salad, and toss gently. Serve immediately or refrigerate in a covered container.'
  ];
  return [
    'Wash fresh fruit and cut larger pieces into bite-size pieces. Prepare the toppings: ' + list + '.',
    'Spoon plain yogurt into a clean bowl. Arrange the fruit and other toppings over the yogurt.',
    'Serve immediately, or keep refrigerated until serving. Check that any packaged toppings are unsweetened if avoiding added sugar.'
  ];
}
const extraRecipes = catalogGroups.flatMap(group => group.items.map(([name, extras]) => ({
  id: 'catalog-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  name,
  imageCategory: group.kind,
  description: 'A simple ' + group.kind + ' recipe featuring ' + extras.join(', ') + '.',
  ingredients: [...group.base, ...extras],
  instructions: catalogSteps(group.kind, extras),
  tags: group.tags,
  minutes: group.minutes
})));
