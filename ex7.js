const car = {
  brand: "Toyota",
  year: "2020",
  color: "white",
};
function mysavecar() {
  localStorage.setItem("car", JSON.stringify(car));
}
function myloadcar() {
  alert(JSON.parse(localStorage.getItem("car")).brand);
}
