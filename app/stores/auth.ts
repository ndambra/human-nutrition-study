import { createAuthClient } from "better-auth/vue";

const authClient = createAuthClient();
const loginCallback = "/dashboard";

export const useAuthStore = defineStore("useAuthStore", () => {
  const session = ref<Awaited<ReturnType<typeof authClient.useSession>> | null>(null);

  async function init() {
    const data = await authClient.useSession(useFetch);
    session.value = data;
  }
  const user = computed(() => session.value?.data?.user);
  const loading = computed(() => session.value?.isPending);

  async function signInEmail(email: string, password: string) {
    await authClient.signIn.email({
      email,
      password,
      callbackURL: loginCallback,
    });
    navigateTo("/dashboard");
  }

  async function signUpEmail(newUser: SignUpInfo) {
    await authClient.signUp.email({
      ...newUser,
      callbackURL: loginCallback,
    });
    navigateTo("/dashboard");
  }

  async function signInGithub() {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
      errorCallbackURL: "/error",
    });
  }

  async function signOut() {
    await authClient.signOut();
    navigateTo("/");
  }

  return { loading, user, init, signInEmail, signInGithub, signUpEmail, signOut };
});
