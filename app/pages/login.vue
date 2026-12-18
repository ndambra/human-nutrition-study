<script lang="ts" setup>
import LoginForm from "~/components/ui/login-form.vue";

const tab = ref("login");
</script>

<template>
  <v-container class="w-50 mt-4">
    <v-card>
      <v-tabs
        v-model="tab"
        color="primary"
        fixed-tabs
      >
        <v-tab value="login">
          Login
        </v-tab>

        <v-tab value="signup">
          Sign up
        </v-tab>
      </v-tabs>
      <v-divider />
      <v-tabs-window v-model="tab">
        <v-tabs-window-item value="login">
          <v-container
            class="pa-10"
            fluid
          >
            <LoginForm :type="tab" />
          </v-container>
        </v-tabs-window-item>
        <v-tabs-window-item value="signup">
          <v-container class="pa-10">
            <LoginForm :type="tab" />
          </v-container>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-card>
  </v-container>
</template>

<style>

</style>
