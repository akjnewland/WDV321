const input = document.getElementById('amt');
const button = document.getElementById('calculateBtn');
const display = document.getElementById('displayTotal');
const select = document.getElementById('percent');
function calculateTotal(x, y) {
    let tip = x * (y / 100);
    let total = tip + x;
    return total;
}
button.addEventListener("click", () => {
    let amt = Number(input.value);
    let percentage = Number(select.value);
    let total = calculateTotal(amt, percentage);
    let result = total.toFixed(2);
    const p = document.createElement("p");
    p.textContent = "Total with tip is: $" + result;
    display.append(p);
});
export {};
//# sourceMappingURL=index.js.map