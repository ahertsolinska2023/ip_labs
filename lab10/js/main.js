// Лабораторна робота №10 — цикли та розгалуження в JavaScript
// Герцолінська Ангеліна, ТК-41

// Допоміжна функція: у браузері питає через prompt(),
// у Node.js (де prompt немає) повертає значення за замовчуванням
function ask(message, fallback) {
    if (typeof prompt === "function") {
        const answer = prompt(message, fallback);
        return answer === null ? null : answer;
    }
    return fallback;
}

function show(message) {
    console.log(message);
    if (typeof alert === "function") alert(message);
}

// ---------- Завдання 1. Шахова дошка n x n (вкладені цикли for) ----------
console.log("=== Завдання 1: шахова дошка ===");
const n = Number(ask("Завдання 1. Розмір шахової дошки n:", "5"));
for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
        if ((i + j) % 2 === 0) {
            row += "■";
        } else {
            row += "□";
        }
        if (j < n - 1) row += " ";
    }
    console.log(row);
}
// n = 5:
// ■ □ ■ □ ■
// □ ■ □ ■ □
// ■ □ ■ □ ■
// □ ■ □ ■ □
// ■ □ ■ □ ■

// ---------- Завдання 2. Сума геометричної прогресії (цикл for) ----------
console.log("=== Завдання 2: геометрична прогресія ===");
const a = Number(ask("Завдання 2. Перший член прогресії a:", "3"));
const r = Number(ask("Знаменник r:", "2"));
const count = Number(ask("Кількість членів n:", "6"));
let sum = 0;
let term = a;
const terms = [];
for (let k = 0; k < count; k++) {
    terms.push(term);
    sum += term;
    term *= r;
}
console.log("Члени: " + terms.join(" + "));
show("Сума прогресії S = " + sum);
// a = 3, r = 2, n = 6: 3 + 6 + 12 + 24 + 48 + 96, S = 189

// ---------- Завдання 3. Калькулятор (while + switch) ----------
console.log("=== Завдання 3: калькулятор ===");
// у Node.js виконуємо заздалегідь задані операції, у браузері — питаємо користувача
const demo = [["+", 14, 6], ["-", 14, 6], ["*", 14, 6], ["/", 14, 0], ["%", 14, 6], ["^", 2, 3]];
let step = 0;
while (true) {
    let op, x, y;
    if (typeof prompt === "function") {
        op = prompt("Завдання 3. Операція (+, -, *, /, %) або end для виходу:");
        if (op === null || op.trim() === "end") break;
        op = op.trim();
        x = Number(prompt("Перше число:"));
        y = Number(prompt("Друге число:"));
    } else {
        if (step >= demo.length) break;
        [op, x, y] = demo[step++];
    }

    let result;
    switch (op) {
        case "+":
            result = x + y;
            break;
        case "-":
            result = x - y;
            break;
        case "*":
            result = x * y;
            break;
        case "/":
            result = y !== 0 ? x / y : "помилка: ділення на нуль";
            break;
        case "%":
            result = y !== 0 ? x % y : "помилка: ділення на нуль";
            break;
        default:
            result = "невідома операція";
    }
    show(`${x} ${op} ${y} = ${result}`);
}
// 14 + 6 = 20
// 14 - 6 = 8
// 14 * 6 = 84
// 14 / 0 = помилка: ділення на нуль
// 14 % 6 = 2
// 2 ^ 3 = невідома операція
