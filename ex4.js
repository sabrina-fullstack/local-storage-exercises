function mysavecolor() {
  localStorage.setItem("favoriteColor", "blue");
}
function myloadcolor() {
  console.log(localStorage.getItem("favoriteColor"));
}
