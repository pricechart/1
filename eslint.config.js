@import "tailwindcss";

@theme {
  --color-brand-50: #eff5ff;
  --color-brand-100: #dbe7fe;
  --color-brand-200: #bfd4fe;
  --color-brand-300: #93b4fd;
  --color-brand-400: #6089f9;
  --color-brand-500: #3b62f1;
  --color-brand-600: #2542d6;
  --color-brand-700: #1e34ad;
  --color-brand-800: #1b2c87;
  --color-brand-900: #14215c;
  --color-brand-950: #0d1640;

  --font-sans: "Inter", "Segoe UI", system-ui, -apple-system, sans-serif;

  --animate-float: float 6s ease-in-out infinite;

  @keyframes float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-14px);
    }
  }
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: var(--font-sans);
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Появление секций при скролле */
.reveal {
  opacity: 0;
  transform: translateY(36px);
  transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}
