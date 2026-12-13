import { AnnihilationAutobuyerState } from "./annihilation-autobuyer";
import { AntimatterDimensionAutobuyerState } from "./antimatter-dimension-autobuyer";
import { BigCrunchAutobuyerState } from "./big-crunch-autobuyer";
import { BlackHolePowerAutobuyerState } from "./black-hole-power-autobuyer";
import { BulkSingularityAutobuyerState } from "./bulk-singularity-autobuyer";
import { CelestialCrunchAutobuyerState } from "./celestial-crunch-autobuyer";
import { CelestialDimBoostAutobuyerState } from "./celestial-dimboost-autobuyer";
import { CelestialDimensionAutobuyerState } from "./celestial-dimension-autobuyer";
import { CelestialEternityAutobuyerState } from "./celestial-eternity-autobuyer";
import { CelestialGalaxyAutobuyerState } from "./celestial-galaxy-autobuyer";
import { CelestialTickspeedAutobuyerState } from "./celestial-tickspeed-autobuyer";
import { DarkMatterDimensionAscensionAutobuyerState } from "./dark-matter-dimension-ascension-autobuyer";
import { DarkMatterDimensionAutobuyerState } from "./dark-matter-dimension-autobuyer";
import { DilationUpgradeAutobuyerState } from "./dilation-upgrade-autobuyer";
import { DimBoostAutobuyerState } from "./dimboost-autobuyer";
import { DivineDimensionAutobuyerState } from "./divine-dimension-autobuyer";
import { DualityUpgradeAutobuyerState } from "./duality-upgrade-autobuyer";
import { EndgameAutobuyerState } from "./endgame-autobuyer";
import { EndgameUpgradeAutobuyerState } from "./endgame-upgrade-autobuyer";
import { EternityAutobuyerState } from "./eternity-autobuyer";
import { GalaxyAutobuyerState } from "./galaxy-autobuyer";
import { GalaxyGeneratorAutobuyerState } from "./galaxy-generator-autobuyer";
import { ImaginaryUpgradeAutobuyerState } from "./imaginary-upgrade-autobuyer";
import { InfinityDimensionAutobuyerState } from "./infinity-dimension-autobuyer";
import { EPMultAutobuyerState, IPMultAutobuyerState, CIPMultAutobuyerState } from "./prestige-currency-multiplier-autobuyer";
import { MusicGlyphPurgeAutobuyerState } from "./music-glyph-purge-autobuyer";
import { PelleDilationUpgradeAutobuyerState } from "./pelle-dilation-upgrade-autobuyer";
import { RealityAutobuyerState } from "./reality-autobuyer";
import { RealityUpgradeAutobuyerState } from "./reality-upgrade-autobuyer";
import { ReplicantiGalaxyAutobuyerState } from "./replicanti-galaxy-autobuyer";
import { ReplicantiUpgradeAutobuyerState } from "./replicanti-upgrade-autobuyer";
import { SacrificeAutobuyerState } from "./sacrifice-autobuyer";
import { SingularityAutobuyerState } from "./singularity-autobuyer";
import { TesseractAutobuyerState } from "./tesseract-autobuyer";
import { TickspeedAutobuyerState } from "./tickspeed-autobuyer";
import { TimeDimensionAutobuyerState } from "./time-dimension-autobuyer";
import { TimeTheoremAutobuyerState } from "./time-theorem-autobuyer";

export const Autobuyer = {
  annihilation: new AnnihilationAutobuyerState(),
  antimatterDimension: AntimatterDimensionAutobuyerState.createAccessor(),
  bigCrunch: new BigCrunchAutobuyerState(),
  blackHolePower: BlackHolePowerAutobuyerState.createAccessor(),
  bulkSingularity: new BulkSingularityAutobuyerState(),
  celestialCrunch: new CelestialCrunchAutobuyerState(),
  celestialDimboost: new CelestialDimBoostAutobuyerState(),
  celestialDimension: CelestialDimensionAutobuyerState.createAccessor(),
  celestialEternity: new CelestialEternityAutobuyerState(),
  celestialGalaxy: new CelestialGalaxyAutobuyerState(),
  celestialTickspeed: new CelestialTickspeedAutobuyerState(),
  darkMatterDimsAscension: new DarkMatterDimensionAscensionAutobuyerState(),
  darkMatterDims: new DarkMatterDimensionAutobuyerState(),
  dilationUpgrade: DilationUpgradeAutobuyerState.createAccessor(),
  dimboost: new DimBoostAutobuyerState(),
  divineDimension: DivineDimensionAutobuyerState.createAccessor(),
  dualityUpgrade: DualityUpgradeAutobuyerState.createAccessor(),
  endgame: new EndgameAutobuyerState(),
  endgameUpgrade: EndgameUpgradeAutobuyerState.createAccessor(),
  eternity: new EternityAutobuyerState(),
  galaxy: new GalaxyAutobuyerState(),
  galaxyGenerator: GalaxyGeneratorAutobuyerState.createAccessor(),
  imaginaryUpgrade: ImaginaryUpgradeAutobuyerState.createAccessor(),
  infinityDimension: InfinityDimensionAutobuyerState.createAccessor(),
  ipMult: new IPMultAutobuyerState(),
  epMult: new EPMultAutobuyerState(),
  cipMult: new CIPMultAutobuyerState(),
  musicGlyphPurge: new MusicGlyphPurgeAutobuyerState(),
  pelleDilationUpgrade: PelleDilationUpgradeAutobuyerState.createAccessor(),
  reality: new RealityAutobuyerState(),
  realityUpgrade: RealityUpgradeAutobuyerState.createAccessor(),
  replicantiGalaxy: new ReplicantiGalaxyAutobuyerState(),
  replicantiUpgrade: ReplicantiUpgradeAutobuyerState.createAccessor(),
  sacrifice: new SacrificeAutobuyerState(),
  singularity: new SingularityAutobuyerState(),
  tesseract: new TesseractAutobuyerState(),
  tickspeed: new TickspeedAutobuyerState(),
  timeDimension: TimeDimensionAutobuyerState.createAccessor(),
  timeTheorem: new TimeTheoremAutobuyerState()
};

export const Autobuyers = (function() {
  const antimatterDimensions = Autobuyer.antimatterDimension.zeroIndexed;
  const infinityDimensions = Autobuyer.infinityDimension.zeroIndexed;
  const timeDimensions = Autobuyer.timeDimension.zeroIndexed;
  const celestialDimensions = Autobuyer.celestialDimension.zeroIndexed;
  const divineDimensions = Autobuyer.divineDimension.zeroIndexed;

  const dimensions = [antimatterDimensions, infinityDimensions, timeDimensions, celestialDimensions, divineDimensions];

  const prestige = [
    Autobuyer.bigCrunch,
    Autobuyer.eternity,
    Autobuyer.reality,
    Autobuyer.endgame,
    Autobuyer.celestialCrunch,
    Autobuyer.celestialEternity
  ];

  const single = [
    Autobuyer.sacrifice,
    Autobuyer.replicantiGalaxy,
    Autobuyer.timeTheorem,
    Autobuyer.ipMult,
    Autobuyer.epMult,
    Autobuyer.cipMult,
    Autobuyer.darkMatterDims,
    Autobuyer.darkMatterDimsAscension,
    Autobuyer.singularity,
    Autobuyer.annihilation,
    Autobuyer.tesseract,
    Autobuyer.musicGlyphPurge,
  ];

  const singleComplex = [
    Autobuyer.tickspeed,
    Autobuyer.galaxy,
    Autobuyer.dimboost,
    Autobuyer.bulkSingularity,
    Autobuyer.celestialTickspeed,
    Autobuyer.celestialDimboost,
    Autobuyer.celestialGalaxy
  ].concat(single);

  const arrays = [
    Autobuyer.replicantiUpgrade.zeroIndexed,
    Autobuyer.dilationUpgrade.zeroIndexed,
    Autobuyer.pelleDilationUpgrade.zeroIndexed,
    Autobuyer.blackHolePower.zeroIndexed,
    Autobuyer.realityUpgrade.zeroIndexed,
    Autobuyer.imaginaryUpgrade.zeroIndexed,
    Autobuyer.dualityUpgrade.zeroIndexed,
    Autobuyer.galaxyGenerator.zeroIndexed,
    Autobuyer.endgameUpgrade.zeroIndexed,
  ];
  const all = dimensions.concat(prestige, singleComplex, arrays);
  const multiple = [
    Autobuyer.antimatterDimension,
    Autobuyer.infinityDimension,
    Autobuyer.timeDimension,
    Autobuyer.celestialDimension,
    Autobuyer.divineDimension,
    Autobuyer.replicantiUpgrade,
    Autobuyer.dilationUpgrade,
    Autobuyer.pelleDilationUpgrade,
    Autobuyer.blackHolePower,
    Autobuyer.realityUpgrade,
    Autobuyer.imaginaryUpgrade,
    Autobuyer.dualityUpgrade,
    Autobuyer.galaxyGenerator,
    Autobuyer.endgameUpgrade,
  ];

  const allFlattened = all.flat();
  const resettableAutobuyers = allFlattened.filter(n => n.resetTick !== undefined);

  return {
    all: allFlattened,
    display: [multiple, single],
    upgradeable: antimatterDimensions.concat(
      Autobuyer.tickspeed,
      Autobuyer.dimboost,
      Autobuyer.galaxy,
      Autobuyer.bigCrunch,
    ),

    get unlocked() {
      return Autobuyers.all.filter(a => a.isUnlocked || a.isBought);
    },

    get hasAutobuyersForEditModal() {
      return [Autobuyer.bulkSingularity,
        Autobuyer.dimboost,
        Autobuyer.celestialDimboost,
        Autobuyer.galaxy,
        Autobuyer.celestialGalaxy,
        Autobuyer.bigCrunch,
        Autobuyer.celestialCrunch,
        Autobuyer.eternity,
        Autobuyer.celestialEternity,
        Autobuyer.reality,
        Autobuyer.endgame].some(autobuyer => autobuyer.isUnlocked);
    },

    toggle() {
      player.auto.autobuyersOn = !player.auto.autobuyersOn;
    },

    tick() {
      if (!player.auto.autobuyersOn) return;
      PerformanceStats.start("Autobuyers");

      // The canTick condition must be checked after the previous autobuyer has triggered
      // in order to avoid slow dimension autobuyers.
      for (const autobuyer of Autobuyers.all) {
        if (autobuyer.canTick) autobuyer.tick();
      }

      PerformanceStats.end();
    },

    resetTick(prestigeEvent) {
      for (const autobuyer of resettableAutobuyers) {
        autobuyer.resetTick(prestigeEvent);
      }
    },

    reset() {
      for (const autobuyer of Autobuyers.all) {
        autobuyer.reset();
      }
    }
  };
}());

EventHub.logic.on(GAME_EVENT.ETERNITY_RESET_AFTER, () => Autobuyers.reset());
EventHub.logic.on(GAME_EVENT.REALITY_RESET_AFTER, () => Autobuyers.reset());

EventHub.logic.on(GAME_EVENT.DIMBOOST_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.DIMENSION_BOOST));
EventHub.logic.on(GAME_EVENT.GALAXY_RESET_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.ANTIMATTER_GALAXY));
EventHub.logic.on(GAME_EVENT.BIG_CRUNCH_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.INFINITY));
EventHub.logic.on(GAME_EVENT.CELESTIAL_CRUNCH_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.CELESTIAL_INFINITY));
EventHub.logic.on(GAME_EVENT.ETERNITY_RESET_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.ETERNITY));
EventHub.logic.on(GAME_EVENT.CELESTIAL_ETERNITY_RESET_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.CELESTIAL_ETERNITY));
EventHub.logic.on(GAME_EVENT.REALITY_RESET_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.REALITY));
EventHub.logic.on(GAME_EVENT.ENDGAME_RESET_AFTER, () => Autobuyers.resetTick(PRESTIGE_EVENT.ENDGAME));
