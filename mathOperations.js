// ============================================================
// mathOperations.js - מודול משלנו עם פונקציות חשבון
//
// למה לחלק את הקוד למודולים?
// - סדר: כל קובץ אחראי על נושא אחד.
// - שימוש חוזר: אפשר לייבא את אותן פונקציות מכמה קבצים.
// - פרטיות: מה שלא מייצאים לא זמין לקבצים אחרים.
// ============================================================

// return מחזיר את התוצאה למי שקרא לפונקציה.
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  // ב-JavaScript חלוקה באפס לא גורמת לשגיאה: 10 / 0 נותן Infinity.
  // לכן אנחנו בודקים בעצמנו, וזורקים שגיאה עם throw.
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

// הפונקציה הזו מדפיסה הודעה ולא מחזירה ערך.
function frun() {
  console.log("Running math operations...");
}

// --- ייצוא ---
// module.exports הוא האובייקט ש-require מחזיר לקובץ המייבא.
// רק מה שנמצא כאן זמין לקבצים אחרים.
// { add } הוא קיצור של { add: add }
module.exports = { add, subtract, multiply, divide, frun };
