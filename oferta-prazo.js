// Oferta de fim de ano: R$ 27 até 31/12/2026 23h59 (Brasília). Depois disso o preço passa a R$ 37.
(function () {
  var fim = new Date('2026-12-31T23:59:59-03:00').getTime();
  var blocos = document.querySelectorAll('.prazo');
  function dois(n) { return (n < 10 ? '0' : '') + n; }
  function atualiza() {
    var s = Math.floor((fim - Date.now()) / 1000);
    for (var i = 0; i < blocos.length; i++) {
      var b = blocos[i];
      if (s < 0) { b.style.display = 'none'; continue; }
      b.style.display = 'block';
      b.querySelector('.prazo-relogio').textContent =
        Math.floor(s / 86400) + 'd ' + dois(Math.floor(s % 86400 / 3600)) + 'h ' +
        dois(Math.floor(s % 3600 / 60)) + 'min ' + dois(s % 60) + 's';
    }
  }
  atualiza();
  setInterval(atualiza, 1000);
})();
