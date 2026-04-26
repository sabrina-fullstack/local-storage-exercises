function mysavefood() {
  localStorage.setItem("food", "pizza");
}
function myloadfood() {
  alert(localStorage.getItem("food"));
}
