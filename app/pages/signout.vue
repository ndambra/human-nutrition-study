<script setup>
const authStore = useAuthStore();

onMounted(() => {
  authStore.signOut();
});
</script>

<template>
  <v-container>
    <v-card
      class="d-flex flex-column justify-center align-center"
      variant="tonal"
      min-height="200"
    >
      <v-progress-circular indeterminate size="100" />
    </v-card>
  </v-container>
</template>
