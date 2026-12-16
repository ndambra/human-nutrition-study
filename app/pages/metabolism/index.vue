<script setup lang="ts">
import TopicCard from "~/components/ui/cards/topic-card.vue";
import WelcomeBanner from "~/components/ui/welcome-banner.vue";
import { banner, topicGroups } from "~/utils/metabolism/metabolism-consts";
</script>

<template>
  <v-container class="metabolism-page py-7 py-md-10 px-4 px-md-8">
    <WelcomeBanner :banner="banner" />

    <section
      v-for="group in topicGroups"
      :key="group.title"
      class="topic-section mt-9 mt-md-12"
      :aria-label="group.title"
    >
      <div class="section-heading mb-5">
        <div>
          <h2 class="text-h5 font-weight-bold">
            {{ group.title }}
          </h2>
          <p class="text-body-2 text-medium-emphasis mt-1">
            {{ group.description }}
          </p>
        </div>
      </div>

      <v-row>
        <v-col
          v-for="topic in group.topics"
          :key="topic.title"
          cols="12"
          :md="group.topics.length === 2 ? 6 : 4"
        >
          <TopicCard :topic="topic" />
        </v-col>
      </v-row>
    </section>
  </v-container>
</template>

<style scoped>
.metabolism-page {
  max-width: 1440px;
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}
</style>
