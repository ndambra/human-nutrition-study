<script setup lang="ts">
import { useDisplay, useTheme } from "vuetify";

const theme = useTheme();
const { mdAndUp } = useDisplay();
const drawer = ref(false);
const navigationSections = [
  {
    title: "Study space",
    items: [
      { title: "Overview", icon: "mdi-view-dashboard-outline", link: "/" },
      { title: "Study tools", icon: "mdi-lightbulb-on-outline", link: "/study-tools" },
    ],
  },
  {
    title: "Learn",
    items: [
      { title: "Nutrient metabolism", icon: "mdi-leaf", link: "/metabolism" },
      { title: "Digestion", icon: "mdi-food-apple-outline", link: "/digestion" },
      { title: "Absorption", icon: "mdi-water-outline", link: "/absorption" },
      { title: "Clinical nutrition", icon: "mdi-heart-pulse", link: "/clinical" },
      { title: "Nutritional assessment", icon: "mdi-clipboard-text-outline", link: "/nutritional-assessment" },
    ],
  },
];

const user = "ndambra";

const toggleIcon = computed(() => {
  return theme.current.value.dark ? "mdi-weather-sunny" : "mdi-moon-waning-crescent";
});

function toggleTheme() {
  if (theme.current.value.dark) {
    theme.change("lightTheme");
  }
  else {
    theme.change("darkTheme");
  }
}
</script>

<template>
  <v-app>
    <v-app-bar
      flat
      class="app-header px-2 px-md-5"
      :color="mdAndUp ? 'surface' : 'primary'"
    >
      <template #prepend>
        <v-app-bar-nav-icon @click.stop="drawer = !drawer" />
      </template>

      <v-app-bar-title class="app-title" @click="$router.push('/')">
        <span class="d-none d-sm-inline">Human Nutrition Study Guide</span>
        <span class="d-sm-none">Nutrition Study</span>
      </v-app-bar-title>

      <template #append>
        <v-btn
          :icon="toggleIcon"
          class="mr-2"
          variant="tonal"
          size="small"
          aria-label="Toggle color theme"
          @click="toggleTheme"
        />
        <v-btn
          v-if="!user"
          prepend-icon="mdi-account"
          rounded="sm"
          color="secondary"
          to="/login"
        >
          Login
        </v-btn>
        <v-btn
          v-else
          variant="elevated"
          rounded="md"
          color="secondary"
          class="text-none"
        >
          <v-icon start icon="mdi-account-circle-outline" />
          {{ user }}
        </v-btn>
      </template>
    </v-app-bar>
    <v-navigation-drawer
      v-model="drawer"
      temporary
      :width="272"
      class="app-sidebar"
    >
      <div class="sidebar-brand">
        <v-avatar
          color="primary"
          rounded="lg"
          size="42"
        >
          <v-icon icon="mdi-leaf" color="on-primary" />
        </v-avatar>
        <div>
          <div class="text-subtitle-1 font-weight-bold">
            Nutrition study
          </div>
          <div class="text-caption text-medium-emphasis">
            Your dietetics workspace
          </div>
        </div>
      </div>
      <v-divider />
      <v-list class="px-3 py-4" nav>
        <section
          v-for="section in navigationSections"
          :key="section.title"
          class="mb-4"
          :aria-label="section.title"
        >
          <v-list-subheader class="text-uppercase text-caption font-weight-bold">
            {{ section.title }}
          </v-list-subheader>
          <v-list-item
            v-for="item in section.items"
            :key="item.link"
            :to="item.link"
            :title="item.title"
            :prepend-icon="item.icon"
            color="primary"
            rounded="lg"
            class="mb-1"
          />
        </section>
      </v-list>
      <template #append>
        <div class="sidebar-note ma-4 pa-4 rounded-lg">
          <v-icon
            icon="mdi-book-open-page-variant-outline"
            color="primary"
            class="mb-2"
          />
          <div class="text-body-2 font-weight-medium">
            Learn at your pace
          </div>
          <div class="text-caption text-medium-emphasis mt-1">
            Revisit a topic or put your knowledge to the test.
          </div>
        </div>
      </template>
    </v-navigation-drawer>
    <v-main class="app-main">
      <slot />
    </v-main>
  </v-app>
</template>

<style scoped>
.app-header {
  border-bottom: 1px solid rgba(var(--v-theme-on-surface), 0.08);
}

.app-title {
  cursor: pointer;
  font-size: 1rem;
  font-weight: 700;
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 20px;
}

.sidebar-note {
  background: rgba(var(--v-theme-primary), 0.07);
}

.app-main {
  min-height: 100vh;
}
</style>
