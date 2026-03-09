// Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// Implement the Car class that implements Vehicle interface
class Car implements Vehicle {
    // Properties
    make: string;
    model: string;
    year: number;

    // Constructor to initialize properties
    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    // Implement the start method
    start(): void {
        console.log("Car engine started");
    }
}

// Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2022);

// Call the start method
myCar.start();

// Optional: Log the car details to verify
console.log(`Car details: ${myCar.make} ${myCar.model} ${myCar.year}`);


export {}; 
