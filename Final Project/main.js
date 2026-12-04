//required div appears
const deliveryRadio = document.querySelector("#delivery");
const addressInputs = document.querySelectorAll("#address-fields input");

function updateAddressFields() {
  const isDelivery = deliveryRadio.checked;
  addressInputs.forEach(input => {
    input.required = isDelivery;
    input.disabled = !isDelivery;
  });
}

document.querySelectorAll("input[name='delivery']")
  .forEach(radio => radio.addEventListener("change", updateAddressFields));

updateAddressFields();   // set the right state on page load