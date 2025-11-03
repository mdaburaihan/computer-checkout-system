import { Checkout } from "../checkout";
import { threeForTwoAppleTV, superIPadBulkDiscount } from "../pricingRules";

describe("Checkout integration with pricing rules", () => {
  const pricingRules = [new threeForTwoAppleTV(), new superIPadBulkDiscount()];

  test("SKUs Scanned: atv, atv, atv, vga Total expected 249.0", () => {
    const co = new Checkout(pricingRules);
    co.scan("atv");
    co.scan("atv");
    co.scan("atv");
    co.scan("vga");
    expect(co.total()).toBe(249.0);
  });

  test("SKUs Scanned: atv, ipd, ipd, atv, ipd, ipd, ipd Total expected 2718.95", () => {
    const co = new Checkout(pricingRules);
    co.scan("atv");
    co.scan("ipd");
    co.scan("ipd");
    co.scan("atv");
    co.scan("ipd");
    co.scan("ipd");
    co.scan("ipd");
    expect(co.total()).toBe(2718.95);
  });

  test("scan unknown sku throws", () => {
    const co = new Checkout(pricingRules);
    expect(() => co.scan("randomSku")).toThrow();
  });
});