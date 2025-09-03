async function startScan() {
  const tbody = document.querySelector("#results tbody");
  tbody.innerHTML = "";
  const topN = document.getElementById("topN").value;
  for (let i = 0; i < topN && i < 10; i++) { // demo limit 10
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>BTCUSDT</td>
      <td class="signal-buy">LONG</td>
      <td>85</td>
      <td>60000</td>
      <td>59000</td>
      <td>61000</td>
      <td>62000</td>
      <td>63000</td>
      <td><button onclick="showModal('BTCUSDT', 'Analisa lengkap indikator: EMA, RSI, MACD, ATR. Sinyal kuat untuk LONG dengan money management risk:reward 1:3. ...')">Lihat</button></td>
      <td><a href="https://www.tradingview.com/chart/?symbol=BINANCE:BTCUSDT" target="_blank">Chart</a></td>
    `;
    tbody.appendChild(row);
  }
}
function showModal(title, text) {
  document.getElementById("modalTitle").innerText = title;
  document.getElementById("modalText").innerText = text;
  document.getElementById("modal").style.display = "block";
}
document.getElementById("closeModal").onclick = function() {
  document.getElementById("modal").style.display = "none";
}
window.onclick = function(event) {
  if (event.target == document.getElementById("modal")) {
    document.getElementById("modal").style.display = "none";
  }
}
