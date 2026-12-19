import { books } from './lessons.js'
import { animals, animal } from './animals.js'

const app = document.querySelector('main')
const dialog = document.querySelector('dialog')
const key = 'kebun-iqro-v1'
let progress = {}
try { progress = JSON.parse(localStorage.getItem(key)) || {} } catch {}
let book, current
const saved = i => Number.isInteger(progress[i]) && books[i][progress[i]] ? progress[i] : 0
const back = '<span aria-hidden="true">‹</span>'
const next = '<span aria-hidden="true">›</span>'

function home() {
  book = undefined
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

function read(index) {
  const pages = books[book]
  current = index
  progress[book] = current
  progress.last = book
  try { localStorage.setItem(key,JSON.stringify(progress)) } catch {}
  const {title, items} = pages[current]
  const last = current === pages.length-1
  const cols = items.length === 6 ? 3 : items.length === 4 ? 2 : items.length
  app.className = `reader c${book}`
  app.innerHTML = `<header>
    <button data-action="home">${back} Semua buku</button>
    <div class="badge">${animal(book)} Iqro ${book+1}</div>
    <button data-action="pages" aria-haspopup="dialog">Hal. ${current+1} / ${pages.length} ▾</button>
    </header>
    <div class="paper">
      <h2 aria-live="polite">${title}</h2>
      <div class="items" dir="rtl" lang="ar" style="--cols:${cols}">
      ${items.map(item=>`<div><span>${item}</span></div>`).join('')}
      </div>
    </div>
    <footer>
      <button data-action="prev" ${current===0?'disabled':''}>${back} Sebelumnya</button>
      <progress aria-label="Posisi halaman" max="${pages.length}" value="${current+1}"></progress>
      <button class="primary" data-action="${last?'home':'next'}">${last?'Semua buku':'Berikutnya'} ${next}</button>
    </footer>`
  fit()
}

// Fit the widest whole Arabic unit, keeping all items on a page the same size.
function fit() {
  const grid = app.querySelector('.items')
  if (!grid) return
  grid.style.fontSize = '100px'
  const scale = Math.min(...Array.from(grid.children,cell =>
    Math.min((cell.clientWidth-12)*.94/cell.firstElementChild.getBoundingClientRect().width, cell.clientHeight/195)))
  grid.style.fontSize = `${Math.min(200,Math.floor(scale*100))}px`
}

function pagesMenu() {
  dialog.innerHTML = `<header><h2 id="pages-title">Iqro ${book+1} · Pilih halaman</h2>
    <button data-action="close" aria-label="Tutup">×</button></header>
    <div class="numbers">${books[book].map(({title},i)=>
      `<button data-page="${i}" aria-label="${i+1}. ${title}" ${i===current?'aria-current="page" class="primary"':''}>${i+1}</button>`).join('')}</div>`
  dialog.showModal()
  dialog.querySelector('[aria-current]').scrollIntoView({block:'nearest'})
}

document.addEventListener('click', event=>{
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
      case 'next': read(current+1); break
      case 'prev': read(current-1); break
      case 'home': home(); break
      case 'pages': pagesMenu(); break
      case 'close': dialog.close(); break
    }
  }
})
home()
new ResizeObserver(fit).observe(app)
document.fonts.load('100px Naskh','بَ').then(fit)
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
