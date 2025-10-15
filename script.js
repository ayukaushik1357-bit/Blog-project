// 🌙 Dark Mode Toggle
document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// 🔍 Search Blogs
const searchBar = document.getElementById("searchBar");
searchBar.addEventListener("keyup", function () {
  let query = searchBar.value.toLowerCase();
  document.querySelectorAll(".card_container").forEach(card => {
    let title = card.querySelector(".card_title").innerText.toLowerCase();
    card.style.display = title.includes(query) ? "block" : "none";
  });
});

// ❤️ Like Button
document.querySelectorAll(".likeBtn").forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("liked");
    button.innerText = button.classList.contains("liked") ? "💖 Liked" : "❤️ Like";
  });
});

