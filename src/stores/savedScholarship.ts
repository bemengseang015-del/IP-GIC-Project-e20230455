import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { SavedScholarship } from '../types/SavedScholarship';
import {
  getSavedScholarships,
  addSavedScholarship,
  deleteSavedScholarship,
} from '../services/savedScholarshipService';

export const useSavedScholarshipStore = defineStore(
  'savedScholarship',
  () => {
    const savedScholarships = ref<SavedScholarship[]>([]);
    const loading = ref(false);
    const error = ref<string | null>(null);

    async function fetchSavedScholarships() {
      loading.value = true;
      error.value = null;

      try {
        savedScholarships.value = await getSavedScholarships();
      } catch (err) {
        error.value =
          err instanceof Error ? err.message : 'Something went wrong';
      } finally {
        loading.value = false;
      }
    }

    async function saveScholarship(scholarshipId: string) {
      error.value = null;

      if (
        savedScholarships.value.some(
          (saved) => saved.scholarshipId === scholarshipId,
        )
      ) {
        return;
      }

      try {
        const saved = await addSavedScholarship(scholarshipId);
        savedScholarships.value.push(saved);
      } catch (err) {
        error.value =
          err instanceof Error ? err.message : 'Failed to save scholarship';
        throw err;
      }
    }

    async function removeSavedScholarship(id: string) {
      error.value = null;

      try {
        await deleteSavedScholarship(id);
        savedScholarships.value = savedScholarships.value.filter(
          (saved) => saved.id !== id,
        );
      } catch (err) {
        error.value =
          err instanceof Error ? err.message : 'Failed to remove scholarship';
        throw err;
      }
    }

    function isSaved(scholarshipId: string) {
      return savedScholarships.value.some(
        (saved) => saved.scholarshipId === scholarshipId,
      );
    }

    return {
      savedScholarships,
      loading,
      error,
      fetchSavedScholarships,
      saveScholarship,
      removeSavedScholarship,
      isSaved,
    };
  },
);
