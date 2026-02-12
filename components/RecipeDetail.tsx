
import React from 'react';
import { Recipe, Category } from '../types';

interface RecipeDetailProps {
  recipe: Recipe;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onBack: () => void;
}

const CATEGORY_ICONS: Record<Category, string> = {
  'Desayunos': 'fa-egg',
  'Almuerzos': 'fa-bowl-food',
  'Cenas': 'fa-moon',
  'Snacks': 'fa-cookie',
  'Proteínas': 'fa-drumstick-bite',
  'Postres': 'fa-ice-cream'
};

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe, isFavorite, onToggleFavorite, onBack }) => {
  return (
    <div className="animate-in slide-in-from-right duration-300 pb-10">
      {/* Minimal Header Replacement */}
      <div className="bg-[#556B2F] dark:bg-[#455826] pt-12 pb-16 px-6 text-white text-center">
        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-xl">
          <i className={`fa-solid ${CATEGORY_ICONS[recipe.category]}`}></i>
        </div>
        <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-widest rounded-full mb-3">
          {recipe.category}
        </span>
        <h1 className="text-3xl font-black leading-tight max-w-sm mx-auto">
          {recipe.title}
        </h1>
      </div>

      <div className="px-6 -mt-8 relative z-10">
        {/* Quick Stats */}
        <div className="grid grid-cols-4 gap-2 bg-white dark:bg-neutral-800 rounded-2xl p-4 shadow-xl border border-neutral-100 dark:border-neutral-700 mb-8">
          <Stat icon="fa-clock" label="Tiempo" value={`${recipe.prepTime} min`} />
          <Stat icon="fa-temperature-half" label="Temp" value={`${recipe.temp}°C`} />
          <Stat icon="fa-user-group" label="Porc." value={`${recipe.servings}`} />
          <Stat icon="fa-bolt" label="Cal." value={`${recipe.calories}`} />
        </div>

        {/* Action Row */}
        <div className="flex gap-4 mb-8">
          <button 
            onClick={onToggleFavorite}
            className={`flex-1 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all ${isFavorite ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-white border border-transparent'}`}
          >
            <i className={`${isFavorite ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
            {isFavorite ? 'En Favoritos' : 'Añadir a Favoritos'}
          </button>
        </div>

        {/* Difficulty Tag */}
        <div className="mb-8">
           <h2 className="text-sm font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest mb-2">Dificultad</h2>
           <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold ${
             recipe.difficulty === 'Fácil' ? 'bg-green-100 text-green-700' : 
             recipe.difficulty === 'Media' ? 'bg-yellow-100 text-yellow-700' : 
             'bg-red-100 text-red-700'
           }`}>
             {recipe.difficulty}
           </span>
        </div>

        {/* Ingredients */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-neutral-800 dark:text-white mb-4">Ingredientes</h2>
          <ul className="space-y-3">
            {recipe.ingredients.map((ing, i) => (
              <li key={i} className="flex items-center gap-3 text-neutral-600 dark:text-neutral-400">
                <div className="w-1.5 h-1.5 rounded-full bg-[#556B2F]"></div>
                {ing}
              </li>
            ))}
          </ul>
        </section>

        {/* Preparation */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-neutral-800 dark:text-white mb-4">Preparación</h2>
          <div className="space-y-6">
            {recipe.steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[#556B2F]/10 dark:bg-[#556B2F]/20 text-[#556B2F] font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pro Tip */}
        <div className="bg-beige-50 dark:bg-neutral-800/50 p-6 rounded-3xl border border-[#556B2F]/20 border-dashed">
          <div className="flex items-center gap-2 mb-2">
            <i className="fa-solid fa-lightbulb text-yellow-500"></i>
            <h3 className="font-bold text-[#556B2F] dark:text-[#a3c26b]">Consejo Profesional</h3>
          </div>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 italic leading-relaxed">
            "{recipe.proTip}"
          </p>
        </div>
      </div>
    </div>
  );
};

const Stat = ({ icon, label, value }: { icon: string, label: string, value: string }) => (
  <div className="flex flex-col items-center text-center">
    <i className={`fa-solid ${icon} text-[#556B2F] mb-1`}></i>
    <span className="text-[10px] text-neutral-400 uppercase font-medium">{label}</span>
    <span className="text-xs font-bold text-neutral-800 dark:text-white">{value}</span>
  </div>
);

export default RecipeDetail;
