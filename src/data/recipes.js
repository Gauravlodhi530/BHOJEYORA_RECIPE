// Vegetarian recipe content displayed by the site.
const createSlug = (value) => String(value || '')
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9\s-]/g, '')
  .replace(/\s+/g, '-')
  .replace(/-+/g, '-');

export const recipes = [
  {
    id: 1,
    slug: 'mediterranean-quinoa-bowl',
    title: 'Mediterranean Quinoa Bowl',
    seoTitle: 'Healthy Mediterranean Quinoa Bowl Recipe',
    description: 'Make a healthy Mediterranean quinoa bowl with fresh vegetables, protein-rich quinoa, and a zesty lemon-herb dressing.',
    seoKeyword: 'healthy Mediterranean quinoa bowl',
    tips: [
      'Rinse quinoa before cooking to remove its natural bitter coating.',
      'Let the cooked quinoa cool before adding the vegetables to keep them crisp.',
    ],
    time: '30 min',
    servings: '4 servings',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80',
    tags: ['Healthy', 'Vegetarian', 'Quick'],
    category: 'Lunch',
    ingredients: [
      '1 cup quinoa, rinsed',
      '2 cups vegetable broth',
      '1 cucumber, diced',
      '2 tomatoes, chopped',
      '1/2 red onion, sliced',
      '1/2 cup feta cheese, crumbled',
      '1/4 cup kalamata olives',
      '2 tbsp olive oil',
      '1 lemon, juiced',
      '2 tbsp chopped fresh parsley and mint',
      'Salt and pepper to taste'
    ],
    instructions: [
      'Cook quinoa in vegetable broth according to package instructions. Let cool.',
      'Prepare all vegetables and set aside.',
      'In a small bowl, whisk together olive oil, lemon juice, and herbs.',
      'Combine quinoa with vegetables in a large bowl.',
      'Drizzle with dressing and toss gently.',
      'Top with feta cheese and olives before serving.'
    ]
  },
  {
    id: 2,
    slug: 'creamy-mushroom-risotto',
    title: 'Creamy Mushroom Risotto',
    description: 'Rich and creamy Italian risotto with wild mushrooms, finished with parmesan and fresh herbs.',
    seoKeyword: 'creamy mushroom risotto recipe',
    tips: [
      'Keep the broth warm and add it gradually so the rice cooks evenly.',
      'Stir regularly, but not constantly, to help the risotto turn creamy without breaking the rice.',
    ],
    time: '45 min',
    servings: '4 servings',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80',
    tags: ['Italian', 'Comfort Food', 'Vegetarian'],
    category: 'Dinner',
    ingredients: [
      '1 1/2 cups arborio rice',
      '4 cups warm vegetable broth',
      '1 lb mixed mushrooms',
      '1 onion, finely chopped',
      '3 cloves garlic, minced',
      '1/2 cup white wine',
      '1/2 cup parmesan cheese',
      '2 tbsp butter',
      '2 tbsp olive oil',
      '1 tsp fresh thyme leaves',
      'Salt and pepper'
    ],
    instructions: [
      'Heat broth in a saucepan and keep warm.',
      'Sauté mushrooms until golden, set aside.',
      'Cook onion and garlic until soft.',
      'Add rice and toast for 2 minutes.',
      'Add wine and stir until absorbed.',
      'Add broth one ladle at a time, stirring constantly.',
      'Continue until rice is creamy and al dente.',
      'Stir in mushrooms, butter, and parmesan.',
      'Season and serve with fresh thyme.'
    ]
  },
  {
    id: 3,
    slug: 'thai-green-curry',
    title: 'Thai Green Curry',
    seoTitle: 'Easy Thai Green Curry with Vegetables',
    description: 'Make an easy Thai green curry with vegetables, coconut milk, and fragrant herbs for a flavorful vegetarian dinner.',
    seoKeyword: 'easy Thai green curry with vegetables',
    tips: [
      'Taste the curry paste before adding it; brands vary in heat and saltiness.',
      'Simmer the vegetables just until tender so they keep their texture.',
    ],
    time: '35 min',
    servings: '4 servings',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=900&q=80',
    tags: ['Thai', 'Spicy', 'Vegan'],
    category: 'Dinner',
    ingredients: [
      '2 tbsp green curry paste',
      '1 can coconut milk',
      '1 lb mixed vegetables',
      '1 bell pepper, sliced',
      '1 onion, sliced',
      '2 tbsp vegetable oil',
      '1 tbsp brown sugar',
      '2 tbsp soy sauce',
      '1/4 cup fresh basil leaves',
      '1 lime, cut into wedges',
      'Jasmine rice for serving'
    ],
    instructions: [
      'Heat oil in a large pan over medium heat.',
      'Add curry paste and cook for 1 minute.',
      'Pour in coconut milk and bring to a simmer.',
      'Add vegetables and cook until tender.',
      'Stir in sugar and soy sauce.',
      'Simmer for 10 minutes until vegetables are cooked.',
      'Garnish with fresh basil.',
      'Serve over jasmine rice with lime wedges.'
    ]
  },
  {
    id: 4,
    slug: 'eggless-chocolate-cake',
    title: 'Eggless Chocolate Cake',
    seoTitle: 'Moist Eggless Chocolate Cake Recipe',
    description: 'Bake a moist eggless chocolate cake with simple pantry ingredients for an easy, crowd-pleasing dessert.',
    seoKeyword: 'moist eggless chocolate cake recipe',
    tips: [
      'Mix the batter only until the dry ingredients are incorporated to keep the cake tender.',
      'Check the center with a toothpick near the end of baking; avoid overbaking.',
    ],
    time: '45 min',
    servings: '8 servings',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80',
    tags: ['Dessert', 'Chocolate', 'Eggless', 'Vegetarian'],
    category: 'Dessert',
    ingredients: [
      '1 1/2 cups all-purpose flour',
      '1/2 cup unsweetened cocoa powder',
      '1 cup sugar',
      '1 tsp baking soda',
      '1/2 tsp salt',
      '1 cup water',
      '1/3 cup neutral oil',
      '1 tbsp vinegar',
      '1 tsp vanilla extract'
    ],
    instructions: [
      'Preheat the oven to 350°F and grease an 8-inch cake pan.',
      'Whisk together flour, cocoa powder, sugar, baking soda, and salt.',
      'Add water, oil, vinegar, and vanilla. Mix just until the batter is smooth.',
      'Pour the batter into the prepared pan.',
      'Bake for 30-35 minutes, until a toothpick inserted in the center comes out clean.',
      'Cool in the pan for 10 minutes, then transfer to a rack to cool completely.'
    ]
  },
  {
    id: 5,
    slug: 'kanda-poha',
    title: 'Kanda Poha',
    seoTitle: 'Easy Kanda Poha Recipe for Breakfast',
    description: 'Make easy kanda poha for breakfast with flattened rice, onion, peanuts, curry leaves, and fresh lemon.',
    seoKeyword: 'easy kanda poha recipe for breakfast',
    tips: [
      'Rinse poha briefly and drain it well; soaking it too long can make it mushy.',
      'Taste before serving and adjust the lemon and salt to your preference.',
    ],
    time: '20 min',
    servings: '2 servings',
    image: 'https://images.unsplash.com/photo-1789991184412-c29c9dfa2b39?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D?auto=format&fit=crop&w=900&q=80',
    tags: ['Breakfast', 'Quick', 'Indian', 'Vegetarian'],
    category: 'Breakfast',
    ingredients: [
      '2 cups thick poha (flattened rice)',
      '1 small onion, finely chopped',
      '2 tbsp roasted peanuts',
      '1 green chili, finely chopped',
      '1/2 tsp mustard seeds',
      '8 curry leaves',
      '1/4 tsp turmeric',
      '1 tbsp oil',
      '1 tbsp lemon juice',
      '2 tbsp chopped fresh cilantro',
      '1/2 tsp salt, or to taste'
    ],
    instructions: [
      'Rinse the poha briefly in a sieve, drain well, and let it soften for 5 minutes.',
      'Heat oil in a pan. Add mustard seeds and let them crackle.',
      'Add curry leaves, green chili, and onion. Cook until the onion softens.',
      'Stir in peanuts and turmeric.',
      'Add softened poha and salt. Mix gently and cook for 2-3 minutes.',
      'Turn off the heat, add lemon juice, and garnish with cilantro.'
    ]
  },
  {
    id: 6,
    slug: 'paneer-butter-masala',
    title: 'Paneer Butter Masala',
    seoTitle: 'Restaurant-Style Paneer Butter Masala Recipe',
    description: 'Make restaurant-style paneer butter masala with paneer in a creamy tomato and cashew sauce with warming Indian spices.',
    seoKeyword: 'restaurant style paneer butter masala recipe',
    tips: [
      'Blend the cooked tomato and cashew mixture until smooth for a silky sauce.',
      'Add paneer near the end and simmer gently so it stays soft.',
    ],
    time: '40 min',
    servings: '4 servings',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80',
    tags: ['Indian', 'Paneer', 'Vegetarian', 'Dinner'],
    category: 'Dinner',
    ingredients: [
      '14 oz paneer, cut into cubes',
      '3 ripe tomatoes, chopped',
      '1 small onion, chopped',
      '12 cashews, soaked in warm water',
      '1 tbsp ginger-garlic paste',
      '1 tbsp butter',
      '1 tbsp oil',
      '1 tsp garam masala',
      '1 tsp Kashmiri chili powder',
      '1/4 cup cream',
      '1/2 tsp salt, or to taste',
      '2 tbsp chopped fresh cilantro'
    ],
    instructions: [
      'Blend the soaked cashews with a little water until smooth.',
      'Heat oil in a pan and cook the onion until soft. Add ginger-garlic paste and cook briefly.',
      'Add tomatoes, chili powder, and salt. Cook until the tomatoes soften, then blend until smooth.',
      'Return the sauce to the pan. Stir in the cashew paste and simmer for 5 minutes.',
      'Add butter, garam masala, paneer, and a splash of water. Simmer gently for 5 minutes.',
      'Stir in cream, garnish with cilantro, and serve warm.'
    ]
  }
];
