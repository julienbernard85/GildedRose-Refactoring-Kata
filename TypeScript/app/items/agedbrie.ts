import { UpdatableItem } from "./updatable_item";

export class AgedBrie extends UpdatableItem {
    updateQuality(): void {
        this.sellIn--;

        if (this.quality < 50) {
            this.quality++;
        }
        
        this.normalizeQuality();
    }
}