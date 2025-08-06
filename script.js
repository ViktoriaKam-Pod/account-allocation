const buttonCalculate = document.querySelector("#calculate");
buttonCalculate.addEventListener("click", calculateAmount);

function calculateAmount (e) {
  e.preventDefault();
  const bill = document.querySelector("#bill").value;
  const people = document.querySelector("#people").value;
  const tip = document.querySelector("#tip").value;
  if (bill==="" || people==="" || people<1) {
    Swal.fire({
      icon: "error",
      title: "Помилка...",
      text: "Заповніть коректно дані",
    });
  }
  //сума, яку сплатить 1 людина
  let amountPerPerson = bill/people;
  //сума чайових, яку сплатить 1 людина
  let tipPerPerson = (bill*tip)/people;
  //загальна сума
  let totalSum = amountPerPerson + tipPerPerson;
  //додаємо toFixed(), щоб було 00 після цілого
  amountPerPerson = amountPerPerson.toFixed(2);
  tipPerPerson = tipPerPerson.toFixed(2);
  totalSum = totalSum.toFixed(2);

  document.querySelector("#dividedBill").textContent = amountPerPerson;
  document.querySelector("#dividedTip").textContent = tipPerPerson;
  document.querySelector("#dillAndTipp").textContent = totalSum;
}

const buttonTip = document.querySelector("#addTipp");
buttonTip.addEventListener("click", showTip);
function showTip (e) {
  e.preventDefault();
  tip.style.display = "block";
}