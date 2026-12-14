<script setup lang="ts">
const waterSoluble = [
  { title: "Vitamin C", link: "/vitamins/water-soluble/vitamin-c" },
  { title: "Thiamin", link: "/vitamins/water-soluble/thiamin" },
  { title: "Riboflavin", link: "/vitamins/water-soluble/riboflavin" },
  { title: "Vitamin B6", link: "/vitamins/water-soluble/b6" },
  { title: "Vitamin B12", link: "/vitamins/water-soluble" },
  { title: "Folate", link: "/vitamins/water-soluble" },
  { title: "Biotin", link: "/vitamins/water-soluble/biotin" },
  { title: "Niacin", link: "/vitamins/water-soluble/niacin" },
  { title: "Panthothenic acid", link: "/vitamins/water-soluble/pantothenic-acid" },
];

const fatSoluble = [
  { title: "Vitamin A", link: "" },
  { title: "Vitamin D", link: "" },
  { title: "Vitamin E", link: "" },
  { title: "Vitamin K", link: "" },
];
</script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Vitamins</h1>
    <v-row>
      <v-col cols="12">
        <v-card
          variant="outlined"
          rounded="lg"
        >
          <v-card-title>Water-soluble</v-card-title>
          <v-card-text>
            <v-row>
              <v-col cols="4">
                <v-card variant="tonal" class="text-left">
                  <v-card-text>
                    <ul>
                      <li>Excess excreted in urine</li>
                      <li>Rarely accumulate in toxic concentrations</li>
                      <li>Storage limited; must be provided regularly</li>
                    </ul>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="4">
                <v-card variant="tonal" class="text-left">
                  <v-card-text>
                    <ul>
                      <li>Required as coenzymes or components of coenzymes</li>
                    </ul>
                  </v-card-text>
                </v-card>
              </v-col>
              <v-col cols="4">
                <v-card variant="tonal" class="text-left">
                  <v-card-text>
                    <ul>
                      <li><strong>Coenzyme</strong> = small, organic molecules required by an enzyme</li>
                    </ul>
                  </v-card-text>
                </v-card>
              </v-col>
            </v-row>
            <!-- <v-divider /> -->
            <v-row>
              <v-col
                v-for="wsVitamin in waterSoluble"
                :key="wsVitamin.title"
                cols="4"
              >
                <v-btn
                  variant="outlined"
                  color="secondary"
                  block
                  :to="wsVitamin.link"
                >
                  {{ wsVitamin.title }}
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
      <v-col cols="12">
        <v-card
          variant="outlined"
          rounded="lg"
        >
          <v-card-title>Fat-soluble</v-card-title>
          <v-card-text>
            <v-row>
              <v-col
                v-for="fsVitamin in fatSoluble"
                :key="fsVitamin.title"
                cols="4"
              >
                <v-btn variant="outlined" color="primary">
                  {{ fsVitamin.title }}
                </v-btn>
              </v-col>
            </v-row>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.main-page {
  max-width: 1440px;
  text-align: center;
}
</style>
