<script setup lang="ts">
const items = [
    {}
]
</script>

<template>

    <v-card class="pa-2">
      <v-card-title class="font-weight-bold">
        Identifying Prediabetes
      </v-card-title>
      <v-table striped="odd" density="compact">
        <thead>
          <tr>
            <th class="text-left">
              Test
            </th>
            <th class="text-left">
              Prediabetes
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="item in items"
            :key="item.test"
          >
            <td>{{ item.test }}</td>
            <td>{{ item.prediabetes }}</td>
          </tr>
        </tbody>
      </v-table>
      <v-divider />
      <!-- <v-list
        lines="one"
        density="compact"
        :items="testNotes"
      /> -->
    </v-card>
</template>