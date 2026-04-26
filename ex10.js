const user = {
  username: "avi123",
  password: "1234",
  isAdmin: true,
};

function mysaveuser() {
  localStorage.setItem("user", JSON.stringify(user));
}

function myloaduser() {
  console.log(JSON.parse(localStorage.getItem("user")).username);
}
