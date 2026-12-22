const focusButton = document.querySelector(".details-button");
const focusPanel = document.querySelector("#study-focus");

if (focusButton && focusPanel) {
  focusButton.addEventListener("click", () => {
    const isExpanded = focusButton.getAttribute("aria-expanded") === "true";
    focusButton.setAttribute("aria-expanded", String(!isExpanded));
    focusPanel.hidden = isExpanded;
    focusButton.querySelector(".button-label").textContent = isExpanded
      ? "Explore study focus"
      : "Hide study focus";
  });
}
