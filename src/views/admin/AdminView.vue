<script setup lang="ts">
import { onMounted, ref } from 'vue';
import type { Scholarship } from '../../types/Scholarship';
import {
  getScholarships,
  updateScholarship,
  deleteScholarship,
  createScholarship,
} from '../../services/scholarshipService';

const scholarships = ref<Scholarship[]>([]);
const loading = ref(false);
const error = ref('');
const showForm = ref(false);
const editingId = ref<string | null>(null);

const emptyForm = (): Partial<Scholarship> => ({
  title: '',
  provider: '',
  description: '',
  destinationCountry: '',
  degreeLevel: '',
  fundingType: '',
  eligibilityRequirements: '',
  applicationDeadline: '',
  officialApplicationUrl: '',
  isPublished: false,
});

const form = ref<Partial<Scholarship>>(emptyForm());

async function loadScholarships() {
  loading.value = true;
  error.value = '';

  try {
    scholarships.value = await getScholarships();
  } catch {
    error.value = 'Unable to load scholarships. Please try again.';
  } finally {
    loading.value = false;
  }
}

function openCreateForm() {
  editingId.value = null;
  form.value = emptyForm();
  showForm.value = true;
}

function openEditForm(scholarship: Scholarship) {
  editingId.value = scholarship.id;
  form.value = { ...scholarship };
  showForm.value = true;
}

async function saveScholarship() {
  if (
    !form.value.title?.trim() ||
    !form.value.provider?.trim() ||
    !form.value.destinationCountry?.trim() ||
    !form.value.applicationDeadline
  ) {
    error.value = 'Please complete all required fields.';
    return;
  }

  error.value = '';

  try {
    if (editingId.value) {
      await updateScholarship(editingId.value, form.value);
    } else {
      await createScholarship(form.value);
    }

    showForm.value = false;
    form.value = emptyForm();
    await loadScholarships();
  } catch {
    error.value = 'Unable to save scholarship. Please try again.';
  }
}

async function togglePublish(scholarship: Scholarship) {
  error.value = '';

  try {
    await updateScholarship(scholarship.id, {
      isPublished: !scholarship.isPublished,
    });
    await loadScholarships();
  } catch {
    error.value = 'Unable to update publication status.';
  }
}

async function removeScholarship(id: string) {
  if (!window.confirm('Are you sure you want to delete this scholarship?')) {
    return;
  }

  error.value = '';

  try {
    await deleteScholarship(id);
    await loadScholarships();
  } catch {
    error.value = 'Unable to delete scholarship.';
  }
}

onMounted(loadScholarships);
</script>

<template>
  <main class="admin-page">
    <section class="admin-heading">
      <div>
        <p class="eyebrow">
          ADMINISTRATION
        </p>
        <h1>Scholarship Management</h1>
        <p>Manage, publish, and update scholarship opportunities.</p>
      </div>

      <button
        class="primary-button"
        @click="openCreateForm"
      >
        + Add Scholarship
      </button>
    </section>

    <p
      v-if="error"
      class="error-message"
      role="alert"
    >
      {{ error }}
    </p>

    <section
      v-if="showForm"
      class="admin-form"
    >
      <h2>{{ editingId ? 'Edit Scholarship' : 'Create Scholarship' }}</h2>

      <form @submit.prevent="saveScholarship">
        <label>
          Scholarship Title *
          <input
            v-model="form.title"
            required
          >
        </label>

        <label>
          Provider *
          <input
            v-model="form.provider"
            required
          >
        </label>

        <label>
          Description
          <textarea
            v-model="form.description"
            rows="3"
          />
        </label>

        <label>
          Destination Country *
          <input
            v-model="form.destinationCountry"
            required
          >
        </label>

        <label>
          Degree Level
          <input v-model="form.degreeLevel">
        </label>

        <label>
          Funding Type
          <input v-model="form.fundingType">
        </label>

        <label>
          Eligibility Requirements
          <textarea
            v-model="form.eligibilityRequirements"
            rows="3"
          />
        </label>

        <label>
          Application Deadline *
          <input
            v-model="form.applicationDeadline"
            type="date"
            required
          >
        </label>

        <label>
          Official Application URL
          <input
            v-model="form.officialApplicationUrl"
            type="url"
          >
        </label>

        <label class="publish-checkbox">
          <input
            v-model="form.isPublished"
            type="checkbox"
          >
          Publish this scholarship
        </label>

        <div class="form-actions">
          <button
            type="submit"
            class="primary-button"
          >
            Save Scholarship
          </button>
          <button
            type="button"
            class="secondary-button"
            @click="showForm = false"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>

    <section class="admin-table-section">
      <h2>All Scholarships ({{ scholarships.length }})</h2>

      <p
        v-if="loading"
        class="state-message"
      >
        Loading scholarships...
      </p>

      <p
        v-else-if="!scholarships.length"
        class="state-message"
      >
        No scholarships found. Add your first scholarship.
      </p>

      <div
        v-else
        class="table-wrapper"
      >
        <table>
          <thead>
            <tr>
              <th>Scholarship</th>
              <th>Country</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr
              v-for="scholarship in scholarships"
              :key="scholarship.id"
            >
              <td>
                <strong>{{ scholarship.title }}</strong>
                <small>{{ scholarship.provider }}</small>
              </td>
              <td>{{ scholarship.destinationCountry }}</td>
              <td>{{ scholarship.applicationDeadline }}</td>
              <td>
                <span
                  :class="scholarship.isPublished ? 'published' : 'draft'"
                >
                  {{ scholarship.isPublished ? 'Published' : 'Draft' }}
                </span>
              </td>
              <td>
                <div class="table-actions">
                  <button @click="openEditForm(scholarship)">
                    Edit
                  </button>
                  <button @click="togglePublish(scholarship)">
                    {{ scholarship.isPublished ? 'Unpublish' : 'Publish' }}
                  </button>
                  <button
                    class="delete-button"
                    @click="removeScholarship(scholarship.id)"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>

<style scoped>
.admin-page {
  width: min(1100px, 92%);
  margin: 50px auto;
  color: #28233f;
}

.admin-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 35px;
}

.eyebrow {
  color: #7654c8;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.admin-heading h1 {
  margin: 8px 0;
  font-size: 2rem;
}

.admin-heading p {
  color: #777287;
}

.admin-form,
.admin-table-section {
  margin-bottom: 30px;
  padding: 25px;
  border: 1px solid #eeeaf7;
  border-radius: 16px;
  background: white;
}

.admin-form form {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.admin-form label {
  display: grid;
  gap: 8px;
  font-weight: 600;
}

.admin-form input,
.admin-form textarea {
  width: 100%;
  padding: 11px;
  border: 1px solid #ddd7ea;
  border-radius: 8px;
  font: inherit;
}

.publish-checkbox {
  display: flex !important;
  align-items: center;
}

.publish-checkbox input {
  width: auto;
}

.form-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.primary-button,
.secondary-button {
  padding: 11px 18px;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
}

.primary-button {
  background: #7654c8;
  color: white;
}

.secondary-button {
  background: #eeeaf7;
  color: #49377a;
}

.table-wrapper {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

th,
td {
  padding: 15px 12px;
  border-bottom: 1px solid #eeeaf7;
  white-space: nowrap;
}

td small {
  display: block;
  margin-top: 5px;
  color: #777287;
}

.published,
.draft {
  padding: 5px 9px;
  border-radius: 20px;
  font-size: 0.8rem;
}

.published {
  background: #e4f7eb;
  color: #247344;
}

.draft {
  background: #fff2d9;
  color: #92651b;
}

.table-actions {
  display: flex;
  gap: 8px;
}

.table-actions button {
  padding: 7px 10px;
  border: 1px solid #ddd7ea;
  border-radius: 6px;
  background: white;
  cursor: pointer;
}

.table-actions .delete-button {
  color: #c03939;
}

.error-message {
  margin-bottom: 20px;
  color: #c03939;
}

.state-message {
  padding: 25px 0;
  color: #777287;
}

@media (max-width: 650px) {
  .admin-heading {
    align-items: flex-start;
    flex-direction: column;
  }

  .admin-form form {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-wrap: wrap;
  }
}
</style>
