import { getProductBySku } from "./productCatalog";

export interface PricingRule {
    sku: string;
    applyOffer(items: string[]): number;
}

export class threeForTwoAppleTV implements PricingRule {
    sku = "atv";
    applyOffer(items: string[]): number {
        const appleTVs = items.filter(obj => obj === this.sku);
        const appleTVData = getProductBySku(this.sku);
        if (appleTVData) {
            const specialPriceCount = Math.floor(appleTVs.length / 3) * 2 + (appleTVs.length % 3);
            return specialPriceCount * appleTVData.price;
        } else {
            return 0;
        }
    }
}

export class superIPadBulkDiscount implements PricingRule {
    sku = "ipd";
    applyOffer(items: string[]): number {
        const ipads = items.filter(obj => obj === this.sku);
        const iPadData = getProductBySku(this.sku);
        if (iPadData) {
            const price = ipads.length > 4 ? 499.99 : iPadData.price;
            return ipads.length * price;
        } else {
            return 0;
        }
    }
}