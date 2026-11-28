<script setup lang="ts">
import { watch } from 'vue';
import { useRoute, RouterLink } from 'vue-router';
import { useScholarshipStore } from '../../stores/scholarship';
import { useSavedScholarshipStore } from '../../stores/savedScholarship';
import { useApplicationStore } from '../../stores/application';

const route = useRoute();

const scholarshipStore = useScholarshipStore();
const savedStore = useSavedScholarshipStore();
const applicationStore = useApplicationStore();

watch(
  () => route.params.id,
  async (id) => {
    if (typeof id === 'string') {
      await Promise.all([
        scholarshipStore.fetchScholarshipById(id),
        savedStore.fetchSavedScholarships(),
      ]);
    }
  },
  { immediate: true },
);

async function toggleSaved() {
  const scholarship = scholarshipStore.selectedScholarship;

  if (!scholarship) return;

  const savedRecord = savedStore.savedScholarships.find(
    (saved) => saved.scholarshipId === scholarship.id,
  );

  try {
    if (savedRecord) {
      await savedStore.removeSavedScholarship(savedRecord.id);
    } else {
      await savedStore.saveScholarship(scholarship.id);
    }
  } catch {
    // The store keeps the error message for display.
  }
}

async function addToTracker() {
  const scholarship = scholarshipStore.selectedScholarship;

  if (!scholarship) return;

  try {
    await applicationStore.createApplication(scholarship.id);
  } catch {
    // The store keeps the error message for display.
  }
}
</script>

<template>
  <main class="detail-page">
    <RouterLink
      to="/scholarships"
      class="back-link"
    >
      ← Back to Scholarships
    </RouterLink>

    <p
      v-if="scholarshipStore.loading"
      class="state-message"
    >
      Loading scholarship details...
    </p>

    <section
      v-else-if="scholarshipStore.error"
      class="state-message error-message"
    >
      <h2>Unable to load scholarship</h2>
      <p>{{ scholarshipStore.error }}</p>
      <RouterLink
        to="/scholarships"
        class="primary-button"
      >
        Browse Scholarships
      </RouterLink>
    </section>

    <article
      v-else-if="scholarshipStore.selectedScholarship"
      class="detail-card"
    >
      <span class="eyebrow">SCHOLARSHIP OPPORTUNITY</span>

      <h1>{{ scholarshipStore.selectedScholarship.title }}</h1>

      <p class="detail-provider">
        {{ scholarshipStore.selectedScholarship.provider }}
      </p>

      <span class="funding-badge">
        {{ scholarshipStore.selectedScholarship.fundingType }}
      </span>

      <section class="detail-section">
        <h2>About this scholarship</h2>
        <p>{{ scholarshipStore.selectedScholarship.description }}</p>
      </section>

      <section class="detail-section">
        <h2>Scholarship information</h2>

        <dl class="detail-info">
          <div>
            <dt>Destination country</dt>
            <dd>
              {{ scholarshipStore.selectedScholarship.destinationCountry }}
            </dd>
          </div>

          <div>
            <dt>Degree level</dt>
            <dd>{{ scholarshipStore.selectedScholarship.degreeLevel }}</dd>
          </div>

          <div>
            <dt>Application deadline</dt>
            <dd>
              {{ scholarshipStore.selectedScholarship.applicationDeadline }}
            </dd>
          </div>

          <div>
            <dt>Last verified</dt>
            <dd>
              {{
                scholarshipStore.selectedScholarship.lastVerifiedAt ||
                  'Not verified yet'
              }}
            </dd>
          </div>
        </dl>
      </section>

      <section class="detail-section">
        <h2>Eligibility requirements</h2>
        <p>
          {{ scholarshipStore.selectedScholarship.eligibilityRequirements }}
        </p>
      </section>

      <section class="detail-section">
        <h2>Your scholarship actions</h2>

        <button
          type="button"
          class="save-button"
          :disabled="savedStore.loading"
          @click="toggleSaved"
        >
          {{
            savedStore.isSaved(scholarshipStore.selectedScholarship.id)
              ? '♥ Remove from Saved'
              : '♡ Save Scholarship'
          }}
        </button>

        <p
          v-if="savedStore.error"
          class="error-message"
        >
          {{ savedStore.error }}
        </p>

        <button
          type="button"
          class="tracker-button"
          :disabled="applicationStore.loading"
          @click="addToTracker"
        >
          + Add to My Tracker
        </button>

        <p
          v-if="applicationStore.error"
          class="error-message"
        >
          {{ applicationStore.error }}
        </p>
      </section>

      <a
        :href="scholarshipStore.selectedScholarship.officialApplicationUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="primary-button"
      >
        Visit Official Application Website ↗
      </a>
    </article>
  </main>
</template>
