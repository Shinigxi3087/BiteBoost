import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, X, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface IngredientSearchProps {
  onIngredientsChange: (ingredients: string[]) => void;
  onSearch: () => void;
}

const IngredientSearch: React.FC<IngredientSearchProps> = ({ onIngredientsChange, onSearch }) => {
  const [inputValue, setInputValue] = useState('');
  const [ingredients, setIngredients] = useState<string[]>([]);

  const addIngredient = () => {
    if (inputValue.trim() && !ingredients.includes(inputValue.trim())) {
      const newIngredients = [...ingredients, inputValue.trim()];
      setIngredients(newIngredients);
      onIngredientsChange(newIngredients);
      setInputValue('');
    }
  };

  const removeIngredient = (ingredientToRemove: string) => {
    const newIngredients = ingredients.filter(ingredient => ingredient !== ingredientToRemove);
    setIngredients(newIngredients);
    onIngredientsChange(newIngredients);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addIngredient();
    }
  };

  const suggestedIngredients = [
    'Chicken', 'Tomatoes', 'Onions', 'Garlic', 'Rice', 'Pasta', 
    'Cheese', 'Eggs', 'Mushrooms', 'Bell Peppers', 'Spinach', 'Potatoes'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-6"
    >
      <div className="text-center space-y-2">
        <motion.h2 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold bg-gradient-food bg-clip-text text-transparent"
        >
          What's in your kitchen?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground"
        >
          Add your available ingredients and let AI suggest perfect recipes
        </motion.p>
      </div>

      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="relative"
      >
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Add an ingredient..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              className="ingredient-input pl-10 h-12 text-lg"
            />
          </div>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              onClick={addIngredient}
              disabled={!inputValue.trim()}
              className="h-12 px-6 bg-gradient-food hover:shadow-food transition-all duration-300"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Added Ingredients */}
      <AnimatePresence>
        {ingredients.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <h3 className="font-semibold text-foreground flex items-center">
              Your Ingredients ({ingredients.length})
            </h3>
            <div className="flex flex-wrap gap-2">
              {ingredients.map((ingredient, index) => (
                <motion.div
                  key={ingredient}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ delay: index * 0.05 }}
                  className="bounce-in"
                >
                  <Badge 
                    variant="secondary" 
                    className="px-3 py-1 text-sm bg-accent hover:bg-accent/80 cursor-pointer group"
                    onClick={() => removeIngredient(ingredient)}
                  >
                    {ingredient}
                    <X className="h-3 w-3 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggested Ingredients */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="space-y-3"
      >
        <h3 className="font-semibold text-muted-foreground text-sm">Popular Ingredients</h3>
        <div className="flex flex-wrap gap-2">
          {suggestedIngredients.map((ingredient, index) => (
            <motion.div
              key={ingredient}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + (index * 0.05) }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Badge 
                variant="outline" 
                className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-all duration-200"
                onClick={() => {
                  if (!ingredients.includes(ingredient)) {
                    const newIngredients = [...ingredients, ingredient];
                    setIngredients(newIngredients);
                    onIngredientsChange(newIngredients);
                  }
                }}
              >
                {ingredient}
              </Badge>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Search Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="text-center"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            onClick={onSearch}
            disabled={ingredients.length === 0}
            size="lg"
            className="bg-gradient-food hover:shadow-glow transition-all duration-300 px-8 py-3 text-lg font-semibold"
          >
            <Sparkles className="h-5 w-5 mr-2" />
            Find Recipes with AI
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default IngredientSearch;