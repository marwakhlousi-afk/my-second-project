const bookmark1 = document.querySelector("#bookmark-1");
const bookmark2 = document.querySelector("#bookmark-2");
const bookmark3 = document.querySelector("#bookmark-3");

bookmark1.addEventListener("click", () => {
  bookmark1.classList.toggle("question-card__icon--active");

  if (bookmark1.classList.contains("question-card__icon--active")) {
    bookmark1.src = "./assets/bookmark_filled.png";
  } else {
    bookmark1.src = "./assets/bookmark.png";
  }
});
bookmark2.addEventListener("click", () => {
  bookmark2.classList.toggle("question-card__icon--active");

  if (bookmark2.classList.contains("question-card__icon--active")) {
    bookmark2.src = "./assets/bookmark_filled.png";
  } else {
    bookmark2.src = "./assets/bookmark.png";
  }
});
bookmark3.addEventListener("click", () => {
  bookmark3.classList.toggle("question-card__icon--active");

  if (bookmark3.classList.contains("question-card__icon--active")) {
    bookmark3.src = "./assets/bookmark_filled.png";
  } else {
    bookmark3.src = "./assets/bookmark.png";
  }
});

const answerButton = document.querySelector(".question-card__button");
const answer = document.querySelector(".question-card__answer");

answerButton.addEventListener("click", function () {
  answer.classList.toggle("hidden");

  if (answer.classList.contains("hidden")) {
    answerButton.textContent = "show answer";
  } else {
    answerButton.textContent = "hide answer";
  }
});
