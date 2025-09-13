document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value || '(no name)';
  const email = document.getElementById('email').value || '(no email)';
  const country = document.getElementById('country').value;
  const message = document.getElementById('message').value || '(no message)';
  alert(`Terima kasih, ${name}!\n\nEmail: ${email}\nCountry: ${country}\nMessage: ${message}`);
  this.reset();
});
