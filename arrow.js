                                    // question 1
let greet = name => "hello my name is " + name

//console.log(greet("Alice"));

                                    // question 2
function isEven(num) {
  return num % 2 === 0;
}

//arrow function version
let isEvenArrow = num => num % 2 === 0;

//console.log(isEvenArrow(5));

                                    // question 3
function counterFunc(counter) {
  if (counter > 100) {
    counter = 0;
  } else {
    counter++;
  }
  
  return counter;
}

//arrow function version
let counterFuncArrow = counter => {
  if (counter > 100) {
    counter = 0;
  } else {
    counter++;
  }
  
  return counter;
};

//console.log(counterFuncArrow(10));

                                    // question 4
function nameAge(name, age) {
  console.log("Hello " + name);
  console.log("You are " + age + " years old");
}

//arrow function version
let nameAgeArrow = (name, age) => {
  console.log("Hello " + name);
  console.log("You are " + age + " years old");
};

//nameAgeArrow("Ryan", 20);

                                    // question 5
function printOnly() {
  console.log("printing");
}

//arrow function version
let printOnlyArrow = () => console.log("printing");

//printOnlyArrow();

                                    //question 6
function sum(num1, num2) {
    return num1 + num2
}

let sumArrow = (num1, num2) => num1 + num2

console.log(sumArrow(3, 4));