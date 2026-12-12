<script>
import SingularityMilestoneComponent from "./SingularityMilestoneComponent";

export default {
  name: "SingularityMilestonePane",
  components: {
    SingularityMilestoneComponent
  },
  data() {
    return {
      milestones: [],
      hasNew: false,
      shouldGlow: false,
      condenseStats: {
        singularitiesGained: new Decimal(0),
        timePerCondense: new Decimal(0),
        timeUntilCap: new Decimal(0),
        timeDelayFromAuto: new Decimal(0),
      },
    };
  },
  computed: {
    classObject() {
      return {
        "o-dark-matter-dimension-button--ascend": this.hasNew && this.shouldGlow
      };
    },
  },
  methods: {
    update() {
      this.milestones = SingularityMilestones.nextMilestoneGroup;
      this.hasNew = SingularityMilestones.unseenMilestones.length !== 0;
      this.shouldGlow = player.celestials.laitela.milestoneGlow;
      const stats = Singularity.condenseStats;
      this.condenseStats.singularitiesGained.copyFrom(stats.singularitiesGained);
      this.condenseStats.timePerCondense.copyFrom(stats.timePerCondense);
      this.condenseStats.timeUntilCap.copyFrom(stats.timeUntilCap);
      this.condenseStats.timeDelayFromAuto.copyFrom(stats.timeDelayFromAuto);
    },
  }
};
</script>

<template>
  <div class="c-laitela-next-milestones">
    <div
      class="o-laitela-singularity-modal-button"
      onclick="Modal.singularityMilestones.show()"
      :class="classObject"
    >
      Show all milestones
    </div>
    <SingularityMilestoneComponent
      v-for="milestone in milestones"
      :key="milestone.id"
      :milestone="milestone"
      :suppress-glow="true"
      :condense-stats="condenseStats"
    />
  </div>
</template>