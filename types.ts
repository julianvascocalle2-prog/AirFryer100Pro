
export type Category = 'Desayunos' | 'Almuerzos' | 'Cenas' | 'Snacks' | 'Proteínas' | 'Postres';

export interface Recipe {
  id: string;
  title: string;
  category: Category;
  prepTime: number; // in minutes
  temp: number; // in Celsius
  servings: number;
  calories: number;
  difficulty: 'Fácil' | 'Media' | 'Avanzada';
  ingredients: string[];
  steps: string[];
  proTip: string;
  image: string;
}

export type ViewState = 'WELCOME' | 'MAIN' | 'DETAIL' | 'FAVORITES';
