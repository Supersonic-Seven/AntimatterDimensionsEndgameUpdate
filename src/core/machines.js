export const MachineHandler = {
  _cacheTick: -1,
  _uncappedRM: null,
  _baseHardcapRM: null,
  _hardcapRM: null,
  _uncappedIM: null,
  _baseHardcapIM: null,
  _hardcapIM: null,
  _uncappedDM: null,

  _checkCache() {
    const tick = Lazy._tickCounter;
    if (this._cacheTick !== tick) {
      this.invalidateCache();
      this._cacheTick = tick;
    }
  },

  invalidateCache() {
    this._uncappedRM = null;
    this._baseHardcapRM = null;
    this._hardcapRM = null;
    this._uncappedIM = null;
    this._baseHardcapIM = null;
    this._hardcapIM = null;
    this._uncappedDM = null;
  },

  get baseRMCap() { return DC.E1000; },

  get baseHardcapRM() {
    this._checkCache();
    if (this._baseHardcapRM !== null) return this._baseHardcapRM;
    let effectMultipliers = DC.D1;
    if (ExpansionPack.teresaPack.isBought && !player.disablePostReality) effectMultipliers = effectMultipliers.timesEffectsOf(PerkShopUpgrade.rmMult);
    if (ExpansionPack.teresaPack.isBought && !player.disablePostReality && !Alpha.isDestroyed) effectMultipliers = effectMultipliers.times(Teresa.rmMultiplier);
    if (EffarigUnlock.endgame.canBeApplied) effectMultipliers = effectMultipliers.times(getAdjustedGlyphEffect("effarigrm"));
    const smallBoost = DC.D1.timesEffectsOf(EndgameMastery(153));
    const largeBoost = DC.D1.timesEffectsOf(SingularityMilestone.rmCap, Ra.unlocks.realityMachineCap).times(DivineDimensions.conversionFormula2).timesEffectOf(ResurgenceUpgrade.machineSurge);
    this._baseHardcapRM = Decimal.pow(this.baseRMCap.times(effectMultipliers).times(
      Decimal.pow(ImaginaryUpgrade(6).effectOrDefault(1), smallBoost)), largeBoost).times(
      ResurgenceUpgrade.rmSurge.isBought && !player.disablePostReality ? player.realities : 1).powEffectOf(CompressionUpgrade.entanglementSplit);
    return this._baseHardcapRM;
  },

  get hardcapRM() {
    this._checkCache();
    if (this._hardcapRM !== null) return this._hardcapRM;
    const rmHardcap = this.baseHardcapRM;
    this._hardcapRM = Alpha.isDestroyed ? rmHardcap.pow(this.uncappedRM.div(rmHardcap).add(1).log10().add(1).log10().add(1).log10().add(1)).times(Teresa.rmMultiplier) : rmHardcap;
    return this._hardcapRM;
  },

  get distanceToRMCap() {
    return this.hardcapRM.minus(Currency.realityMachines.value);
  },

  get realityMachineMultiplier() {
    return new Decimal(ShopPurchase.RMPurchases.currentMult).timesEffectOf(PerkShopUpgrade.rmMult).times(
      getAdjustedGlyphEffect("effarigrm")).times(Achievement(167).effectOrDefault(1));
  },

  get uncappedRM() {
    this._checkCache();
    if (this._uncappedRM !== null) return this._uncappedRM;
    let log10FinalEP = player.records.thisReality.maxEP.plus(gainedEternityPoints()).add(1).log10();
    if (!PlayerProgress.realityUnlocked()) {
      if (log10FinalEP.gt(8000)) log10FinalEP = new Decimal(8000);
      if (log10FinalEP.gt(6000)) log10FinalEP = log10FinalEP.sub((log10FinalEP.sub(6000)).times(0.75));
    }
    let rmGain = DC.E3.pow(log10FinalEP.div(4000).sub(1));
    // Increase base RM gain if <10 RM
    if (rmGain.gte(1) && rmGain.lt(10)) rmGain = new Decimal(27).div(4000).times(log10FinalEP).sub(26);
    rmGain = rmGain.times(this.realityMachineMultiplier);
    rmGain = rmGain.times(Teresa.rmMultiplier);
    if (EndgameMastery(143).isBought) {
      rmGain = rmGain.powEffectsOf(EndgameMastery(143));
    }
    rmGain = rmGain.pow(DivineDimensions.conversionFormula2);
    rmGain = rmGain.times(ResurgenceUpgrade.rmSurge.isBought && !player.disablePostReality ? player.realities : 1);
    rmGain = rmGain.powEffectOf(CompressionUpgrade.entanglementSplit);
    this._uncappedRM = rmGain.floor();
    return this._uncappedRM;
  },

  get gainedRealityMachines() {
    return this.uncappedRM.clampMax(this.hardcapRM);
  },

  get isIMUnlocked() {
    // Short-circuit on positive imaginary machine balance first
    return Currency.imaginaryMachines.gt(0) || Currency.realityMachines.value.gte(this.hardcapRM);
  },

  get baseIMCap() {
    if (Pelle.isDoomed) return new Decimal(1.6e15);
    return Decimal.min(this.uncappedIM, this.hardcapIM);
  },

  get baseIMHardcap() {
    return DC.E1000;
  },

  get baseHardcapIM() {
    this._checkCache();
    if (this._baseHardcapIM !== null) return this._baseHardcapIM;
    this._baseHardcapIM = this.baseIMHardcap.times(DualityUpgrade(6).effectOrDefault(1)).pow(EtherealStars.green.reward.times(
      DivineDimensions.conversionFormula2).timesEffectsOf(
      ResurgenceUpgrade.imSurge, ResurgenceUpgrade.machineSurge, CompressionUpgrade.entanglementSplit));
    return this._baseHardcapIM;
  },

  get hardcapIM() {
    this._checkCache();
    if (this._hardcapIM !== null) return this._hardcapIM;
    const imHardcap = this.baseHardcapIM;
    this._hardcapIM = Alpha.isDestroyed ? imHardcap.pow(this.uncappedIM.div(imHardcap).add(1).log10().add(1).log10().add(1).log10().add(1)) : imHardcap;
    return this._hardcapIM;
  },

  get uncappedIM() {
    this._checkCache();
    if (this._uncappedIM !== null) return this._uncappedIM;
    if (Pelle.isDoomed) {
      this._uncappedIM = new Decimal(1.6e15);
      return this._uncappedIM;
    }
    const logRM = this.uncappedRM.add(1).log10();
    const logLogRM = Decimal.log10(logRM);
    this._uncappedIM = Decimal.pow(Decimal.clampMin(logRM.sub(1000), 0), 2).times(
      Decimal.pow(Decimal.clampMin(logRM.sub(100000), 1), 0.2)).times(
      Decimal.pow(Decimal.clampMin(logRM.div(1000000000), 1), logLogRM.div(7.5))).pow(
      new Decimal(Effects.product(
        EndgameMastery(144),
        Ra.unlocks.imaginaryMachines,
        Ra.unlocks.imaginaryMachineEternityPower
      )).times(
        Decimal.max(logLogRM.sub(45), 0).div(10).add(1)).times(
        EtherealStars.green.reward).times(DivineDimensions.conversionFormula2).timesEffectsOf(
        ResurgenceUpgrade.imSurge, ResurgenceUpgrade.machineSurge, CompressionUpgrade.entanglementSplit));
    return this._uncappedIM;
  },

  get currentIMCap() {
    return Decimal.min(player.reality.iMCap.times(ImaginaryUpgrade(13).effectOrDefault(1)), this.hardcapIM);
  },

  // This is iM cap based on in-game values at that instant, may be lower than the actual cap
  get projectedIMCap() {
    return Decimal.min(this.baseIMCap.times(ImaginaryUpgrade(13).effectOrDefault(1)), this.hardcapIM);
  },

  // Use iMCap to store the base cap; applying multipliers separately avoids some design issues the 3xTP upgrade has
  updateIMCap() {
    if (this.uncappedRM.gte(this.baseRMCap)) {
      if (this.baseIMCap.gt(player.reality.iMCap)) {
        player.records.bestReality.iMCapSet = Glyphs.copyForRecords(Glyphs.active.filter(g => g !== null));
        player.reality.iMCap = this.baseIMCap;
      }
    }
  },

  // Time in seconds to reduce the missing amount by a factor of two
  get scaleTimeForIM() {
    return 60 / ImaginaryUpgrade(20).effectOrDefault(1);
  },

  gainedImaginaryMachines(diff) {
    return (this.currentIMCap.sub(Currency.imaginaryMachines.value)).times(
      new Decimal(1).sub(Decimal.pow(2, new Decimal(0).sub(diff).div(1000).div(this.scaleTimeForIM))));
  },

  estimateIMTimer(cost) {
    const imCap = this.currentIMCap;
    if (imCap.lte(cost)) return Infinity;
    const currentIM = Currency.imaginaryMachines.value;
    // This is doing log(a, 1/2) - log(b, 1/2) where a is % left to imCap of cost and b is % left to imCap of current
    // iM. log(1 - x, 1/2) should be able to estimate the time taken for iM to increase from 0 to imCap * x since every
    // fixed interval the difference between current iM to max iM should decrease by a factor of 1/2.
    return Decimal.max(0, new Decimal(Decimal.log2(imCap.div(imCap.sub(cost)))).sub(
      Decimal.log2(imCap.div(imCap.sub(currentIM))))).times(this.scaleTimeForIM);
  },

  get isDMUnlocked() {
    return Currency.dualMachines.gt(0) || Currency.imaginaryMachines.value.gte(this.hardcapIM);
  },

  get baseDMCap() {
    return Decimal.min(this.uncappedDM, this.hardcapDM);
  },

  get baseDMHardcap() {
    return DC.E1000;
  },

  get baseHardcapDM() {
    return this.baseDMHardcap;
  },

  get hardcapDM() {
    return this.baseHardcapDM;
  },

  get uncappedDM() {
    this._checkCache();
    if (this._uncappedDM !== null) return this._uncappedDM;
    const uncappedRM = this.uncappedRM;
    const log2CurRM = Decimal.log10(Currency.realityMachines.value.add(1).log10().add(1));
    const log3RM = Decimal.log10(Decimal.log10(Decimal.log10(uncappedRM.add(1)).add(1)).add(1));
    this._uncappedDM = Decimal.pow(Decimal.clampMin(this.uncappedIM.add(1).log10().sub(1000), 0), Decimal.clampMin(
      log2CurRM.sub(3).min(2).times(log2CurRM.div(5).max(1).pow(0.5)), 1).times(
      Decimal.clampMin(log3RM.sub(1.75).times(12).min(0.6).add(1), 1).add(
        Decimal.clampMin(log3RM.sub(1.8).times(4).min(0.6), 0)).add(
        Decimal.clampMin(log3RM.sub(1.95).times(2), 0))).times(
      DivinityMilestone.firstDivine.isReached && !player.disablePostReality ? 1.1 : 1).times(
      DivineDimensions.conversionFormula2).timesEffectsOf(
      ResurgenceUpgrade.machineSurge, EndgameMastery(213), CompressionUpgrade.entanglementSplit)).timesEffectOf(
      EndgameMastery(223));
    return this._uncappedDM;
  },

  get currentDMCap() {
    return Decimal.min(player.reality.jMCap.times(DualityUpgrade(13).effectOrDefault(1)), this.hardcapDM);
  },

  // This is jM cap based on in-game values at that instant, may be lower than the actual cap
  get projectedDMCap() {
    return Decimal.min(this.baseDMCap.times(DualityUpgrade(13).effectOrDefault(1)), this.hardcapDM);
  },

  // Use DMCap to store the base cap; applying multipliers separately avoids some design issues the 3xTP upgrade has
  updateDMCap() {
    if (this.uncappedIM.gte(this.baseIMCap)) {
      if (this.baseDMCap.gt(player.reality.jMCap)) {
        player.reality.jMCap = this.baseDMCap;
      }
    }
  },

  // Time in seconds to reduce the missing amount by a factor of two
  get scaleTimeForDM() {
    return ((600 / DualityUpgrade(20).effectOrDefault(1)) / (DivinityUpgrade.divineL1U10.isBought ? 2 : 1)) /
      EndgameMastery(233).effectOrDefault(1);
  },

  gainedDualMachines(diff) {
    return (this.currentDMCap.sub(Currency.dualMachines.value)).times(
      new Decimal(1).sub(Decimal.pow(2, new Decimal(0).sub(diff).div(1000).div(this.scaleTimeForDM))));
  },

  estimateDMTimer(cost) {
    const jmCap = this.currentDMCap;
    if (jmCap.lte(cost)) return Infinity;
    const currentDM = Currency.dualMachines.value;
    // This is doing log(a, 1/2) - log(b, 1/2) where a is % left to jmCap of cost and b is % left to jmCap of current
    // jM. log(1 - x, 1/2) should be able to estimate the time taken for jM to increase from 0 to jmCap * x since every
    // fixed interval the difference between current jM to max jM should decrease by a factor of 1/2.
    return Decimal.max(0, new Decimal(Decimal.log2(jmCap.div(jmCap.sub(cost)))).sub(
      Decimal.log2(jmCap.div(jmCap.sub(currentDM))))).times(this.scaleTimeForDM);
  }
};

for (const ev of [
  GAME_EVENT.REALITY_RESET_AFTER,
  GAME_EVENT.ENDGAME_RESET_AFTER,
  GAME_EVENT.ETERNITY_RESET_AFTER,
  GAME_EVENT.BIG_CRUNCH_AFTER,
  GAME_EVENT.GLYPHS_CHANGED,
  GAME_EVENT.GAME_LOAD
]) {
  EventHub.logic.on(ev, () => MachineHandler.invalidateCache());
}
