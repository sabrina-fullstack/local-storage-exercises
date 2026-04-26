const student = { name: "Dana", age: 21, city: "Jerusalem" };

function mysavestudent() {
  localStorage.setItem("student", JSON.stringify(student));
}

function myloadstudent() {
  console.log(JSON.parse(localStorage.getItem("student")).name);
}
