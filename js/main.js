(function () {
  const yearEl = document.getElementById('yearSpan');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Close mobile navbar collapse automatically when a nav link is clicked
  const navCollapseEl = document.getElementById('navbarContent');
  const navLinks = document.querySelectorAll('#mainNav .nav-link, #mainNav .btn');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navCollapseEl && navCollapseEl.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
        bsCollapse.hide();
      }
    });
  });

  // Accessible client-side validation & confirmation message
  const form = document.getElementById('inquiryForm');
  const confirmation = document.getElementById('formConfirmation');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      event.stopPropagation();

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      form.classList.add('was-validated');
      if (confirmation) {
        confirmation.classList.remove('d-none');
        confirmation.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
      form.classList.remove('was-validated');
    });
  }
})();