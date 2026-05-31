import { UpdatableItem } from "./updatable_item";

export class BackstagePass extends UpdatableItem {
    updateQuality(): void {
        this.sellIn--;
        if (this.quality < 50) {
        this.quality++;
        if (this.sellIn < 11 && this.quality < 50) {
            this.quality++;
        }
        if (this.sellIn < 6 && this.quality < 50) {
            this.quality++;
        }
        }
        if (this.sellIn < 0) {
        this.quality = 0;
        }
        this.normalizeQuality();
    }
}