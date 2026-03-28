import { Link } from "wouter";
import { motion } from "framer-motion";
import { type Recipe } from "../lib/data";

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <Link href={`/recipe/${recipe.id}`} className="block h-full cursor-pointer group">
      <motion.div 
        whileHover={{ y: -8 }}
        className="h-full bg-card rounded-2xl overflow-hidden border border-border shadow-lg shadow-black/20 hover:shadow-primary/10 hover:border-primary/30 transition-all duration-300 flex flex-col"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          {/* subtle loading shimmer background */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-[shimmer_1.5s_infinite]" />
          
          {/* beautiful dark gradient overlay at bottom for text contrast if needed, and vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <img 
            src={recipe.image} 
            alt={recipe.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              // Fallback to a stunning unsplash image if the generated one fails
              e.currentTarget.src = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&q=80";
            }}
          />
        </div>
        
        <div className="p-6 flex-grow flex flex-col justify-between relative z-20">
          <div>
            <h3 className="text-2xl font-serif text-white mb-2 group-hover:text-primary transition-colors duration-300">
              {recipe.title}
            </h3>
            <div className="w-12 h-1 bg-primary/50 rounded-full group-hover:w-full transition-all duration-500 ease-out" />
          </div>
          
          <div className="mt-6 flex items-center text-sm font-medium text-muted-foreground group-hover:text-primary transition-colors duration-300">
            <span>View Recipe</span>
            <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
