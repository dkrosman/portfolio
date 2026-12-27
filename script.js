const buttons = document.querySelectorAll(".lang-switch button");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const lang = button.dataset.lang;
    document.documentElement.lang = lang;

    buttons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
  });
});