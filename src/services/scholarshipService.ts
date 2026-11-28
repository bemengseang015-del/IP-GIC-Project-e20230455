import type { Scholarship } from '../types/Scholarship';

const API_URL = 'http://localhost:3001/scholarships';

export async function getScholarships(): Promise<Scholarship[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error('Failed to fetch scholarships');
  }

  return response.json() as Promise<Scholarship[]>;
}

export async function getScholarshipById(
  id: string,
): Promise<Scholarship> {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error('Scholarship not found');
  }

  return response.json() as Promise<Scholarship>;
}

export async function createScholarship(
  scholarship: Partial<Scholarship>,
): Promise<Scholarship> {
  const now = new Date().toISOString();

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...scholarship,
      createdAt: now,
      updatedAt: now,
      lastVerifiedAt: null,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to create scholarship');
  }

  return response.json() as Promise<Scholarship>;
}

export async function updateScholarship(
  id: string,
  updates: Partial<Scholarship>,
): Promise<Scholarship> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      ...updates,
      updatedAt: new Date().toISOString(),
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to update scholarship');
  }

  return response.json() as Promise<Scholarship>;
}

export async function deleteScholarship(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete scholarship');
  }
}
