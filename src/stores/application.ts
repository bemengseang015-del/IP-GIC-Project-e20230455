import { defineStore } from 'pinia';
import { ref } from 'vue';
import type {
  ApplicationStatus,
  ScholarshipApplication,
} from '../types/Application';
import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication,
} from '../services/applicationService';

export const useApplicationStore = defineStore('application', () => {
  const applications = ref<ScholarshipApplication[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  async function fetchApplications() {
    loading.value = true;
    error.value = null;

    try {
      applications.value = await getApplications();
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to load applications';
    } finally {
      loading.value = false;
    }
  }

  async function createApplication(scholarshipId: string) {
    error.value = null;

    if (
      applications.value.some(
        (application) => application.scholarshipId === scholarshipId,
      )
    ) {
      error.value = 'This scholarship is already in your tracker.';
      return;
    }

    try {
      const newApplication = await addApplication({
        scholarshipId,
        status: 'Interested',
        notes: '',
        appliedAt: null,
        createdAt: new Date().toISOString(),
      });

      applications.value.push(newApplication);
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to add application';
      throw err;
    }
  }

  async function changeStatus(id: string, status: ApplicationStatus) {
    error.value = null;

    try {
      const updated = await updateApplication(id, { status });

      applications.value = applications.value.map((application) =>
        application.id === id ? updated : application,
      );
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to update status';
      throw err;
    }
  }

  async function removeApplication(id: string) {
    error.value = null;

    try {
      await deleteApplication(id);

      applications.value = applications.value.filter(
        (application) => application.id !== id,
      );
    } catch (err) {
      error.value =
        err instanceof Error ? err.message : 'Failed to remove application';
      throw err;
    }
  }

  return {
    applications,
    loading,
    error,
    fetchApplications,
    createApplication,
    changeStatus,
    removeApplication,
  };
});
