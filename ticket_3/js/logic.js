

function calculateDiscount() {
  let purchaseAmount = parseFloat(document.getElementById('purchaseAmount').value);
  let hasCoupon = document.getElementById('hasCoupon').checked;
  let finalPrice = purchaseAmount;
  let discountText = 'Sin descuento aplicado';

  if (purchaseAmount > 100) {
    finalPrice = purchaseAmount - (purchaseAmount * 20 / 100);
    discountText = 'Descuento del 20% aplicado';
  } else if (purchaseAmount > 50) {
    finalPrice = purchaseAmount - (purchaseAmount * 10 / 100);
    discountText = 'Descuento del 10% aplicado';
  }

  if (hasCoupon) {
    finalPrice = finalPrice - (finalPrice * 5 / 100);
    discountText += ' + cupón 5%';
  }

  return { finalPrice, discountText };
}

function calcular() {
  let { finalPrice, discountText } = calculateDiscount();

  document.getElementById('finalPrice').textContent = '$' + finalPrice.toFixed(2);
  document.getElementById('discountInfo').textContent = discountText;
  document.getElementById('resultCard').style.display = 'block';
}