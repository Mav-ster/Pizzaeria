class Topping{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }
}
class Pizza{
    #topping = [];
    constructor(size, crust){
        this.size = size;
        this.crust = crust;

    }

    addTopping(topping) {
        this.#topping.push(topping);
    }

    removeTopping(topping) {
        this.#topping = this.#topping.filter(t => t.name !== topping.name);
    }

    get toppings(){
        return [...this.#topping];
    }
    getPrice() {
        const toppingsCost = this.#topping.reduce((sum, topping) => sum + topping.price, 0);
        return this.size.price + this.crust.price + toppingsCost;
    }
}
class Discount {
    apply(total){
        return total;
    }
}

class Discountoff extends Discount {
    constructor(percent) {
        super();
        this.percent = percent;
    }

    apply(total) {
        return Math.max(0, total - (total * this.percent / 100));
    }
}

class Flatamount extends Discount {
    constructor(amount){
        super();
        this.amount = amount;
    }
    apply(total){
        return Math.max(0, total - this.amount);
    }
}

class Order{
    #pizzas = [];
    status = "pending"; // default status of order 
    constructor(customer, discount = new Discount()){
        this.customer = customer;
        this.discount = discount;
    }
    getTotal() {
        const total = this.#pizzas.reduce((sum, pizza) => sum + pizza.getPrice(), 0);
        return this.discount.apply(total);
    }
    addPizza(pizza){
        this.#pizzas.push(pizza);
    }
    get pizzas(){
    return [...this.#pizzas];
}
}
//regex for validation of customer input use for the form
 const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const nameRegex = /^[a-zA-Z][a-zA-Z\s'-]*$/;
const addressRegex = /^[a-zA-Z\s'-]+$/;
const zipcodeRegex = /^\d{5}(-\d{4})?$/;

class Customer{
    #orders = [];
    constructor(name, email, phone, address, zipcode){
          if (!nameRegex.test(name)){
            throw new Error("Invalid customer name");   
        }
        if (!emailRegex.test(email)){
            throw new Error("Invalid customer email");   
        }
        if (!phoneRegex.test(phone)){
            throw new Error("Invalid customer phone number");   
        }
        
        if(address !== "" && !addressRegex.test(address)){
            throw new Error("invalid address")
        }
        if(zipcode !== "" && !zipcodeRegex.test(zipcode)){
            throw new Error("invalid zipcode")
        }

        this.name = name;
        this.email = email;
        this.phone = phone;
        this.address = address;
        this.zipcode = zipcode;
    }
    placeOrder(){
        const order = new Order(this);
        this.#orders.push(order);
        return order;
    }
    get orderHistory(){
        return [...this.#orders];
    }
    
}


// menu, order status----might add a method to update order status and a way to display the menu and order in UI later

class Menu{
    #sizes = [
        {name:"small", price: 6.9},
        {name:"medium", price: 8.9},
        {name:"large", price: 10.9}
    ];
    #crusts= [
        {name:"stuffed", price: 12.0},
        {name:"thin", price: 6.0},
        {name:"thick", price: 8.0}
    ];
    #toppings = [
        new Topping("pepperoni", 1.5),
        new Topping("mushrooms", 1.0),
        new Topping("Sausage", 2.0), 
    ];
    //just a reminder that using new Topping() is a better way to create toppings than using objects, but I will leave the objects for sizes and crusts for now since they are simple enough.
    //methods
   addSize(size){
        this.#sizes.push(size);

   }
   addCrust(crust){
    this.#crusts.push(crust);
   }
   addTopping(topping){
    this.#toppings.push(topping);

   }
   //getters (yes I am now adding comments to my code, I know I should have done this from the start)
   get sizes(){
       return this.#sizes.map(size => ({...size})); //return a copy of the sizes array to prevent external modification
   }
   get crusts(){
       return this.#crusts.map(crust => ({...crust})); //return a copy of the crusts array to prevent external modification
   }
   get toppings(){
       return this.#toppings.map(topping => ({...topping})); //return a copy of the toppings array to prevent external modification
   }
   }

   /*const menu = new Menu();
menu.addSize({ name: "Large", price: 12 });
console.log(menu.sizes);

*/
/*
class OrderStatus{
     status = ["pending", "preparing", "ready", "delivered"];
    //method
   advanceStatus(order){
    const current = this.status.indexOf(order.status);
    if(current === this.status.length - 1){
        console.log("order is already delivered");
        return;
    }
    order.status = this.status[current + 1];
   }
}
   /*