<script setup>
const route = useRoute();
const error = route.query.error || "An unknown error occured";
</script>

<template>
  <v-container>
    <v-card
      class="d-flex flex-column justify-center align-center"
      variant="tonal"
      min-height="200"
    >
      <v-alert
        class="flex-grow-0  w-75 mb-2"
        type="error"
        density="compact"
      >
        Oh no! {{ error }}
      </v-alert>
      <v-btn
        class=""
        variant="flat"
        color="primary"
        append-icon="mdi-arrow-left"
        to="/"
      >
        Home
      </v-btn>
    </v-card>
  </v-container>
</template>
