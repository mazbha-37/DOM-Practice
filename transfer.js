// console.log("HU");

document
  .getElementById("transfer-money-btn1")
  .addEventListener("click", function () {
    const section = document.getElementById("transfer-money-section");
    const wasHidden = section.classList.contains("hidden");

    hideAllSections();

    if (wasHidden) {
      section.classList.remove("hidden");
    }
  });

document
  .getElementById("transfer-money-btn")
  .addEventListener("click", function () {
    const transferAccount = getInputValueNumber("transfer-account-number");
    const transferAmount = getInputValueNumber("transfer-amount");
    const pinNumber = getInputValueNumber("transfer-pin");

    if (validPin !== pinNumber) {
      alert("Please enter a valid Pin");
      return;
    }

    if (transferAccount.toString().length < 11) {
      alert("Please enter a valid Account Number");
      return;
    }

    // console.log(transferAccount, transferAmount, pinNumber);
    const currentBalance = getInputValueText("current-balance");

    const newBalance = currentBalance - transferAmount;
    addTransaction("Transfer Money", transferAmount);

    document.getElementById("current-balance").innerText = newBalance;
  });
