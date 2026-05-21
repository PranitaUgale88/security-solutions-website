document.addEventListener('DOMContentLoaded', () => {
      // Select all product containers
      const productContainers = document.querySelectorAll('.product-container');
  
      // Iterate through each product and add event listeners
      productContainers.forEach((container) => {
          const quantityInput = container.querySelector('#quantity');
          const totalSpan = container.querySelector('#total');
          const addToCartButton = container.querySelector('#atc');
          const priceElement = container.querySelector('.product-price');
  
          // Extract price from the product-price element
          const price = parseFloat(priceElement.innerText.replace('$', ''));
  
          // Update total when quantity changes
          quantityInput.addEventListener('input', () => {
              calculateTotal(price, quantityInput, totalSpan);
          });
  
          // Handle Add to Cart button click
          addToCartButton.addEventListener('click', () => {
              calculateTotal(price, quantityInput, totalSpan);
              confirmOrder(totalSpan.innerText);
          });
      });
  
      // Function to calculate total
      function calculateTotal(price, quantityInput, totalSpan) {
          const quantity = parseInt(quantityInput.value) || 0;
          const total = price * quantity;
          totalSpan.innerText = total.toFixed(2);
      }
  
      // Function to confirm the order
      function confirmOrder(totalAmount) {
          const confirmation = confirm(`Your total amount is $${totalAmount}. Do you want to confirm the order?
             Only Cash On Delivery Is Available`);
          if (confirmation) {
              alert('Order confirmed!  Thank you for your purchase. ');
          } else {
              alert('Order canceled.');
          }
      }
  });

  //new

  function calTotal(productNumber, price) {
    const quantity = parseInt(document.getElementById(`quant${productNumber}`).value);
    const totalAmount = price * quantity;
    
    // Display the total amount with 2 decimal places
    document.getElementById(`total${productNumber}`).textContent = totalAmount.toFixed(2);
}

/* helo */ 

  function calTotal() {
    const button = event.target;

    const productCard = button.closest('.product-card88');
    const quantityInput = productCard.querySelector('input[type="number"]');
    const priceText = productCard.querySelector('.price').innerText;
    const totalSpan = productCard.querySelector('#total');
    const productName = productCard.querySelector('h3').innerText;

    const price = parseFloat(priceText.replace('$', '').split(' ')[0]);
    const quantity = parseInt(quantityInput.value);

    if (!isNaN(price) && !isNaN(quantity) && quantity > 0) {
      const total = (price * quantity).toFixed(2);
      totalSpan.innerText = total;

      const confirmOrder = confirm(`Total Amount: $${total}\nDo you want to confirm the order?\nOnly Cash on Delivery is available.`);

      if (confirmOrder) {
        alert(`Order placed successfully!\nPayment Method: Cash on Delivery`);
      } else {
        alert("Order cancelled.");
      }
    } else {
      alert("Please enter a valid quantity.");
    }
  }


  