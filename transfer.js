// console.log("HU");

document
  .getElementById("transfer-money-btn1")
  .addEventListener("click", function () {
    document
      .getElementById("transfer-money-section")
      .classList.toggle("hidden");
  });

document
  .getElementById("transfer-money-btn")
  .addEventListener("click", function () {
    const transferAccount = parseInt(
      document.getElementById("transfer-account-number").value,
    );
    const transferAmount = parseInt(
      document.getElementById("transfer-amount").value,
    );
    const pinNumber = parseInt(document.getElementById("transfer-pin").value);

    if (validPin !== pinNumber) {
      alert("Please enter a valid Pin");
      return;
    }

    if (transferAccount.toString().length < 11) {
      alert("Please enter a valid Account Number");
      return;
    }

    // console.log(transferAccount, transferAmount, pinNumber);
    const currentBalance = parseInt(
      document.getElementById("current-balance").innerText,
    );

    const newBalance = currentBalance - transferAmount;

    document.getElementById("current-balance").innerText = newBalance;
  });
