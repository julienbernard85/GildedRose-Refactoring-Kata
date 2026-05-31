import { Item } from "./item";

export abstract class UpdatableItem extends Item {
  abstract updateQuality(): void;

  protected normalizeQuality(min: number = 0, max: number = 50): void {
    if (this.quality < min) this.quality = min;
    if (this.quality > max) this.quality = max;
  }
}