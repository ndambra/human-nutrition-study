<script lang="ts" setup>
type BannerBtn = {
  text: string;
  icon?: string;
  link: string;
};

type Banner = {
  eyebrow: string;
  header: string;
  copy: string;
  leftBtn?: BannerBtn;
  rightBtn?: BannerBtn;
};

type BannerProps = {
  banner: Banner;
};

const { banner } = defineProps<BannerProps>();
</script>

<template>
  <section class="welcome-banner pa-6 pa-md-10 rounded-xl">
    <div class="welcome-eyebrow mb-3">
      {{ banner.eyebrow }}
    </div>
    <h1 class="text-h4 text-md-h3 font-weight-bold mb-4">
      {{ banner.header }}
    </h1>
    <p class="welcome-copy text-body-1 mb-6">
      {{ banner.copy }}
    </p>
    <div class="d-flex flex-wrap ga-3">
      <v-btn
        v-if="banner.leftBtn"
        color="secondary"
        size="large"
        rounded="lg"
        :append-icon="banner.leftBtn.icon"
        :to="banner.leftBtn.link"
      >
        {{  banner.leftBtn.text }}
      </v-btn>
      <v-btn
        v-if="banner.rightBtn"
        variant="outlined"
        size="large"
        rounded="lg"
        :to="banner.rightBtn.link"
      >
        {{ banner.rightBtn.text }}
      </v-btn>
    </div>
  </section>
</template>

<style>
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
  max-width: 680px;
  color: rgba(var(--v-theme-on-primary), 0.86);
}
</style>
