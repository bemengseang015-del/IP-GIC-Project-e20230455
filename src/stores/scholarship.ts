import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { Scholarship } from '../types/Scholarship';
import {
  getScholarships,
  getScholarshipById,
} from '../services/scholarshipService';

export const useScholarshipStore = defineStore('scholarship', () => {
  const scholarships = ref<Scholarship[]>([]);
  const selectedScholarship = ref<Scholarship | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchScholarships() {
    loading.value = true;
    error.value = null;

    try {
      scholarships.value = await getScholarships();
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Something went wrong';
    } finally {
      loading.value = false;
    }
  }

  async function fetchScholarshipById(id: string) {
    loading.value = true;
    error.value = null;
    selectedScholarship.value = null;

    try {
      selectedScholarship.value = await getScholarshipById(id);
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Scholarship not found';
    } finally {
      loading.value = false;
    }
  }

  return {
    scholarships,
    selectedScholarship,
    loading,
    error,
    fetchScholarships,
    fetchScholarshipById,
  };
});
