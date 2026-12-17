<script lang="ts" setup>
const tab = ref("login");
const email = ref("");
const password = shallowRef("");

const emailRules = [
  (value: string) => {
    if (value)
      return true;
    return "You must enter an email.";
  },
];

const pwdRules = [
  (value: string) => {
    if (value)
      return true;
    return "You must enter an email.";
  },
];

function login() {
  console.log("Login");
}
</script>

<template>
  <v-container class="w-75">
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
            color="purple"
            fluid
          >
            <v-form @submit.prevent="login">
              <v-text-field
                v-model="email"
                :rules="emailRules"
                label="Email"
                variant="solo-filled"
              />
              <v-password-input
                v-model="password"
                label="Password"
                :rules="pwdRules"
                variant="solo-filled"
              />
              <v-btn
                class="mt-2"
                type="submit"
                block
                color="secondary"
              >
                Submit
              </v-btn>
            </v-form>
          </v-container>
        </v-tabs-window-item>
        <v-tabs-window-item value="signup">
          <v-container class="pa-5" color="orange">
            Two
          </v-container>
        </v-tabs-window-item>
      </v-tabs-window>
    </v-card>
  </v-container>
</template>

<style>

</style>
