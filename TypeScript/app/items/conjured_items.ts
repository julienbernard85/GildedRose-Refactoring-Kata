import { UpdatableItem } from "./updatable_item";

export class ConjuredItem extends UpdatableItem {
  updateQuality(): void {
    this.sellIn--;
    if (this.quality > 0) {
      this.quality -= 2; 
    }
    if (this.sellIn < 0 && this.quality > 0) {
      this.quality -= 2;
    }
    this.normalizeQuality();
  }
}