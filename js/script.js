const headerBox = document.getElementById("site-header");
headerBox.innerHTML = `
  <nav>
    <ul>
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="shop.html">Shop</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
  </nav>
`;
const footerBox = document.getElementById("site-footer");
footerBox.innerHTML = `<p> 2023 Nintendo Game Boy. All rights reserved.</p>`;

// Popup when clicking Add to Cart on product pages
const buyBtn = document.querySelector(".buy-btn");
if (buyBtn) {
  buyBtn.addEventListener("click", () => {
    alert("Added to your retro Game Boy cart!");
  });
}

// Confirmation popup when submitting the contact form
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Message sent! Thanks for reaching out.");
    contactForm.reset();
  });
}
