import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Check, Plus, Trash2, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';

interface ShoppingItem {
  id: string;
  name: string;
  category: string;
  quantity: string;
  isChecked: boolean;
  recipe?: string;
}

const ShoppingList = () => {
  const [newItem, setNewItem] = useState('');
  const [items, setItems] = useState<ShoppingItem[]>([
    {
      id: '1',
      name: 'Chicken Breast',
      category: 'Meat & Poultry',
      quantity: '2 lbs',
      isChecked: false,
      recipe: 'Grilled Chicken'
    },
    {
      id: '2',
      name: 'Bell Peppers',
      category: 'Vegetables',
      quantity: '3 pieces',
      isChecked: false,
      recipe: 'Stir Fry'
    },
    {
      id: '3',
      name: 'Olive Oil',
      category: 'Pantry',
      quantity: '1 bottle',
      isChecked: true,
      recipe: 'Multiple recipes'
    },
    {
      id: '4',
      name: 'Tomatoes',
      category: 'Vegetables',
      quantity: '4 pieces',
      isChecked: false,
      recipe: 'Pasta Sauce'
    },
    {
      id: '5',
      name: 'Rice',
      category: 'Grains',
      quantity: '2 lbs',
      isChecked: false,
      recipe: 'Asian Bowl'
    },
    {
      id: '6',
      name: 'Cheese',
      category: 'Dairy',
      quantity: '200g',
      isChecked: true,
      recipe: 'Pizza'
    }
  ]);

  const categories = ['Vegetables', 'Meat & Poultry', 'Dairy', 'Pantry', 'Grains', 'Other'];

  const addItem = () => {
    if (newItem.trim()) {
      const item: ShoppingItem = {
        id: Date.now().toString(),
        name: newItem.trim(),
        category: 'Other',
        quantity: '1',
        isChecked: false
      };
      setItems([...items, item]);
      setNewItem('');
    }
  };

  const toggleItem = (id: string) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, isChecked: !item.isChecked } : item
    ));
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const categorizedItems = categories.reduce((acc, category) => {
    acc[category] = items.filter(item => item.category === category);
    return acc;
  }, {} as Record<string, ShoppingItem[]>);

  const totalItems = items.length;
  const completedItems = items.filter(item => item.isChecked).length;
  const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center py-12 space-y-4"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-food bg-clip-text text-transparent">
            Shopping List
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Auto-generated from your meal plan with smart categorization
          </p>
        </motion.div>

        {/* Progress and Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 space-y-4"
        >
          <Card className="bg-gradient-subtle border-0 shadow-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-food rounded-lg">
                    <ShoppingCart className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Shopping Progress</h3>
                    <p className="text-sm text-muted-foreground">
                      {completedItems} of {totalItems} items checked
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button className="bg-gradient-food hover:shadow-food" size="sm">
                    Generate from Plan
                  </Button>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-food rounded-full"
                />
              </div>
              <p className="text-center text-sm text-muted-foreground mt-2">
                {Math.round(progress)}% Complete
              </p>
            </CardContent>
          </Card>

          {/* Add New Item */}
          <Card>
            <CardContent className="p-4">
              <div className="flex space-x-2">
                <Input
                  type="text"
                  placeholder="Add new item..."
                  value={newItem}
                  onChange={(e) => setNewItem(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addItem()}
                  className="flex-1"
                />
                <Button onClick={addItem} disabled={!newItem.trim()}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Shopping List by Category */}
        <div className="space-y-6">
          {categories.map((category, categoryIndex) => {
            const categoryItems = categorizedItems[category];
            if (categoryItems.length === 0) return null;

            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              >
                <Card className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg">{category}</span>
                      <Badge variant="secondary">
                        {categoryItems.length} items
                      </Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="space-y-0">
                      <AnimatePresence>
                        {categoryItems.map((item, itemIndex) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3, delay: itemIndex * 0.05 }}
                            className={`flex items-center space-x-3 p-4 border-b border-border last:border-b-0 hover:bg-muted/50 transition-colors ${
                              item.isChecked ? 'opacity-60' : ''
                            }`}
                          >
                            <Checkbox
                              checked={item.isChecked}
                              onCheckedChange={() => toggleItem(item.id)}
                              className="flex-shrink-0"
                            />
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <span className={`font-medium ${
                                  item.isChecked ? 'line-through text-muted-foreground' : ''
                                }`}>
                                  {item.name}
                                </span>
                                <span className="text-sm text-muted-foreground">
                                  {item.quantity}
                                </span>
                              </div>
                              {item.recipe && (
                                <p className="text-xs text-muted-foreground mt-1">
                                  For: {item.recipe}
                                </p>
                              )}
                            </div>

                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => removeItem(item.id)}
                              className="text-destructive hover:text-destructive/80 p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {totalItems === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center py-12 space-y-4"
          >
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="text-2xl font-semibold text-foreground">
              Your shopping list is empty
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Add items manually or generate a list from your meal plan to get started.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ShoppingList;