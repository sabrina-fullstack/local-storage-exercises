const phone = {
  company : " Samsung",
  model :"S24",
  price : 3200
}

function mysavephone (){
  localStorage.setItem("phone", JSON.stringify(phone));
}

function myloadphone (){
  console.log(JSON.parse(localStorage.getItem("phone")).model);
}