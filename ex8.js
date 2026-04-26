const book = {
  title: "JavaScript Basics",
  pages: 150,
  author: "David",
};
function mysavebook() {
  localStorage.setItem("book", JSON.stringify(book));
}

function myloadbook() {
  console.log(JSON.parse(localStorage.getItem("book")).title);
}
