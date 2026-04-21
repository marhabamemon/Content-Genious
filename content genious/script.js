// DARK MODE
function toggleDarkMode() {
  const body = document.body;
  body.classList.toggle("dark-mode");
  body.classList.toggle("light-mode");

  localStorage.setItem("theme",
    body.classList.contains("dark-mode") ? "dark" : "light"
  );
}

// Load theme
window.onload = function () {
  const savedTheme = localStorage.getItem("theme");
  document.body.classList.add(savedTheme === "dark" ? "dark-mode" : "light-mode");
};

// Render List
function renderList(elementId, items) {
  const ul = document.getElementById(elementId);
  ul.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.className = "list-group-item";
    li.textContent = item;
    ul.appendChild(li);
  });
}

// Export CSV
function exportToCSV(elementId, filename) {
  const items = document.querySelectorAll(`#${elementId} li`);
  if (items.length === 0) return alert("Generate content first!");

  let csvContent = "data:text/csv;charset=utf-8,";
  items.forEach(item => {
    csvContent += item.textContent + "\n";
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
}

// DATA FUNCTIONS
function showHikingIdeas() {
  renderList("hikingOutput", [
    "Top 10 Beginner-Friendly Hiking Trails",
    "Complete Hiking Gear Checklist",
    "How to Train for a Long-Distance Hike",
    "Healthy Hiking Snacks Guide",
    "How to Stay Safe Hiking Alone",
    "Best Budget Hiking Gear",
    "Day Hiking vs Backpacking",
    "Prevent Blisters on Long Treks",
    "Trail Navigation Tips",
    "Best National Parks for Hiking"
  ]);
}

function showPetTitles() {
  renderList("petOutput", [
    "Best Pet Supplies for New Pet Owners",
    "Affordable Pet Supplies Guide",
    "Top-Rated Pet Supplies Online",
    "Eco-Friendly Pet Supplies",
    "Must-Have Pet Supplies in 2026",
    "Bulk Pet Supplies for Savings",
    "Organic Pet Supplies for Healthy Pets",
    "Premium vs Budget Pet Supplies",
    "Seasonal Pet Supplies Checklist",
    "Essential Pet Supplies for Puppies"
  ]);
}

function showTrainerIdeas() {
  renderList("trainerOutput", [
    "Home Workouts for Busy Professionals",
    "Strength Training for Beginners",
    "Fat Loss Myths Explained",
    "How to Stay Motivated in Fitness",
    "HIIT for Maximum Fat Burn",
    "Bodyweight Training Guide",
    "Online Coaching Benefits",
    "Muscle Building Without Equipment",
    "Stretching for Injury Prevention",
    "Nutrition Tips for Results"
  ]);
}

function showVeganIdeas() {
  renderList("veganOutput", [
    "Why Vegan Cosmetics Are the Future",
    "Benefits of Vegan Skincare",
    "Vegan vs Cruelty-Free Explained",
    "Best Plant-Based Ingredients",
    "Customer Vegan Beauty Stories",
    "How Vegan Cosmetics Help Environment",
    "Dermatologist Vegan Tips",
    "Transition to Vegan Makeup",
    "Myths About Vegan Beauty",
    "Vegan Cosmetic Trends 2026",
    "Sensitive Skin Solutions",
    "Science of Vegan Cosmetics",
    "Eco-Friendly Packaging Benefits",
    "Clean Beauty Routine Guide",
    "Plant-Based Skincare Secrets"
  ]);
}

function showWinterIntro() {
  document.getElementById("winterIntro").textContent =
    "Winter camping offers breathtaking snowy landscapes and peaceful solitude, but it requires serious preparation. From layering properly to packing insulated gear and planning for extreme weather conditions, this guide will walk you through everything you need to confidently prepare for a safe and unforgettable winter camping adventure.";
}