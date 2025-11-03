import { Checkout } from "./checkout";
import { threeForTwoAppleTV, superIPadBulkDiscount } from "./pricingRules";


const pricingRules = [new threeForTwoAppleTV(), new superIPadBulkDiscount()];

// Example 1
let co = new Checkout(pricingRules);
co.scan("atv");
co.scan("atv");
co.scan("atv");
co.scan("vga");
console.log(`SKUs Scanned: atv, atv, atv, vga Total expected: $${co.total().toFixed(2)}`);

// Example 2
co = new Checkout(pricingRules);
co.scan("atv");
co.scan("ipd");
co.scan("ipd");
co.scan("atv");
co.scan("ipd");
co.scan("ipd");
co.scan("ipd");
console.log(`SKUs Scanned: atv, ipd, ipd, atv, ipd, ipd, ipd Total expected: $${co.total().toFixed(2)}`);
