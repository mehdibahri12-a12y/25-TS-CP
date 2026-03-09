"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implement the Car class that implements Vehicle interface
var Car = /** @class */ (function () {
    // Constructor to initialize properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Implement the start method
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance of the Car class
var myCar = new Car("Toyota", "Camry", 2022);
// Call the start method
myCar.start();
// Optional: Log the car details to verify
console.log("Car details: ".concat(myCar.make, " ").concat(myCar.model, " ").concat(myCar.year));
