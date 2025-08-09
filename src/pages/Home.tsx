import React, { useState } from 'react';
import { motion } from 'framer-motion';
import IngredientSearch from '@/components/recipe/IngredientSearch';
import RecipeCard from '@/components/recipe/RecipeCard';

const Home = () => {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [recipes, setRecipes] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Mock recipe data for demonstration
  const mockRecipes = [
    {
      id: '1',
      name: 'Mediterranean Pasta Primavera',
      description: 'A fresh and healthy pasta dish loaded with seasonal vegetables, olive oil, and herbs. Perfect for a light dinner.',
      image: '/src/assets/pasta-primavera.jpg',
      cookTime: 25,
      servings: 4,
      rating: 4.8,
      difficulty: 'Easy' as const,
      tags: ['Vegetarian', 'Mediterranean', 'Quick', 'Healthy'],
      isVegetarian: true,
      isGlutenFree: false
    },
    {
      id: '2',
      name: 'Spicy Korean Chicken Bowl',
      description: 'Tender marinated chicken with kimchi, steamed rice, and fresh vegetables in a spicy gochujang sauce.',
      image: '/src/assets/korean-chicken-bowl.jpg',
      cookTime: 35,
      servings: 2,
      rating: 4.9,
      difficulty: 'Medium' as const,
      tags: ['Korean', 'Spicy', 'Protein', 'Rice Bowl'],
      isVegetarian: false,
      isGlutenFree: true
    },
    {
      id: '3',
      name: 'Classic Mushroom Risotto',
      description: 'Creamy arborio rice slowly cooked with wild mushrooms, parmesan, and white wine for the ultimate comfort food.',
      image: '/src/assets/mushroom-risotto.jpg',
      cookTime: 45,
      servings: 6,
      rating: 4.7,
      difficulty: 'Hard' as const,
      tags: ['Italian', 'Comfort Food', 'Vegetarian', 'Creamy'],
      isVegetarian: true,
      isGlutenFree: true
    },
    {
      id: '4',
      name: 'Thai Green Curry',
      description: 'Aromatic coconut curry with tender vegetables and fragrant herbs. Customize with your protein of choice.',
      image: '/src/assets/thai-green-curry.jpg',
      cookTime: 30,
      servings: 4,
      rating: 4.6,
      difficulty: 'Medium' as const,
      tags: ['Thai', 'Curry', 'Coconut', 'Spicy', 'Asian'],
      isVegetarian: true,
      isGlutenFree: true
    },
    {
      id: '5',
      name: 'Quinoa Power Bowl',
      description: 'Nutritious quinoa topped with roasted vegetables, avocado, and tahini dressing. A complete superfood meal.',
      image: '/src/assets/quinoa-power-bowl.jpg',
      cookTime: 20,
      servings: 2,
      rating: 4.5,
      difficulty: 'Easy' as const,
      tags: ['Healthy', 'Vegan', 'Protein', 'Superfood', 'Bowl'],
      isVegetarian: true,
      isGlutenFree: true
    },
    {
      id: '6',
      name: 'Beef Teriyaki Stir Fry',
      description: 'Quick and delicious stir-fried beef with crisp vegetables in a sweet and savory teriyaki glaze.',
      image: '/src/assets/beef-teriyaki-stir-fry.jpg',
      cookTime: 15,
      servings: 4,
      rating: 4.4,
      difficulty: 'Easy' as const,
      tags: ['Japanese', 'Quick', 'Stir Fry', 'Beef', 'Asian'],
      isVegetarian: false,
      isGlutenFree: false
    }
  ];

  const handleSearch = async () => {
    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // In a real app, this would call an AI service
    // For now, we'll return mock recipes based on ingredients
    const filteredRecipes = mockRecipes.filter(recipe => 
      ingredients.some(ingredient => 
        recipe.tags.some(tag => 
          tag.toLowerCase().includes(ingredient.toLowerCase())
        ) || 
        recipe.name.toLowerCase().includes(ingredient.toLowerCase()) ||
        recipe.description.toLowerCase().includes(ingredient.toLowerCase())
      )
    );
    
    // If no matches, show all recipes as suggestions
    setRecipes(filteredRecipes.length > 0 ? filteredRecipes : mockRecipes);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center py-12 space-y-6"
        >
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-6xl font-bold bg-gradient-food bg-clip-text text-transparent leading-tight"
          >
            AI-Powered Recipe Discovery
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Transform your available ingredients into delicious meals with personalized AI recommendations
          </motion.p>
        </motion.div>

        {/* Ingredient Search Section */}
        <div className="max-w-2xl mx-auto mb-12">
          <IngredientSearch
            onIngredientsChange={setIngredients}
            onSearch={handleSearch}
          />
        </div>

        {/* Loading State */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="inline-flex items-center space-x-2">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <span className="text-lg font-medium text-muted-foreground">
                Finding perfect recipes for you...
              </span>
            </div>
          </motion.div>
        )}

        {/* Recipe Results */}
        {recipes.length > 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="text-center">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                Recipe Suggestions
              </h2>
              <p className="text-muted-foreground">
                Found {recipes.length} delicious recipes for your ingredients
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recipes.map((recipe, index) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  index={index}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* Empty State */}
        {recipes.length === 0 && ingredients.length === 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center py-12 space-y-6"
          >
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-semibold text-foreground">
              Ready to cook something amazing?
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Start by adding the ingredients you have available, and we'll suggest the perfect recipes for you.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Home;