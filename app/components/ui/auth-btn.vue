<script lang="ts" setup>
import { useAuthStore } from "~/stores/auth";

const authStore = useAuthStore();

function signIn() {
  authStore.signIn();
}
</script>

<template>
  <v-menu v-if="!authStore.loading && authStore.user">
    <template #activator="{ props }">
      <v-btn
        v-bind="props"
        variant="elevated"
        rounded="md"
        color="secondary"
      >
        <v-avatar
          v-if="authStore.user.image"
          :image="authStore.user.image"
          size="28"
          class="mr-2"
        />
        {{ authStore.user.name }}
      </v-btn>
    </template>

    <v-list
      :lines="false"
      density="compact"
      class="py-0"
    >
      <v-list-item to="/signout" location="bottom end">
        <template #prepend>
          <v-icon icon="mdi-logout" />
        </template>
        <v-list-item-title>
          Sign out
        </v-list-item-title>
      </v-list-item>
    </v-list>
  </v-menu>
  <v-btn
    v-else
    variant="elevated"
    prepend-icon="mdi-github"
    rounded="md"
    color="secondary"
    :disabled="authStore.loading"
    :loading="authStore.loading"
    @click="signIn"
  >
    Login with GitHub
  </v-btn>
</template>

<style>

</style>
