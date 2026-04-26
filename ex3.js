function myagesave() {
  localStorage.setItem("age", 25);
}
function myageload() {
  alert(localStorage.getItem("age"));
}
