/* ===============================
   HELPERS
================================ */
const qs = s => document.querySelector(s)
const qsa = s => document.querySelectorAll(s)

/* ===============================
   1. WHY I LOVE YOU — SLOT MACHINE
================================ */
const reel1 = qs('#reel-1')
const reel2 = qs('#reel-2')
const reel3 = qs('#reel-3')
const spinBtn = qs('#spin-btn')

const loveStart = [
  'I love',
  'I adore',
  'I appreciate',
  'I cherish'
]

const loveMiddle = [
  'your smile',
  'your voice',
  'your patience',
  'the way you care',
  'how you think',
  'your presence'
]

const loveEnd = [
  'because it makes everything better',
  'because it feels like home',
  'because it calms my chaos',
  'because it lights up my worst days',
  'because it’s you'
]

spinBtn.addEventListener('click', () => {
  spinReel(reel1, loveStart)
  spinReel(reel2, loveMiddle)
  spinReel(reel3, loveEnd)
})

function spinReel(el, arr) {
  el.classList.add('spinning')

  setTimeout(() => {
    el.textContent = arr[Math.floor(Math.random() * arr.length)]
  }, 350)

  setTimeout(() => {
    el.classList.remove('spinning')
  }, 700)
}

/* ===============================
   2. BUTTON OF INSTANT HAPPINESS
================================ */
const happyBtn = qs('#happy-btn')
const happyOutput = qs('#happy-output')

const happinessMessages = [
  'You make my bad days softer.',
  'You deserve to be smiled at.',
  'I’m proud of you.',
  'You matter to me. A lot.',
  'You’re doing better than you think.',
  'I still choose you.',
  'You’re safe with me.',
  'You’re loved. Deeply.',
  'You don’t have to be perfect.',
  'You’re my favorite person.'
]

let usedMessages = []

happyBtn.addEventListener('click', () => {
  if (usedMessages.length === happinessMessages.length) {
    usedMessages = []
  }

  let message
  do {
    message =
      happinessMessages[
        Math.floor(Math.random() * happinessMessages.length)
      ]
  } while (usedMessages.includes(message))

  usedMessages.push(message)
  happyOutput.textContent = message

  happyOutput.classList.remove('pop')
  void happyOutput.offsetWidth
  happyOutput.classList.add('pop')
})

/* ===============================
   3. OPEN WHEN LETTERS
================================ */
const envelopes = qsa('.envelope')
const letterBox = qs('#letter-content')

const letters = {
  angry: `I know you’re upset with me right now.
And I get why.
I’m not here to argue or defend myself.
I just want you to know I care more about you than being right.`,

  miss: `If you’re missing me,
please remember that I’m missing you too.
Even when I’m quiet.
Even when I mess up.`,

  sad: `I wish I could sit next to you right now.
No fixing. No talking.
Just being there.`,

  need: `You don’t have to earn love from me.
You already have it.
On your good days and your worst ones.`
}

envelopes.forEach(env => {
  env.addEventListener('click', () => {
    const key = env.dataset.letter
    letterBox.textContent = letters[key]
    letterBox.classList.add('open')
    letterBox.scrollIntoView({ behavior: 'smooth', block: 'center' })
  })
})

/* ===============================
   4. LOVE METER (ALWAYS WINS)
================================ */
const meterBtn = qs('#meter-btn')
const meterFill = qs('#meter-fill')

let meterValue = 0

meterBtn.addEventListener('click', () => {
  meterValue += Math.floor(Math.random() * 20) + 15

  if (meterValue >= 100) {
    meterValue = 100
    meterFill.style.width = '100%'
    triggerFinale()
  } else {
    meterFill.style.width = meterValue + '%'
  }
})

function triggerFinale() {
  meterBtn.disabled = true
  meterBtn.textContent = 'It’s always you.'
  document.title = 'Hey… come back ❤️'

  document.body.classList.add('love-shake')
  setTimeout(() => {
    document.body.classList.remove('love-shake')
  }, 700)
}
/* ===============================
   HEARTS ON CLICK / TAP
================================ */
const heartColors = [
  '#FF4D6D',
  '#FF85A1',
  '#FFD166',
  '#06D6A0',
  '#C77DFF'
]

document.addEventListener('pointerdown', e => {
  const heart = document.createElement('div')
  heart.className = 'heart-burst'
  heart.textContent = '❤️'

  const color =
    heartColors[Math.floor(Math.random() * heartColors.length)]

  heart.style.left = e.clientX + 'px'
  heart.style.top = e.clientY + 'px'
  heart.style.color = color

  document.body.appendChild(heart)

  setTimeout(() => {
    heart.remove()
  }, 1200)
})
