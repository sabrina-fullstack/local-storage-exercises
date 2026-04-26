const school = {
  name: "Ort",
  students: 500,
  city: "Tel Aviv",
};
function mysaveschool() {
  localStorage.setItem("school", JSON.stringify(school));
}

function myloadschool() {
  console.log(JSON.parse(localStorage.getItem("school")).city);
}
