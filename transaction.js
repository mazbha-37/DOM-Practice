document
  .getElementById("transaction-card")
  .addEventListener("click", function () {
    const section = document.getElementById("transaction-section");
    const wasHidden = section.classList.contains("hidden");

    hideAllSections();

    if (wasHidden) {
      section.classList.remove("hidden");
    }
  });

function addTransaction(type, amount) {
  const container = document.getElementById("transaction-container");

  const div = document.createElement("div");

  div.className = "bg-white rounded-2xl p-5 flex justify-between items-center";

  div.innerHTML = `
        <div>
            <h3 class="font-bold">${type}</h3>
            <p class="text-gray-500">$${amount}</p>
        </div>
    `;

  container.prepend(div);
}
