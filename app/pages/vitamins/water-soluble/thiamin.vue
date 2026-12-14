<script setup lang="ts"></script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Thiamin</h1>
    <h4>Vitamin B<sub>1</sub></h4>
    <v-card variant="outlined">
      <v-card-title>Quick Facts</v-card-title>
      <v-card-text>
      
        <v-row>
           <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>Biologically active forms</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Thiamin diphosphate (TDP)</li>
                  <li>Thiamin pyrophosphate (TPP)</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>RDA</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Males, >13 yr = 1.2 mg/day</li>
                  <li>Females, 14-18 yr = 1.0 mg/day</li>
                  <li>   >18 yr = 1.1 mg/day</li>
                  <li>   Pregnant = 1.4 mg/day</li>
                  <li>   Lactating = 1.5 mg/day</li>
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
                  <li>Enriched grain products</li>
                  <li>Meats, especially pork</li>
                  <li>Nuts</li>
                </ul>
                
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Bioavailability</v-card-title>
              <v-card-text>
                <ul>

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
                  TDP digested into free form first
                </div>
                <div>
                 Low concentrations absorbed into enterocyte via Na<sup>+</sup>-K<sup>+</sup>-pump
                </div>
                <div>
                  High concentrattions absorbed into enterocyte via passive diffusion
                </div>
                <div>In liver, ATP donates phosphate to thiamin -> TDP -> extrahepatic tissues</div>
                <div>50% of thaimin in body is contained in muscle tissue</div>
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
                  At least <strong>50 metabolites</strong> reported to occur in the urine
                </div>
                <div>
                  Major matabolites = <strong>thiamin acetic acid</strong>, <strong>2-methyl-4-amino-5-formylaminomethylpyrimidine</strong>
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
              <v-card-title>Coenzyme for decarboxylation</v-card-title>
              <v-card-text>Coenzyme for several decarboxylation reactions in carbohydrate catabolism</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>ATP synthesis</v-card-title>
              <v-card-text></v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Acetyl CoA production</v-card-title>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Coenzyme for transketolase in pentose phosphate pathway</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>means of generating NADPH for fatty acid synthesis</li>
                  <li>essential for synthesis of ribose (nucleic acid)</li>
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
              <v-card-title>Beriberi</v-card-title>
              <v-card-text>
                <div><strong>Dry beriberi:</strong> muscle weakness</div>
                <div><strong>Wet beriberi:</strong> heart failure</div>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Rare; grains supplimented with thiamin </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Concern for alcoholics; alcohol prevents uptake and utilization</v-card-text>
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