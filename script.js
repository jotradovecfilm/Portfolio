// Work filter: show only the Selected work cards in the chosen category.
document.querySelectorAll('.filter').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var pick = btn.dataset.filter;
    document.querySelectorAll('.filter').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    document.querySelectorAll('#work article[data-cat]').forEach(function (card) {
      card.hidden = !(pick === 'all' || card.dataset.cat === pick);
    });
  });
});

// Video lightbox: cards with data-video="<library>/<video id>" open the Bunny Stream player.
(function () {
  var modal = document.getElementById('video-modal');
  if (!modal) return;
  var frame = modal.querySelector('iframe');
  function close() { frame.src = ''; modal.close(); }
  document.querySelectorAll('[data-video]').forEach(function (el) {
    el.addEventListener('click', function () {
      frame.src = 'https://iframe.mediadelivery.net/embed/' + el.dataset.video + '?autoplay=true&preload=true';
      modal.showModal();
    });
  });
  modal.querySelector('.modal-close').addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
  modal.addEventListener('cancel', function () { frame.src = ''; });
})();
