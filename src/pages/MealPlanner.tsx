import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Plus, ChefHat, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const MealPlanner = () => {
  const [selectedWeek, setSelectedWeek] = useState(0);

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const mealTypes = ['Breakfast', 'Lunch', 'Dinner'];

  // Mock meal plan data
  const mockMealPlan = {
    Monday: {
      Breakfast: { name: 'Avocado Toast', time: '15 min', calories: 350 },
      Lunch: { name: 'Mediterranean Salad', time: '10 min', calories: 420 },
      Dinner: { name: 'Grilled Salmon', time: '25 min', calories: 480 }
    },
    Tuesday: {
      Breakfast: { name: 'Oatmeal Bowl', time: '8 min', calories: 300 },
      Lunch: { name: 'Chicken Wrap', time: '12 min', calories: 450 },
      Dinner: { name: 'Pasta Primavera', time: '30 min', calories: 520 }
    },
    Wednesday: {
      Breakfast: { name: 'Smoothie Bowl', time: '5 min', calories: 280 },
      Lunch: { name: 'Quinoa Bowl', time: '15 min', calories: 380 },
      Dinner: { name: 'Thai Green Curry', time: '35 min', calories: 490 }
    },
    Thursday: {
      Breakfast: { name: 'Greek Yogurt Parfait', time: '5 min', calories: 320 },
      Lunch: { name: 'Soup & Sandwich', time: '20 min', calories: 410 },
      Dinner: { name: 'Beef Stir Fry', time: '20 min', calories: 460 }
    },
    Friday: {
      Breakfast: { name: 'Pancakes', time: '20 min', calories: 380 },
      Lunch: { name: 'Caesar Salad', time: '10 min', calories: 390 },
      Dinner: { name: 'Fish Tacos', time: '25 min', calories: 440 }
    },
    Saturday: {
      Breakfast: { name: 'French Toast', time: '15 min', calories: 420 },
      Lunch: { name: 'Buddha Bowl', time: '15 min', calories: 400 },
      Dinner: { name: 'BBQ Chicken', time: '40 min', calories: 550 }
    },
    Sunday: {
      Breakfast: { name: 'Eggs Benedict', time: '25 min', calories: 450 },
      Lunch: { name: 'Poke Bowl', time: '12 min', calories: 380 },
      Dinner: { name: 'Mushroom Risotto', time: '45 min', calories: 480 }
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-12 space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-food bg-clip-text text-transparent">
            Weekly Meal Planner
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Plan your week ahead with AI-suggested meals tailored to your preferences
          </p>
        </motion.div>

        {/* Week Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center justify-center space-x-4 mb-8"
        >
          <Button variant="outline" size="icon">
            <Calendar className="h-4 w-4" />
          </Button>
          <h2 className="text-xl font-semibold">
            Week of December 8-14, 2024
          </h2>
          <Button className="bg-gradient-food hover:shadow-food">
            Generate New Plan
          </Button>
        </motion.div>

        {/* Meal Plan Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          {daysOfWeek.map((day, dayIndex) => (
            <motion.div
              key={day}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: dayIndex * 0.1 }}
              className="space-y-3"
            >
              {/* Day Header */}
              <div className="text-center">
                <h3 className="font-bold text-lg text-foreground">{day}</h3>
                <p className="text-sm text-muted-foreground">Dec {8 + dayIndex}</p>
              </div>

              {/* Meals for the day */}
              <div className="space-y-3">
                {mealTypes.map((mealType, mealIndex) => {
                  const meal = mockMealPlan[day as keyof typeof mockMealPlan]?.[mealType as keyof typeof mockMealPlan.Monday];
                  
                  return (
                    <motion.div
                      key={`${day}-${mealType}`}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Card className="recipe-card cursor-pointer h-full">
                        <CardContent className="p-4">
                          {meal ? (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <Badge 
                                  variant="outline" 
                                  className={`text-xs ${
                                    mealType === 'Breakfast' ? 'bg-yellow-100 text-yellow-800' :
                                    mealType === 'Lunch' ? 'bg-blue-100 text-blue-800' :
                                    'bg-purple-100 text-purple-800'
                                  }`}
                                >
                                  {mealType}
                                </Badge>
                              </div>
                              <h4 className="font-semibold text-sm">{meal.name}</h4>
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <div className="flex items-center space-x-1">
                                  <Clock className="h-3 w-3" />
                                  <span>{meal.time}</span>
                                </div>
                                <span>{meal.calories} cal</span>
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col items-center justify-center py-6 space-y-2 text-center">
                              <Plus className="h-6 w-6 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">Add {mealType}</span>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Weekly Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12"
        >
          <Card className="bg-gradient-subtle border-0 shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <ChefHat className="h-5 w-5 text-primary" />
                <span>Weekly Summary</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-primary">21</p>
                  <p className="text-sm text-muted-foreground">Planned Meals</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-primary">2,940</p>
                  <p className="text-sm text-muted-foreground">Avg Daily Calories</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-primary">4.2h</p>
                  <p className="text-sm text-muted-foreground">Total Cook Time</p>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-primary">85%</p>
                  <p className="text-sm text-muted-foreground">Healthy Options</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default MealPlanner;