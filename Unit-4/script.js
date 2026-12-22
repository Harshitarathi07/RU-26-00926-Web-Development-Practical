function calculate(op) {
    let a = Number(document.getElementById("n1").value);
    let b = Number(document.getElementById("n2").value);
    let r;

    if (op == "+")
        r = a + b;
    else if (op == "-")
        r = a - b;
    else if (op == "*")
        r = a * b;
    else if (op == "/")
        r = b == 0 ? "Cannot divide by zero" : a / b;

    document.getElementById("result").innerHTML = "Result: " + r;
}

document.getElementById("add").addEventListener("click", () => calculate("+"));
document.getElementById("sub").addEventListener("click", () => calculate("-"));
document.getElementById("mul").addEventListener("click", () => calculate("*"));
document.getElementById("div").addEventListener("click", () => calculate("/"));