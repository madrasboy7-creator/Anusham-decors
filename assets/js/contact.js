/* ==========================================================================
   Anusham Decors — Contact Form & WhatsApp Enquiry Builder
   Static-site friendly: validates inputs and opens a pre-filled WhatsApp
   message addressed to the verified business number (+91-96294 44441).
   ========================================================================== */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '919629444441';

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('whatsapp-enquiry-form');
    if (!form) return;

    const statusEl = document.getElementById('form-status');
    const productSelect = form.querySelector('#enquiry-product');

    // Pre-select product/service from query string if provided (?product=...)
    const params = new URLSearchParams(window.location.search);
    const preset = params.get('product');
    if (preset && productSelect) {
      const match = Array.from(productSelect.options).find(
        (opt) => opt.value.toLowerCase() === preset.toLowerCase() || opt.textContent.toLowerCase().includes(preset.toLowerCase())
      );
      if (match) {
        productSelect.value = match.value;
      } else {
        const custom = document.createElement('option');
        custom.value = preset;
        custom.textContent = preset;
        custom.selected = true;
        productSelect.appendChild(custom);
      }
    }

    function setError(id, msg) {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = form.querySelector('#enquiry-name').value.trim();
      const phone = form.querySelector('#enquiry-phone').value.trim();
      const product = productSelect.value.trim();
      const message = form.querySelector('#enquiry-message').value.trim();

      let valid = true;
      setError('err-name', '');
      setError('err-phone', '');
      setError('err-product', '');
      setError('err-message', '');

      if (name.length < 2) {
        setError('err-name', 'Please enter your full name.');
        valid = false;
      }

      const digits = phone.replace(/\D/g, '');
      if (digits.length < 10) {
        setError('err-phone', 'Please enter a valid 10-digit phone number.');
        valid = false;
      }

      if (!product) {
        setError('err-product', 'Please select a product or service.');
        valid = false;
      }

      if (message.length < 6) {
        setError('err-message', 'Please include a short note about your requirement.');
        valid = false;
      }

      if (!valid) {
        if (statusEl) {
          statusEl.classList.remove('is-visible');
        }
        return;
      }

      const lines = [
        'Hello Anusham Decors,',
        '',
        'I would like to enquire about your products/services.',
        '',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Product / Service: ${product}`,
        `Message: ${message}`
      ];

      const encoded = encodeURIComponent(lines.join('\n'));
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

      if (statusEl) {
        statusEl.innerHTML = `Your enquiry is ready for WhatsApp. <a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;font-weight:500;">Click here if WhatsApp did not open automatically.</a>`;
        statusEl.classList.add('is-visible');
      }

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  });
})();
