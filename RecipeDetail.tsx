import { useRoute, Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, ChefHat, Lightbulb, ShoppingBasket } from "lucide-react";
import { recipes } from "../lib/data";
import { useEffect } from "react";

export default function RecipeDetail() {
  const [match, params] = useRoute("/recipe/:id");
  const [, setLocation] = useLocation();

  const recipe = recipes.find(r => r.id === params?.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [params?.id]);

  if (!match || !recipe) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-center p-4">
        <h1 className="text-4xl font-serif text-white mb-4">Recipe not found</h1>
        <button
          onClick={() => setLocation("/")}
          className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-secondary transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-background pb-20"
    >
      {/* Hero Image Section */}
      <div className="relative h-[50vh] md:h-[60vh] w-full bg-muted">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-20" />

        <img
          src={recipe.image}
          alt={recipe.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.src = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1920&q=80";
          }}
        />

        {/* Top Navigation */}
        <div className="absolute top-0 left-0 w-full z-30 p-6 md:p-8">
          <Link href="/">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-black/20 hover:bg-black/50 backdrop-blur-md text-white border border-white/10 transition-all duration-300 hover:scale-105 cursor-pointer shadow-lg">
              <ArrowLeft className="w-6 h-6" />
            </div>
          </Link>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 w-full z-30 p-6 md:p-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-4 text-primary mb-4 text-sm font-medium tracking-wider uppercase">
              <span className="flex items-center gap-1.5"><ChefHat className="w-4 h-4" /> Homemade</span>
              <span className="w-1 h-1 rounded-full bg-primary/50" />
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Easy</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white font-bold leading-tight drop-shadow-2xl">
              {recipe.title}
            </h1>
          </motion.div>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-6 md:px-12 -mt-8 relative z-40 space-y-6">

        {/* Overview */}
        {recipe.overview && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border"
          >
            <p className="text-lg text-muted-foreground leading-relaxed italic">
              {recipe.overview}
            </p>
          </motion.div>
        )}

        {/* Ingredients */}
        {recipe.ingredients && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border"
          >
            <h2 className="flex items-center gap-3 text-2xl font-serif text-primary mb-6 border-b border-border pb-4">
              <ShoppingBasket className="w-6 h-6" />
              Ingredients
            </h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <span className="mt-2 flex-shrink-0 w-2 h-2 rounded-full bg-primary" />
                  <span className="text-base leading-relaxed">{ingredient}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Sectioned Instructions */}
        {recipe.sections && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border"
          >
            <h2 className="text-2xl font-serif text-primary mb-8 border-b border-border pb-4">
              Instructions
            </h2>
            <div className="space-y-10">
              {recipe.sections.map((section, sIndex) => (
                <div key={sIndex}>
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {section.title}
                  </h3>
                  <div className="space-y-4 pl-2">
                    {section.steps.map((step, stIndex) => (
                      <motion.div
                        key={stIndex}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.6 + (sIndex * 0.05) + (stIndex * 0.05) }}
                        className="flex gap-4 group"
                      >
                        <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-background border border-border text-primary font-bold text-sm shadow-inner group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-300">
                          {stIndex + 1}
                        </div>
                        <p className="pt-1 text-base text-foreground leading-relaxed group-hover:text-white transition-colors duration-300">
                          {step}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Flat Steps (for recipes without sections) */}
        {recipe.steps && !recipe.sections && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border"
          >
            <h2 className="text-2xl font-serif text-primary mb-8 border-b border-border pb-4">
              Instructions
            </h2>
            <div className="space-y-6">
              {recipe.steps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.07 }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border text-primary font-serif font-bold text-lg shadow-inner group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-colors duration-300">
                    {index + 1}
                  </div>
                  <div className="pt-1.5">
                    <p className="text-lg text-foreground leading-relaxed group-hover:text-white transition-colors duration-300">
                      {step}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tips */}
        {recipe.tips && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="bg-card rounded-3xl p-8 md:p-10 shadow-2xl border border-border"
          >
            <h2 className="flex items-center gap-3 text-2xl font-serif text-primary mb-6 border-b border-border pb-4">
              <Lightbulb className="w-6 h-6" />
              Tips for Best Results
            </h2>
            <ul className="space-y-4">
              {recipe.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-1.5 flex-shrink-0 w-2 h-2 rounded-full bg-primary" />
                  <p className="text-base text-foreground leading-relaxed">{tip}</p>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
