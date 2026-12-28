'use strict'
const veto = document.getElementById('veto')
const sign = document.getElementById('sign')
const verdict = document.getElementById('verdict')
for (const choice of [veto, sign]) {
  choice.addEventListener('click', () => {
    veto.setAttribute('aria-pressed', String(choice === veto))
    sign.setAttribute('aria-pressed', String(choice === sign))
    verdict.textContent = choice === sign
      ? '“My forecast says tuna!” Town support rises to 57%.'
      : '“He’s sitting on the veto.” Town support falls to 43%.'
  })
}
const dialog = document.getElementById('player')
const video = dialog.querySelector('video')
let returnTo
for (const link of document.querySelectorAll('[data-t]')) {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    returnTo = link
    dialog.showModal()
    video.currentTime = Number(link.dataset.t)
    video.play().catch(() => { if (dialog.open) video.focus() })
  })
}
document.getElementById('close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() })
dialog.addEventListener('close', () => { video.pause(); returnTo?.focus({preventScroll:true}) })
