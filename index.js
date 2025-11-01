// 1 masala

// class nuqta {
//   constructor(name, age) {
//     this.name = name;
//     this.age = age;
//   }

//   greet() {
//     return `mening ismim ${this.name} yoshim ${this.age}`;
//   }
// }

// const person = new nuqta("jasur", 17);
// console.log(person.greet());

// 2 masala

// class bank {
//   constructor(balans = 0) {
//     this.balans = balans;
//   }
//   deposit(miqdor) {
//     this.balans += miqdor;
//   }
//   withdraw(miqdor) {
//     if (miqdor <= this.balans) {
//       this.balans -= miqdor;
//     } else {
//       console.log("mablag yetarli emas");
//     }
//   }
// }
// const acc = new bank(100);
// acc.deposit(50);
// acc.withdraw(70);
// console.log(acc.balans);

// 3 masala

// class tortburchak {
//   constructor(width, height) {
//     this.height = height;
//     this.width = width;
//   }

//   get area() {
//     return this.width * this.height;
//   }
//   get perimetr() {
//     return 2 * (this.width + this.height);
//   }
// }
// const rect =  new tortburchak(4, 5);

// console.log("yuzasi", rect.area);
// console.log("perimetri", rect.perimetr);

// 4 masala

// class Student {
//   constructor(name) {
//     this.name = name;
//     this.grades = [];
//   }

//   addGrade(grade) {
//     this.grades.push(grade);
//   }

//   average() {
//     let sum = 0;
//     for (let i = 0; i < this.grades.length; i++) {
//       sum = sum + this.grades[i];
//     }
//     return sum / this.grades.length;
//   }
// }

// const s = new Student("Jasur");
// s.addGrade(4);
// s.addGrade(3);
// s.addGrade(5);

// console.log(s.average());

// 5 masala

// class Clock {
//   constructor() {
//     this.updateTime();
//     setInterval(() => this.updateTime(), 1000);
//   }

//   updateTime() {
//     const now = new Date();
//     this.h = now.getHours();
//     this.m = now.getMinutes();
//     this.s = now.getSeconds();
//     this.displayTime();
//   }

//   displayTime() {
//     console.log(
//       this.#fix(this.h) + ":" + this.#fix(this.m) + ":" + this.#fix(this.s)
//     );
//   }

//   #fix(x) {
//     return x < 10 ? "0" + x : x;
//   }
// }

// const clock = new Clock();

// 6 masala

// class ishchilar {
//   constructor(name, position, salary) {
//     this.name = name;
//     this.position = position;
//     this.salary = salary;
//   }

//   giveRaise(percentage) {
//     this.salary += this.salary * (percentage / 100);
//     console.log(`${this.name} maoshi ${percentage}% ga oshdi. Yangi maosh: ${this.salary}$`);
//   }
// }

// const ishchi = new ishchilar("Jasur", "Dasturchi", 1200);
// console.log(`${ishchi.name} - ${ishchi.position} - ${ishchi.salary}$`);

// ishchi.giveRaise(20);

// 7 masala

// class Order {
//   constructor() {
//     this.items = [];
//   }

//   addItem(item, quantity) {
//     this.items.push({ item, quantity });
//   }

//   removeItem(item) {
//     this.items = this.items.filter((i) => i.item !== item);
//   }

//   calculateTotal() {
//     let total = 0;
//     for (let i of this.items) {
//       total += i.quantity;
//     }
//     return total;
//   }
// }

// const order = new Order();

// order.addItem("non", 2);
// order.addItem("Telefon", 3);

// console.log(order.calculateTotal());
// order.removeItem("non");
// console.log(order.calculateTotal());

// 8 masala

// class Calculator {
//   qoshish(a, b) {
//     return a + b;
//   }

//   ayrish (a, b) {
//     return a - b;
//   }

//   kopaytrish(a, b) {
//     return a * b;
//   }

//   bolish(a, b) {
//     return a / b;
//   }
// }
// const amal = new Calculator();

// console.log(amal.qoshish(5, 3));
// console.log(amal.ayrish(5, 3));
// console.log(amal.kopaytrish(5, 3));
// console.log(amal.bolish(10, 2));

// 9 masala



// class Vehicle {
//   constructor(brand, model) {
//     this.brand = brand;
//     this.model = model;
//   }

//   start() {
//     console.log(`${this.brand} ${this.model} ishga tushdi.`);
//   }
// }


// class Car extends Vehicle {
//   constructor(brand, model, color) {
//     super(brand, model); 
//     this.color = color;
//   }

//   drive() {
//     console.log(`${this.color} rangli ${this.brand} ${this.model} yo‘lda harakatlanmoqda.`);
//   }
// }


// const car1 = new Car("Chevrolet", "Cobalt", "oq");

// car1.start(); 
// car1.drive(); 


// 10  masala

// class otasi {
//   constructor(speed) {
//     this.speed = speed;
//   }

//   move() {
//     console.log(` Transport ${this.speed} km/soat tezlikda harakatlanmoqda.`);
//   }
// }

// class Car extends otasi {
//   constructor(speed, fuel) {
//     super(speed);
//     this.fuel = fuel;
//   }

//   refuel(amount) {
//     this.fuel += amount;
//     console.log(` Yoqilgi ${amount} litrga to‘ldi. Hozirda ${this.fuel} litr.`);
//   }
// }

// const myCar = new Car(120, 40);

// myCar.move();
// myCar.refuel(10);
