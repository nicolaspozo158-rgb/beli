const yesButton = document.querySelector(".yes");
const noButton = document.querySelector(".no");
const card = document.querySelector(".card");

yesButton.addEventListener("click", () => {
  card.innerHTML = `
    <h1>Yeyyy te amo bubu la vamos a pasar bien juntos 💙</h1>
    <img src="bubu.gif" alt="Nuestro gif" class="final-photo">
  `;
});

noButton.addEventListener("mouseover", () => {
  const randomX = Math.floor(Math.random() * 200) - 100;
  const randomY = Math.floor(Math.random() * 200) - 100;

  noButton.style.position = "relative";
  noButton.style.left = randomX + "px";
  noButton.style.top = randomY + "px";
});
