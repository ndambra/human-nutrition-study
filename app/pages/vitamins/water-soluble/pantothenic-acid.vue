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
              <v-card-text class="text-left">
                pantothenate
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-text class="text-left">
                <ul>
                  <li>Widely distributed in all plant and animal foods (deficiency unlikely)</li>
                  <li>Nicotinamide Dinucleotide Phosphate (NADP<sup>+</sup>)</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-text class="text-left">
                <ul>
                  <li>Typically used to synthesize CoA and acyl carrier protein (ACP)</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>AI</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Males, >13 yr = 5 mg/day</li>
                  <li>Females, >13 yr = 5 mg/day</li>
                  <li>   Pregnant = 6 mg/day</li>
                  <li>   Lactating = 7 mg/day</li>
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
                  <li>Meat, poultry, fish (especially liver)</li>
                  <li>Milk and yogurt</li>
                  <li>Legumes and whole-grain cereals</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Bioavailability</v-card-title>
              <v-card-text>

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
                  CoA hydrolyzed to pantothenic acid before absorption
                </div>
                <div>
                 Low concentrations absorbed by <strong>sodium-dependent process</strong>
                </div>
                <div>
                 High concentrations absorbed by <strong>passive diffusion</strong>
                </div>
                <div>
                  Most pantothenic acid in blood found in RBCs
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
                  CoA dephosphorylated -> pantothenic acid
                </div>
                <div>
                  pantothenic acid excreted in urine
                </div>
                <div>
                  urinary excretion reflects dietary intake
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
              <v-card-title>Constituent of coenzyme A (Acetyl CoA)</v-card-title>
              <v-card-text>
                <ul>
                  <li>Pyruvate dehydrogenase complex</li>
                  <li>Reacts with oxaloacetate to form citrate in Krebs</li>
                  <li>Makes ketone bodies in liver</li>
                  <li>Makes fatty acids and cholesterol</li>
                  <li>Binds with fatty acids to start beta-oxidation</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Constituent of ACP</v-card-title>
              <v-card-text>Acyl carrier in the synthesis of fatty acids</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Oxidation and Synthesis of fats</v-card-title>
              <v-card-text>
                <ul>
                  <li>Utilizes acetyl-CoA</li>
                  <li>exists in cytosol and is bound to the enzyme complex with malonyl-CoA</li>
                  <li>acetyl-CoA carboxylase (ACC) = major site of regulation of fatty acid synthesis</li>
                  <li>ACC requires biotin</li>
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
                  <li>very rare; only in cases of severe malnutrition</li>
                  <li>burning feet syndrome, headache, fatigue, and sensation of weakness</li>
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