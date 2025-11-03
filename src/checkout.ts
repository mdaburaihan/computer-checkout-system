import { PricingRule } from "./pricingRules";
import { getProductBySku } from "./productCatalog";

export class Checkout {
  private items: string[] = [];
  private pricingRules: PricingRule[];

  constructor(pricingRules: PricingRule[]) {
    this.pricingRules = pricingRules;
  }

  scan(sku: string): void {
    const product = getProductBySku(sku);
    if (!product) {
      throw new Error(`Product not found with sku: ${sku}`);
    }
    this.items.push(sku);
  }

  total(): number {
    let total = 0;
    let discountedSkus = [];
    
    for (const rule of this.pricingRules) {
      total += rule.applyOffer(this.items);
      discountedSkus.push(rule.sku);
    }

    const remainingItems = this.items.filter(obj => !discountedSkus.includes(obj));
    for (const sku of remainingItems) {
      const product = getProductBySku(sku);
      if (product) total += product.price;
    }

    return parseFloat(total.toFixed(2));
  }
}
