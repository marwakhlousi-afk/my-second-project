const form = document.querySelector(".card-form");

// Select input elements
const questionInput = document.querySelector("#question");
const answerInput = document.querySelector("#answer");
const tagInput = document.querySelector("#tag");

// Form submission
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // Read input values
  const question = questionInput.value;
  const answer = answerInput.value;
  const tag = tagInput.value;

  // Create card elements
  const card = document.createElement("section");
  const questionElement = document.createElement("h2");
  const answerElement = document.createElement("p");
  const tagElement = document.createElement("p");

  const button = document.createElement("button");
  const icon = document.createElement("img");

  // Add text to elements
  questionElement.textContent = question;
  answerElement.textContent = answer;
  tagElement.textContent = tag;

  // Select character counters
  const questionCounter = document.querySelector("#question-counter");
  const answerCounter = document.querySelector("#answer-counter");

  // Character counter function
  function updateCounter(input, counter) {
    const maxLength = 150;
    const remainingCharacters = maxLength - input.value.length;

    counter.textContent = `${remainingCharacters} characters remaining`;
  }

  // Listen to question input
  questionInput.addEventListener("input", () => {
    updateCounter(questionInput, questionCounter);
  });

  // Listen to answer input
  answerInput.addEventListener("input", () => {
    updateCounter(answerInput, answerCounter);
  });

  // Initial counter values
  updateCounter(questionInput, questionCounter);
  updateCounter(answerInput, answerCounter);

  // Set button properties
  button.textContent = "Show Answer";
  button.classList.add("question-card__button");
  button.type = "button";

  // Set answer properties
  answerElement.classList.add("question-card__answer", "hidden");

  // Set bookmark icon properties
  icon.src = "./assets/bookmark.png";
  icon.alt = "Bookmark";
  icon.classList.add("question-card__icon");

  // Add unique IDs
  button.id = "new-card-button";
  icon.id = "new-card-icon";

  // Add elements to card
  card.append(questionElement, answerElement, tagElement, button, icon);

  // Add card below the form
  form.after(card);

  // Select new button and icon
  const newButton = card.querySelector("#new-card-button");
  const newIcon = card.querySelector("#new-card-icon");

  // Bookmark functionality
  newIcon.addEventListener("click", () => {
    newIcon.classList.toggle("question-card__icon--active");

    if (newIcon.classList.contains("question-card__icon--active")) {
      newIcon.src = "./assets/bookmark_filled.png";
    } else {
      newIcon.src = "./assets/bookmark.png";
    }
  });

  // Show / Hide Answer functionality
  newButton.addEventListener("click", () => {
    answerElement.classList.toggle("hidden");

    if (answerElement.classList.contains("hidden")) {
      newButton.textContent = "Show Answer";
    } else {
      newButton.textContent = "Hide Answer";
    }
  });

  // Add elements to card
  card.append(questionElement, answerElement, tagElement, button, icon);

  // Add card below the form
  form.after(card);

  // Clear the form
  form.reset();

  // Reset character counters
  updateCounter(questionInput, questionCounter);
  updateCounter(answerInput, answerCounter);
});
