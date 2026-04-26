function mycitysave() {
  localStorage.setItem("city", "Haifa");
}

function mycityload() {
  console.log(localStorage.getItem("city"));
}
