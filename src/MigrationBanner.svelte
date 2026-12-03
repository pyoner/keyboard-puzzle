<script>
  const NEW_SITE_URL = "https://keyboardpuzzle.com/";
  const STORAGE_KEY = "kp-migration-banner-dismissed";

  let dismissed = false;

  try {
    dismissed = sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch (e) {
    dismissed = false;
  }

  function dismiss() {
    dismissed = true;
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch (e) {
      // Ignore storage errors in restricted browsing modes
    }
  }

  function handleVisit() {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "click_new_site_banner", {
        destination: NEW_SITE_URL,
      });
    }
  }
</script>

{#if !dismissed}
  <aside class="migration-banner" aria-label="New version announcement">
    <div class="content">
      <span class="badge">New</span>
      <p>
        <strong>Keyboard Puzzle has moved!</strong>
        Try the redesigned version with dark mode and more at
        <a
          class="inline-link"
          href={NEW_SITE_URL}
          on:click={handleVisit}
        >keyboardpuzzle.com</a>.
      </p>
    </div>
    <div class="actions">
      <a class="cta" href={NEW_SITE_URL} on:click={handleVisit}>
        Visit new site &rarr;
      </a>
      <button
        type="button"
        class="dismiss"
        on:click={dismiss}
        aria-label="Dismiss notification"
        title="Dismiss"
      >
        &times;
      </button>
    </div>
  </aside>
{/if}

<style>
  .migration-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.75rem 1rem;
    margin-bottom: 1rem;
    background-color: #eef6ff;
    border: 1px solid #b6d4fe;
    border-radius: 6px;
    color: #1e3a5f;
    font-size: 0.95rem;
    line-height: 1.4;
  }

  .content {
    display: flex;
    align-items: center;
    gap: 0.6rem;
    flex-wrap: wrap;
  }

  .content p {
    margin: 0;
  }

  .badge {
    display: inline-block;
    padding: 0.15rem 0.5rem;
    border-radius: 999px;
    background-color: #1976d2;
    color: #fff;
    font-size: 0.75rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    flex-shrink: 0;
  }

  .inline-link,
  .inline-link:visited {
    color: #0b5ed7;
    font-weight: 600;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    flex-shrink: 0;
  }

  .cta,
  .cta:visited {
    display: inline-block;
    padding: 0.45rem 0.9rem;
    border-radius: 4px;
    background-color: #4caf50;
    color: #fff;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
  }

  .cta:hover {
    background-color: #43a047;
    text-decoration: none;
  }

  .dismiss {
    margin: 0;
    padding: 0.2rem 0.45rem;
    border: none;
    background: transparent;
    color: #5c7080;
    font-size: 1.25rem;
    line-height: 1;
    cursor: pointer;
  }

  .dismiss:hover {
    color: #1e3a5f;
  }
</style>
