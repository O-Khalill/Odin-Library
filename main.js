let plusBtn = document.querySelector(".plus");
const modal = document.querySelector(".modal");
plusBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

function getBookData() {
  const form = document.querySelector("#bookForm");
  const mainSection = document.querySelector(".main-section");
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const file = formData.get("cover");
    const card = document.createElement("div");
    card.classList.add("card");
    card.style.height = "fit-content";

    const title = document.createElement("h3");
    title.textContent = data.title;
    const author = document.createElement("p");
    author.textContent = "by " + data.author;
    const status = document.createElement("p");
    status.textContent = "status: " + data.status;

    if (file && file.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = URL.createObjectURL(file);
      img.alt = `${data.title} cover`;
      img.style.width = "10rem";
      img.style.height = "20rem";
      img.style.maxHeight = "30rem";
      img.style.borderRadius = "0.5rem";
      card.appendChild(img);
    }

    card.append(title, author, status);
    mainSection.insertBefore(card, plusBtn);

    modal.style.display = "none";
    form.reset();
  });
}
getBookData();
