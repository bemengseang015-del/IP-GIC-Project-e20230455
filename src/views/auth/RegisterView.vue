<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const error = ref('');
const success = ref('');

function handleSubmit() {
  error.value = '';
  success.value = '';

  if (
    !name.value.trim() ||
    !email.value.trim() ||
    !password.value ||
    !confirmPassword.value
  ) {
    error.value = 'Please complete all fields.';
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email.value)) {
    error.value = 'Please enter a valid email address.';
    return;
  }

  if (password.value.length < 8) {
    error.value = 'Password must be at least 8 characters.';
    return;
  }

  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match.';
    return;
  }

  success.value = 'Registration form validated successfully. Account creation will be added in a later milestone.';
}
</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <span class="auth-eyebrow">JOIN AHARUPOKAR</span>
      <h1>Create an account</h1>
      <p class="auth-description">
        Start discovering scholarship opportunities.
      </p>

      <form @submit.prevent="handleSubmit">
        <label for="name">Full name</label>
        <input
          id="name"
          v-model="name"
          type="text"
          placeholder="Your full name"
          autocomplete="name"
          required
        >

        <label for="email">Email address</label>
        <input
          id="email"
          v-model="email"
          type="email"
          placeholder="you@example.com"
          autocomplete="email"
          required
        >

        <label for="password">Password</label>
        <input
          id="password"
          v-model="password"
          type="password"
          placeholder="At least 8 characters"
          autocomplete="new-password"
          minlength="8"
          required
        >

        <label for="confirm-password">Confirm password</label>
        <input
          id="confirm-password"
          v-model="confirmPassword"
          type="password"
          placeholder="Enter your password again"
          autocomplete="new-password"
          minlength="8"
          required
        >

        <p
          v-if="error"
          class="auth-error"
          role="alert"
        >
          {{ error }}
        </p>
        <p
          v-if="success"
          class="auth-success"
          role="status"
        >
          {{ success }}
        </p>

        <button
          type="submit"
          class="primary-button auth-submit"
        >
          Create Account
        </button>
      </form>

      <p class="auth-switch">
        Already have an account?
        <RouterLink to="/login">Login</RouterLink>
      </p>
    </section>
  </main>
</template>

<style scoped>
.auth-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 65vh;
  padding: 48px 20px;
}

.auth-card {
  width: 100%;
  max-width: 440px;
  padding: 36px;
  background: white;
  border: 1px solid #e8e5f2;
  border-radius: 18px;
  box-shadow: 0 12px 35px rgba(40, 30, 80, 0.08);
}

.auth-eyebrow {
  color: #7655c5;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 1.5px;
}

.auth-card h1 {
  margin: 12px 0;
  color: #28213d;
}

.auth-description,
.auth-switch {
  color: #716b7e;
  line-height: 1.6;
}

.auth-card form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 24px;
}

.auth-card label {
  margin-top: 8px;
  color: #383047;
  font-weight: 600;
}

.auth-card input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #dcd7e8;
  border-radius: 9px;
  font: inherit;
}

.auth-card input:focus {
  outline: 2px solid #a58add;
  border-color: transparent;
}

.auth-submit {
  width: 100%;
  margin-top: 12px;
  cursor: pointer;
}

.auth-error {
  color: #c0392b;
  font-size: 0.9rem;
}

.auth-success {
  color: #237a45;
  font-size: 0.9rem;
}

.auth-switch {
  margin-top: 22px;
  text-align: center;
}

.auth-switch a {
  color: #7655c5;
  font-weight: 600;
}

@media (max-width: 480px) {
  .auth-card {
    padding: 24px 20px;
  }
}
</style>
