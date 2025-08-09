import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Star, Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  cookTime: number;
  servings: number;
  rating: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  tags: string[];
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
}

interface RecipeCardProps {
  recipe: Recipe;
  index?: number;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, index = 0 }) => {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1] as any
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.6, 1] as any
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.1,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.6, 1] as any
      }
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="group cursor-pointer"
    >
      <Card className="recipe-card overflow-hidden bg-white border-0 h-full">
        <div className="relative overflow-hidden h-48">
          <motion.img
            variants={imageVariants}
            src={recipe.image}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
          
          {/* Overlay with rating and favorite */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="absolute top-3 right-3 flex space-x-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button size="icon" variant="secondary" className="h-8 w-8 bg-white/90 hover:bg-white">
                <Heart className="h-4 w-4" />
              </Button>
            </motion.div>
          </div>

          <div className="absolute bottom-3 left-3 flex items-center space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="text-white text-sm font-medium">{recipe.rating}</span>
          </div>

          {/* Dietary badges */}
          <div className="absolute top-3 left-3 flex flex-col space-y-1">
            {recipe.isVegetarian && (
              <Badge className="bg-green-500 text-white text-xs">Vegetarian</Badge>
            )}
            {recipe.isGlutenFree && (
              <Badge className="bg-blue-500 text-white text-xs">Gluten-Free</Badge>
            )}
          </div>
        </div>

        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Title and Description */}
            <div>
              <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors duration-200">
                {recipe.name}
              </h3>
              <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed">
                {recipe.description}
              </p>
            </div>

            {/* Recipe Stats */}
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Clock className="h-4 w-4" />
                <span>{recipe.cookTime}m</span>
              </div>
              <div className="flex items-center space-x-1">
                <Users className="h-4 w-4" />
                <span>{recipe.servings} servings</span>
              </div>
              <Badge className={getDifficultyColor(recipe.difficulty)}>
                {recipe.difficulty}
              </Badge>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1">
              {recipe.tags.slice(0, 3).map((tag, tagIndex) => (
                <motion.div
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: (index * 0.1) + (tagIndex * 0.05) }}
                >
                  <Badge variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                </motion.div>
              ))}
              {recipe.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{recipe.tags.length - 3}
                </Badge>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default RecipeCard;