(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.primary-nav');

  function closeMenu() {
    if (!menuButton || !navigation) return;
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
  }

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      navigation.classList.toggle('is-open', !isOpen);
    });
    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 720) closeMenu();
    });
  }

  document.querySelectorAll('.photo-frame img').forEach((image) => {
    image.decoding = 'async';
    const markLoaded = () => image.closest('.photo-frame')?.classList.add('is-loaded');
    if (image.complete && image.naturalWidth > 0) markLoaded();
    else image.addEventListener('load', markLoaded, { once: true });
  });

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  document.querySelectorAll('[data-current-year]').forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  const form = document.querySelector('#booking-form');
  if (form) {
    const status = document.querySelector('#form-status');
    const engagement = document.querySelector('#engagement');
    const requestedType = new URLSearchParams(window.location.search).get('engagement');
    if (requestedType && engagement) {
      const match = [...engagement.options].find((option) => option.text.toLowerCase() === requestedType.toLowerCase());
      if (match) engagement.value = match.value;
    }

    // Replace this adapter with a Formspree/Resend API request when a backend is configured.
    function prepareEnquiryEmail(values) {
      const subject = `Booking enquiry — ${values.engagement}`;
      const body = [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        `Organisation: ${values.organisation || 'Not provided'}`,
        `Engagement: ${values.engagement}`,
        `Event date: ${values.date || 'Not provided'}`,
        `Event location: ${values.location || 'Not provided'}`,
        '',
        'Event details:',
        values.message
      ].join('\n');
      return `mailto:ezeeunice918@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      status.classList.remove('is-error');
      if (!form.reportValidity()) {
        status.textContent = 'Please complete the required fields and check the email address.';
        status.classList.add('is-error');
        return;
      }
      const values = Object.fromEntries(new FormData(form).entries());
      window.location.href = prepareEnquiryEmail(values);
      status.textContent = 'Your email draft is ready. Review the details in your email app and press Send to contact Eunice.';
    });
  }
})();