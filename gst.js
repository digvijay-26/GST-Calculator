function calculateGST() {
  const amount = parseFloat(document.getElementById("amount").value);
  const rate = parseFloat(document.getElementById("gst-rate").value);
  const mode = document.getElementById("mode").value;

  if (isNaN(amount) || amount < 0) {
    alert("Please enter a valid amount");
    return;
  }

  let net, gst, total;

  if (mode === "exclusive") {
    // Exclusive: Base + GST = Total
    net = amount;
    gst = (amount * rate) / 100;
    total = net + gst;
  } else {
    // Inclusive: Total includes GST
    total = amount;
    gst = amount - amount * (100 / (100 + rate));
    net = total - gst;
  }

  document.getElementById("net-result").textContent = net.toFixed(2);
  document.getElementById("gst-result").textContent = gst.toFixed(2);
  document.getElementById("total-result").textContent = total.toFixed(2);
}
