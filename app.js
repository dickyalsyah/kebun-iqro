import { books, chapters } from './lessons.js'
import { animals, animal } from './animals.js'

const app = document.querySelector('main')
const dialog = document.querySelector('dialog')
const key = 'kebun-iqro-pages'
let progress = {}
try {
  const stored = localStorage.getItem(key)
  if (stored) progress = JSON.parse(stored) || {}
  else {
    // Map the scrolling reader's exercise bookmarks to the new printed sheets.
    const old = JSON.parse(localStorage.getItem('kebun-iqro-v1')) || {}
    progress.last = old.last
    chapters.forEach((pages,i)=>{
      if (!Number.isInteger(old[i])) return
      const starts = i===0 ? [0,4,8,13,17,22,26,31,35,40,44,49,53,58,62,65] : pages.map(([start])=>start)
      progress[i] = starts.filter(start=>start<=old[i]).length-1
    })
  }
} catch {}
let book, current, selected
const saved = i => Number.isInteger(progress[i]) && chapters[i][progress[i]] ? progress[i] : 0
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
      `<button class="primary" data-book="${last}">Lanjut · Iqro ${last+1} · Hal. ${saved(last)+1} ${next}</button>` :
      `<div class="start">Mulai dari burung, ya!</div>`}
    </header>
    <div class="shelf">${animals.map((name,i)=>`
      <button class="cover c${i}" data-book="${i}">
        ${animal(i)}<strong>Iqro ${i+1}</strong><small>${name}</small>
      </button>`).join('')}</div>`
}

// Inline spans preserve Arabic joining. Keep every combining mark with its letter.
function word(text) {
  const letters = text.match(/\P{M}\p{M}*/gu)
  return `<span class="word">${letters.map(letter=>
    `<span class="letter" data-base="${letter[0]}" role="button" tabindex="0" aria-pressed="false">${letter}</span>`
  ).join('')}</span>`
}

function line({items,title}) {
  return `<div class="line" aria-label="${title}" role="group">
    ${items.map(item=>`<div class="unit" lang="ar" dir="rtl">${item.split(' ').map(word).join(' ')}</div>`).join('')}
  </div>`
}

function printSheet(rows,index) {
  const instruction = index===0 ? `<div class="jawi" dir="rtl" lang="ms-Arab">
      باچ تروس ${word('أَ')}، ${word('بَ')} دان ستروسڽ،<br>
      تيدق ڤرلو دايجا. باچ دڠن ڤينديق
    </div>` : `<p>${index===chapters[0].length-1?'Ulangi bersama':'Baca dari kanan'}<br>Baca pendek, tanpa mengeja.</p>`
  return `<section class="paper printed" aria-label="Iqro 1 · Halaman ${index+1}">
    ${instruction}
    ${rows.map(({items,title},i)=>{
      const size = i===rows.length-1 ? 2 : 3
      const groups = []
      for (let j=0;j<items.length;j+=size) {
        groups.push(`<span class="group">${items.slice(j,j+size).map(word).join('')}</span>`)
      }
      return `<div class="practice" dir="rtl" lang="ar" role="group" aria-label="${title}">${groups.join('')}</div>`
    }).join('')}
  </section>`
}

function read(index) {
  const pages = chapters[book]
  if (!pages[index]) return
  selected = null
  current = index
  progress[book] = current
  progress.last = book
  try { localStorage.setItem(key,JSON.stringify(progress)) } catch {}
  const [start,title] = pages[index]
  const rows = books[book].slice(start,pages[index+1]?.[0])
  app.className = `reader c${book}`
  app.innerHTML = `<header>
    <button data-action="home">${back} Semua buku</button>
    <button data-action="pages" aria-haspopup="dialog" aria-label="Iqro ${book+1}, pilih halaman, ${index+1} dari ${pages.length}">
      ${animal(book)} Iqro ${book+1} · ${index+1} / ${pages.length} ▾
    </button>
    </header>
    <div class="sheet">
      ${book===0 ? printSheet(rows,index) : `<section class="paper exercise">
        <h2>${title}</h2>${rows.map(line).join('')}
      </section>`}
    </div>
    <footer>
      <button data-action="prev" ${index===0?'disabled':''}>${back} Sebelumnya</button>
      <button class="primary" data-action="next" ${index===pages.length-1?'disabled':''}>Selanjutnya ${next}</button>
    </footer>`
  fitLines()
}

// Measure complete lines, never break a joined word or wrap a printed row.
function fitLines() {
  const paper = app.querySelector('.exercise')
  if (!paper) return
  paper.style.fontSize = '100px'
  const lines = [...paper.querySelectorAll('.line')]
  const widest = Math.max(...lines.map(line=>Array.from(line.children)
    .reduce((width,unit)=>width+unit.getBoundingClientRect().width,0)))
  const {clientWidth,clientHeight} = lines[0]
  paper.style.fontSize = `${Math.min(80,clientHeight*.61,96*clientWidth/widest)}px`
}

function pagesMenu() {
  dialog.innerHTML = `<header><h2 id="pages-title">Iqro ${book+1} · Pilih halaman</h2>
    <button data-action="close" aria-label="Tutup">×</button></header>
    <div class="numbers">${chapters[book].map(([,title],i)=>
      `<button data-page="${i}" ${i===current?'aria-current="page" class="primary"':''}>${i+1}. <bdi>${title}</bdi></button>`).join('')}</div>`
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
new ResizeObserver(fitLines).observe(app)
document.fonts.load('100px Naskh','بَ').then(fitLines)
if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js')
