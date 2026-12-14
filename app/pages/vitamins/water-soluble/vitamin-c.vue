<script setup lang="ts"></script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Vitamin C</h1>
    <h4>Ascorbic Acid</h4>
    <v-card variant="outlined">
      <v-card-title>Quick Facts</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Can be synthesized from glucose</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Humans unable to synthesize</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Sources: fruits and vegetables</v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>5-A-Day</v-card-title>
              <v-card-text>An average of 40 mg AA in a serving of fruit/vegetable. 5-a-day can provide >200 mg/day</v-card-text>
            </v-card>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>RDA</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Males = 90 mg/day</li>
                  <li>Females = 75 mg/day</li>
                  <li>Pregnancy = 100 mg/day</li>
                  <li>Lactation = 120 mg/day</li>
                  <li>Smokers = Additional +35</li>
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
                  <li>80-90% as <strong>ascorbic acid</strong></li>
                  <li>10-20% as <strong>dehydroascorbic acid</strong></li>
                </ul>
                
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Bioavailability</v-card-title>
              <v-card-text>
                <ul>
                  <li>Nearly 100% for dose between <strong>15-200 mg</strong></li>
                  <li>Declines for higher doses</li>
                  <li>About 50% for 1250 mg</li>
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
                  AA is absorbed into enterocyte via <strong>sodium-dependent active transport</strong>
                </div>
                <div>
                  DHAA is absorbed via passive diffusion/glucose transporters
                </div>
                <div>
                  AA exits enterocytes via portal vein to the liver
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
                  AA is absorbed into enterocyte via <strong>sodium-dependent active transport</strong>
                </div>
                <div>
                  DHAA is absorbed via passive diffusion/glucose transporters
                </div>
                <div>
                  AA exits enterocytes via portal vein to the liver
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
              <v-card-title>Electron donor</v-card-title>
              <v-card-text>for at least 8 mammalian enzymes</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Maintains a metal cofactor</v-card-title>
              <v-card-text>Metal in reduced state (Cu+ and Fe2+)</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Collagen synthesis</v-card-title>
              <v-card-text>AA functions as reduced agent; reduces Fe3+ to Fe2+</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Neurotransmitter synthesis</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>synthesis of norepinephrine from dopamine</li>
                  <li>synthesis of serotonin from tryptophan</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Bile acid synthesis</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>AA required for the hydroxylation of cholesterol via 7-alpha-hydroxylase</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Carnitine synthesis</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>AA involved in 2 reactions</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Nonenzymatic reductive function</v-card-title>
              <v-card-subtitle>Antioxidant</v-card-subtitle>
              <v-card-text class="text-left">
                <ul>
                  <li>Electron donor to reduce free radicals</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>

     <v-card class="mt-3" variant="outlined">
      <v-card-title>Deficiency</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>intake <10 mg daily </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Scurvy</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>bleeding gums, skin discolorations, impaired wound and fracture healing, join pain, loose and decaying teeth, etc.</v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
     </v-card>

     <v-card class="mt-3" variant="outlined">
      <v-card-title>Toxicity</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>relatively nontoxic </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Intake >1 g/day may cause nausea and diarrhea</v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>High dose > 1 g/day may induce renal stones</v-card-text>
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