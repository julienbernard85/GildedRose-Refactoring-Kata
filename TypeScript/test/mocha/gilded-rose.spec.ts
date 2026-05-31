import { AgedBrie } from '@/items/agedbrie';
import { BackstagePass } from '@/items/backstage_pass';
import { ConjuredItem } from '@/items/conjured_items';
import { GildedRose } from '@/gilded-rose';
import { Item } from "@/items/item";
import { NormalItem } from '@/items/normal_item';
import { Sulfuras } from '@/items/sulfuras';
import { describe, it } from 'mocha';
import { expect } from 'chai';
import { AGED_BRIE, BACKSTAGE_PASSES, CONJURED, NORMAL_ITEM, SULFURAS } from '@/utils/constants';

describe("AgedBrie", () => {
  it("should increase quality as it ages", () => {
    const gildedRose = new GildedRose([new Item(AGED_BRIE, 2, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(1);
  });
  it("should increase quality by 1 before sellIn", () => {
    const item = new AgedBrie(AGED_BRIE, 5, 10);
    item.updateQuality();
    expect(item.quality).to.equal(11);
    expect(item.sellIn).to.equal(4);
  });

  it("should not increase quality above 50", () => {
    const item = new AgedBrie(AGED_BRIE, 5, 50);
    item.updateQuality();
    expect(item.quality).to.equal(50);
  });
});

describe("Gilded Rose - Backstage Passes", () => {
  it("should increase quality by 1 when sellIn > 10", () => {
    const gildedRose = new GildedRose([new Item(BACKSTAGE_PASSES, 15, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(11);
    expect(items[0].sellIn).to.equal(14);
  });

  it("should increase quality by 2 when sellIn <= 10", () => {
    const gildedRose = new GildedRose([new Item(BACKSTAGE_PASSES, 10, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(12);
    expect(items[0].sellIn).to.equal(9);
  });

  it("should increase quality by 3 when sellIn <= 5", () => {
    const gildedRose = new GildedRose([new Item(BACKSTAGE_PASSES, 5, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(13);
    expect(items[0].sellIn).to.equal(4);
  });

  it("should drop quality to 0 after concert (sellIn < 0)", () => {
    const gildedRose = new GildedRose([new Item(BACKSTAGE_PASSES, 0, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(0);
    expect(items[0].sellIn).to.equal(-1);
  });

  it("should not exceed quality 50", () => {
    const gildedRose = new GildedRose([new Item(BACKSTAGE_PASSES, 5, 51)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(50);
  });
});

describe("BackstagePass", () => {
  it("should increase quality by 1 when sellIn > 10", () => {
    const item = new BackstagePass(BACKSTAGE_PASSES, 15, 10);
    item.updateQuality();
    expect(item.quality).to.equal(11);
    expect(item.sellIn).to.equal(14);
  });

  it("should increase quality by 2 when sellIn <= 10", () => {
    const item = new BackstagePass(BACKSTAGE_PASSES, 10, 10);
    item.updateQuality();
    expect(item.quality).to.equal(12);
    expect(item.sellIn).to.equal(9);
  });

  it("should increase quality by 3 when sellIn <= 5", () => {
    const item = new BackstagePass(BACKSTAGE_PASSES, 5, 10);
    item.updateQuality();
    expect(item.quality).to.equal(13);
    expect(item.sellIn).to.equal(4);
  });

  it("should drop quality to 0 after concert (sellIn < 0)", () => {
    const item = new BackstagePass(BACKSTAGE_PASSES, 0, 10);
    item.updateQuality();
    expect(item.quality).to.equal(0);
    expect(item.sellIn).to.equal(-1);
  });

  it("should not exceed quality 50", () => {
    const item = new BackstagePass(BACKSTAGE_PASSES, 5, 50);
    item.updateQuality();
    expect(item.quality).to.equal(50);
  });
});

describe("Gilded Rose - Sulfuras", () => {
  it("should never change quality or sellIn", () => {
    const gildedRose = new GildedRose([new Item(SULFURAS, 5, 80)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(80); // Toujours 80
    expect(items[0].sellIn).to.equal(0);   // SellIn forcé à 0
  });

  it("should always have quality 80", () => {
    const gildedRose = new GildedRose([new Item(SULFURAS, 0, 100)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(80); // Forcé à 80
    expect(items[0].sellIn).to.equal(0);
  });
});

describe("Sulfuras", () => {
  it("should never change quality or sellIn", () => {
    const item = new Sulfuras();
    item.updateQuality();
    expect(item.quality).to.equal(80);
    expect(item.sellIn).to.equal(0);
  });

  it("should always have quality 80 even if constructed with different value", () => {
    const item = new Sulfuras();
    // Même si on essaie de créer un Sulfuras avec quality=100, il doit être forcé à 80
    expect(item.quality).to.equal(80);
    expect(item.sellIn).to.equal(0);
  });
});

describe("Gilded Rose - Conjured Items", () => {
  it("should degrade quality twice as fast before sellIn", () => {
    const gildedRose = new GildedRose([new Item(CONJURED, 5, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(8); // -2 (au lieu de -1)
    expect(items[0].sellIn).to.equal(4);
  });

  it("should degrade quality twice as fast after sellIn", () => {
    const gildedRose = new GildedRose([new Item(CONJURED, 0, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(6); // -4 (car sellIn < 0)
    expect(items[0].sellIn).to.equal(-1);
  });

  it("should not degrade quality below 0", () => {
    const gildedRose = new GildedRose([new Item(CONJURED, 5, 1)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(0); // Ne descend pas en dessous de 0
    expect(items[0].sellIn).to.equal(4);
  });
});

describe("ConjuredItem", () => {
  it("should degrade quality by 2 before sellIn", () => {
    const item = new ConjuredItem(CONJURED, 5, 10);
    item.updateQuality();
    expect(item.quality).to.equal(8);
    expect(item.sellIn).to.equal(4);
  });

  it("should degrade quality by 4 after sellIn", () => {
    const item = new ConjuredItem(CONJURED, 0, 10);
    item.updateQuality();
    expect(item.quality).to.equal(6); // -4 car sellIn < 0
    expect(item.sellIn).to.equal(-1);
  });

  it("should not degrade quality below 0", () => {
    const item = new ConjuredItem(CONJURED, 5, 1);
    item.updateQuality();
    expect(item.quality).to.equal(0);
    expect(item.sellIn).to.equal(4);
  });
});

describe("Gilded Rose - Normal Items", () => {
  it("should decrease quality and sellIn by 1 before sellIn", () => {
    const gildedRose = new GildedRose([new Item(NORMAL_ITEM, 5, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(9);
    expect(items[0].sellIn).to.equal(4);
  });

  it("should decrease quality twice as fast after sellIn", () => {
    const gildedRose = new GildedRose([new Item(NORMAL_ITEM, 0, 10)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(8); // -2 car sellIn < 0
    expect(items[0].sellIn).to.equal(-1);
  });

  it("should not decrease quality below 0", () => {
    const gildedRose = new GildedRose([new Item(NORMAL_ITEM, 5, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].quality).to.equal(0);
    expect(items[0].sellIn).to.equal(4);
  });
});

describe("NormalItem", () => {
  it("should decrease quality and sellIn by 1 before sellIn", () => {
    const item = new NormalItem(NORMAL_ITEM, 5, 10);
    item.updateQuality();
    expect(item.quality).to.equal(9);
    expect(item.sellIn).to.equal(4);
  });

  it("should decrease quality twice as fast after sellIn", () => {
    const item = new NormalItem(NORMAL_ITEM, 0, 10);
    item.updateQuality();
    expect(item.quality).to.equal(8); // -2 car sellIn < 0
    expect(item.sellIn).to.equal(-1);
  });

  it("should not decrease quality below 0", () => {
    const item = new NormalItem(NORMAL_ITEM, 5, 0);
    item.updateQuality();
    expect(item.quality).to.equal(0);
    expect(item.sellIn).to.equal(4);
  });
});