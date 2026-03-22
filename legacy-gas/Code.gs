/**
 * CHSH Lunch-Data Pro
 * Main Backend Logic
 */

function doGet() {
  return HtmlService.createTemplateFromFile('index')
    .evaluate()
    .setTitle('CHSH Lunch-Data Pro')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/**
 * Include HTML files in the main template
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Save data to the Google Sheet
 * @param {string} sheetName
 * @param {Array} rowData
 */
function saveDataToSheet(sheetName, rowData) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  sheet.appendRow(rowData);
}

/**
 * Generic function to get data from a sheet
 */
function getSheetData(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  return sheet.getDataRange().getValues();
}

/**
 * Submit feedback from the UI
 * @param {Object} data - { class: string, rating: number, comment: string }
 */
function submitFeedback(data) {
  try {
    const timestamp = new Date();
    saveDataToSheet('Feedback_Votes', [timestamp, data.class, 'Student', 'Daily_Dish', data.rating, data.comment]);
    return { success: true };
  } catch (e) {
    return { success: false, error: e.toString() };
  }
}

/**
 * Report a food safety issue
 * @param {Object} data - { type: string, description: string }
 */
function reportIssue(data) {
  try {
    const timestamp = new Date();
    saveDataToSheet('Issue_Log', [timestamp, 'Unknown_Class', data.type, data.description, '', 'Pending', '']);
    return { success: true };
  } catch (e) {
    return { success: false, error: e.toString() };
  }
}

/**
 * Fetch the latest menu for display
 */
function getLatestMenu() {
  try {
    const data = getSheetData('Daily_Menu');
    if (data.length <= 1) return null; // Only header
    
    // Sort or pick latest (for demo, just pick last row)
    const latestRow = data[data.length - 1];
    return {
      date: latestRow[0],
      type: latestRow[1],
      mainDish: latestRow[2],
      fullDetails: JSON.parse(latestRow[3])
    };
  } catch (e) {
    return null;
  }
}
