export interface RecipeSection {
  title: string;
  steps: string[];
}

export interface Recipe {
  id: string;
  title: string;
  image: string;
  overview?: string;
  ingredients?: string[];
  sections?: RecipeSection[];
  steps?: string[];
  tips?: string[];
}

export const recipes: Recipe[] = [
  {
    id: "chicken-thighs",
    title: "Crispy Pan-Seared & Oven-Finished Chicken Thighs",
    image: `${import.meta.env.BASE_URL}images/chicken.png`,
    overview: "This method combines dry brining, cold-pan rendering, and oven finishing to produce deeply flavorful chicken thighs with crisp skin and tender, juicy meat.",
    ingredients: [
      "4 bone-in, skin-on chicken thighs",
      "Salt (for dry brining)",
      "1–2 tbsp vegetable oil",
      "2 tbsp butter, softened",
      "1 tsp paprika",
      "1 tsp garlic powder",
      "½ tsp ground ginger",
      "½ tsp black pepper",
      "½ cup chicken stock",
    ],
    sections: [
      {
        title: "1. Dry Brine the Chicken",
        steps: [
          "Pat the chicken thighs dry with paper towels.",
          "Season generously with salt on all sides.",
          "Let rest uncovered in the refrigerator for at least 1 hour (or overnight for best results).",
        ],
      },
      {
        title: "2. Render and Crisp the Skin",
        steps: [
          "Place the chicken thighs skin-side down in a cold cast iron pan.",
          "Add vegetable oil, then turn the heat to medium.",
          "Allow the fat to slowly render as the pan heats.",
          "Cook until the skin naturally releases from the pan and becomes golden and crisp (about 10–15 minutes).",
        ],
      },
      {
        title: "3. Prepare the Seasoned Butter",
        steps: [
          "In a small bowl, mix together butter, paprika, garlic powder, ginger, and black pepper until smooth.",
        ],
      },
      {
        title: "4. Season the Chicken",
        steps: [
          "Remove the chicken from the pan and place on a plate.",
          "Rub the seasoned butter mixture evenly over the chicken thighs.",
        ],
      },
      {
        title: "5. Oven Finish",
        steps: [
          "Return the chicken to the cast iron pan.",
          "Add chicken stock to the pan.",
          "Cover tightly with aluminum foil.",
          "Transfer to a preheated oven at 180°C (350°F).",
          "Cook for 20–30 minutes, or until the internal temperature reaches 75°C (165°F).",
        ],
      },
    ],
    tips: [
      "Starting in a cold pan ensures maximum fat rendering and crispier skin.",
      "Avoid moving the chicken too early — release from the pan indicates proper searing.",
      "For extra crispiness, uncover the pan for the last 5 minutes of cooking.",
    ],
  },
  {
    id: "fish-fillet",
    title: "Pan-Seared Fish Fillet",
    image: `${import.meta.env.BASE_URL}images/fish.png`,
    ingredients: [
      "1–2 fish fillets (sea bass, tilapia, or similar)",
      "Salt (for dry brining)",
      "1–2 tbsp vegetable oil",
      "2 tbsp butter",
      "2 garlic cloves (crushed)",
      "Black pepper (to taste)",
      "Optional: lemon juice, fresh parsley",
    ],
    sections: [
      {
        title: "1. Dry Brine",
        steps: [
          "Pat the fish completely dry with paper towels.",
          "Sprinkle salt evenly on both sides.",
          "Let it rest for 10–15 minutes.",
          "Pat dry again (this helps get a crispy surface).",
        ],
      },
      {
        title: "2. Start in a Cold Pan",
        steps: [
          "Place the fillet in a pan skin-side up.",
          "Add a small amount of oil.",
          "Turn the heat to medium.",
          "Starting cold helps the fish cook more evenly and reduces sticking.",
        ],
      },
      {
        title: "3. First Cook (Don't Touch It)",
        steps: [
          "Let the fish cook undisturbed.",
          "As it cooks, it will naturally release from the pan.",
          "Cook until you see the edges turning opaque (about 60–70% cooked).",
        ],
      },
      {
        title: "4. Flip & Flavor",
        steps: [
          "Flip the fish carefully.",
          "Add butter and crushed garlic to the pan.",
          "Tilt the pan and baste the fish with the melted butter.",
        ],
      },
      {
        title: "5. Finish Cooking",
        steps: [
          "Cook for another 1–2 minutes until fully done.",
          "Add black pepper and a squeeze of lemon (optional).",
        ],
      },
      {
        title: "Serving",
        steps: [
          "Garnish with parsley.",
          "Serve immediately for best texture.",
        ],
      },
    ],
    tips: [
      "Dry surface = crispy result (very important).",
      "Don't move the fish too early — it will stick.",
      "Medium heat is key (too high burns, too low steams).",
      "Butter + garlic should be added after flipping to avoid burning.",
    ],
  },
  {
    id: "chocolate-cake",
    title: "Chocolate Cake",
    image: `${import.meta.env.BASE_URL}images/cake.png`,
    ingredients: [
      "4 egg whites",
      "4 egg yolks",
      "100 g sugar (≈ ½ cup)",
      "80 g flour (≈ ½ cup)",
      "30 g cocoa powder (≈ ¼ cup)",
      "Pinch of salt",
      "1 tsp vanilla extract (optional)",
      "200 ml heavy cream (whipping cream)",
      "150 g chocolate (dark or semi-sweet)",
    ],
    sections: [
      {
        title: "1. Prepare the Meringue (Key Step)",
        steps: [
          "Add egg whites and a pinch of salt to a bowl.",
          "Beat until foamy.",
          "Gradually add the sugar (do NOT add it all at once).",
          "Continue beating until stiff peaks form (the mixture holds its shape when you lift the whisk).",
        ],
      },
      {
        title: "2. Add Egg Yolks",
        steps: [
          "Add the egg yolks and vanilla extract.",
          "Mix gently to avoid deflating the mixture.",
        ],
      },
      {
        title: "3. Incorporate Dry Ingredients",
        steps: [
          "Sift together the flour and cocoa powder.",
          "Fold them into the mixture slowly and gently using a spatula.",
          "Do NOT overmix — keep as much air as possible.",
        ],
      },
      {
        title: "4. Bake",
        steps: [
          "Pour the batter into a lined cake pan.",
          "Bake at 180°C (350°F) for 20–25 minutes.",
          "Let it cool completely before adding toppings.",
        ],
      },
      {
        title: "5. Make the Ganache",
        steps: [
          "Heat the cream until hot (not boiling).",
          "Pour it over the chocolate.",
          "Let it sit for 1–2 minutes, then stir until smooth.",
        ],
      },
      {
        title: "6. Assemble",
        steps: [
          "Whip some cream (optional for extra texture).",
          "Mix whipped cream lightly with the ganache if you want it lighter.",
          "Spread over the cooled cake.",
        ],
      },
    ],
    tips: [
      "Don't overmix after adding flour — the cake becomes dense.",
      "Always fold, not stir aggressively.",
      "Let the cake cool before adding ganache — or it melts too much.",
      "Use good quality cocoa/chocolate for better flavor.",
    ],
  },
  {
    id: "mac-and-cheese",
    title: "Baked Mac and Cheese",
    image: `${import.meta.env.BASE_URL}images/mac.png`,
    ingredients: [
      "250 g pasta (macaroni or similar)",
      "Salt (for pasta water)",
      "1 tbsp butter (for pasta, optional)",
      "2 tbsp butter (for sauce)",
      "2 tbsp flour",
      "500 ml milk (warm)",
      "150–200 g cheese (cheddar or mix, grated)",
      "Black pepper (to taste)",
      "Optional: pinch of paprika or garlic powder",
      "Extra shredded cheese (for topping)",
      "Breadcrumbs (for crunch)",
    ],
    sections: [
      {
        title: "1. Cook the Pasta",
        steps: [
          "Bring a large pot of water to a boil.",
          "Add salt (it should taste like the sea).",
          "Add pasta and cook until al dente (slightly firm).",
          "Drain and set aside. (No need for olive oil — this can prevent sauce from sticking.)",
        ],
      },
      {
        title: "2. Make the Roux (Base of the Sauce)",
        steps: [
          "In a pot, melt the butter over medium heat.",
          "Add the flour and stir continuously.",
          "Cook for 1–2 minutes until it forms a smooth paste (like wet sand).",
        ],
      },
      {
        title: "3. Build the Sauce",
        steps: [
          "Gradually add warm milk while whisking constantly — this prevents lumps.",
          "Continue adding milk until smooth and slightly thick.",
          "Let it simmer gently until it coats the back of a spoon.",
        ],
      },
      {
        title: "4. Add the Cheese",
        steps: [
          "Lower the heat.",
          "Add grated cheese and stir until fully melted.",
          "Season with black pepper (and optional spices).",
        ],
      },
      {
        title: "5. Combine",
        steps: [
          "Add the cooked pasta to the sauce.",
          "Mix well so every piece is coated.",
        ],
      },
      {
        title: "6. Bake",
        steps: [
          "Transfer to a buttered oven-safe dish.",
          "Top with extra cheese and breadcrumbs.",
          "Bake at 180°C (350°F) for 15–20 minutes, until golden and crispy on top.",
        ],
      },
    ],
    tips: [
      "Warm milk = smoother sauce (no lumps).",
      "Don't overcook the pasta — it continues cooking in the oven.",
      "Use good melting cheese (cheddar, mozzarella mix = best result).",
      "Let it rest 5 minutes after baking — sauce thickens perfectly.",
    ],
  },
];
