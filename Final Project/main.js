
//orderstatus is build and tested but is not added to html webpage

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

//object for main application
const menu = new Menu();
console.log(menu.sizes);

//menu shows up 
const dropdown = document.querySelector("#size");

//loop
menu.sizes.forEach(size =>{
  const option = document.createElement("option");
  option.textContent = ` ${size.name} $${size.price.toFixed(2)}`;
  option.value = size.name;
  dropdown.append(option);
});

//crust loop 
const bread = document.querySelector ("#crust-options");

menu.crusts.forEach(crust =>{
const input = document.createElement("input");
input.type = "radio";
input.name = "crust";
input.value = crust.name ;
input.id =`crust-${crust.name}`;

const label = document.createElement("label");
label.htmlFor = `crust-${crust.name}` ;
label.textContent = `${crust.name} $${crust.price.toFixed(2)}`;

bread.append(input,label);

});

//loop for toppings
const addons = document.querySelector("#topping-options");

menu.toppings.forEach(topping => {
  const input = document.createElement("input");
  input.type = "checkbox";
  input.name = "topping";
  input.value = topping.name;
  input.id = `topping-${topping.name}`;

  const label = document.createElement("label");
  label.htmlFor = `topping-${topping.name}`;
  label.textContent = `${topping.name} $${topping.price.toFixed(2)}`;

  addons.append(input, label);
});
//pizza add on

let currentCustomer = null;
let currentOrder = null;

function startOrder() {
  if (currentOrder) return true;

  const error = document.querySelector("#error-message");

  try {
    currentCustomer = new Customer(
      document.querySelector("#name").value.trim(),
      document.querySelector("#email").value.trim(),
      document.querySelector("#phone").value.trim()
    );
    currentOrder = currentCustomer.placeOrder();
    error.textContent = "";
    return true;
  } catch (e) {
    error.textContent = e.message;
    return false;
  }
}
//order summary 
function renderSummary() {
  const summary = document.querySelector("#order-summary");
  summary.textContent = "";   // clear old lines so pizzas aren't repeated

  currentOrder.pizzas.forEach(pizza => {
    const line = document.createElement("p");
    const toppingNames = pizza.toppings.map(t => t.name).join(", ");
    const toppingText = toppingNames ? `, ${toppingNames}` : "";

    line.textContent = `${pizza.size.name} pizza, ${pizza.crust.name} crust${toppingText} - $${pizza.getPrice().toFixed(2)}`;
    summary.append(line);
  });

  document.querySelector("#total-price").value = currentOrder.getTotal().toFixed(2);
}

//order
const button = document.querySelector("#add-to-order");

button.addEventListener("click", () => {
  // 1. make sure there's a valid customer and an order
  if (!startOrder()) return;

  const error = document.querySelector("#error-message");

  // 2. size
  const chosenName = dropdown.value;
  const chosenSize = menu.sizes.find(size => size.name === chosenName);

  // 3. crust
  const crustInput = document.querySelector("input[name='crust']:checked");
  if (crustInput === null) {
    error.textContent = "Please choose a crust";
    return;
  }
  error.textContent = "";

  const chosenCrustName = crustInput.value;
  const chosenCrust = menu.crusts.find(crust => crust.name === chosenCrustName);

  // 4. build the pizza and add the checked toppings
  const pizza = new Pizza(chosenSize, chosenCrust);

  const checkedToppings = document.querySelectorAll("input[name='topping']:checked");
  checkedToppings.forEach(box => {
    const topping = menu.toppings.find(t => t.name === box.value);
    pizza.addTopping(topping);
  });

  // 5. add it to the order and redraw the summary
  currentOrder.addPizza(pizza);
  renderSummary();
});
//extra crust code
const chosenName = dropdown.value;
const chosenSize = menu.sizes.find(size => size.name === chosenName);
console.log(chosenSize);

const crustInput = document.querySelector("input[name='crust']:checked");
const error = document.querySelector("#error-message");

if (crustInput === null) {
  error.textContent = "Please choose a crust";
  return;
}

error.textContent = "";   // clear any old message

const chosenCrustName = crustInput.value;
const chosenCrust = menu.crusts.find(crust => crust.name === chosenCrustName);
console.log(chosenCrust);

//pizza creation
const pizza = new Pizza(chosenSize, chosenCrust);

const checkedToppings = document.querySelectorAll("input[name='topping']:checked");
checkedToppings.forEach(box => {
  const topping = menu.toppings.find(t => t.name === box.value);
  pizza.addTopping(topping);
});

console.log(pizza.getPrice());

//placing order
const form = document.querySelector('form');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const message = document.querySelector("#error-message");

if(form === null){
  message.textConent= "Please complete order.";
  return;
}
if(currentOrder.pizzas.length === 0){
  message.textContent = "Please add atleast one pizza.";
  return;
}

message.textContent = "";


});

