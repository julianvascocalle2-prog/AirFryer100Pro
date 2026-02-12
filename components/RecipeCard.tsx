
import React from 'react';
import { Recipe, Category } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

const CATEGORY_ICONS: Record<Category, string> = {
  'Desayunos': 'fa-egg',
  'Almuerzos': 'fa-bowl-food',
  'Cenas': 'fa-moon',
  'Snacks': 'fa-cookie',
  'Proteínas': 'fa-drumstick-bite',
  'Postres': 'fa-ice-cream'
};

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, onClick, isFavorite, onToggleFavorite }) => {
  return (
    <div 
      onClick={onClick}
      className="recipe-card-transition relative flex flex-col bg-white dark:bg-neutral-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-neutral-100 dark:border-neutral-700 cursor-pointer group min-h-[160px]"
    >
      {/* Visual Header Replacement */}
      <div className="relative h-24 flex items-center justify-center bg-[#556B2F]/5 dark:bg-[#556B2F]/10">
        <div className="w-12 h-12 rounded-2xl bg-white dark:bg-neutral-900 shadow-sm flex items-center justify-center text-[#556B2F] text-xl">
          <i className={`fa-solid ${CATEGORY_ICONS[recipe.category]}`}></i>
        </div>
        
        <div className="absolute top-3 left-3 px-2 py-0.5 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm rounded-lg text-[8px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">
          {recipe.category}
        </div>
        
        <button 
          onClick={onToggleFavorite}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm flex items-center justify-center text-red-500 transition-transform hover:scale-110 active:scale-90"
        >
          <i className={`${isFavorite ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
        </button>
      </div>
      
      <div className="p-4 flex-1 flex flex-col justify-between">
        <h3 className="text-sm font-bold text-neutral-800 dark:text-white leading-tight mb-2 line-clamp-2">
          {recipe.title}
        </h3>
        
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-neutral-500 dark:text-neutral-400">
          <div className="flex items-center gap-1">
            <i className="fa-regular fa-clock"></i>
            <span>{recipe.prepTime}m</span>
          </div>
          <div className="flex items-center gap-1">
            <i className="fa-solid fa-fire text-orange-400"></i>
            <span>{recipe.calories}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
