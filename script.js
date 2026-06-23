document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const successMessage = document.getElementById('successMessage');

  if (contactForm && successMessage) {
    contactForm.addEventListener('submit', function(event) {
      event.preventDefault(); // Prevents the default page reload behavior
      
      // Hide the form smoothly
      contactForm.style.display = 'none';
      
      // Reveal the professional success state card
      successMessage.style.display = 'block';
      successMessage.classList.add('fade-in');
    });
  }
});