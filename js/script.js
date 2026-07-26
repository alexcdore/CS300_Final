document.addEventListener('DOMContentLoaded', function () {
  const menuButton = document.querySelector('.menu-button');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', function () {
      navLinks.classList.toggle('show');
    });
  }

  const modal = document.getElementById('reservationModal');
  const openButtons = document.querySelectorAll('.open-reservation');
  const closeButton = document.querySelector('.close-modal');

  openButtons.forEach(function (button) {
    button.addEventListener('click', function (event) {
      event.preventDefault();
      if (modal) modal.classList.add('open');
    });
  });

  if (closeButton && modal) {
    closeButton.addEventListener('click', function () {
      modal.classList.remove('open');
    });
  }

  if (modal) {
    modal.addEventListener('click', function (event) {
      if (event.target === modal) modal.classList.remove('open');
    });
  }

  const reserveForm = document.getElementById('reserveForm');
  if (reserveForm) {
    reserveForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = document.getElementById('guestName').value.trim();
      document.getElementById('reserveMessage').textContent =
        'Thanks' + (name ? ', ' + name : '') + '! Your reservation request has been received.';
      reserveForm.reset();
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const message = document.getElementById('newsletterMessage');
      message.textContent = 'Thanks for subscribing!';
      newsletterForm.reset();
    });
  }
});
