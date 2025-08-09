import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Settings, Heart, AlertCircle, Save } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    preferences: {
      vegetarian: false,
      vegan: false,
      glutenFree: true,
      dairyFree: false,
      nutFree: false,
      lowCarb: false,
      keto: false,
      spiceLevel: 'Medium'
    },
    allergies: ['Shellfish', 'Peanuts'],
    cuisinePreferences: ['Italian', 'Asian', 'Mediterranean'],
    notifications: {
      mealReminders: true,
      shoppingList: true,
      newRecipes: false
    }
  });

  const [newAllergy, setNewAllergy] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const spiceLevels = ['Mild', 'Medium', 'Hot', 'Extra Hot'];
  const cuisineTypes = ['Italian', 'Asian', 'Mediterranean', 'Mexican', 'Indian', 'French', 'American', 'Thai', 'Japanese', 'Greek'];

  const handleSave = async () => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSaving(false);
  };

  const addAllergy = () => {
    if (newAllergy.trim() && !profile.allergies.includes(newAllergy.trim())) {
      setProfile({
        ...profile,
        allergies: [...profile.allergies, newAllergy.trim()]
      });
      setNewAllergy('');
    }
  };

  const removeAllergy = (allergy: string) => {
    setProfile({
      ...profile,
      allergies: profile.allergies.filter(a => a !== allergy)
    });
  };

  const toggleCuisine = (cuisine: string) => {
    const isSelected = profile.cuisinePreferences.includes(cuisine);
    setProfile({
      ...profile,
      cuisinePreferences: isSelected
        ? profile.cuisinePreferences.filter(c => c !== cuisine)
        : [...profile.cuisinePreferences, cuisine]
    });
  };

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
            Profile & Preferences
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Customize your experience for personalized recipe recommendations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="h-5 w-5 text-primary" />
                  <span>Personal Information</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Dietary Preferences */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <span>Dietary Preferences</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(profile.preferences).map(([key, value]) => {
                  if (key === 'spiceLevel') return null;
                  
                  return (
                    <div key={key} className="flex items-center justify-between">
                      <Label htmlFor={key} className="capitalize">
                        {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                      </Label>
                      <Switch
                        id={key}
                        checked={value as boolean}
                        onCheckedChange={(checked) =>
                          setProfile({
                            ...profile,
                            preferences: { ...profile.preferences, [key]: checked }
                          })
                        }
                      />
                    </div>
                  );
                })}
                
                <Separator />
                
                <div className="space-y-2">
                  <Label>Spice Level</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {spiceLevels.map((level) => (
                      <Button
                        key={level}
                        variant={profile.preferences.spiceLevel === level ? "default" : "outline"}
                        size="sm"
                        onClick={() =>
                          setProfile({
                            ...profile,
                            preferences: { ...profile.preferences, spiceLevel: level }
                          })
                        }
                        className={profile.preferences.spiceLevel === level ? "bg-gradient-food" : ""}
                      >
                        {level}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Allergies */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertCircle className="h-5 w-5 text-primary" />
                  <span>Allergies & Restrictions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Add allergy..."
                    value={newAllergy}
                    onChange={(e) => setNewAllergy(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addAllergy()}
                  />
                  <Button onClick={addAllergy} disabled={!newAllergy.trim()}>
                    Add
                  </Button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {profile.allergies.map((allergy) => (
                    <Badge
                      key={allergy}
                      variant="destructive"
                      className="cursor-pointer"
                      onClick={() => removeAllergy(allergy)}
                    >
                      {allergy} ×
                    </Badge>
                  ))}
                  {profile.allergies.length === 0 && (
                    <p className="text-sm text-muted-foreground">No allergies added</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Cuisine Preferences */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-primary" />
                  <span>Cuisine Preferences</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-2">
                  {cuisineTypes.map((cuisine) => (
                    <Button
                      key={cuisine}
                      variant={profile.cuisinePreferences.includes(cuisine) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleCuisine(cuisine)}
                      className={profile.cuisinePreferences.includes(cuisine) ? "bg-gradient-food" : ""}
                    >
                      {cuisine}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="lg:col-span-2"
          >
            <Card>
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(profile.notifications).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between">
                    <Label htmlFor={key} className="capitalize">
                      {key.replace(/([A-Z])/g, ' $1').toLowerCase()}
                    </Label>
                    <Switch
                      id={key}
                      checked={value}
                      onCheckedChange={(checked) =>
                        setProfile({
                          ...profile,
                          notifications: { ...profile.notifications, [key]: checked }
                        })
                      }
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Save Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-8"
        >
          <Button
            onClick={handleSave}
            disabled={isSaving}
            size="lg"
            className="bg-gradient-food hover:shadow-glow transition-all duration-300 px-8"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Save Preferences
              </>
            )}
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;