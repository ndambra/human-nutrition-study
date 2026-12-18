<script lang="ts" setup>
const props = defineProps<{
  type: string;
}>();

const authStore = useAuthStore();

const email = ref("");
const name = ref("");
const password = shallowRef("");
const confirmPwd = shallowRef("");

const submitBtn = computed(() => props.type === "login" ? "Login" : "Sign up");

const nameRules = [
  (value: string) => {
    if (value)
      return true;
    return "A name is required .";
  },
];

const emailRules = [
  (value: string) => {
    if (value)
      return true;
    return "An email is required.";
  },
];

const pwdRules = [
  (value: string) => {
    if (value?.length >= 8)
      return true;
    else if (!value)
      return "A Password is required.";
    else return "Password must be 8 characters long.";
  },
];

const confirmPwdRules = [
  (value: string) => {
    if (value !== password.value) {
      return "Passwords do not match.";
    }
    if (value)
      return true;
    return "You must confirm Password.";
  },
];

function submit() {
  if (props.type === "login") {
    authStore.signInEmail(email.value, password.value);
  }
  else {
    const newUser = {
      name: name.value,
      email: email.value,
      password: password.value,
    };
    authStore.signUpEmail(newUser);
  }
}
</script>

<template>
  <v-form @submit.prevent="submit">
    <v-text-field
      v-if="props.type === 'signup'"
      v-model="name"
      :rules="nameRules"
      label="Name"
      variant="solo-filled"
      class="mb-2"
    />
    <v-text-field
      v-model="email"
      :rules="emailRules"
      label="Email"
      variant="solo-filled"
      class="mb-2"
    />
    <v-password-input
      v-model="password"
      label="Password"
      :rules="pwdRules"
      variant="solo-filled"
      class="mb-2"
    />
    <v-password-input
      v-if="props.type === 'signup'"
      v-model="confirmPwd"
      label="Confirm Password"
      :rules="confirmPwdRules"
      variant="solo-filled"
      class="mb-2"
    />
    <v-btn
      class="mb-4"
      type="submit"
      block
      color="secondary"
    >
      {{ submitBtn }}
    </v-btn>
    <v-divider
      opacity=".7"
      thickness="2"
      gradient
    >
      or
    </v-divider>
  </v-form>
  <v-btn
    class="mt-4"
    block
    prepend-icon="mdi-github"
    color="secondary"
    @click="authStore.signInGithub()"
  >
    {{ submitBtn }} with Github
  </v-btn>
</template>

<style>

</style>
