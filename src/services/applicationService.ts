import type { ScholarshipApplication } from '../types/Application';

const API_URL = 'http://localhost:3001/applications';

export async function getApplications(): Promise<ScholarshipApplication[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch applications');
  }

  return response.json() as Promise<ScholarshipApplication[]>;
}

export async function addApplication(
  application: Omit<ScholarshipApplication, 'id'>,
): Promise<ScholarshipApplication> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(application),
  });

  if (!response.ok) {
    throw new Error('Failed to add application');
  }

  return response.json() as Promise<ScholarshipApplication>;
}

export async function updateApplication(
  id: string,
  updates: Partial<ScholarshipApplication>,
): Promise<ScholarshipApplication> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error('Failed to update application');
  }

  return response.json() as Promise<ScholarshipApplication>;
}

export async function deleteApplication(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete application');
  }
}
