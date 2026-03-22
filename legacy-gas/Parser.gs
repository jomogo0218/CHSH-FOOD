/**
 * Parser.gs
 * Logic to parse pasted menu text into structured JSON.
 */

/**
 * Parses raw text from the CHSH menu PDF.
 * Expected format is a mix of dates, dishes, and nutrition numbers.
 * @param {string} rawText
 * @param {string} mealType - 'Lunch' or 'Dinner'
 * @return {Array} Array of menu objects
 */
function parseMenuText(rawText, mealType) {
  // This is a draft parser. We will refine it based on actual paste samples.
  // We'll look for date patterns (e.g., 115/3/23) and nutrition keywords.
  
  const lines = rawText.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  const results = [];
  
  // Basic strategy: Identify dates and then collect following dishes until nutrition starts
  // Note: PDF copy-paste often results in vertical columns being mixed or sequential.
  // Let's assume a simplified linear format for now.
  
  let currentDay = null;
  let currentDishes = [];
  
  lines.forEach(line => {
    // Check for date pattern (YYY/M/D)
    const dateMatch = line.match(/(\d{3}\/\d{1,2}\/\d{1,2})/);
    if (dateMatch) {
      if (currentDay && currentDishes.length > 0) {
        results.push({
          date: currentDay,
          type: mealType,
          dishes: currentDishes
        });
      }
      currentDay = dateMatch[1];
      currentDishes = [];
    } else if (line.includes('熱量') || line.includes('蛋白質') || line.includes('脂肪')) {
      // End of dishes for the current date
      // We could also parse nutrition values here
    } else if (currentDay) {
      // Likely a dish name or component
      currentDishes.push(line);
    }
  });
  
  // Push last day
  if (currentDay && currentDishes.length > 0) {
    results.push({
      date: currentDay,
      type: mealType,
      dishes: currentDishes
    });
  }
  
  return results;
}

/**
 * Server-side function to handle pasted text from UI
 */
function processBulkPaste(text, mealType) {
  try {
    const data = parseMenuText(text, mealType);
    if (data.length === 0) throw new Error("未能辨識出任何菜單資料，請檢查格式。");
    
    // Save to Daily_Menu sheet
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('Daily_Menu');
    if (!sheet) {
      sheet = ss.insertSheet('Daily_Menu');
      sheet.appendRow(['日期', '類型', '主食/主菜/配菜', '完整內容']);
    }
    
    data.forEach(item => {
      sheet.appendRow([item.date, item.type, item.dishes[0], JSON.stringify(item.dishes)]);
    });
    
    return { success: true, count: data.length };
  } catch (e) {
    return { success: false, error: e.toString() };
  }
}
