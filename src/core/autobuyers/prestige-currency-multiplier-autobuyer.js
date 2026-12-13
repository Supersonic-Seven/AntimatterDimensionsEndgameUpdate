import { AutobuyerState } from "./autobuyer";

export class IPMultAutobuyerState extends AutobuyerState {
  get data() {
    return player.auto.ipMultBuyer;
  }

  get name() {
    return `Infinity Point Multiplier`;
  }

  get isUnlocked() {
    return (EternityMilestone.autobuyerIPMult.isReached && (!Pelle.isDoomed || PelleDestructionUpgrade.x2IPUpgrade.canBeApplied)) ||
      (LHC.voidRunning && NullUpgrade.limerick5.isBought);
  }

  get hasUnlimitedBulk() {
    return true;
  }

  tick() {
    InfinityUpgrade.ipMult.buyMax();
  }
}

export class EPMultAutobuyerState extends AutobuyerState {
  get data() {
    return player.auto.epMultBuyer;
  }

  get name() {
    return `Eternity Point Multiplier`;
  }

  get isUnlocked() {
    if (LHC.voidRunning && NullUpgrade.limerick5.isBought) return true;
    return !player.disablePostReality && RealityUpgrade(13).isBought && (!Pelle.isDoomed || PelleDestructionUpgrade.x5EPUpgrade.canBeApplied);
  }

  get hasUnlimitedBulk() {
    return true;
  }

  tick() {
    // TD autobuyers 1..8 all call this before buying; skip duplicate runs in the same tick unless EP changed
    if (!this.isActive) return;
    const ep = Currency.eternityPoints.value;
    const tick = Lazy._tickCounter;
    if (this._epTick === tick &&
      this._epSign === ep.sign &&
      this._epLayer === ep.layer &&
      this._epMag === ep.mag) {
      return;
    }
    this._epTick = tick;
    this._epSign = ep.sign;
    this._epLayer = ep.layer;
    this._epMag = ep.mag;
    applyEU2();
    EternityUpgrade.epMult.buyMax(true);
  }
}

export class CIPMultAutobuyerState extends AutobuyerState {
  get data() {
    return player.auto.cipMultBuyer;
  }

  get name() {
    return `Celestial Infinity Point Multiplier`;
  }

  get isUnlocked() {
    return CelestialEternityUpgrade.x2CIPAuto.isBought;
  }

  get hasUnlimitedBulk() {
    return true;
  }

  tick() {
    CelestialInfinityUpgrade.cipMult.buyMax();
  }
}
