import { books, chapters } from './lessons.js'
import { animals, animal } from './animals.js'

const app = document.querySelector('main')
const dialog = document.querySelector('dialog')
const key = 'kebun-iqro-v1'
let progress = {}
try { progress = JSON.parse(localStorage.getItem(key)) || {} } catch {}
let book, current, selected
const saved = i => Number.isInteger(progress[i]) && books[i][progress[i]] ? progress[i] : 0
const pageOf = (i,row) => chapters[i].filter(([start])=>start<=row).length
const back = '<span aria-hidden="true">‹</span>'
const next = '<span aria-hidden="true">›</span>'

function home() {
  book = undefined
  selected = null
  const last = progress.last
  app.className = 'home'
  app.innerHTML = `<header>
    <div><h1>Kebun Iqro</h1><p>Yuk, pilih buku!</p></div>
    ${Number.isInteger(last) && books[last] ?
      `<button class="primary" data-book="${last}">Lanjut · Iqro ${last+1} · Hal. ${pageOf(last,saved(last))} ${next}</button>` :
      `<div class="start">Mulai dari burung, ya!</div>`}
    </header>
    <div class="shelf">${animals.map((name,i)=>`
      <button class="cover c${i}" data-book="${i}">
        ${animal(i)}<strong>Iqro ${i+1}</strong><small>${name}</small>
      </button>`).join('')}</div>`
}

function remember(index) {
  current = index
  app.querySelector('[data-action="pages"]').textContent =
    `Hal. ${pageOf(book,current)} / ${chapters[book].length} ▾`
  progress[book] = current
  progress.last = book
  try { localStorage.setItem(key,JSON.stringify(progress)) } catch {}
}

// Inline spans preserve Arabic joining. Keep every combining mark with its letter.
function word(text) {
  const letters = text.match(/\P{M}\p{M}*/gu)
  return `<span class="word">${letters.map(letter=>
    `<span class="letter" role="button" tabindex="0" aria-pressed="false">${letter}</span>`
  ).join('')}</span>`
}

function line({items,title},index) {
  return `<div class="line" data-row="${index}" aria-label="${title}" role="group">
    ${items.map(item=>`<div class="unit" lang="ar" dir="rtl">${item.split(' ').map(word).join(' ')}</div>`).join('')}
  </div>`
}

function read(index) {
  const pages = chapters[book]
  app.className = `reader c${book}`
  app.innerHTML = `<header>
    <button data-action="home">${back} Semua buku</button>
    <div class="badge">${animal(book)} Iqro ${book+1}</div>
    <button data-action="pages" aria-haspopup="dialog"></button>
    </header>
    <div class="scroll" tabindex="0" role="region" aria-label="Bacaan Iqro ${book+1}">
      ${pages.map(([start,title],i)=>`<section class="paper">
        <h2>${title}</h2>
        ${i===0?'<p>Sentuh huruf untuk menandai giliran baca.</p>':''}
        ${books[book].slice(start,pages[i+1]?.[0]).map((row,j)=>line(row,start+j)).join('')}
        <footer>Iqro ${book+1} · ${i+1}</footer>
      </section>`).join('')}
      <button class="primary" data-action="home">Kembali ke semua buku</button>
    </div>`
  const scroll = app.querySelector('.scroll')
  const anchors = Array.from(scroll.querySelectorAll('.line'))
  for (const [start] of pages) anchors[start] = anchors[start].closest('section')
  jump(index)
  scroll.addEventListener('scroll',()=>{
    if (!scroll.isConnected) return
    const guide = scroll.scrollTop + 12
    let row = current
    while (row > 0 && anchors[row].offsetTop > guide) row--
    while (row+1 < anchors.length && anchors[row+1].offsetTop <= guide) row++
    // A short final page can be fully visible before it reaches the top.
    if (scroll.scrollTop + scroll.clientHeight >= scroll.scrollHeight-1) {
      row = Math.max(row,pages[pages.length-1][0])
    }
    if (row !== current) remember(row)
  })
}

function jump(index) {
  const row = app.querySelector(`[data-row="${index}"]`)
  const start = chapters[book][pageOf(book,index)-1][0]
  app.querySelector('.scroll').scrollTop = (index===start ? row.closest('section') : row).offsetTop
  remember(index)
}

function pagesMenu() {
  dialog.innerHTML = `<header><h2 id="pages-title">Iqro ${book+1} · Pilih halaman</h2>
    <button data-action="close" aria-label="Tutup">×</button></header>
    <div class="numbers">${chapters[book].map(([start,title],i)=>
      `<button data-page="${start}" ${i+1===pageOf(book,current)?'aria-current="page" class="primary"':''}>${i+1}. ${title}</button>`).join('')}</div>`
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
    if (selected) highlight(selected)
    jump(Number(data.page))
  } else {
    switch(data.action) {
      case 'home': home(); break
      case 'pages': pagesMenu(); break
      case 'close': dialog.close(); break
    }
  }
})
home()
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
