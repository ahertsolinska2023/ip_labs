// Лабораторна робота №11, варіант 2
// Герцолінська Ангеліна, ТК-41

console.log("=== Завдання 1: findMax (оголошення функції) ===");
// Function Declaration спливає (hoisting), тому виклик працює ще до оголошення
console.log(findMax(18, 42)); // 42

function findMax(a, b) {
    return a >= b ? a : b;
}

console.log(findMax(-1, -9)); // -1
console.log(findMax(7, 7));   // 7

console.log("=== Завдання 2: subtract (функціональний вираз) ===");
const subtract = function (a, b) {
    return a - b;
};

console.log(subtract(50, 17)); // 33
console.log(subtract(4, 11));  // -7

console.log("=== Завдання 3: sqrt (стрілкова функція) ===");
const sqrt = (n) => (n < 0 ? NaN : Math.sqrt(n));

console.log(sqrt(81)); // 9
console.log(sqrt(3));  // 1.7320508075688772
console.log(sqrt(-1)); // NaN

console.log("=== Завдання 4: geometricProgression (рекурсія) ===");
// S(n) = a + a·r + a·r² + ... + a·r^(n-1)
function geometricProgression(n, a, r) {
    if (n <= 0) return 0; // базовий випадок рекурсії
    return a * r ** (n - 1) + geometricProgression(n - 1, a, r);
}

console.log(geometricProgression(4, 2, 3));   // 80  (2 + 6 + 18 + 54)
console.log(geometricProgression(6, 1, 2));   // 63  (1 + 2 + 4 + 8 + 16 + 32)
console.log(geometricProgression(3, 16, 0.5)); // 28 (16 + 8 + 4)

console.log("=== Завдання 5: createDivider (замикання) ===");
function createDivider(divisor) {
    // повернена функція «пам'ятає» divisor із зовнішньої області видимості
    return function (number) {
        if (divisor === 0) return "На нуль ділити не можна";
        return number / divisor;
    };
}

const byThree = createDivider(3);
const byHundred = createDivider(100);
const byZero = createDivider(0);

console.log(byThree(45));    // 15
console.log(byHundred(1250)); // 12.5
console.log(byZero(10));     // На нуль ділити не можна

console.log("=== Завдання 6*: processSet (колбек) ===");
function processSet(set, callback) {
    const result = new Set();
    set.forEach((item) => result.add(callback(item)));
    return result;
}

const distancesKm = new Set([9, 36, 64, 100]); // кілометри велопрогулянок

console.log(processSet(distancesKm, sqrt));                  // Set(4) { 3, 6, 8, 10 }
console.log(processSet(distancesKm, byThree));               // Set(4) { 3, 12, 21.333333333333332, 33.333333333333336 }
console.log(processSet(distancesKm, (x) => subtract(x, 4))); // Set(4) { 5, 32, 60, 96 }
console.log(processSet(new Set(["парк", "набережна"]), (s) => s.toUpperCase())); // Set(2) { 'ПАРК', 'НАБЕРЕЖНА' }

console.log("=== Додатково: rest і spread ===");
// ...rest збирає всі аргументи в масив
function maxOfAll(...numbers) {
    return numbers.reduce((max, num) => findMax(max, num));
}

const speeds = [18, 24, 31, 22];
console.log(maxOfAll(5, 12, 3)); // 12
console.log(maxOfAll(...speeds)); // 31 (spread розгортає масив в окремі аргументи)
