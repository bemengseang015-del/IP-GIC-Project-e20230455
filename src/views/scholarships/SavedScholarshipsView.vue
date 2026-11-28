<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useSavedScholarshipStore } from '../../stores/savedScholarship';
import { useScholarshipStore } from '../../stores/scholarship';

const savedStore = useSavedScholarshipStore();
const scholarshipStore = useScholarshipStore();

const savedItems = computed(() =>
  savedStore.savedScholarships
    .map((saved) => ({
      savedId: saved.id,
      scholarship: scholarshipStore.scholarships.find(
        (item) => item.id === saved.scholarshipId,
      ),
    }))
    .filter((item) => item.scholarship !== undefined),
);

onMounted(async () => {
  await Promise.all([
    savedStore.fetchSavedScholarships(),
    scholarshipStore.fetchScholarships(),
  ]);
});

async function removeSaved(id: string) {
  try {
    await savedStore.removeSavedScholarship(id);
  } catch {
    // The store keeps the error message for display.
  }
}
</script>

<template>
  <main class="listing-page">
    <section class="listing-heading">
      <span class="eyebrow">YOUR PERSONAL COLLECTION</span>
      <h1>Saved Scholarships</h1>
      <p>Keep track of opportunities you are interested in.</p>
    </section>

    <p
      v-if="savedStore.loading || scholarshipStore.loading"
      class="state-message"
    >
      Loading saved scholarships...
    </p>

    <p
      v-else-if="savedStore.error || scholarshipStore.error"
      class="state-message error-message"
    >
      {{ savedStore.error || scholarshipStore.error }}
    </p>

    <section
      v-else-if="savedItems.length === 0"
      class="state-message"
    >
      <h2>No saved scholarships yet</h2>
      <p>Browse scholarships and save the opportunities you like.</p>
      <RouterLink
        to="/scholarships"
        class="primary-button"
      >
        Explore Scholarships
      </RouterLink>
    </section>

    <section
      v-else
      class="scholarship-grid"
    >
      <article
        v-for="item in savedItems"
        :key="item.savedId"
        class="scholarship-card"
      >
        <div class="card-top">
          <span class="card-icon">🎓</span>
          <span class="funding-badge">
            {{ item.scholarship?.fundingType }}
          </span>
        </div>

        <h3>{{ item.scholarship?.title }}</h3>
        <p class="provider">
          {{ item.scholarship?.provider }}
        </p>

        <div class="card-details">
          <span>📍 {{ item.scholarship?.destinationCountry }}</span>
          <span>📚 {{ item.scholarship?.degreeLevel }}</span>
        </div>

        <div class="card-footer">
          <RouterLink
            :to="`/scholarships/${item.scholarship?.id}`"
            class="details-link"
          >
            View Details →
          </RouterLink>

          <button
            type="button"
            class="remove-saved-button"
            @click="removeSaved(item.savedId)"
          >
            Remove
          </button>
        </div>
      </article>
    </section>
  </main>
</template>
