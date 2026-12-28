function getGreeting(hour) {
  if (hour >= 5 && hour < 12) return "Доброго ранку!";
  if (hour >= 12 && hour < 18) return "Доброго дня!";
  if (hour >= 18 && hour < 23) return "Доброго вечора!";
  return "Доброї ночі!";
}

if (typeof document !== "undefined") {
  document.getElementById("greeting").textContent = getGreeting(
    new Date().getHours(),
  );
}

if (typeof module !== "undefined") {
  module.exports = { getGreeting };
}
