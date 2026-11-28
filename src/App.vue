<template>
  <div class="app-shell">
    <header class="site-header">
      <nav
        class="navbar"
        aria-label="Main navigation"
      >
        <RouterLink
          to="/"
          class="brand"
        >
          Aharupokar
        </RouterLink>

        <div class="nav-links">
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/scholarships">Scholarships</RouterLink>
          <RouterLink to="/saved">Saved</RouterLink>
          <RouterLink to="/tracker">My Tracker</RouterLink>
        </div>

        <RouterLink
          to="/login"
          class="login-link"
        >
          Login
        </RouterLink>
      </nav>
    </header>

    <RouterView />

    <footer class="site-footer">
      <p>© 2026 Aharupokar. Discover your future.</p>
    </footer>
  </div>
</template>
