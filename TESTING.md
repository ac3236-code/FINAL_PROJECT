# Recipebook checks

## 2026-12-10 local automated checks

These checks simulated browser DOM and storage using Node.js. They did not test a real browser, screen size, keyboard navigation, or the deployed site.

- Passed: keyword search with an ingredient entered, dietary filter, saving a starter recipe, adding a personal recipe, editing it, and loading saved data in a fresh app instance.
- Passed: complete-name ingredient matching, simple plurals, and rejection of partial-word matches.
- Passed: all 69 starter recipes have ingredient amounts, numbered steps, dietary labels, and nutrition estimates; chicken recipe instructions mention 165 degrees F.

## Safety and accuracy review

These automated completeness checks do not establish that the recipes, serving weights, labels, allergen detection, nutrition data, or preparation instructions are correct. Images are generated serving suggestions and may show extra ingredients. A qualified review of every recipe and a check of specific ingredient labels and cross-contact are still needed. Allergen detection uses a limited keyword list and can miss allergens, including ingredients not in the nine major US allergen groups. Dietary labels are unverified and are not certifications. Nutrition uses approximate ingredient weights and generic USDA foods, and actual products and serving sizes differ.

Food safety references: https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures and https://www.fda.gov/food/nutrition-food-labeling-and-critical-foods/questions-and-answers-gluten-free-food-labeling-final-rule.

## Public site

The GitHub Pages URL returned HTTP 200 and its script included the personal recipe editing feature. A full interactive test of the public site and its phone and desktop layouts has not been performed.
