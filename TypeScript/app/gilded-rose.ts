import { Item } from "./items/item";
import { UpdatableItem } from "./items/updatable_item";
import { NormalItem } from "./items/normal_item";
import { AgedBrie } from "./items/agedbrie";
import { BackstagePass } from "./items/backstage_pass";
import { Sulfuras } from "./items/sulfuras";
import { ConjuredItem } from "./items/conjured_items";
import { AGED_BRIE, BACKSTAGE_PASSES, SULFURAS, CONJURED } from "./utils/constants";

export class GildedRose {
  items: Array<Item>;

  constructor(items: Array<Item> = []) {
    this.items = items;
  }

  updateQuality(): Array<Item> {
    this.items.forEach(item => {
      let updatableItem: UpdatableItem;
      switch (item.name) {
        case AGED_BRIE:
          updatableItem = new AgedBrie(item.name, item.sellIn, item.quality);
          break;
        case BACKSTAGE_PASSES:
          updatableItem = new BackstagePass(item.name, item.sellIn, item.quality);
          break;
        case SULFURAS:
          updatableItem = new Sulfuras();
          break;
        case CONJURED:
          updatableItem = new ConjuredItem(item.name, item.sellIn, item.quality);
          break;
        default:
          updatableItem = new NormalItem(item.name, item.sellIn, item.quality);
      }
      updatableItem.updateQuality();
      item.sellIn = updatableItem.sellIn;
      item.quality = updatableItem.quality;
    });
    return this.items;
  }
}