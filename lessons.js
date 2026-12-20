// Items are written in reading order. Keep joined letters and phrases together.
const page = (title, ...items) => ({ title, items })
const set = (title, text) => page(title, ...text.split(' '))
// The first sheet follows the supplied print sample, in right-to-left order.
// Each later sheet introduces a pair and mixes in earlier sounds.
const first = []
const firstChapters = []
const letters = [...'أبتثجحخدذرزسشصضطظعغفقكلمنهويء'].map(c => c + 'َ')
for (let i = 0; i < letters.length; i+=2) {
  const a = letters[i], b = letters[i+1] ?? letters[0]
  const c = letters[i-2] ?? a, d = letters[i-1] ?? b
  firstChapters.push([first.length,`${a}  ${b}`])
  first.push(
    page('Contoh',a,b),
    page('Baca dari kanan',b,a,b,a,b,a),
    page('Baca perlahan',b,a,c,c,a,b),
    page('Baca bergantian',b,d,a,a,d,b),
    page('Ingat lagi',d,a,b,c,b,a),
    page('Ulangi',a,c,a,b,d,b),
    page('Baca berpasangan',a,b,c,d,a,b),
  )
}
firstChapters.push([first.length,'Ulangi bersama'])
first.push(
  set('Contoh','بَ تَ'),
  set('Perhatikan titik','تَ ثَ بَ نَ يَ تَ'),
  set('Baca dengan teliti','جَ خَ حَ عَ غَ هَ'),
  set('Bunyi yang berdekatan','سَ صَ تَ طَ ذَ ظَ'),
  set('Ulangi bersama','دَ ضَ زَ رَ قَ كَ'),
  set('Baca bergantian','شَ مَ فَ لَ وَ ءَ'),
  set('Baca berpasangan','بَ تَ حَ خَ عَ غَ'),
)

const second = []
for (const [a,b,c] of ['بتث','جحخ','سشص','ضطظ','عغف','قكل','منه','يبت']) {
  second.push(page('Huruf bersambung', `${a}َ ${b}َ`, `${a}َ${b}َ`),
    page('Awal, tengah, akhir', `${a}َ${b}َ${c}َ`,`${b}َ${c}َ${a}َ`,`${c}َ${a}َ${b}َ`))
}
second.push(
  set('Perhatikan sambungan', 'دَرَسَ وَجَدَ زَرَعَ رَزَقَ'),
  set('Tiga huruf', 'كَتَبَ فَتَحَ جَلَسَ نَزَلَ'),
  set('Pendek dan panjang', 'بَ بَا تَ تَا'),
  set('Panjang dua harakat', 'جَ جَا حَ حَا خَ خَا'),
  set('Baca bergantian', 'سَا سَ شَ شَا صَا صَ'),
  set('Perhatikan alif', 'قَالَ كَانَ بَاعَ زَادَ'),
  set('Alif kecil', 'هَٰذَا هَٰهُنَا'),
  set('Ulangi bersama', 'خَلَقَ كَانَ عَبَدَ قَالَ'),
)

const third = []
for (const [name,mark,long] of [['Kasrah','ِ','يْ'],['Dammah','ُ','وْ']]) {
  for (const pair of ['بت','جح','سش','عغ','قف','كل','من','هي']) {
    const [a,b] = pair
    third.push(page(name, a+'َ',a+mark,b+'َ',b+mark),
      page(name+' panjang',a+mark,a+mark+long,b+mark,b+mark+long))
  }
  third.push(name === 'Kasrah'
    ? set('Kasrah bersambung','عَلِمَ سَمِعَ شَرِبَ رَحِمَ')
    : set('Dammah bersambung','كُتِبَ خُلِقَ جُعِلَ رُزِقَ'))
}
third.push(set('Tiga harakat','بَ بِ بُ تِ تُ تَ'),
  set('Panjang dan pendek','قَالَ قِيْلَ يَقُوْلُ'),
  set('Ulangi bersama','كَتَبَ كُتِبَ عَلِمَ يَزِيْدُ'))

const fourth = [
  set('Fathatain','بَ بًا تَ تًا'),set('Kasratain','بِ بٍ تِ تٍ'),
  set('Dammatain','بُ بٌ تُ تٌ'),set('Tiga tanwin','بًا بٍ بٌ تٌ تٍ تًا'),
  set('Tanwin dalam kata','كِتَابٌ كِتَابًا كِتَابٍ'),
  set('Baca bergantian','عَلِيمٌ عَلِيمٍ عَلِيمًا'),
  set('Ya sukun','بَيْ كَيْ لَيْ عَيْ'),set('Wau sukun','لَوْ يَوْ قَوْ خَوْ'),
  set('Bunyi pendek','بَيْتٌ يَوْمٌ خَوْفٌ خَيْرٌ'),
  set('Mim sukun','أَمْ هُمْ لَمْ كَمْ'), set('Nun sukun','مِنْ عَنْ أَنْ لَنْ'),
  set('Lam sukun','قُلْ هَلْ بَلْ قَلْبٌ'), set('Ra sukun','مَرْيَمَ أَرْضٌ فِرْعَوْنَ'),
  set('Sukun di tengah','يَسْمَعُ يَعْلَمُ يَفْتَحُ'),
  set('Qalqalah · ق ط','يَقْدِرُ أَطْعَمَ يَقْرَأُ'),
  set('Qalqalah · ب ج د','حَبْلٌ يَجْعَلُ يَدْخُلُ'),
  set('Ulangi bersama','شَمْسٌ نَجْمٌ بَحْرٌ فَجْرٌ'),
]
const fifth = [
  set('Tasydid','رَبَ رَبَّ مَرَ مَرَّ'),set('Tasydid dan harakat','رَبُّ رَبِّ رَبَّ'),
  set('Tasydid di tengah','عَلَّمَ نَزَّلَ قَدَّرَ'),
  set('Dengung nun','إِنَّ أَنَّ جَنَّةٌ'),set('Dengung mim','ثُمَّ أَمَّا أُمَّةٌ'),
  set('Lam dibaca jelas','الْقَمَرُ الْبَيْتُ الْكِتَابُ'),
  set('Alif lam qamariah','الْحَمْدُ الْعَالَمِينَ الْفَلَقِ'),
  set('Alif lam syamsiah','الشَّمْسُ النَّاسُ الرَّحْمَٰنُ'),
  set('Perhatikan tasydid','الدِّينِ الصَّمَدُ التِّينِ'),
  page('Baca bersambung','وَالشَّمْسِ','وَالْقَمَرِ','وَاللَّيْلِ'),
  page('Lafal Allah','بِسْمِ اللَّهِ','قَالَ اللَّهُ'),
  page('Berhenti di akhir','رَبِّ الْعَالَمِينَ','مَالِكِ يَوْمِ الدِّينِ'),
  set('Berhenti pada ta marbutah','رَحْمَةٌ جَنَّةٌ نِعْمَةٌ'),
  set('Berhenti pada fathatain','عَلِيمًا حَكِيمًا رَحِيمًا'),
  page('Ulangi bersama','الرَّحْمَٰنِ الرَّحِيمِ','إِيَّاكَ نَعْبُدُ'),
]
const sixth = [
  page('Izhar · baca jelas','مَنْ آمَنَ','مِنْ هَادٍ'),
  page('Izhar halqi','مِنْ عِلْمٍ','مِنْ خَيْرٍ'),
  page('Tanwin dan izhar','سَمِيعٌ عَلِيمٌ','عَلِيمٌ حَكِيمٌ'),
  page('Idgam dengan dengung','مَنْ يَعْمَلْ','مِنْ وَالٍ'),
  page('Nun dan mim','مِنْ نِعْمَةٍ','مِنْ مَاءٍ'),
  page('Idgam tanpa dengung','مِنْ رَبِّهِمْ','مِنْ لَدُنْهُ'),
  page('Tanwin dan idgam','غَفُورٌ رَحِيمٌ','هُدًى لِلْمُتَّقِينَ'),
  page('Iklab','مِنْ بَعْدِ','سَمِيعٌ بَصِيرٌ'),
  page('Ikhfa','مِنْ قَبْلُ','مِنْ شَرِّ'),
  page('Ikhfa dalam kata','أَنْتُمْ','يُنْفِقُونَ','أَنْزَلَ'),
  page('Mim sukun','تَرْمِيهِمْ بِحِجَارَةٍ','لَكُمْ دِينُكُمْ'),
  page('Mim bertemu mim','لَكُمْ مَا','عَلَيْهِمْ مُؤْصَدَةٌ'),
  page('Mad dan hamzah','جَاءَ','السَّمَاءِ','سُوءَ'),
  page('Mad pada dua kata','إِنَّا أَعْطَيْنَاكَ','بِمَا أُنْزِلَ'),
  page('Al-Ikhlas · 1','قُلْ هُوَ اللَّهُ أَحَدٌ'),
  page('Al-Ikhlas · 2','اللَّهُ الصَّمَدُ'),
  page('Al-Ikhlas · 3','لَمْ يَلِدْ وَلَمْ يُولَدْ'),
  page('Al-Ikhlas · 4','وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ'),
]
export const books = [first,second,third,fourth,fifth,sixth]

// Each entry starts a printed-style page at a zero-based exercise index.
export const chapters = [
  firstChapters,
  [[0,'Huruf bersambung'],[8,'Awal, tengah, akhir'],[16,'Pendek dan panjang']],
  [[0,'Kasrah'],[8,'Kasrah panjang dan pendek'],[17,'Dammah'],
    [25,'Dammah panjang dan pendek'],[34,'Tiga harakat']],
  [[0,'Tanwin'],[6,'Sukun'],[13,'Sukun dan qalqalah']],
  [[0,'Tasydid dan dengung'],[5,'Alif lam'],[10,'Membaca dan berhenti']],
  [[0,'Izhar dan idgam'],[7,'Iklab, ikhfa, dan mad'],[14,'Surah Al-Ikhlas']],
]
