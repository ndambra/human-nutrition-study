<script setup lang="ts"></script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Riboflavin</h1>
    <h4>Vitamin B<sub>2</sub></h4>
    <v-card variant="outlined">
      <v-card-title>Quick Facts</v-card-title>
      <v-card-text>
      
        <v-row>
           <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-text class="text-left">
                <ul>
                  <li>riboflavin = ribose + flavus</li>
                  <li>FMN - Flavin mononucleotide</li>
                  <li>FAD - Flavin adenine dinucleotide</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" >
              <v-card-title>RDA</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Males, >13 yr = 1.3 mg/day</li>
                  <li>Females, 14-18 yr = 1.0 mg/day</li>
                  <li>   >18 yr = 1.1 mg/day</li>
                  <li>   Pregnant = 1.4 mg/day</li>
                  <li>   Lactating = 1.6 mg/day</li>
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
                  <li>Milk and dairy products</li>
                  <li>Meats, especially organ meats, and eggs</li>
                  <li>Broccoli, spinach, mushrooms</li>
                  <li>Fortified, ready-to-eat breakfast cereals</li>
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
                  Riboflavin attached to proteins is freed by stomach HCl and gastric/intestinal enzymatic hydrolysis
                </div>
                <div>
                 FAD and FMN are further digested to free riboflavin
                </div>
                <div>
                  Free riboflavin is absorbed into enterocyte via <strong>sodium-dependent carrier</strong>
                </div>
                <div>Transport to liver via portal vein</div>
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
                  Primary metabolite found in urine (60-70%)
                </div>
                <div>Noticable in urine after oral ingestion (bright yellow)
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
              <v-card-title>Electron donors and acceptors</v-card-title>
              <v-card-text>FAD and FMN are donors/acceptors in many oxidation-reduction reactions: Krebs cycle,  beta-oxidation of fatty acids</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Produce ATP</v-card-title>
              <v-card-text>into electron transport chain to produce 2 ATP</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Activate Folate</v-card-title>
              <v-card-text>FADH<sub>2</sub> used in foramtion of active form of folate</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Product niacin</v-card-title>
              <v-card-text class="text-left">
               FAD is required for the conversion of tryptophan to niacin
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>B<sub>6</sub> function</v-card-title>
              <v-card-text >
               FMN is important in B<sub>6</sub> function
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
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>
                Growth stunted and skin lesions
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-title></v-card-title>
              <v-card-text>Clinical features</v-card-text>
              <v-card-text>
                <ul>
                  <li>Cheilosis: cracks on the outside of the lips</li>
                  <li>Glossitis: inflammation of the tongue</li>
                  <li>Hyperemia: redness of the oral cavity</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal">
              <v-card-text>Toxicity: no incidences reported</v-card-text>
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