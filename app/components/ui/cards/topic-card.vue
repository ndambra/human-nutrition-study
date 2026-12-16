<script lang="ts" setup>
type Topic = {
  title: string;
  description: string;
  icon: string;
  link: string;
};

type TopicCard = {
  topic: Topic;
};

const { topic } = defineProps<TopicCard>();
</script>

<template>
  <v-card
    :to="topic.link"
    class="topic-card h-100 pa-5"
    variant="outlined"
    rounded="lg"
  >
    <div class="d-flex align-start ga-3">
      <v-avatar
        color="primary"
        variant="tonal"
        rounded="lg"
        size="46"
      >
        <v-icon :icon="topic.icon" />
      </v-avatar>
      <div class="flex-grow-1">
        <h3 class="text-h6 font-weight-bold">
          {{ topic.title }}
        </h3>
        <p class="text-body-2 text-medium-emphasis mt-1">
          {{ topic.description }}
        </p>
      </div>
      <v-icon
        icon="mdi-arrow-top-right"
        color="primary"
        class="topic-arrow"
      />
    </div>
  </v-card>
</template>

<style>
.topic-card {
  border-color: rgba(var(--v-theme-on-surface), 0.12);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.topic-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(var(--v-theme-on-surface), 0.08);
}

.topic-arrow {
  opacity: 0.72;
}

.topic-card:hover .topic-arrow {
  opacity: 1;
}
</style>
