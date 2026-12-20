import { books } from './lessons.js'
import { animals, animal } from './animals.js'

const app = document.querySelector('main')
const dialog = document.querySelector('dialog')
const key = 'kebun-iqro-pages'
let progress = {}
try {
  progress = JSON.parse(localStorage.getItem(key)) || {}
} catch {}
let book, current, selected
const saved = i => Number.isInteger(progress[i]) && books[i][progress[i]] ? progress[i] : 0
const back = '<span aria-hidden="true">‹</span>'
const next = '<span aria-hidden="true">›</span>'
const arrow = `<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16h21M17 6l10 10-10 10"/></svg>`

function home() {
  book = undefined
  selected = null
  const last = progress.last
  app.className = 'home'
  app.innerHTML = `<header>
    <div><h1>Kebun Iqro</h1><p>Yuk, pilih buku!</p></div>
    ${Number.isInteger(last) && books[last] ?
      `<button class="primary" data-book="${last}">Lanjut · Iqro ${last+1} · Hal. ${saved(last)+1} ${next}</button>` :
      `<div class="start">Mulai dari burung, ya!</div>`}
    </header>
    <div class="shelf">${animals.map((name,i)=>`
      <button class="cover c${i}" data-book="${i}">
        ${animal(i)}<strong>Iqro ${i+1}</strong><small>${name}</small>
      </button>`).join('')}</div>`
}

// Inline spans preserve Arabic joining. Keep every combining mark with its letter.
function escapeText(text) {
  return text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
}

function word(text) {
  const letters = text.match(/\P{M}\p{M}*/gu)
  return `<span class="word">${letters.map(letter=>{
    if (!/^\p{Script=Arabic}/u.test(letter)) return escapeText(letter)
    return `<span class="letter" role="button" tabindex="0" aria-pressed="false">${escapeText(letter)}</span>`
  }).join('')}</span>`
}

function line(items,i) {
  return `<div class="line" role="group" aria-label="Baris ${i+1}" dir="rtl">
    ${items.map(item=>`<div class="unit" lang="ar">${item.split(/\s+/).filter(Boolean).map(word).join(' ')}</div>`).join('')}
  </div>`
}

function read(index) {
  const pages = books[book]
  if (!pages[index]) return
  selected = null
  current = index
  progress[book] = current
  progress.last = book
  try { localStorage.setItem(key,JSON.stringify(progress)) } catch {}
  const {rows,instruction} = pages[index]
  app.className = `reader c${book}`
  app.innerHTML = `<header>
    <button data-action="home">${back} Semua buku</button>
    <h1>${animal(book)} Iqro ${book+1}</h1>
    <button data-action="pages" aria-haspopup="dialog" aria-label="Iqro ${book+1}, pilih halaman, ${index+1} dari ${pages.length}">
      Hal. ${index+1} / ${pages.length} ▾
    </button>
    </header>
    <section class="sheet" aria-label="Iqro ${book+1} · Halaman ${index+1}" tabindex="0">
      ${instruction?`<details><summary>Petunjuk</summary><p>${escapeText(instruction)}</p></details>`:''}
      <div class="paper">${rows.map(line).join('')}</div>
    </section>
    <footer>
      <button data-action="prev" aria-label="Sebelumnya" ${index===0?'disabled':''}>${arrow}</button>
      <button data-action="next" aria-label="Selanjutnya" ${index===pages.length-1?'disabled':''}>${arrow}</button>
    </footer>`
}

function pagesMenu() {
  dialog.innerHTML = `<header><h2 id="pages-title">Iqro ${book+1} · Pilih halaman</h2>
    <button data-action="close" aria-label="Tutup">×</button></header>
    <div class="numbers">${books[book].map((_,i)=>
      `<button data-page="${i}" ${i===current?'aria-current="page" class="primary"':''}>${i+1}</button>`).join('')}</div>`
  dialog.showModal()
  dialog.querySelector('[aria-current]').scrollIntoView({block:'nearest'})
}

function highlight(letter) {
  selected?.setAttribute('aria-pressed','false')
  selected = selected===letter ? null : letter
  selected?.setAttribute('aria-pressed','true')
}

document.addEventListener('keydown',event=>{
  if (event.target.matches('.letter') && ['Enter',' '].includes(event.key)) {
    event.preventDefault()
    if (!event.repeat) highlight(event.target)
  }
})
document.addEventListener('click', event=>{
  const letter = event.target.closest('.letter')
  if (letter) return highlight(letter)
  const button = event.target.closest('button')
  if (!button) return
  const data = button.dataset
  if (data.book !== undefined) {
    book = Number(data.book)
    read(saved(book))
  } else if (data.page !== undefined) {
    dialog.close()
    read(Number(data.page))
  } else {
    switch(data.action) {
      case 'home': home(); break
      case 'prev': read(current-1); break
      case 'next': read(current+1); break
      case 'pages': pagesMenu(); break
      case 'close': dialog.close(); break
    }
  }
})
home()
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
