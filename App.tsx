
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import { RECIPES } from './data/recipes';
import { Recipe, Category, ViewState } from './types';

const CATEGORIES: Category[] = ['Desayunos', 'Almuerzos', 'Cenas', 'Snacks', 'Proteínas', 'Postres'];

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('WELCOME');
  const [loading, setLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Todas'>('Todas');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [maxTime, setMaxTime] = useState<number>(60);

  useEffect(() => {
    const savedFavs = localStorage.getItem('airfryer_favs');
    if (savedFavs) setFavorites(JSON.parse(savedFavs));
    const savedTheme = localStorage.getItem('airfryer_theme');
    if (savedTheme === 'dark') setIsDark(true);
  }, []);

  useEffect(() => {
    localStorage.setItem('airfryer_favs', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('airfryer_theme', isDark ? 'dark' : 'light');
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDark]);

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter(r => {
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Todas' || r.category === selectedCategory;
      const matchesTime = r.prepTime <= maxTime;
      return matchesSearch && matchesCategory && matchesTime;
    });
  }, [searchQuery, selectedCategory, maxTime]);

  const favoriteRecipes = useMemo(() => {
    return RECIPES.filter(r => favorites.includes(r.id));
  }, [favorites]);

  const handleEnter = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setView('MAIN');
    }, 1000);
  };

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  const openRecipe = (recipe: Recipe) => {
    setSelectedRecipe(recipe);
    setView('DETAIL');
  };

  if (view === 'WELCOME') {
    return (
      <div className={`h-screen flex flex-col items-center justify-between p-12 text-center bg-[#f8f7f2] dark:bg-neutral-900 transition-colors duration-500 overflow-hidden`}>
        <div className="flex-1 flex flex-col items-center justify-center gap-8">
          <div className="relative group">
            <div className="w-52 h-52 bg-[#556B2F] rounded-[60px] flex items-center justify-center shadow-[0_30px_70px_-15px_rgba(85,107,47,0.6)] animate-in zoom-in spin-in-12 duration-1000">
              <i className="fa-solid fa-wind text-8xl text-white"></i>
            </div>
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-orange-500 rounded-3xl flex items-center justify-center text-white font-black text-2xl shadow-xl border-4 border-white dark:border-neutral-900 animate-bounce">
              100
            </div>
          </div>
          
          <div className="space-y-3 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
            <h1 className="text-5xl font-black text-neutral-800 dark:text-white leading-[0.9] tracking-tighter">
              AIRFRYER<br/>
              <span className="text-[#556B2F] dark:text-[#a3c26b]">MASTER</span>
            </h1>
            <p className="text-neutral-500 dark:text-neutral-400 font-bold uppercase tracking-[0.3em] text-[10px]">
              La guía definitiva de 100 recetas
            </p>
          </div>
        </div>

        <div className="w-full max-w-xs h-24 flex flex-col items-center justify-center gap-4">
          {loading ? (
            <div className="flex flex-col items-center gap-2 animate-in fade-in zoom-in duration-300">
              <div className="w-8 h-8 border-4 border-[#556B2F] border-t-transparent rounded-full animate-spin"></div>
              <p className="text-[9px] font-black text-[#556B2F] uppercase tracking-[0.4em]">Preparando tu cocina</p>
            </div>
          ) : (
            <button 
              onClick={handleEnter}
              className="w-full py-6 bg-[#556B2F] text-white rounded-[28px] font-black text-xl shadow-[0_20px_40px_-10px_rgba(85,107,47,0.5)] hover:bg-[#455826] active:scale-95 transition-all uppercase tracking-widest"
            >
              Comenzar
            </button>
          )}
          <p className="text-[10px] text-neutral-400 font-medium">v1.0.0 • Publicación Final</p>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      title={view === 'DETAIL' ? selectedRecipe?.title : (view === 'FAVORITES' ? 'Mis Guardados' : 'Explorar')}
      onBack={view !== 'MAIN' ? () => setView('MAIN') : undefined}
      onToggleTheme={() => setIsDark(!isDark)}
      isDark={isDark}
      currentView={view}
      onNavigate={(v) => setView(v)}
      showTabs={view !== 'WELCOME'}
    >
      <div key={view} className="view-transition px-6 py-6">
        {view === 'MAIN' && (
          <>
            <div className="mb-10">
              <h2 className="text-4xl font-black text-neutral-800 dark:text-white tracking-tight leading-none mb-2">¡Hola, Chef!</h2>
              <p className="text-neutral-500 font-bold text-xs uppercase tracking-widest">¿Qué vamos a freír hoy?</p>
            </div>

            <div className="relative mb-8 group">
              <i className="fa-solid fa-magnifying-glass absolute left-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-[#556B2F] transition-colors"></i>
              <input 
                type="text" 
                placeholder="Busca por nombre..."
                className="w-full pl-14 pr-6 py-5 bg-white dark:bg-neutral-800 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.03)] border-none focus:ring-4 focus:ring-[#556B2F]/10 dark:text-white transition-all font-bold placeholder:text-neutral-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <div className="mb-10 bg-white dark:bg-neutral-800/40 p-6 rounded-[32px] shadow-sm border border-neutral-100 dark:border-neutral-800">
              <div className="flex justify-between items-center mb-5">
                 <h3 className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em]">Filtro de Tiempo</h3>
                 <span className="text-white bg-[#556B2F] px-3 py-1 rounded-full text-[10px] font-black">{maxTime} min</span>
              </div>
              <input 
                type="range" 
                min="5" 
                max="60" 
                step="5"
                value={maxTime}
                onChange={(e) => setMaxTime(parseInt(e.target.value))}
                className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-[#556B2F]"
              />
            </div>

            <div className="flex gap-3 overflow-x-auto pb-8 -mx-6 px-6 no-scrollbar">
              <button 
                onClick={() => setSelectedCategory('Todas')}
                className={`flex-shrink-0 px-8 py-4 rounded-3xl font-black text-xs uppercase tracking-widest transition-all ${selectedCategory === 'Todas' ? 'bg-[#556B2F] text-white shadow-xl shadow-[#556B2F]/30' : 'bg-white dark:bg-neutral-800 text-neutral-400 border border-neutral-100 dark:border-neutral-800'}`}
              >
                Todas
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`flex-shrink-0 px-8 py-4 rounded-3xl font-black text-xs uppercase tracking-widest transition-all ${selectedCategory === cat ? 'bg-[#556B2F] text-white shadow-xl shadow-[#556B2F]/30' : 'bg-white dark:bg-neutral-800 text-neutral-400 border border-neutral-100 dark:border-neutral-800'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-5">
              {filteredRecipes.length > 0 ? (
                filteredRecipes.map(recipe => (
                  <RecipeCard 
                    key={recipe.id}
                    recipe={recipe}
                    onClick={() => openRecipe(recipe)}
                    isFavorite={favorites.includes(recipe.id)}
                    onToggleFavorite={(e) => toggleFavorite(recipe.id, e)}
                  />
                ))
              ) : (
                <div className="col-span-2 py-24 text-center bg-white/50 dark:bg-neutral-800/20 rounded-[40px] border-2 border-dashed border-neutral-200 dark:border-neutral-800">
                  <i className="fa-solid fa-face-frown text-4xl text-neutral-300 mb-4 block"></i>
                  <p className="text-neutral-500 font-black uppercase text-[10px] tracking-widest">Sin resultados</p>
                </div>
              )}
            </div>
          </>
        )}

        {view === 'FAVORITES' && (
          <>
            <div className="mb-10">
              <h2 className="text-4xl font-black text-neutral-800 dark:text-white tracking-tight leading-none mb-2">Favoritos</h2>
              <p className="text-neutral-500 font-bold text-xs uppercase tracking-widest">Tus éxitos en la cocina</p>
            </div>

            <div className="grid grid-cols-2 gap-5">
              {favoriteRecipes.length > 0 ? (
                favoriteRecipes.map(recipe => (
                  <RecipeCard 
                    key={recipe.id}
                    recipe={recipe}
                    onClick={() => openRecipe(recipe)}
                    isFavorite={true}
                    onToggleFavorite={(e) => toggleFavorite(recipe.id, e)}
                  />
                ))
              ) : (
                <div className="col-span-2 py-32 text-center animate-in zoom-in duration-500">
                  <div className="w-24 h-24 bg-red-50 dark:bg-red-900/10 rounded-full flex items-center justify-center mx-auto mb-8">
                    <i className="fa-solid fa-heart text-4xl text-red-200"></i>
                  </div>
                  <p className="text-neutral-500 mb-8 font-bold text-sm uppercase tracking-widest">No hay guardados aún</p>
                  <button 
                    onClick={() => setView('MAIN')}
                    className="px-10 py-4 bg-[#556B2F] text-white rounded-full font-black text-xs uppercase tracking-[0.2em] active:scale-95 transition-all shadow-xl shadow-[#556B2F]/30"
                  >
                    Buscar Recetas
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {view === 'DETAIL' && selectedRecipe && (
          <div className="-mx-6 -my-6">
            <RecipeDetail 
              recipe={selectedRecipe}
              isFavorite={favorites.includes(selectedRecipe.id)}
              onToggleFavorite={() => toggleFavorite(selectedRecipe.id)}
              onBack={() => setView('MAIN')}
            />
          </div>
        )}
      </div>
    </Layout>
  );
};

export default App;
