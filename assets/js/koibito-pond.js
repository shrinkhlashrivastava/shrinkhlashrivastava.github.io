// Loads the playable pond into the case study only when someone presses play.
(() => {
const stage = document.getElementById('stage');
function play() {
  if (!stage.querySelector('iframe')) {
    stage.innerHTML = '<iframe src="/work/koibito-pond/pond.html" title="Koibito Pond, playable prototype"></iframe><button class="btn" id="big" type="button">Fill the window</button>';
    const big = document.getElementById('big');
    const full = on => { stage.classList.toggle('full', on); big.textContent = on ? 'Back to the case study' : 'Fill the window'; document.body.style.overflow = on ? 'hidden' : ''; };
    big.onclick = () => full(!stage.classList.contains('full'));
    addEventListener('keydown', e => { if (e.key === 'Escape') full(false); });
  }
}
document.getElementById('play').onclick = play;
document.getElementById('again').onclick = () => { play(); stage.scrollIntoView({block: 'center'}); };
})();
