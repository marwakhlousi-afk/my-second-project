const darkModeToggle = document.querySelector("#dark-mode");

// Listen for changes
darkModeToggle.addEventListener("change", () => {
  // Toggle dark mode class on body
  document.body.classList.toggle("dark-mode");
});
