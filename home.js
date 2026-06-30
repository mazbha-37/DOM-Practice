document
  .getElementById("add-money-card")
  .addEventListener("click", function (e) {
    e.preventDefault();
    const section = document.getElementById("add-money-section");
    const wasHidden = section.classList.contains("hidden");

    hideAllSections();

    if (wasHidden) {
      section.classList.toggle("hidden");
    }
  });

const validPin = 1234;
document.getElementById("add-money").addEventListener("click", function (e) {
  e.preventDefault();
  const bankName = document.getElementById("bank-name").value;
  const pinNumber = parseInt(document.getElementById("pin-number").value);
  const amountNumber = parseInt(document.getElementById("amount-number").value);
  const accountNumber = parseInt(
    document.getElementById("account-number").value,
  );

  //   console.log(bankName, pinNumber, amountNumber, accountNumber);

  const currentBalance = parseInt(
    document.getElementById("current-balance").innerText,
  );
  //   console.log(currentBalance);

  if (accountNumber.toString().length < 11) {
    alert("Please give a valid account number");
    return;
  }

  if (validPin !== pinNumber) {
    alert("Please input the valid pin");
    return;
  }

  const newBalance = currentBalance + amountNumber;

  addTransaction("Added Money", amountNumber);
  //   console.log(newBalance);

  document.getElementById("current-balance").innerText = newBalance;
});
