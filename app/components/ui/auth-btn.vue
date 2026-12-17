<script lang="ts" setup>
import { createAuthClient } from "better-auth/client";

const authClient = createAuthClient();
const loading = ref(false);

async function signIn() {
  loading.value = true;
  await authClient.signIn.social({
    provider: "github",
    callbackURL: "/",
  });
}
</script>

<template>
  <v-btn
    variant="elevated"
    prepend-icon="mdi-github"
    rounded="md"
    color="secondary"
    :disabled="loading"
    :loading="loading"
    @click="signIn"
  >
    Login with GitHub
  </v-btn>
</template>

<style>

</style>
