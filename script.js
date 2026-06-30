function getInputValueNumber(id) {
  return parseInt(document.getElementById(id).value);
}

function getInputValueText(id) {
  return parseInt(document.getElementById(id).innerText);
}

function hideAllSections() {
  document.getElementById("add-money-section").classList.add("hidden");
  document.getElementById("transfer-money-section").classList.add("hidden");
  document.getElementById("transaction-section").classList.add("hidden");
}

document.getElementById("loginButton").addEventListener("click", function (e) {
  e.preventDefault();
  //   console.log("Done");
  const mobileNumber = 123;
  const pinNumber = 8345;

  const mobileNumberGet = document.getElementById("mobile-number").value;
  const mobileNumberConverted = parseInt(mobileNumberGet);

  //   console.log(typeof mobileNumberConverted);

  const pinNumberGet = document.getElementById("pin-number").value;
  const pinNumberConverted = parseInt(pinNumberGet);

  //   console.log(pinNumberConverted);

  if (
    mobileNumber === mobileNumberConverted &&
    pinNumber === pinNumberConverted
  ) {
    window.location.href = "./home.html";
  } else {
    alert("Please Enter Right Password");
  }
});
