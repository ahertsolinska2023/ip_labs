// Практична робота №4, варіант 2 — «Онлайн-магазин» (веломагазин)
// Герцолінська Ангеліна, ТК-41

// ---------- Базовий конструктор: спільні методи для всіх сутностей ----------
function StoreItem(id) {
    this.id = id;
}

// методи в прототипі успадковують Product, Order і Customer
StoreItem.prototype.kind = function () {
    return this.constructor.name;
};

StoreItem.prototype.money = function (value) {
    return value.toFixed(2) + " грн";
};

StoreItem.prototype.describe = function () {
    console.log(`${this.kind()} #${this.id}: ${this.toString()}`);
};

// ---------- Product: назва, ціна, категорія ----------
function Product(id, name, price, category) {
    StoreItem.call(this, id); // виклик батьківського конструктора
    this.name = name;
    this.price = price;
    this.category = category;
}

Product.prototype = Object.create(StoreItem.prototype);
Product.prototype.constructor = Product;

Product.prototype.toString = function () {
    return `${this.name} [${this.category}] — ${this.money(this.price)}`;
};

// ---------- Order: список товарів, загальна сума, додавання товару ----------
function Order(id) {
    StoreItem.call(this, id);
    this.products = []; // елементи { product, qty }
    this.total = 0;
}

Order.prototype = Object.create(StoreItem.prototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function (product, qty = 1) {
    const line = this.products.find((p) => p.product === product);
    if (line) {
        line.qty += qty;
    } else {
        this.products.push({ product, qty });
    }
    this.total += product.price * qty;
    return this; // для ланцюжка викликів
};

Order.prototype.toString = function () {
    const list = this.products.map((p) => `${p.product.name} ×${p.qty}`).join(", ");
    return `${list || "порожнє"} | сума: ${this.money(this.total)}`;
};

// ---------- Customer: ім'я, список замовлень, перегляд замовлень ----------
function Customer(id, name) {
    StoreItem.call(this, id);
    this.name = name;
    this.orders = [];
}

Customer.prototype = Object.create(StoreItem.prototype);
Customer.prototype.constructor = Customer;

Customer.prototype.placeOrder = function (order) {
    this.orders.push(order);
    return this;
};

Customer.prototype.showOrders = function () {
    console.log(`Замовлення клієнта ${this.name}:`);
    if (this.orders.length === 0) {
        console.log("  ще немає замовлень");
        return;
    }
    this.orders.forEach((o) => console.log(`  №${o.id}: ${o.toString()}`));
};

Customer.prototype.spent = function () {
    return this.orders.reduce((sum, o) => sum + o.total, 0);
};

Customer.prototype.toString = function () {
    return `${this.name}, кількість замовлень: ${this.orders.length}`;
};

// ================= Тестові об'єкти =================
console.log("=== Товари ===");
const helmet = new Product(1, "Велошолом Urban", 1450, "Захист");
const light = new Product(2, "Задній ліхтар LED", 285.5, "Освітлення");
const bottle = new Product(3, "Фляга 750 мл", 190, "Аксесуари");
const pump = new Product(4, "Міні-насос", 420, "Інструменти");

[helmet, light, bottle, pump].forEach((p) => p.describe());
// Product #1: Велошолом Urban [Захист] — 1450.00 грн
// Product #2: Задній ліхтар LED [Освітлення] — 285.50 грн
// Product #3: Фляга 750 мл [Аксесуари] — 190.00 грн
// Product #4: Міні-насос [Інструменти] — 420.00 грн

console.log("=== Замовлення ===");
const order1 = new Order(501);
order1.addProduct(helmet).addProduct(light, 2).addProduct(bottle, 2);
order1.describe(); // Order #501: Велошолом Urban ×1, Задній ліхтар LED ×2, Фляга 750 мл ×2 | сума: 2401.00 грн

const order2 = new Order(502);
order2.addProduct(pump).addProduct(pump); // повторний товар збільшує кількість
order2.describe(); // Order #502: Міні-насос ×2 | сума: 840.00 грн

console.log("=== Клієнти ===");
const client = new Customer(1, "Марта Савчук");
client.placeOrder(order1).placeOrder(order2);
client.describe(); // Customer #1: Марта Савчук, кількість замовлень: 2
client.showOrders();
// Замовлення клієнта Марта Савчук:
//   №501: Велошолом Urban ×1, Задній ліхтар LED ×2, Фляга 750 мл ×2 | сума: 2401.00 грн
//   №502: Міні-насос ×2 | сума: 840.00 грн
console.log("Загалом витрачено:", client.money(client.spent())); // 3241.00 грн

const guest = new Customer(2, "Тарас Гнатюк");
guest.showOrders(); // ще немає замовлень

console.log("=== Прототипний ланцюжок ===");
console.log(Object.getPrototypeOf(helmet) === Product.prototype);              // true
console.log(Object.getPrototypeOf(Order.prototype) === StoreItem.prototype);   // true
console.log(client instanceof StoreItem);                                      // true
console.log(order1.hasOwnProperty("products"));                                // true  — власна властивість
console.log(order1.hasOwnProperty("money"));                                   // false — метод із прототипу

console.log("=== Інші способи створення об'єктів ===");
// 1) літерал об'єкта з методом
const store = {
    title: "Велокрамниця «Педаль»",
    catalog: [helmet, light, bottle, pump],
    cheaperThan(limit) {
        return this.catalog.filter((p) => p.price < limit).map((p) => p.name);
    }
};
console.log(store.cheaperThan(400)); // [ 'Задній ліхтар LED', 'Фляга 750 мл' ]

// 2) new Object() + крапкова і квадратна нотація
const shipping = new Object();
shipping.service = "Укрпошта";
shipping["city"] = "Одеса";
console.log(shipping.service, shipping["city"]); // Укрпошта Одеса

// 3) Object.create від звичайного об'єкта-прототипу
const promoProto = {
    apply(sum) {
        return sum - (sum * this.percent) / 100;
    }
};
const springPromo = Object.create(promoProto);
springPromo.percent = 10;
console.log(springPromo.apply(order1.total)); // 2160.9
