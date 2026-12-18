const recommendationForm = document.getElementById("recommendationForm");
const recommendationList = document.getElementById("recommendationList");
const formMessage = document.getElementById("formMessage");

// This function is called only after a new recommendation is submitted.
function showPopup() {
  window.alert("Thank you! Your recommendation has been added successfully.");
}

recommendationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("recommenderName").value.trim();
  const recommendation = document.getElementById("recommendationText").value.trim();

  if (!name || !recommendation) {
    formMessage.textContent = "Please complete both fields.";
    return;
  }

  const card = document.createElement("blockquote");
  card.className = "recommendation-card";
  card.textContent = "“" + recommendation + "”";

  const citation = document.createElement("cite");
  citation.textContent = "— " + name;
  card.appendChild(citation);

  recommendationList.appendChild(card);
  recommendationForm.reset();
  formMessage.textContent = "Your recommendation has been added.";
  showPopup();
});
