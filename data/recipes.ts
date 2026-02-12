
import { Recipe, Category } from '../types';

const generateRecipes = (): Recipe[] => {
  const categories: { name: Category; count: number }[] = [
    { name: 'Desayunos', count: 15 },
    { name: 'Almuerzos', count: 20 },
    { name: 'Cenas', count: 20 },
    { name: 'Snacks', count: 20 },
    { name: 'Proteínas', count: 15 },
    { name: 'Postres', count: 10 },
  ];

  let idCounter = 1;
  const recipes: Recipe[] = [];

  const commonIngredients = ["Sal", "Pimienta", "Aceite de Oliva", "Ajo en Polvo", "Paprika", "Orégano"];
  
  categories.forEach(cat => {
    for (let i = 1; i <= cat.count; i++) {
      const id = idCounter++;
      const time = 5 + Math.floor(Math.random() * 40);
      const temp = 160 + Math.floor(Math.random() * 40);
      const cals = 150 + Math.floor(Math.random() * 500);
      const diffs: ('Fácil' | 'Media' | 'Avanzada')[] = ['Fácil', 'Media', 'Avanzada'];
      
      recipes.push({
        id: `recipe-${id}`,
        title: `${cat.name} Especial #${i}`,
        category: cat.name,
        prepTime: time,
        temp: temp,
        servings: 1 + Math.floor(Math.random() * 4),
        calories: cals,
        difficulty: diffs[Math.floor(Math.random() * diffs.length)],
        ingredients: [
          `200g de ingrediente base ${i}`,
          `1 cucharada de ${commonIngredients[Math.floor(Math.random() * commonIngredients.length)]}`,
          `Pizca de ${commonIngredients[Math.floor(Math.random() * commonIngredients.length)]}`,
          "Toque de limón o vinagre"
        ],
        steps: [
          "Precalienta la freidora de aire a la temperatura indicada.",
          "Mezcla los ingredientes en un bol grande hasta que estén bien integrados.",
          "Coloca en la cesta de la airfryer evitando que se amontonen demasiado.",
          `Cocina por ${time} minutos, agitando a la mitad del tiempo.`,
          "Sirve inmediatamente y disfruta de tu plato saludable."
        ],
        proTip: "Para un resultado más crujiente, rocía un poco de aceite en spray justo antes de empezar.",
        image: "" // No image as requested
      });
    }
  });

  const realTitles: Record<string, string[]> = {
    'Desayunos': ["Huevos con Aguacate", "Tostadas Francesas", "Pancakes de Avena", "Muffins de Huevo", "Chilaquiles Light", "Salchichas de Pavo", "Avena Horneada", "Bagel con Queso", "Frittata Vegetal", "Yuca Frita Desayuno", "Granola Casera", "Mini Quiches", "Papas Hash Brown", "Omelette de Queso", "Pan con Ajo y Huevo"],
    'Postres': ["Manzanas con Canela", "Brownie Saludable", "Galletas de Avena", "Plátano Asado", "Mini Cheescake", "Donas de Yogur", "Peras al Vino", "Muffins de Arándano", "Rollitos de Canela", "Brochetas de Fruta"],
    'Snacks': ["Chips de Kale", "Garbanzos Crujientes", "Bastones de Camote", "Edamame con Sal", "Palomitas de Maíz", "Almendras Tostadas", "Chips de Plátano", "Zanahorias Baby Asadas", "Nachos de Pita", "Pepitas de Calabaza", "Trozos de Manzana", "Brócoli con Parmesano", "Rollitos de Jamón", "Dados de Queso Frito", "Coliflor Buffalo", "Judías Verdes Fritas", "Tofu Ahumado", "Nueces con Miel", "Setas Crujientes", "Maíz Tostado"],
    'Proteínas': ["Pollo al Limón", "Salmón con Hierbas", "Albóndigas de Pavo", "Filete de Ternera", "Costillas BBQ", "Brochetas de Gambas", "Tofu Marinado", "Pechuga Crispy", "Lomo de Cerdo", "Alas de Pollo", "Filete de Pescado Blanco", "Nuggets de Pollo Caseros", "Hamburguesa de Lentejas", "Chuletillas de Cordero", "Pulpo a la Gallega"],
    'Almuerzos': ["Lasaña de Calabacín", "Pollo con Patatas", "Pescado con Espárragos", "Pimientos Rellenos", "Arroz con Pollo", "Ensalada de Quinoa Asada", "Bowl de Salmón", "Pasta con Verduras", "Fajitas de Pollo", "Tacos de Pescado", "Quesadillas de Maíz", "Burrito de Pavo", "Falafel Casero", "Ratatouille Express", "Garbanzos con Chorizo", "Pollo Teriyaki", "Curry de Verduras", "Salteado de Gambas", "Canelones de Berenjena", "Poke de Pollo"],
    'Cenas': ["Pizza con Masa de Coliflor", "Tostas de Champiñones", "Crema de Verduras Asadas", "Brochetas de Pavo", "Espinacas con Garbanzos", "Sopa de Pollo Ligera", "Tortilla de Patatas", "Berenjenas Rellenas", "Ensalada César", "Tacos de Tofu", "Salmón en Papillote", "Zoodles con Pesto", "Mini Pizzas de Pita", "Espárragos con Jamón", "Revuelto de Setas", "Alcachofas con Piñones", "Gambas al Ajillo", "Pechuga Rellena", "Hamburguesa de Garbanzo", "Wrap de Hummus y Pollo"]
  };

  recipes.forEach(r => {
    if (realTitles[r.category]) {
      const categoryTitles = realTitles[r.category];
      const indexInCat = recipes.filter(item => item.category === r.category).indexOf(r);
      if (categoryTitles[indexInCat]) {
        r.title = categoryTitles[indexInCat];
      }
    }
  });

  return recipes;
};

export const RECIPES = generateRecipes();
