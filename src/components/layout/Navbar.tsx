import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const searchRef = useRef<HTMLInputElement>(null);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/meal-planner', label: 'Meal Planner' },
    { path: '/shopping-list', label: 'Shopping List' },
    { path: '/profile', label: 'Profile' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Scroll progress bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.3 });

  // “/” to focus search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === '/' && !isSearchOpen) {
        e.preventDefault();
        setIsSearchOpen(true);
        setTimeout(() => searchRef.current?.focus(), 0);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen]);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-border shadow-sm"
    >
      {/* Top progress bar */}
      <motion.div
        style={{ scaleX }}
        className="origin-left h-0.5 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-indigo-500"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300, damping: 18 }}
              className="p-2 rounded-xl shadow-food bg-gradient-food"
            >
              <ChefHat className="h-6 w-6 text-white" />
            </motion.div>
            <div className="flex items-center gap-2">
              <span className="text-xl font-extrabold bg-gradient-food bg-clip-text text-transparent tracking-tight">
                BiteBoost
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/70 text-accent-foreground/80 border border-border">
                beta
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 relative">
            {navItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link key={item.path} to={item.path} className="relative">
                  <motion.div
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-4 py-2 rounded-lg transition-all relative ${
                      active
                        ? 'text-white'
                        : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                    }`}
                  >
                    {/* Animated active pill */}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-lg bg-gradient-food shadow-food -z-10"
                        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      />
                    )}
                    {item.label}
                  </motion.div>
                </Link>
              );
            })}
            <Link to="/meal-planner">
              <Button className="ml-2">Explore</Button>
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2">
            {/* Search Button */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  setIsSearchOpen((v) => !v);
                  setTimeout(() => searchRef.current?.focus(), 0);
                }}
                className="relative"
                aria-label="Toggle search"
                title="Search ( / )"
              >
                <Search className="h-5 w-5" />
              </Button>
            </motion.div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMobileMenuOpen((v) => !v)}
                  aria-label="Toggle menu"
                >
                  {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="pb-4">
                <div className="relative">
                  <Input
                    ref={searchRef}
                    type="text"
                    placeholder="Search recipes, ingredients, cuisines…"
                    className="ingredient-input w-full pr-14"
                    autoFocus
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded border border-border">
                    /
                  </span>
                </div>
                {/* (Optional) quick suggestions */}
                <div className="mt-2 text-xs text-muted-foreground">
                  Try: <button className="underline hover:no-underline">pasta</button>,{' '}
                  <button className="underline hover:no-underline">high protein</button>,{' '}
                  <button className="underline hover:no-underline">under 20 min</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-border"
            >
              <div className="py-4 space-y-2">
                {navItems.map((item, index) => {
                  const active = isActive(item.path);
                  return (
                    <motion.div
                      key={item.path}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: index * 0.06 }}
                    >
                      <Link to={item.path} onClick={() => setIsMobileMenuOpen(false)}>
                        <div
                          className={`block px-4 py-2 rounded-lg transition-all relative ${
                            active
                              ? 'text-white'
                              : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="nav-pill-mobile"
                              className="absolute inset-0 rounded-lg bg-gradient-food shadow-food -z-10"
                              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                            />
                          )}
                          {item.label}
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
                <Link to="/meal-planner" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full mt-2">Explore</Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
