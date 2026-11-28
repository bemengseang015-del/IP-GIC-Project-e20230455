```vue
<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { RouterLink } from 'vue-router';
import { getScholarships } from '../services/scholarshipService';
import type { Scholarship } from '../types/Scholarship';

const scholarships = ref<Scholarship[]>([]);
const loading = ref(false);
const error = ref<string | null>(null);
const searchQuery = ref('');

const featuredScholarships = ref<Scholarship[]>([]);

const filteredScholarships = () => {
  const query = searchQuery.value.trim().toLowerCase();

  if (!query) {
    return featuredScholarships.value;
  }

  return featuredScholarships.value.filter((scholarship) =>
    [
      scholarship.title,
      scholarship.provider,
      scholarship.destinationCountry,
      scholarship.degreeLevel,
    ].some((value) => value.toLowerCase().includes(query)),
  );
};

onMounted(async () => {
  loading.value = true;
  error.value = null;

  try {
    scholarships.value = await getScholarships();

    featuredScholarships.value = scholarships.value
      .filter((scholarship) => scholarship.isPublished)
      .slice(0, 3);
  } catch {
    error.value = 'Unable to load scholarships. Please try again.';
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <main>
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-text">
          <span class="eyebrow">YOUR FUTURE STARTS HERE</span>

          <h1>
            Discover Scholarships.<br>
            <span>Achieve Your Dreams.</span>
          </h1>

          <p>
            Find scholarship opportunities in Cambodia and around the world.
            Your next educational journey starts with Aharupokar.
          </p>

          <div class="hero-actions">
            <RouterLink
              to="/scholarships"
              class="primary-button"
            >
              Explore Scholarships
            </RouterLink>

            <RouterLink
              to="/tracker"
              class="secondary-button"
            >
              Track Applications
            </RouterLink>
          </div>
        </div>

        <div class="hero-decoration">
          <div class="decoration-circle circle-one" />
          <div class="decoration-circle circle-two" />

          <div class="hero-card">
            <span class="hero-card-icon">🎓</span>
            <h2>Your Opportunity</h2>
            <p>One scholarship can change your future.</p>
            <div class="hero-card-line" />
            <div class="hero-card-line short" />
          </div>
        </div>
      </div>

      <div class="search-container">
        <div class="search-box">
          <span class="search-icon">⌕</span>

          <input
            v-model="searchQuery"
            type="search"
            placeholder="Search scholarships, countries, or universities..."
            aria-label="Search scholarships"
          >

          <RouterLink
            to="/scholarships"
            class="search-button"
          >
            Search
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="featured-section">
      <div class="section-heading">
        <div>
          <span class="eyebrow">FIND YOUR OPPORTUNITY</span>
          <h2>Featured Scholarships</h2>
          <p>Explore opportunities selected for your future.</p>
        </div>

        <RouterLink
          to="/scholarships"
          class="view-all-link"
        >
          View all scholarships →
        </RouterLink>
      </div>

      <p
        v-if="loading"
        class="state-message"
      >
        Loading scholarships...
      </p>

      <div
        v-else-if="error"
        class="state-message error-message"
      >
        {{ error }}
      </div>

      <div
        v-else-if="filteredScholarships().length === 0"
        class="state-message"
      >
        No scholarships found. Try another search.
      </div>

      <div
        v-else
        class="scholarship-grid"
      >
        <article
          v-for="scholarship in filteredScholarships()"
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
            <span>
              Deadline: {{ scholarship.applicationDeadline }}
            </span>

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

    <section class="benefits-section">
      <div class="benefits-heading">
        <span class="eyebrow">WHY AHARUPOKAR?</span>
        <h2>Make Your Scholarship Journey Easier</h2>
      </div>

      <div class="benefits-grid">
        <article class="benefit-item">
          <span>🔎</span>
          <h3>Discover Opportunities</h3>
          <p>Find scholarships in Cambodia and abroad in one place.</p>
        </article>

        <article class="benefit-item">
          <span>⭐</span>
          <h3>Save Your Favorites</h3>
          <p>Keep interesting scholarship opportunities organized.</p>
        </article>

        <article class="benefit-item">
          <span>📋</span>
          <h3>Track Applications</h3>
          <p>Monitor your application progress from start to finish.</p>
        </article>
      </div>
    </section>
  </main>
</template>
```