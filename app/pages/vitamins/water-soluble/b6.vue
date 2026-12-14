<script setup lang="ts"></script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Vitamin B<sub>6</sub></h1>
    <h4>Vitamin B<sub>5</sub></h4>
    <v-card variant="outlined">
      <v-card-title>Quick Facts</v-card-title>
      <v-card-text>
      
        <v-row>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Pyridoxine (PN)</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Found in plants</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Pyridoxal (PL)</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Found in animal products</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Pyridoxamine (PM)</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Found in animal products</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Pyridoxine 5'-Phosphate (PNP)</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Found in plants</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Pyridoxal 5'-Phosphate (PLP)</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Active form</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Pyridoxamine 5'-Phosphate (PMP)</v-card-title>
              <v-card-text class="text-left">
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
                  <li>Meat, poultry, fish</li>
                  <li>Fortified cereals</li>
                  <li>Starchy vegetables</li>
                  <li>Noncitrus fruits and juices</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Bioavailability</v-card-title>
              <v-card-text>
                <ul>
                  <li>Greater than 90%</li>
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
                  Dephosphorylation prior to absorption
                </div>
                <div>Primarily absorbed via passive diffusion</div>
                <div>Re-phosphorylated in enterocyte</div>
                <div>PLP is active form that is a major form in plasma</div>
                <div>PNP and PMP can be oxidized to PLP that requires FMN</div>
                <div>Muscles possess 75-80% of PLP</div>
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
                  PL in liver can be oxidized to the inactive exretory metabolite <strong>pyridoxic acid</strong>
                </div>
                <div>B<sub>6</sub> excreted unchanged in urine</div>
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
              <v-card-title>Coenzyme for >100 enzymes</v-card-title>
              <v-card-text>
                <ul>
                  <li>amino acid metabolism</li>
                  <li>glycogen metabolism</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Synthesis of heme</v-card-title>
              <v-card-text>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Synthesis of niacin from tryptophan</v-card-title>
              <v-card-text>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Methionine cycle</v-card-title>
              <v-card-text>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>homocysteine to cysteine</v-card-title>
              <v-card-text>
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
          <v-col cols="6">
            <v-card variant="tonal">
              <v-card-text>
                rare in U.S.
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal">
              <v-card-text>
                sleepiness, fatigue, stomatitis
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-card-text>
     </v-card>

     <v-card class="mt-3" variant="outlined">
      <v-card-title>Toxicity</v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="6">
            <v-card variant="tonal">
              <v-card-text>
                rare in U.S.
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