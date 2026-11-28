<script setup lang="ts">
import { computed, onMounted } from 'vue';
import { RouterLink } from 'vue-router';
import { useApplicationStore } from '../../stores/application';
import { useScholarshipStore } from '../../stores/scholarship';
import type { ApplicationStatus } from '../../types/Application';

const applicationStore = useApplicationStore();
const scholarshipStore = useScholarshipStore();

const trackedApplications = computed(() =>
  applicationStore.applications
    .map((application) => ({
      ...application,
      scholarship: scholarshipStore.scholarships.find(
        (item) => item.id === application.scholarshipId,
      ),
    }))
    .filter((item) => item.scholarship !== undefined),
);

onMounted(async () => {
  await Promise.all([
    applicationStore.fetchApplications(),
    scholarshipStore.fetchScholarships(),
  ]);
});

function updateStatus(id: string, event: Event) {
  const target = event.target;

  if (target instanceof HTMLSelectElement) {
    void applicationStore.changeStatus(
      id,
      target.value as ApplicationStatus,
    );
  }
}

async function removeApplication(id: string) {
  try {
    await applicationStore.removeApplication(id);
  } catch {
    // The store keeps the error message for display.
  }
}
</script>

<template>
  <main class="listing-page">
    <section class="listing-heading">
      <span class="eyebrow">YOUR APPLICATION JOURNEY</span>
      <h1>My Application Tracker</h1>
      <p>Organize your scholarship applications and follow their progress.</p>
    </section>

    <p
      v-if="applicationStore.loading || scholarshipStore.loading"
      class="state-message"
    >
      Loading your applications...
    </p>

    <p
      v-else-if="applicationStore.error || scholarshipStore.error"
      class="state-message error-message"
    >
      {{ applicationStore.error || scholarshipStore.error }}
    </p>

    <section
      v-else-if="trackedApplications.length === 0"
      class="state-message"
    >
      <h2>No applications yet</h2>
      <p>Start tracking a scholarship to organize your application journey.</p>
      <RouterLink
        to="/scholarships"
        class="primary-button"
      >
        Explore Scholarships
      </RouterLink>
    </section>

    <section
      v-else
      class="tracker-list"
    >
      <article
        v-for="application in trackedApplications"
        :key="application.id"
        class="tracker-card"
      >
        <div class="tracker-card-heading">
          <div>
            <h2>{{ application.scholarship?.title }}</h2>
            <p class="provider">
              {{ application.scholarship?.provider }}
            </p>
          </div>

          <span class="funding-badge">
            {{ application.status }}
          </span>
        </div>

        <div class="tracker-details">
          <span>
            Country: {{ application.scholarship?.destinationCountry }}
          </span>
          <span>
            Deadline: {{ application.scholarship?.applicationDeadline }}
          </span>
        </div>

        <div class="tracker-actions">
          <div class="filter-field">
            <label :for="`status-${application.id}`">Application status</label>
            <select
              :id="`status-${application.id}`"
              :value="application.status"
              @change="updateStatus(application.id, $event)"
            >
              <option value="Interested">
                Interested
              </option>
              <option value="Preparing">
                Preparing
              </option>
              <option value="Submitted">
                Submitted
              </option>
              <option value="Accepted">
                Accepted
              </option>
              <option value="Rejected">
                Rejected
              </option>
              <option value="Withdrawn">
                Withdrawn
              </option>
            </select>
          </div>

          <RouterLink
            :to="`/scholarships/${application.scholarshipId}`"
            class="details-link"
          >
            View Scholarship
          </RouterLink>

          <button
            type="button"
            class="remove-saved-button"
            @click="removeApplication(application.id)"
          >
            Remove
          </button>
        </div>
      </article>
    </section>
  </main>
</template>
