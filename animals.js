// Small portrait illustrations share a 160 × 132 view box.
export const animals = ['Burung','Kelinci','Kura-kura','Gajah','Kucing','Jerapah']
const colors = ['#ef9753','#fff6e6','#85ba62','#8eadd2','#ffb350','#ffc260']
const ears = [
  `<path fill="#c76339" d="M80 45Q49 9 64 9Q78 10 82 28Q87 3 99 12Q106 19 90 43"/>`,
  `<g stroke="#fff6e6" stroke-width="12" fill="#ffa69b"><ellipse cx="54" cy="41" rx="12" ry="34" transform="rotate(-15 54 41)"/><ellipse cx="106" cy="41" rx="12" ry="34" transform="rotate(15 106 41)"/></g>`,
  `<path fill="#367557" d="M14 111Q16 44 80 45Q144 44 146 111Z"/><path fill="#559864" d="M19 108L26 83L44 81L40 105M141 108L134 83L116 81L120 105"/>`,
  `<g fill="#7293bc" stroke="#8eadd2" stroke-width="9"><ellipse cx="35" cy="78" rx="29" ry="35"/><ellipse cx="125" cy="78" rx="29" ry="35"/></g>`,
  `<path fill="#ffb350" d="M30 75Q17 4 37 20L80 47L123 20Q143 4 130 75"/><path fill="#ef8972" d="M36 56L34 31L59 48M124 56L126 31L101 48"/>`,
  `<path stroke="#ac6338" stroke-width="10" d="M66 45L60 15M94 45L100 15"/><g fill="#8d5134"><circle cx="60" cy="14" r="9"/><circle cx="100" cy="14" r="9"/></g><path fill="#efa04b" d="M54 61Q14 68 12 26Q47 25 54 61M106 61Q146 68 148 26Q113 25 106 61"/>`
]
const features = [
  `<path fill="#fff1ce" d="M32 78C32 43 67 43 80 67C93 43 128 43 128 78Q128 123 80 123Q32 123 32 78"/>`,
  '',`<ellipse cx="80" cy="100" rx="37" ry="21" fill="#d2e985"/>`,'',
  `<path stroke="#d97836" stroke-width="7" stroke-linecap="round" d="M66 40l3 11M80 38v16M94 40l-3 11"/><ellipse cx="80" cy="96" rx="26" ry="16" fill="#fff2cc"/>`,
  `<path fill="#bb6a34" d="M41 58Q49 39 66 39Q64 60 41 58M105 45Q124 50 127 68Q102 68 105 45"/><ellipse cx="80" cy="100" rx="36" ry="23" fill="#ffe4a8"/>`
]
export function animal(i) {
  const eyes = [57,103].map(x=>`<ellipse cx="${x}" cy="76" rx="6" ry="7" fill="#293735"/><circle cx="${x+2}" cy="73" r="2" fill="white"/>`).join('')
  return `<svg aria-hidden="true" viewBox="0 0 160 132">${ears[i]}
    <path fill="${colors[i]}" d="M28 85Q28 34 80 34Q132 34 132 85Q132 124 80 124Q28 124 28 85"/>
    ${features[i]}${eyes}
    <g fill="#f27c69" opacity=".6"><ellipse cx="44" cy="89" rx="8" ry="5"/><ellipse cx="116" cy="89" rx="8" ry="5"/></g>
    ${i===0?'<path fill="#e9872d" d="M65 89Q80 71 95 89L80 101Z"/>':
      i===3?'<path stroke="#7395bd" stroke-width="19" fill="none" stroke-linecap="round" d="M80 87Q76 133 103 115"/>':
      `<path d="M70 99Q80 110 90 99" fill="none" stroke="#563e33" stroke-width="3.5" stroke-linecap="round"/>
       ${i===5?'<path d="M69 90l2 3M91 90l-2 3" stroke="#945435" stroke-width="4" stroke-linecap="round"/>':i!==2?'<path fill="#643f35" d="M73 87Q80 83 87 87Q80 101 73 87"/>':''}`}
    </svg>`
}
