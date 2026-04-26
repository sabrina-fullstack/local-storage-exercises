const movie = {
  name: "Titanic",
  year: 1997,
  rating: 9,
};
function mysavemovie() {
  localStorage.setItem("movie", JSON.stringify(movie));
}

function myloadmovie() {
  console.log(JSON.parse(localStorage.getItem("movie")).year);
}
