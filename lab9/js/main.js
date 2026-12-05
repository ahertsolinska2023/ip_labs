/*
 * Лабораторна робота №9
 * «Ініціалізація змінних. Робота з JavaScript в консолі браузера»
 * Виконала: студентка Герцолінська Ангеліна, група ТК-41
 *
 * Як запустити: відкрити lab9/index.html, натиснути F12 і перейти на вкладку Console.
 * У коментарі біля кожного console.log записано результат, який бачить користувач.
 *
 * Рядки, що спричиняють помилку (ReferenceError, TypeError), загорнуто в try / catch:
 * без цього скрипт зупинився б на першій помилці й наступні завдання не виконались би.
 */

// Однорядковий коментар: друкує кольоровий підзаголовок у консолі
function banner(text) {
    console.log("%c" + text, "color:#0f5c6e;font-weight:bold;font-size:14px");
}

// Виконує функцію й, якщо вона кине помилку, друкує її назву та повідомлення
function safely(action) {
    try {
        action();
    } catch (e) {
        console.log(e.name + ": " + e.message);
    }
}


/* =====================================================================
   Завдання 1. Hoisting — підняття оголошень var, let, const
   ===================================================================== */
banner("Завдання 1: hoisting");

function hoistingDemo() {
    safely(function () {
        console.log(a); // undefined
        // var піднято нагору області видимості й створено зі значенням undefined.
    });
    var a = 10;
    console.log(a);     // 10 (після рядка з присвоєнням значення вже є)

    try {
        console.log(b); // ReferenceError: Cannot access 'b' before initialization
        // let теж піднімається, але до оголошення перебуває в «часовій мертвій зоні».
    } catch (e) {
        console.log(e.name + ": " + e.message);
    }
    let b = 20;

    try {
        console.log(c); // ReferenceError: Cannot access 'c' before initialization
        // const поводиться як let: до рядка з ініціалізацією читати її не можна.
    } catch (e) {
        console.log(e.name + ": " + e.message);
    }
    const c = 30;
}
hoistingDemo();

// Власний приклад: функція-оголошення піднімається разом з тілом
console.log(portName()); // "Одеський порт" (виклик до оголошення працює)
function portName() {
    return "Одеський порт";
}

// Власний приклад: функціональний вираз у var — піднято лише змінну
try {
    console.log(lighthouse()); // TypeError: lighthouse is not a function
} catch (e) {
    console.log(e.name + ": " + e.message);
}
var lighthouse = function () {
    return "Воронцовський маяк";
};


/* =====================================================================
   Завдання 2. Область видимості: var — функція, let / const — блок
   ===================================================================== */
banner("Завдання 2: scope");

function testScope() {
    if (true) {
        var x = 5;     // видно в усій функції
        let y = 10;    // видно лише всередині блоку if
        const z = 15;  // видно лише всередині блоку if
    }
    console.log(x);    // 5
    try {
        console.log(y); // ReferenceError: y is not defined
    } catch (e) {
        console.log(e.name + ": " + e.message);
    }
    try {
        console.log(z); // ReferenceError: z is not defined
    } catch (e) {
        console.log(e.name + ": " + e.message);
    }
}
testScope();

// Власний приклад: лічильник у циклі
for (var wave = 0; wave < 3; wave++) { /* порожнє тіло */ }
console.log(wave);      // 3 (var «протікає» з циклу й лишається після нього)
for (let ripple = 0; ripple < 3; ripple++) { /* порожнє тіло */ }
safely(function () {
    console.log(ripple); // ReferenceError: ripple is not defined (let живе лише в циклі)
});


/* =====================================================================
   Завдання 3. Приведення типів
   ===================================================================== */
banner("Завдання 3: приведення типів");

console.log(5 + "5");          // "55" (+ з рядком — конкатенація, число стає рядком)
console.log("5" - 2);          // 3 (- завжди числова операція, рядок стає числом)
console.log(true + false);     // 1 (true -> 1, false -> 0, тож 1 + 0)
console.log(null + 1);         // 1 (null -> 0)
console.log(undefined + 1);    // NaN (undefined -> NaN, а NaN + 1 = NaN)
console.log(0 == false);       // true (нестроге порівняння: false -> 0)
console.log(0 === false);      // false (строге порівняння: типи різні)

// Власні приклади
console.log("Одеса" + 1794);   // "Одеса1794" (число додається до рядка як текст)
console.log("10" * "3");       // 30 (обидва рядки стають числами)
console.log([] + 1);           // "1" ([] -> "", далі конкатенація "" + 1)
console.log("" == 0);          // true (порожній рядок -> 0)
console.log(null == undefined); // true (спеціальне правило нестрогої рівності)
console.log(null === undefined); // false (типи різні)


/* =====================================================================
   Завдання 4. const і Object.freeze()
   ===================================================================== */
banner("Завдання 4: const та Object.freeze()");

const person = {
    name: "John",
    age: 30
};
person.age = 31;          // можна: const забороняє лише перепризначення змінної
person.city = "New York"; // можна: нові властивості додаються
console.log(person);      // { name: 'John', age: 31, city: 'New York' }

try {
    person = { name: "Alice", age: 25 }; // спроба замінити сам об'єкт
} catch (e) {
    console.log(e.name + ": " + e.message); // TypeError: Assignment to constant variable.
}

// Зробимо об'єкт незмінним за допомогою Object.freeze()
const frozenPerson = Object.freeze({
    name: "John",
    age: 30
});
frozenPerson.age = 31;           // мовчки ігнорується (без "use strict" помилки немає)
frozenPerson.city = "New York";  // теж ігнорується
console.log(frozenPerson);       // { name: 'John', age: 30 }
console.log(Object.isFrozen(frozenPerson)); // true

// У суворому режимі спроба змінити заморожений об'єкт дає помилку
safely(function () {
    "use strict";
    frozenPerson.age = 40;       // TypeError: Cannot assign to read only property 'age' of object '#<Object>'
});

// Власний приклад: заморожені дані про порт
const port = Object.freeze({ city: "Одеса", founded: 1794 });
console.log(port.city + ", " + port.founded); // "Одеса, 1794"
// Увага: freeze поверхневий, вкладені об'єкти лишаються змінними
const harbor = Object.freeze({ name: "Одеський порт", berths: { total: 3 } });
harbor.berths.total = 5;
console.log(harbor.berths.total); // 5 (вкладений об'єкт не заморожено)


/* =====================================================================
   Завдання 5. Функція checkType(value)
   ===================================================================== */
banner("Завдання 5: checkType()");

function checkType(value) {
    return typeof value; // оператор typeof повертає назву типу рядком
}

console.log(checkType(10));        // "number"
console.log(checkType("Hello"));   // "string"
console.log(checkType(null));      // "object" (відома особливість мови)

// Власні приклади
console.log(checkType(true));      // "boolean"
console.log(checkType(undefined)); // "undefined"
console.log(checkType(Symbol("sea"))); // "symbol"
console.log(checkType(9007199254740993n)); // "bigint"
console.log(checkType([1, 2, 3])); // "object" (масив теж є об'єктом)
console.log(checkType(function () {})); // "function"
console.log(checkType(NaN));       // "number" (NaN — це особливе число)
