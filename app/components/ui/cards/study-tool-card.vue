<script lang="ts" setup>
type StudyTool = {
  title: string;
  description: string;
  icon: string;
  link: string;
};

type StudyToolCard = {
  tool: StudyTool;
};

const { tool } = defineProps<StudyToolCard>();
</script>

<template>
  <v-card
    :to="tool.link"
    class="practice-card pa-5"
    variant="tonal"
    color="primary"
    rounded="lg"
  >
    <div class="d-flex align-center ga-4">
      <v-avatar
        color="surface"
        rounded="lg"
        size="52"
      >
        <v-icon
          :icon="tool.icon"
          color="primary"
          size="28"
        />
      </v-avatar>
      <div class="flex-grow-1">
        <h3 class="text-h6 font-weight-bold">
          {{ tool.title }}
        </h3>
        <p class="text-body-2 mt-1">
          {{ tool.description }}
        </p>
      </div>
      <v-icon icon="mdi-arrow-top-right" />
    </div>
  </v-card>
</template>

<style>
.practice-card {
  height: 100%;
  transition: transform 160ms ease;
}

.practice-card:hover {
  transform: translateY(-2px);
}
</style>
