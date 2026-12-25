// The menu button toggles the side rail and keeps the page and screen reader state in sync.
const menuButton = document.querySelector('.menu-trigger');
const categoryMenu = document.querySelector('.category-menu');
const categoryLinks = document.querySelectorAll('.category-menu a');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  categoryMenu.setAttribute('aria-hidden', String(!open));
  categoryMenu.classList.toggle('is-open', open);
  document.body.classList.toggle('menu-open', open);

  // Move focus into the menu when it opens, and return it to the button when it closes.
  if (open) {
    categoryMenu.querySelector('a').focus();
  } else if (document.activeElement !== menuButton) {
    menuButton.focus();
  }
}

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  setMenu(!isOpen);
});

// Category links should close the rail before the browser scrolls to the section.
categoryLinks.forEach((link) => {
  link.addEventListener('click', () => {
    setMenu(false);
  });
});

// Escape is a standard exit gesture for overlays and fixed navigation panels.
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
  }
});

// Clicking a product currently prevents navigation because this concept has no detail page yet.
document.querySelectorAll('.piece__image').forEach((link) => {
  link.addEventListener('click', (event) => event.preventDefault());
});

// Create a WhatsApp order action for each card from its existing name, price, and image.
const managerWhatsAppNumber = '233540245315';

document.querySelectorAll('.piece').forEach((card) => {
  const name = card.querySelector('.piece__meta h3')?.textContent.trim();
  const price = card.querySelector('.piece__meta p')?.textContent.trim();
  const image = card.querySelector('.piece__image img');

  if (!name || !price || !image) return;

  const imageUrl = new URL(image.getAttribute('src'), window.location.href).href;
  const message = `Hello Vegakay, I want to buy this item:\n${name}\nPrice: ${price}\nItem image: ${imageUrl}`;
  const orderLink = document.createElement('a');

  orderLink.className = 'order-now';
  orderLink.href = `https://wa.me/${managerWhatsAppNumber}?text=${encodeURIComponent(message)}`;
  orderLink.target = '_blank';
  orderLink.rel = 'noopener noreferrer';
  orderLink.textContent = 'Order now';
  orderLink.setAttribute('aria-label', `Order ${name} for ${price} on WhatsApp`);

  card.querySelector('.piece__meta')?.append(orderLink);
});
