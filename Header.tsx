import { Link } from "wouter";
import { motion } from "framer-motion";

export function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between h-28 md:h-24 py-2 md:py-0">
          <Link href="/" className="flex items-center group cursor-pointer">
            <img
              src={`${import.meta.env.BASE_URL}images/logo.png`}
              alt="DelFoods"
              className="h-24 md:h-20 w-auto object-contain rounded-xl"
            />
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
