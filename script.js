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
