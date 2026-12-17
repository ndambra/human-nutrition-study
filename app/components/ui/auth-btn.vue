<script lang="ts" setup>
import { useAuthStore } from "~/stores/auth";

const authStore = useAuthStore();
const isLoading = authStore.loading;

function signIn() {
  authStore.signIn();
}
</script>

<template>
  <v-btn
    variant="elevated"
    prepend-icon="mdi-github"
    rounded="md"
    color="secondary"
    :disabled="isLoading"
    :loading="isLoading"
    @click="signIn"
  >
    Login with GitHub
  </v-btn>
</template>

<style>

</style>
