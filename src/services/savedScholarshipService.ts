import type { SavedScholarship } from '../types/SavedScholarship';

const API_URL = 'http://localhost:3001/savedScholarships';

export async function getSavedScholarships(): Promise<SavedScholarship[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch saved scholarships');
  }

  return response.json() as Promise<SavedScholarship[]>;
}

export async function addSavedScholarship(
  scholarshipId: string,
): Promise<SavedScholarship> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ scholarshipId }),
  });

  if (!response.ok) {
    throw new Error('Failed to save scholarship');
  }

  return response.json() as Promise<SavedScholarship>;
}

export async function deleteSavedScholarship(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to remove saved scholarship');
  }
}
