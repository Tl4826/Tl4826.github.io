const addButtons = document.querySelectorAll('.add-to-cart');

addButtons.forEach(button => {
  button.addEventListener('click', () => {
    button.textContent = "ADDED ✓";
    button.classList.add("added");
    console.log('Đã thêm vào giỏ hàng:', button.parentElement.querySelector('h3').textContent);
  });
});

const catLinks = document.querySelectorAll('.cat-link');
const productCards = document.querySelectorAll('.product-card');

catLinks.forEach(link => {
  link.addEventListener('click', (event) => {
    event.preventDefault();

    catLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    const category = link.dataset.category;

    productCards.forEach(card => {
      if (category === 'all' || card.dataset.category === category) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});