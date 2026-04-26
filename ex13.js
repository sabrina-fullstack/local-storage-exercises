function mysaveanimal() {
  localStorage.setItem("animal", "cat");
}

function myloadanimal() {
  alert(localStorage.getItem("animal"));
}
