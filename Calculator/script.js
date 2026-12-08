function input() {
    num1 = prompt("Enter first number");
    num2 = prompt("Enter second number");
    op = prompt("Enter operator");
}
function add(a, b) {
    return a + b;
}
function substract(a, b) {
    return abs(a - b);
}
function multiplication(a, b) {
    return a * b;
}
function division(a, b) {
    return a / b;
}

function display(){
switch (op) {
    case ('+'):
        document.write(add(num1, num2));

        break;
    case ('-'):
        document.write(substract(num1, num2));
        break;
    case ('*'):
        document.write(multiplication(num1, num2));
        break;
    case ('/'):
        document.write(division(num1, num2));
        break;
    default:
        document.write("wrong operator");
        break;
  }
}