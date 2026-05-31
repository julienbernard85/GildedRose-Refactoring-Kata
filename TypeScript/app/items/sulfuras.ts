import { SULFURAS } from "../utils/constants";
import { UpdatableItem } from "./updatable_item";

export class Sulfuras extends UpdatableItem {
  constructor() {
    super(SULFURAS, 0, 80);
  }

  updateQuality(): void {
    // Sulfuras ne change jamais !
  }
}