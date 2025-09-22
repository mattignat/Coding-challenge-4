// Coding Challenge 04

const products = [
	{ name: 'Aurora Headphones', category: 'Electronics', price: 79.99, inventory: 34 },
	{ name: 'Bamboo Cutting Board', category: 'Kitchen', price: 19.5, inventory: 120 },
	{ name: 'Canvas Backpack', category: 'Accessories', price: 59.0, inventory: 48 },
	{ name: 'Ceramic Coffee Mug', category: 'Other', price: 12.25, inventory: 200 },
	{ name: 'Solar Garden Light', category: 'Garden', price: 24.99, inventory: 86 }
];

for (const product of products) {
	const category = String(product.category).toLowerCase();
	let discount = 0;
	switch (category) {
		case 'electronics':
			discount = 0.20;
			break;
		case 'apparel':
			discount = 0.15;
			break;
		case 'groceries':
		case 'household':
			discount = 0.10;
			break;
		default:
			discount = 0;
			break;
	}
	product.originalPrice = product.price;
	product.discountedPrice = Number((product.price * (1 - discount)).toFixed(2));
}


// Example customer type: 'regular', 'student', or 'senior'
const customerType = 'regular';

const subtotal = products.reduce((sum, p) => sum + (p.discountedPrice ?? p.price), 0);
let extraDiscount = 0;
if (customerType === 'student') {
	extraDiscount = 0.05;
} else if (customerType === 'senior') {
	extraDiscount = 0.07;
} else {
	extraDiscount = 0;
}

const finalTotal = Number((subtotal * (1 - extraDiscount)).toFixed(2));

// Simulate checkout process for `n` customers.
function simulateCheckouts(n = 3) {
	const customerTypes = ['regular', 'student', 'senior'];

	for (let i = 1; i <= n; i++) {
		const customerType = customerTypes[(i - 1) % customerTypes.length];
		// Calculate subtotal using a for...of loop; buy one of each product if available
		let subtotalForCustomer = 0;
		for (const product of products) {
			const unitPrice = product.discountedPrice ?? product.price ?? product.originalPrice ?? 0;
			if (product.inventory > 0) {
				subtotalForCustomer += unitPrice; // add the product's price to subtotal
				product.inventory--; // reduce inventory by 1
			}
		}

		let extra = 0;
		if (customerType === 'student') {
			extra = 0.05;
		} else if (customerType === 'senior') {
			extra = 0.07;
		} else {
			extra = 0;
		}

		const finalTotal = Number((subtotalForCustomer * (1 - extra)).toFixed(2));
		const line = `Customer ${i}: $${finalTotal.toFixed(2)}`;
		console.log(line);
		if (typeof document !== 'undefined') {
			const results = document.getElementById('results');
			if (results) {
				const p = document.createElement('p');
				p.textContent = line;
				results.appendChild(p);
			}
		}
	}
}


// Run simulation when the script is loaded in a browser
simulateCheckouts(3);

// Step 6: Log key/value pairs for the first product using for...in
const productA = products[0];
console.log('\nProduct details (product A) - using for...in:');
for (const key in productA) {
	if (Object.prototype.hasOwnProperty.call(productA, key)) {
		console.log(`${key}: ${productA[key]}`);
	}
}

// Step 7: Log key/value pairs for the second product using Object.entries() with destructuring
if (products.length > 1) {
	const productB = products[1];
	console.log('\nProduct details (product B) - using Object.entries():');
	Object.entries(productB).forEach(([key, value]) => {
		console.log(`${key}: ${value}`);
	});
}

// Expose small debug surface for the page
if (typeof window !== 'undefined') {
	window.products = products;
	window.simulateCheckouts = simulateCheckouts;
}




