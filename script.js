// Set to true after adding your own photograph at site-assets/images/profile.jpg.
const hasProfilePhoto = true;
if (hasProfilePhoto) {
  const portrait = document.querySelector('.portrait');
  const img = new Image();
  img.alt = 'Portrait of Lulin Yang';
  img.onload = () => { portrait.replaceChildren(img); portrait.removeAttribute('aria-label'); };
  img.src = 'site-assets/images/profile.png';
}

// Sidebar email address
const email = 'luy30@pitt.edu';

const emailLink = document.createElement('a');
emailLink.href = `mailto:${email}`;
emailLink.textContent = email;
emailLink.style.display = 'block';
emailLink.style.marginBottom = '8px';

document.querySelector('.side-bottom').prepend(emailLink);