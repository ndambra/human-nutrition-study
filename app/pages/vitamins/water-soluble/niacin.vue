<script setup lang="ts"></script>

<template>
  <v-container class="main-page py-7 py-md-10 px-4 px-md-8">
    <h1>Niacin</h1>
    <h4>Vitamin B<sub>3</sub></h4>
    <v-card variant="outlined">
      <v-card-title>Quick Facts</v-card-title>
      <v-card-text>
      
        <v-row>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-text class="text-left">
                <ul>
                  <li><strong>Nicotinic acid</strong> - required for synthesis of NAD<sup>+</sup> and NADP<sup>+</sup></li>
                  <li><strong>Nicotinamide</strong> - must first undergo deamination to nicotinic acid</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>Active forms</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Nicotinamide Adenine Dinucleotide (NAD<sup>+</sup>)</li>
                  <li>Nicotinamide Dinucleotide Phosphate (NADP<sup>+</sup>)</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>Niacin Equivalents</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Tryptophan also precursor for synthesis of NAD<sup>+</sup> and NADP<sup>+</sup></li>
                  <li>NE = 1 mg niacin or 60 mg tryptophan</li>
                </ul>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="4">
            <v-card variant="tonal" >
              <v-card-title>RDA</v-card-title>
              <v-card-text class="text-left">
                <ul>
                  <li>Males, >13 yr = 16 mg/day</li>
                  <li>Females, >13 yr = 14 mg/day</li>
                  <li>   Pregnant = 18 mg/day</li>
                  <li>   Lactating = 17 mg/day</li>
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
                  <li>Peanuts</li>
                  <li>Enriched grain products</li>
                </ul>
                
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal" class="text-left">
              <v-card-title>Bioavailability</v-card-title>
              <v-card-text>
                <ul>
                  <li>Niacin in some plant foods (corn, wheat & sorghum etc.) is bound to carbohydrates or peptides that are not readily bioavailable (<10-30%)
                  </li>
                  <li>Corn-based diets have low tryptophan content</li>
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
                  Glycohydrolase converts NAD+ or NADP+ into nicotinamide before absorption
                </div>
                <div>
                 Into enterocyte via <strong>active sodium-dependent pump</strong> for low concentrations
                </div>
                <div>
                 Into enterocyte via <strong>passive diffusion</strong> for high concentrations
                </div>
                <div>
                  Niacin utilized in enterocyte or transported to liver
                </div>
                <div>Converted to NAD<sup>+</sup> or NADP<sup>+</sup> in liver, or circulated to extrahepatic tissues</div>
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
                  Little loss in urine (can be reabsorbed)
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
              <v-card-text>NAD<sup>+</sup> or NADP<sup>+</sup></v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Required by ~200 enzymes</v-card-title>
              <v-card-text>into electron transport chain to produce 2 ATP</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Transfer Electrons to ETC</v-card-title>
              <v-card-text>Most of NADH used to transfer electrons to electron transport chain -> 3 ATP</v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Synthesis of cholesterol and FAs</v-card-title>
              <v-card-text class="text-left">
               NADPH used in synthesis of cholesterol, fatty acids, deoxynucleotides, and steroid hormones
              </v-card-text>
            </v-card>
          </v-col>
          <v-col>
            <v-card variant="tonal">
              <v-card-title>Reduce DHAA to AA</v-card-title>
              <v-card-text >
               NADPH reduces DHAA to AA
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
              <v-card-title>Pellagra</v-card-title>
              <v-card-text>
                4Ds: dermatitis, diarrhea, dementia, & death
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="6">
            <v-card variant="tonal">
              <v-card-title>Toxicity</v-card-title>
              <v-card-text>
                <ul>
                  <li>Nicotinic acid prescribed in g as drug to lower blood cholesterol</li>
                  <li>May cause heart abnormalities, GI problem, hot flashes, skin irritations, and liver damage</li>
                  <li>UL = 35 mg/day</li>
                </ul>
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