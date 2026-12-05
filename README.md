# Pizzaeria
Pizza Ordering Site

A pizza ordering web app built with HTML, CSS, and object-oriented JavaScript. Customers enter their details, build one or more pizzas, and see a running order total. The pricing and validation logic lives in classes, and the page connects to them through the DOM.


Features
Build multiple pizzas in one order (size, crust, and any number of toppings)
Dropdown and options are generated from a Menu class, so prices live in one place
Live order summary and total
Pickup or delivery, with the address fields appearing only for delivery
Customer details validated with regular expressions (name, email, phone, address, and zip code)
Place Order confirmation and a Start Over button that clears the form and the order
How to run it
Download or clone this repository.
Open index.html in a browser. No build step or dependencies are needed.
Project structure
index.html    page markup and form
style.css     styling
classes.js    all the classes (the OOP part)
main.js       connects the classes to the page (DOM code)
How the classes fit together
Class	Responsibility
Menu	Holds the available sizes, crusts, and toppings
Topping	A topping with a name and a price
Pizza	A size, a crust, and a list of toppings; calculates its own price
Order	A list of pizzas for one customer; calculates the total
Customer	Contact details, validated with RegExp; keeps a history of orders
Discount, Discountoff, Flatamount	A base discount class and two subclasses
OrderStatus	Moves an order through pending, preparing, ready, and delivered
Menu ──── supplies the sizes, crusts, and toppings
Customer ─ has many Orders
Order ──── has many Pizzas and one Discount
Pizza ──── has one size, one crust, and many Toppings
OOP concepts used
Encapsulation: lists such as #pizzas, #orders, and #toppings are private. Outside code reads them through getters that return copies, so the data can't be changed by accident. The Menu getters also copy each item, so an item's price can't be changed from outside.
Inheritance: Discountoff and Flatamount extend Discount and use super().
Polymorphism: Order.getTotal() calls discount.apply(total) without knowing which kind of discount it has. A new discount type needs one new class and no changes to Order.
Composition: an Order has pizzas, and a Pizza has toppings.
Validation

Customer checks its inputs with regular expressions and throws an error with a clear message when one fails. The page catches the error and shows the message to the user. Phone numbers use the format 555-123-4567, and zip codes accept five digits or ZIP+4. The address and zip code are only checked when they're filled in, since pickup orders don't need them.

Known limitations
The customer is created on the first "Add to order" click and reused for the rest of the order. Changing the customer fields afterward has no effect until Start Over is clicked.
The name pattern accepts only plain English letters, spaces, hyphens, and apostrophes.
Payment is a demo selection only. No card details are collected or processed.
Future improvements
Show order status on the page (the OrderStatus class is built and tested but isn't connected to the page yet)
Promo codes using the existing Discount classes
Remove a pizza from the order
A SpecialtyPizza subclass with preset toppings
Move delivery details from Customer to Order, since an address belongs to a specific order

What I learned: 
Creating a OOP system itself was tough as JavaScript itself is still a realtivly new language to me. I did my best with what I new about RegExp, classes, methods, getters, functions, constants, and constructors. What was easy was creating the const connecting the HTML form to my JS. It was also easy creating the classes and constructors while also adding private coding. I still have trouble remembering how to create methods remembering what the operators tell the browser what to do. It was frusterating overall to create code from memory when not knowing all aspect of what JS could do. Thankfully people online has good explanaitions for what certain aspects of JS do what. 