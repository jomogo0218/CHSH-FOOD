/**
 * lib/parser.ts
 * Logic to parse pasted menu text into structured JSON for Firestore.
 */

export interface MenuItem {
  date: string;
  type: "Lunch" | "Dinner";
  dishes: string[];
  nutrition?: {
    calories?: number;
    protein?: number;
    fat?: number;
    carbs?: number;
  };
}

export function parseMenuText(rawText: string, mealType: "Lunch" | "Dinner"): MenuItem[] {
  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const results: MenuItem[] = [];
  
  let currentDay: string | null = null;
  let currentDishes: string[] = [];
  let currentNutrition: MenuItem["nutrition"] = undefined;
  
  lines.forEach(line => {
    // Check for date pattern (YYY/M/D) - compatible with Taiwan year format (e.g. 115/3/23)
    const dateMatch = line.match(/(\d{3}\/\d{1,2}\/\d{1,2})/);
    
    if (dateMatch) {
      if (currentDay && currentDishes.length > 0) {
        results.push({
          date: currentDay,
          type: mealType,
          dishes: [...currentDishes],
          nutrition: currentNutrition
        });
      }
      currentDay = dateMatch[1];
      currentDishes = [];
      currentNutrition = undefined;
    } else if (line.includes('熱量')) {
      const calMatch = line.match(/(\d+)/);
      if (calMatch) {
        currentNutrition = { ...currentNutrition, calories: parseInt(calMatch[1]) };
      }
    } else if (line.includes('蛋白質')) {
      const proMatch = line.match(/(\d+\.?\d*)/);
      if (proMatch) {
        currentNutrition = { ...currentNutrition, protein: parseFloat(proMatch[1]) } as MenuItem["nutrition"];
      }
    } else if (currentDay && !line.includes('星期') && !line.includes('分析')) {
      // Collect dish name
      currentDishes.push(line);
    }
  });
  
  // Push last entry
  if (currentDay && currentDishes.length > 0) {
    results.push({
      date: currentDay,
      type: mealType,
      dishes: currentDishes,
      nutrition: currentNutrition
    });
  }
  
  return results;
}
