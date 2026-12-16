<script setup lang="ts">
import StudyToolCard from "~/components/ui/cards/study-tool-card.vue";
import WelcomeBanner from "~/components/ui/welcome-banner.vue";
import { studyTools } from "~/utils/study-tools/study-tool-consts";

const banner = {
  eyebrow: "STUDY TOOLS",
  header: "Let's Study",
  copy: "Choose from a selection of pre-made study tools or make your own! Create your own study plan.",
};
</script>

<template>
  <v-container class="study-tool-page py-7 py-md-10 px-4 px-md-8">
    <WelcomeBanner :banner="banner" />
    <section class="mt-9 mt-md-12">
      <v-row>
        <v-col
          v-for="tool in studyTools"
          :key="tool.title"
          cols="12"
          sm="6"
        >
          <StudyToolCard :tool="tool" />
        </v-col>
      </v-row>
    </section>
  </v-container>
</template>

<style scoped>
.study-tool-page {
  max-width: 1440px;
}
</style>
