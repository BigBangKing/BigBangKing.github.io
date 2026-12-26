// Native media controls remain usable with scripts off.
const examples = [...document.querySelectorAll('.sample audio')]
for (const sound of examples) {
  const row = sound.closest('.sample')
  const wave = row.querySelector('.trace')
  const update = () => {
    const portion = sound.duration ? sound.currentTime / sound.duration : 0
    wave.style.setProperty('--playhead', (portion * 100) + '%')
  }
  sound.volume = .2
  sound.addEventListener('play', () => {
    for (const other of examples) if (sound !== other) other.pause()
    row.classList.add('playing')
    update()
  })
  sound.addEventListener('pause', () => row.classList.remove('playing'))
  sound.addEventListener('timeupdate', update)
  sound.addEventListener('seeked', update)
  sound.addEventListener('error', () => { row.querySelector('.failure').hidden = false })
}
