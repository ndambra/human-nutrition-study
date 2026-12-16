<script lang="ts" setup>
type Topic = {
  title: string;
  link: string;
};

type Subject = {
  title: string;
  icon: string;
  description: string;
  link: string;
  topics: Topic[];
};

type SubjectCard = {
  subject: Subject;
};

const { subject } = defineProps<SubjectCard>();
</script>

<template>
  <v-card
    class="subject-card h-100 pa-5"
    variant="outlined"
    rounded="lg"
  >
    <div class="d-flex align-start ga-3 mb-4">
      <v-avatar
        color="primary"
        variant="tonal"
        rounded="lg"
        size="46"
      >
        <v-icon :icon="subject.icon" />
      </v-avatar>
      <div>
        <h3 class="text-h6 font-weight-bold">
          {{ subject.title }}
        </h3>
        <p class="text-body-2 text-medium-emphasis mt-1">
          {{ subject.description }}
        </p>
      </div>
    </div>

    <div v-if="subject.topics.length" class="topic-links">
      <v-btn
        v-for="topic in subject.topics"
        :key="topic.title"
        :to="topic.link"
        variant="text"
        color="primary"
        size="small"
        class="topic-link px-0"
        append-icon="mdi-chevron-right"
      >
        {{ topic.title }}
      </v-btn>
    </div>
    <div v-else class="topic-links">
      <v-btn
        variant="text"
        color="primary"
        size="small"
        class="topic-link px-0"
        append-icon="mdi-chevron-right"
        :to="subject.link"
      >
        View assessment topics
      </v-btn>
    </div>
    <v-divider class="my-4" />
    <v-btn
      :to="subject.link"
      variant="text"
      color="primary"
      class="font-weight-bold px-0"
      append-icon="mdi-arrow-right"
    >
      Open subject
    </v-btn>
  </v-card>
</template>

<style>
.subject-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  border-color: rgba(var(--v-theme-on-surface), 0.12);
  transition:
    transform 160ms ease,
    box-shadow 160ms ease;
}

.subject-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 24px rgba(var(--v-theme-on-surface), 0.08);
}

.topic-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 14px;
}

.topic-link {
  text-transform: none;
}
</style>
