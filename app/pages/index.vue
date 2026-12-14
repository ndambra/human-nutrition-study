<script setup lang="ts">
const subjects = [
  {
    title: "Nutrient metabolism",
    icon: "mdi-leaf",
    description: "Build a strong foundation in how nutrients are digested, absorbed, and used.",
    link: "/metabolism",
    topics: [
      { title: "Digestion", link: "/digestion" },
      { title: "Absorption", link: "/absorption" },
      { title: "Carbohydrates", link: "/carbohydrates" },
      { title: "Lipids", link: "/lipids" },
      { title: "Protein", link: "/protein" },
    ],
  },
  {
    title: "Clinical nutrition",
    icon: "mdi-heart-pulse",
    description: "Connect nutrition science to assessment and care for clinical conditions.",
    link: "/clinical",
    topics: [
      { title: "Diabetes", link: "/clinical/diabetes" },
    ],
  },
  {
    title: "Nutritional assessment",
    icon: "mdi-clipboard-text-outline",
    description: "Review the concepts and methods used to assess nutritional status.",
    link: "/nutritional-assessment",
    topics: [],
  },
];

const studyTools = [
  {
    title: "Flashcards",
    description: "Strengthen recall with focused question-and-answer practice.",
    icon: "mdi-cards-outline",
    link: "/study-tools/flashcards",
  },
  {
    title: "Quizzes",
    description: "Check your understanding with a quick knowledge check.",
    icon: "mdi-help-circle-outline",
    link: "/study-tools/quizzes",
  },
];
</script>

<template>
  <v-container class="dashboard-page py-7 py-md-10 px-4 px-md-8">
    <section class="welcome-banner pa-6 pa-md-10 rounded-xl">
      <v-row align="center">
        <v-col cols="12" md="8">
          <div class="welcome-eyebrow mb-3">
            YOUR DIETETICS STUDY SPACE
          </div>
          <h1 class="text-h4 text-md-h3 font-weight-bold mb-4">
            Learn the science.<br class="d-none d-md-block"> Apply the concepts.
          </h1>
          <p class="welcome-copy text-body-1 mb-6">
            An all in one place to explore nutrition topics, connect concepts, and build confidence as you study.
          </p>
          <div class="d-flex flex-wrap ga-3">
            <v-btn
              color="secondary"
              size="large"
              rounded="lg"
              append-icon="mdi-arrow-right"
              to="/metabolism"
            >
              Explore topics
            </v-btn>
            <v-btn
              variant="outlined"
              size="large"
              rounded="lg"
              to="/study-tools"
            >
              <v-icon start icon="mdi-lightbulb-on-outline" />
              Practice now
            </v-btn>
          </div>
        </v-col>
        <v-col
          cols="12"
          md="4"
          class="d-none d-md-flex justify-center"
        >
          <div class="welcome-illustration">
            <v-icon icon="mdi-sprout" size="104" />
          </div>
        </v-col>
      </v-row>
    </section>

    <section class="mt-9 mt-md-12" aria-labelledby="topics-heading">
      <div class="section-heading mb-5">
        <div>
          <h2 id="topics-heading" class="text-h5 font-weight-bold">
            Explore your subjects
          </h2>
          <p class="text-body-2 text-medium-emphasis mt-1">
            Pick a learning area to jump straight in.
          </p>
        </div>
      </div>

      <v-row>
        <v-col
          v-for="subject in subjects"
          :key="subject.title"
          cols="12"
          md="4"
        >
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
        </v-col>
      </v-row>
    </section>

    <section class="mt-9 mt-md-12" aria-labelledby="practice-heading">
      <div class="section-heading mb-5">
        <div>
          <h2 id="practice-heading" class="text-h5 font-weight-bold">
            Make it stick
          </h2>
          <p class="text-body-2 text-medium-emphasis mt-1">
            Use active recall to turn what you read into what you remember.
          </p>
        </div>
        <v-btn
          class="d-none d-sm-flex"
          variant="text"
          color="primary"
          to="/study-tools"
          append-icon="mdi-arrow-right"
        >
          All study tools
        </v-btn>
      </div>
      <v-row>
        <v-col
          v-for="tool in studyTools"
          :key="tool.title"
          cols="12"
          sm="6"
        >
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
        </v-col>
      </v-row>
      <v-btn
        class="d-sm-none mt-3"
        variant="text"
        color="primary"
        to="/study-tools"
        append-icon="mdi-arrow-right"
      >
        All study tools
      </v-btn>
    </section>
  </v-container>
</template>

<style scoped>
.dashboard-page {
  max-width: 1440px;
}

.welcome-banner {
  overflow: hidden;
  background:
    radial-gradient(circle at 88% 20%, rgba(var(--v-theme-secondary), 0.32), transparent 25%),
    rgb(var(--v-theme-primary));
  color: rgb(var(--v-theme-on-primary));
}

.welcome-eyebrow {
  color: rgba(var(--v-theme-on-primary), 0.76);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.welcome-copy {
  max-width: 560px;
  color: rgba(var(--v-theme-on-primary), 0.86);
}

.welcome-illustration {
  display: grid;
  width: 190px;
  height: 190px;
  place-items: center;
  border: 1px solid rgba(var(--v-theme-on-primary), 0.25);
  border-radius: 50%;
  color: rgba(var(--v-theme-on-primary), 0.88);
  background: rgba(var(--v-theme-on-primary), 0.08);
}

.section-heading {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.subject-card {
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

.practice-card {
  height: 100%;
  transition: transform 160ms ease;
}

.practice-card:hover {
  transform: translateY(-2px);
}
</style>
