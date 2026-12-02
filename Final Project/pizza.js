class Toppings{
    constructor(name, price){
        this.name = name;
        this.price = price;
    }
}
class Pizza{
    #toppings = [];
    constructor(size, crust, toppings = []){
        this.size = size;
        this.crust = crust;
        this.#toppings = toppings;
    }

    addTopping(topping) {
        this.#toppings.push(topping);
    }

    removeTopping(topping) {
        this.#toppings = this.#toppings.filter(t => t !== topping);
    }

    get toppings(){
        return this.#toppings;
    }
    getPrice() {
        const toppingsCost = this.#toppings.reduce((sum, topping) => sum + topping.price, 0);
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
        return total - (total * this.percent);
    }
}

class Flatamount extends Discount {
    constructor(amount){
        super();
        this.amount = amount;
    }
    apply(total){
        return total - this.amount;
    }
}

class Order{
    #pizza = [];
    status = "pending"; // default status of order 
    constructor(customer, discount = new Discount()){
        this.customer = customer;
        this.discount = discount;
    }
    getTotal() {
        const total = this.#pizza.reduce((sum, pizza) => sum + pizza.getPrice(), 0);
        return this.discount.apply(total);
    }
}

class Customer{
    constructor(name, email, phone){
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    get placeOrder(){
        return new Order(this);
    }
    get OrderHistory(){
        return this.Orders;
    }
    
}