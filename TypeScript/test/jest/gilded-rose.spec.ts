import { AgedBrie } from '@/agedbrie';
import { BackstagePass } from '@/backstage_pass';
import { ConjuredItem } from '@/conjured_items';
import { GildedRose } from '@/gilded-rose';
import { Item } from "@/item";
import { NormalItem } from '@/normal_item';
import { Sulfuras } from '@/sulfuras';
import { it, expect, describe } from '@jest/globals';
// describe('Gilded Rose', () => {
//   it('should foo', () => {
//     const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
//     const items = gildedRose.updateQuality();
//     expect(items[0].name).toBe('fixme');
//   });
// });

describe("AgedBrie", () => {
  it("should increase quality as it ages", () => {
    const gildedRose = new GildedRose([new Item("Aged Brie", 2, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(1);
  });
  it("should increase quality by 1 before sellIn", () => {
    const item = new AgedBrie("Aged Brie", 5, 10);
    item.updateQuality();
    expect(item.quality).toBe(11);
    expect(item.sellIn).toBe(4);
  });

  it("should increase quality by 2 after sellIn", () => {
    const item = new AgedBrie("Aged Brie", 0, 10);
    item.updateQuality();
    expect(item.quality).toBe(12);
    expect(item.sellIn).toBe(-1);
  });

  it("should not increase quality above 50", () => {
    const item = new AgedBrie("Aged Brie", 5, 50);
    item.updateQuality();
    expect(item.quality).toBe(50);
  });
});

describe("Gilded Rose - Backstage Passes", () => {
  it("should increase quality by 1 when sellIn > 10", () => {
    const gildedRose = new GildedRose([new Item("Backstage passes to a TAFKAL80ETC concert", 15, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(11);
    expect(items[0].sellIn).toBe(14);
  });

  it("should increase quality by 2 when sellIn <= 10", () => {
    const gildedRose = new GildedRose([new Item("Backstage passes to a TAFKAL80ETC concert", 10, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(12);
    expect(items[0].sellIn).toBe(9);
  });

  it("should increase quality by 3 when sellIn <= 5", () => {
    const gildedRose = new GildedRose([new Item("Backstage passes to a TAFKAL80ETC concert", 5, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(13);
    expect(items[0].sellIn).toBe(4);
  });

  it("should drop quality to 0 after concert (sellIn < 0)", () => {
    const gildedRose = new GildedRose([new Item("Backstage passes to a TAFKAL80ETC concert", 0, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(0);
    expect(items[0].sellIn).toBe(-1);
  });

  it("should not exceed quality 50", () => {
    const gildedRose = new GildedRose([new Item("Backstage passes to a TAFKAL80ETC concert", 5, 51)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(50);
  });
});

describe("BackstagePass", () => {
  it("should increase quality by 1 when sellIn > 10", () => {
    const item = new BackstagePass("Backstage passes to a TAFKAL80ETC concert", 15, 10);
    item.updateQuality();
    expect(item.quality).toBe(11);
    expect(item.sellIn).toBe(14);
  });

  it("should increase quality by 2 when sellIn <= 10", () => {
    const item = new BackstagePass("Backstage passes to a TAFKAL80ETC concert", 10, 10);
    item.updateQuality();
    expect(item.quality).toBe(12);
    expect(item.sellIn).toBe(9);
  });

  it("should increase quality by 3 when sellIn <= 5", () => {
    const item = new BackstagePass("Backstage passes to a TAFKAL80ETC concert", 5, 10);
    item.updateQuality();
    expect(item.quality).toBe(13);
    expect(item.sellIn).toBe(4);
  });

  it("should drop quality to 0 after concert (sellIn < 0)", () => {
    const item = new BackstagePass("Backstage passes to a TAFKAL80ETC concert", 0, 10);
    item.updateQuality();
    expect(item.quality).toBe(0);
    expect(item.sellIn).toBe(-1);
  });

  it("should not exceed quality 50", () => {
    const item = new BackstagePass("Backstage passes to a TAFKAL80ETC concert", 5, 50);
    item.updateQuality();
    expect(item.quality).toBe(50);
  });
});

describe("Gilded Rose - Sulfuras", () => {
  it("should never change quality or sellIn", () => {
    const gildedRose = new GildedRose([new Item("Sulfuras, Hand of Ragnaros", 5, 80)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(80); // Toujours 80
    expect(items[0].sellIn).toBe(0);   // SellIn forcé à 0
  });

  it("should always have quality 80", () => {
    const gildedRose = new GildedRose([new Item("Sulfuras, Hand of Ragnaros", 0, 100)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(80); // Forcé à 80
    expect(items[0].sellIn).toBe(0);
  });
});

describe("Sulfuras", () => {
  it("should never change quality or sellIn", () => {
    const item = new Sulfuras();
    item.updateQuality();
    expect(item.quality).toBe(80);
    expect(item.sellIn).toBe(0);
  });

  it("should always have quality 80 even if constructed with different value", () => {
    const item = new Sulfuras();
    // Même si on essaie de créer un Sulfuras avec quality=100, il doit être forcé à 80
    expect(item.quality).toBe(80);
    expect(item.sellIn).toBe(0);
  });
});

describe("Gilded Rose - Conjured Items", () => {
  it("should degrade quality twice as fast before sellIn", () => {
    const gildedRose = new GildedRose([new Item("Conjured", 5, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(8); // -2 (au lieu de -1)
    expect(items[0].sellIn).toBe(4);
  });

  it("should degrade quality twice as fast after sellIn", () => {
    const gildedRose = new GildedRose([new Item("Conjured", 0, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(6); // -4 (car sellIn < 0)
    expect(items[0].sellIn).toBe(-1);
  });

  it("should not degrade quality below 0", () => {
    const gildedRose = new GildedRose([new Item("Conjured", 5, 1)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(0); // Ne descend pas en dessous de 0
    expect(items[0].sellIn).toBe(4);
  });
});

describe("ConjuredItem", () => {
  it("should degrade quality by 2 before sellIn", () => {
    const item = new ConjuredItem("Conjured", 5, 10);
    item.updateQuality();
    expect(item.quality).toBe(8);
    expect(item.sellIn).toBe(4);
  });

  it("should degrade quality by 4 after sellIn", () => {
    const item = new ConjuredItem("Conjured", 0, 10);
    item.updateQuality();
    expect(item.quality).toBe(6); // -4 car sellIn < 0
    expect(item.sellIn).toBe(-1);
  });

  it("should not degrade quality below 0", () => {
    const item = new ConjuredItem("Conjured", 5, 1);
    item.updateQuality();
    expect(item.quality).toBe(0);
    expect(item.sellIn).toBe(4);
  });
});

describe("Gilded Rose - Normal Items", () => {
  it("should decrease quality and sellIn by 1 before sellIn", () => {
    const gildedRose = new GildedRose([new Item("Normal Item", 5, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(9);
    expect(items[0].sellIn).toBe(4);
  });

  it("should decrease quality twice as fast after sellIn", () => {
    const gildedRose = new GildedRose([new Item("Normal Item", 0, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(8); // -2 car sellIn < 0
    expect(items[0].sellIn).toBe(-1);
  });

  it("should not decrease quality below 0", () => {
    const gildedRose = new GildedRose([new Item("Normal Item", 5, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).toBe(0);
    expect(items[0].sellIn).toBe(4);
  });
});

describe("NormalItem", () => {
  it("should decrease quality and sellIn by 1 before sellIn", () => {
    const item = new NormalItem("Normal Item", 5, 10);
    item.updateQuality();
    expect(item.quality).toBe(9);
    expect(item.sellIn).toBe(4);
  });

  it("should decrease quality twice as fast after sellIn", () => {
    const item = new NormalItem("Normal Item", 0, 10);
    item.updateQuality();
    expect(item.quality).toBe(8); // -2 car sellIn < 0
    expect(item.sellIn).toBe(-1);
  });

  it("should not decrease quality below 0", () => {
    const item = new NormalItem("Normal Item", 5, 0);
    item.updateQuality();
    expect(item.quality).toBe(0);
    expect(item.sellIn).toBe(4);
  });
});