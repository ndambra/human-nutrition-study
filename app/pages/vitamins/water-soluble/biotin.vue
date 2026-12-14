<script setup lang="ts"></script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Pantothenic Acid</h1>
    <h4>Vitamin B<sub>5</sub></h4>
    <v-card variant="outlined">
      <v-card-title>Quick Facts</v-card-title>
      <v-card-text>
      
        <v-row>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>Active form</v-card-title>
              <v-card-text class="text-left">
                biocytin (in 4 carboxylases)
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-text class="text-left">
                <strong>avidin</strong> = protein in raw egg whites; binds to biotin and inhibits absorption
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-text class="text-left">
                Intestinal flora produces a small amount
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>AI</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Males, 14-18 yr = 25 micro-g</li>
                  <li>>18 yr = 30 micro-g/day</li>
                  <li>Females, 14-18 yr = 25 micro-g</li>
                  <li>>18 yr = 30 micro-g</li>
                  <li>   Pregnant = 30 micro-g</li>
                  <li>   Lactating = 35 micro-g</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card class="mt-3" variant="outlined">
      <v-card-title>Digestion, Absorption, & Transport</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Food sources</v-card-title>
              <v-card-text>
                <ul>
                  <li>Liver, soybeans, egg yolk</li>
                  <li>Cereals and nuts</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Bioavailability</v-card-title>
              <v-card-text>
                <ul>
                  <li>
                    Within many foods, biotin is bound to protein as biocytin or biotinyllysine
                  </li>
                  <li>variable - 100% in corn -> near 0% in wheat</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Absorption</v-card-title>
              <v-card-text>
                <div>
                  Proteins contain biotin -> biocytin -> free biotin ready for absorption via <strong>Na<sup>+</sup>-dependent process</strong>
                </div>
                <div>
                 High concentrations absorbed by <strong>passive diffusion</strong>
                </div>
                <div>
                  80% of biotin is free in blood; some bound to proteins
                </div>
                <div>
                  minor storage in muscle, brain, and liver
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Excretion</v-card-title>
              <v-card-text>
                <div>
                  Metabolites in urine include free biotin, bisnorbiotin, biotin sulfone, and biotin sulfoxide, etc.
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

    <v-card class="mt-3" variant="outlined">
      <v-card-title>Functions</v-card-title>
      <v-card-text>
        <v-row>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>CO<sub>2</sub> carrier and carboxyl donor</v-card-title>
              <v-card-text>
                <ul>
                  <li>Converts pyruvate to oxaloacetate</li>
                  <li>Forms malonyl-CoA from acetate</li>
                  <li>Converts Propionyl-CoA to methylmalonyl-CoA</li>
                  <li>Converts beta-methylcrotonyl-CoA to beta-methylglutaconyl-CoA</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

     <v-card class="mt-3" variant="outlined">
      <v-card-title>Deficiency/Toxicity</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="6">
            <v-card variant="tonal">
              <v-card-title>Deficiency</v-card-title>
              <v-card-text>
                <ul>
                  <li>Raw egg white (avidin) binds to biotin, prevents absorption</li>
                  <li>Inflammatory bowel disease (IBD) -> inhibits bacterium growth -> inhibits biotin synthesis</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal">
              <v-card-text>
                no reports of toxicity
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
     </v-card>
  </v-container>
</template>

<style scoped>
.main-page {
  max-width: 1440px;
  text-align: center;
}
</style>