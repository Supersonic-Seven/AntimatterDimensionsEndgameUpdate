<script>
import DarkMatterDimensionRow from "./DarkMatterDimensionRow";

export default {
  name: "DarkMatterDimensionGroup",
  components: {
    DarkMatterDimensionRow
  },
  data() {
    return {
      darkEnergyProduction: new Decimal(0),
    };
  },
  methods: {
    update() {
      this.darkEnergyProduction.copyFrom(Currency.darkEnergy.productionPerSecond);
    },
  },
};
</script>

<template>
  <span>
    <DarkMatterDimensionRow
      v-for="tier in 8"
      :key="tier"
      :tier="tier"
      :dark-energy-production="darkEnergyProduction"
    />
  </span>
</template>
