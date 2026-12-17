const state = {
  stock: 5,
  cartQuantity: 0,
  orderPlaced: false,
};

function element<T extends HTMLElement>(selector: string, type: { new(): T }): T {
  const result = document.querySelector(selector);
  if (!(result instanceof type)) {
    throw new Error(`Missing or invalid element: ${selector}`);
  }
  return result;
}

const loginSection = element('#login-section', HTMLElement);
const shopSection = element('#shop-section', HTMLElement);
const checkoutSection = element('#checkout-section', HTMLElement);
const confirmationSection = element('#confirmation-section', HTMLElement);

element('#login-form', HTMLFormElement).addEventListener('submit', (event) => {
  event.preventDefault();
  const email = element('#login-email', HTMLInputElement).value.trim();
  const password = element('#login-password', HTMLInputElement).value;

  if (email === 'demo@qualityflow.test' && password === 'DemoOnly123!') {
    element('#login-error', HTMLElement).textContent = '';
    loginSection.hidden = true;
    shopSection.hidden = false;
  } else {
    element('#login-error', HTMLElement).textContent = 'Invalid synthetic credentials';
  }
});

element('#add-to-cart', HTMLButtonElement).addEventListener('click', () => {
  const quantity = Number(element('#cart-quantity', HTMLInputElement).value);
  const valid = Number.isInteger(quantity) && quantity >= 1 && quantity <= state.stock;

  if (!valid) {
    element('#cart-error', HTMLElement).textContent =
      `Quantity must be a whole number from 1 to ${state.stock}`;
    return;
  }

  element('#cart-error', HTMLElement).textContent = '';
  state.cartQuantity = quantity;
  element('#cart-summary', HTMLElement).textContent =
    `QualityFlow Demo Mug × ${quantity} — $${(quantity * 19.99).toFixed(2)} USD`;
  element('#open-checkout', HTMLButtonElement).disabled = false;
});

element('#open-checkout', HTMLButtonElement).addEventListener('click', () => {
  shopSection.hidden = true;
  checkoutSection.hidden = false;
  element('#checkout-total', HTMLElement).textContent =
    `Total: $${(state.cartQuantity * 19.99).toFixed(2)} USD`;
});

element('#checkout-form', HTMLFormElement).addEventListener('submit', (event) => {
  event.preventDefault();

  if (state.orderPlaced) {
    element('#checkout-error', HTMLElement).textContent =
      'This checkout has already been submitted';
    return;
  }

  const name = element('#checkout-name', HTMLInputElement).value.trim();
  const address = element('#checkout-address', HTMLInputElement).value.trim();
  const card = element('#checkout-card', HTMLInputElement).value.trim();
  const containsMarkup = /[<>{}]/.test(name);

  if (!name || !address || card !== '4242 4242 4242 4242' || containsMarkup) {
    element('#checkout-error', HTMLElement).textContent =
      'Enter the fabricated name, address, and synthetic card';
    return;
  }

  if (element('#mock-payment-failure', HTMLInputElement).checked) {
    element('#checkout-error', HTMLElement).textContent =
      'Mock payment failed. No order was created.';
    return;
  }

  state.orderPlaced = true;
  state.stock -= state.cartQuantity;
  const orderId = `SYN-ORDER-${Date.now().toString().slice(-6)}`;

  element('#checkout-error', HTMLElement).textContent = '';
  element('#stock', HTMLElement).textContent = `Stock: ${state.stock}`;
  element('#cart-summary', HTMLElement).textContent = 'Cart is empty';
  element('#open-checkout', HTMLButtonElement).disabled = true;
  checkoutSection.hidden = true;
  confirmationSection.hidden = false;
  element('#order-id', HTMLElement).textContent = `Synthetic order ID: ${orderId}`;
  element('#confirmation-total', HTMLElement).textContent =
    `Paid: $${(state.cartQuantity * 19.99).toFixed(2)} USD`;
});
