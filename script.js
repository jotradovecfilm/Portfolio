// Work filter: show only the cards in the chosen category.
document.querySelectorAll('.filter').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var pick = btn.dataset.filter;
    document.querySelectorAll('.filter').forEach(function (b) {
      b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
    });
    document.querySelectorAll('article[data-cat]').forEach(function (card) {
      card.hidden = !(pick === 'all' || card.dataset.cat === pick);
    });
  });
});
