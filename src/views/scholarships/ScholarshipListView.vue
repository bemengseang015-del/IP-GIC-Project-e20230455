<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { useScholarshipStore } from '../../stores/scholarship';

const scholarshipStore = useScholarshipStore();

const searchQuery = ref('');
const selectedCountry = ref('All');
const selectedDegree = ref('All');

const countries = computed(() => [
  ...new Set(
    scholarshipStore.scholarships.map(
      (scholarship) => scholarship.destinationCountry,
    ),
  ),
]);

const filteredScholarships = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();

  return scholarshipStore.scholarships.filter((scholarship) => {
    const matchesSearch =
      !query ||
      [
        scholarship.title,
        scholarship.provider,
        scholarship.destinationCountry,
      ].some((value) => value.toLowerCase().includes(query));

    const matchesCountry =
      selectedCountry.value === 'All' ||
      scholarship.destinationCountry === selectedCountry.value;

    const matchesDegree =
      selectedDegree.value === 'All' ||
      scholarship.degreeLevel === selectedDegree.value;

    return (
      scholarship.isPublished &&
      matchesSearch &&
      matchesCountry &&
      matchesDegree
    );
  });
});

onMounted(() => {
  void scholarshipStore.fetchScholarships();
});
</script>

<template>
  <main class="listing-page">
    <section class="listing-heading">
      <span class="eyebrow">EXPLORE YOUR FUTURE</span>
      <h1>Find Your Scholarship</h1>
      <p>
        Discover opportunities that can help you achieve your educational goals.
      </p>
    </section>

    <section
      class="filter-panel"
      aria-label="Scholarship filters"
    >
      <div class="filter-search">
        <label for="scholarship-search">Search scholarships</label>
        <input
          id="scholarship-search"
          v-model="searchQuery"
          type="search"
          placeholder="Search by title, provider, or country..."
        >
      </div>

      <div class="filter-field">
        <label for="country-filter">Destination country</label>
        <select
          id="country-filter"
          v-model="selectedCountry"
        >
          <option value="All">
            All countries
          </option>
          <option
            v-for="country in countries"
            :key="country"
            :value="country"
          >
            {{ country }}
          </option>
        </select>
      </div>

      <div class="filter-field">
        <label for="degree-filter">Degree level</label>
        <select
          id="degree-filter"
          v-model="selectedDegree"
        >
          <option value="All">
            All levels
          </option>
          <option value="Bachelor">
            Bachelor
          </option>
          <option value="Master">
            Master
          </option>
          <option value="PhD">
            PhD
          </option>
        </select>
      </div>
    </section>

    <section class="listing-results">
      <div class="results-heading">
        <h2>Available Scholarships</h2>
        <span>{{ filteredScholarships.length }} results</span>
      </div>

      <p
        v-if="scholarshipStore.loading"
        class="state-message"
      >
        Loading scholarships...
      </p>

      <div
        v-else-if="scholarshipStore.error"
        class="state-message error-message"
      >
        <p>{{ scholarshipStore.error }}</p>
        <button
          type="button"
          class="primary-button"
          @click="scholarshipStore.fetchScholarships()"
        >
          Try again
        </button>
      </div>

      <p
        v-else-if="filteredScholarships.length === 0"
        class="state-message"
      >
        No scholarships match your search. Try changing your filters.
      </p>

      <div
        v-else
        class="scholarship-grid"
      >
        <article
          v-for="scholarship in filteredScholarships"
          :key="scholarship.id"
          class="scholarship-card"
        >
          <div class="card-top">
            <span class="card-icon">🎓</span>
            <span class="funding-badge">
              {{ scholarship.fundingType }}
            </span>
          </div>

          <h3>{{ scholarship.title }}</h3>
          <p class="provider">
            {{ scholarship.provider }}
          </p>

          <div class="card-details">
            <span>📍 {{ scholarship.destinationCountry }}</span>
            <span>📚 {{ scholarship.degreeLevel }}</span>
          </div>

          <div class="card-footer">
            <span>Deadline: {{ scholarship.applicationDeadline }}</span>
            <RouterLink
              :to="`/scholarships/${scholarship.id}`"
              class="details-link"
            >
              View Details →
            </RouterLink>
          </div>
        </article>
      </div>
    </section>
  </main>
</template>
