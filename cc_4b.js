const products = [
  { sku: "E-100", name: "Laptop",       category: "electronics", price: 1000,  inventory: 10 },
  { sku: "A-200", name: "Maxi Dress",   category: "apparel",     price: 23.99, inventory: 12 },
  { sku: "G-300", name: "Cereal",       category: "grocery",     price: 5,     inventory: 8  },
  { sku: "H-400", name: "Toilet Paper", category: "household",   price: 10,    inventory: 13 },
  { sku: "E-500", name: "iPad",         category: "electronics", price: 950,   inventory: 3  }
];

for (let p of products) {
  let discount = 0;
  switch (p.category) {
    case "electronics": discount = 0.20; break;
    case "apparel":     discount = 0.15; break;
    case "grocery":
    case "groceries":
    case "household":   discount = 0.10; break;
    default:            discount = 0;
  }
  p.promoPrice = Number((p.price * (1 - discount)).toFixed(2));
}
console.log("After category discounts:", products);

let customerTypes = ["regular", "student", "senior"];
while (customerTypes.length > 0) {
  let customerType = customerTypes.shift();

  let extraDiscount = 0;
  if (customerType === "student") {
    extraDiscount = 0.05;
  } else if (customerType === "senior") {
    extraDiscount = 0.07;
  }

  let subtotal = 0;
  for (let p of products) {
    if (p.inventory > 0) {
      subtotal += p.promoPrice;
      p.inventory--;
    }
  }

  let finalTotal = subtotal * (1 - extraDiscount);
  console.log(`Customer (${customerType}) total: $${finalTotal.toFixed(2)}`);
}

let sample = products[0];
console.log("Single product key/value pairs:");
for (let key in sample) {
  console.log(key, sample[key]);
}

console.log("All products after inventory updates:");
for (let [idx, p] of Object.entries(products)) {
  let { sku, name, category, price, promoPrice, inventory } = p;
  console.log(`${idx}: ${sku} | ${name} | ${category} | $${price} | $${promoPrice.toFixed(2)} | left: ${inventory}`);
}