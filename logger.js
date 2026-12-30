// ============================================================
// logger.js - מודול שני, עם פונקציות של זמן
//
// Date הוא חלק משפת JavaScript, ולכן לא צריך לייבא אותו.
// new Date() יוצר אובייקט עם התאריך והשעה של הרגע הזה.
// ============================================================

// מחזירה את השעה הנוכחית ואת אזור הזמן, כמחרוזת.
// למרות השם currentDate, לא מוחזר כאן תאריך.
// כדי לקבל תאריך משתמשים ב-toDateString()
function currentDate() {
  return new Date().toTimeString();
}

// מחזירה את השנה הנוכחית, כמספר.
function currentYear() {
  return new Date().getFullYear();
}

module.exports = { currentDate, currentYear };
