function mysavedetails() {
  localStorage.setItem("firstname", "Noa");
  localStorage.setItem("lastname", "Levi");
}

function myloaddetails() {
  console.log(
    localStorage.getItem("firstname") + " " + localStorage.getItem("lastname"),
  );
}
