const input = document.getElementById('amt') as HTMLInputElement;
const button = document.getElementById('calculateBtn') as HTMLButtonElement;
const display = document.getElementById('displayTotal') as HTMLDivElement;
const select = document.getElementById('percent') as HTMLSelectElement;

function calculateTotal(x: number, y: number): number {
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