import { config } from '../config'

export function mountExperience() {
  if (window.__birthdayExperienceMounted) return
  window.__birthdayExperienceMounted = true

  const loadingScreen = document.getElementById('loadingScreen')
  const mainContent = document.getElementById('mainContent')
  const progressFill = document.getElementById('progressFill')
  const envelope = document.getElementById('envelope')
  const letterPanel = document.getElementById('letterPanel')
  const letterText = document.getElementById('letterText')
  const timeline = document.getElementById('timeline')
  const reasonsGrid = document.getElementById('reasonsGrid')
  const notesField = document.getElementById('notesField')
  const noteReveal = document.getElementById('noteReveal')
  const carouselTrack = document.getElementById('carouselTrack')
  const checklist = document.getElementById('checklist')
  const destinations = document.getElementById('destinations')
  const countdown = document.getElementById('countdown')
  const gameArea = document.getElementById('gameArea')
  const gameOverlay = document.getElementById('gameOverlay')
  const catcher = document.getElementById('catcher')
  const bouquet = document.getElementById('bouquet')
  const bouquetMessage = document.getElementById('bouquetMessage')
  const promiseList = document.getElementById('promiseList')
  const treeStars = document.getElementById('treeStars')
  const confettiLayer = document.getElementById('confettiLayer')
  const secretBtn = document.getElementById('secretBtn')
  const secretCloseBtn = document.getElementById('secretCloseBtn')
  const secretModal = document.getElementById('secretModal')
  const musicToggle = document.getElementById('musicToggle')
  const audio = document.getElementById('backgroundAudio')
  const wishMessage = document.getElementById('wishMessage')
  const particleCanvas = document.getElementById('particle-canvas')
  let ambientContext = null
  let ambientMasterGain = null
  let ambientNodes = []
  let ambientLfo = null

  const milestones = config.timeline.map(item => ({ title: item.title, date: item.date, image: item.image, text: item.story }))

  const reasons = config.reasons

  const notes = config.loveNotes

  const funnyCards = config.funnyMemories

  const checklistItems = config.checklist
  const destinationsList = config.destinations.map(item => ({ name: item.name, extra: item.description }))

  const promises = config.promises

  const wishStars = config.wishTree

  const letterContent = config.letterContent

  let letterIndex = 0
  function typeLetter() {
    if (letterIndex >= letterContent.length) return
    const line = letterContent[letterIndex]
    letterText.innerHTML += line + '\n'
    letterIndex++
    setTimeout(typeLetter, 320)
  }

  envelope.addEventListener('click', () => {
    envelope.classList.add('open')
    letterPanel.classList.add('open')
    letterText.innerHTML = ''
    typeLetter()
  })

  milestones.forEach((item, index) => {
    const card = document.createElement('div')
    card.className = 'milestone'
    card.innerHTML = `<div class="dot"></div><div class="meta"><strong>${item.title}</strong><span>${item.date}</span></div><div class="body"><div class="detail-image"><img src="${item.image}" alt="${item.title}" /></div><p>${item.text}</p></div>`
    card.addEventListener('click', () => {
      document.querySelectorAll('.milestone').forEach(m => m.classList.remove('active'))
      card.classList.add('active')
    })
    timeline.appendChild(card)
    if (index === 0) card.classList.add('active')
  })

  reasonsGrid.innerHTML = reasons.map((text, idx) => `<div class="reason-card" data-idx="${idx}"><div class="inner"><div class="face">${idx + 1}</div><div class="face back">${text}</div></div></div>`).join('')
  notesField.innerHTML = notes.map((text, idx) => {
    const hidden = idx >= 3
    return `<button class="note${hidden ? ' hidden' : ''}" style="left:${8 + idx * 10}%; top:${10 + (idx % 4) * 14}%;">${text}</button>`
  }).join('')
  carouselTrack.innerHTML = funnyCards.map(card => `<div class="carousel-card"><h3>${card.title}</h3><p>${card.caption}</p></div>`).join('')
  checklist.innerHTML = checklistItems.map(item => `<div class="check-item"><span class="box"></span><span>${item}</span></div>`).join('')
  destinations.innerHTML = destinationsList.map(item => `<div class="dest-card"><h3>${item.name}</h3><div class="extra">${item.extra}</div></div>`).join('')
  promiseList.innerHTML = promises.map(item => `<div class="promise-card">${item}</div>`).join('')

  const stars = wishStars.map((item, i) => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g')
    group.classList.add('star-btn')
    group.style.cursor = 'pointer'
    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    circle.setAttribute('cx', item.x)
    circle.setAttribute('cy', item.y)
    circle.setAttribute('r', '12')
    circle.setAttribute('fill', 'rgba(255,255,255,.2)')
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text')
    text.setAttribute('x', item.x)
    text.setAttribute('y', Number(item.y) + 4)
    text.setAttribute('text-anchor', 'middle')
    text.setAttribute('font-size', '10')
    text.setAttribute('fill', 'white')
    text.textContent = '✦'
    group.appendChild(circle)
    group.appendChild(text)
    group.addEventListener('click', () => {
      circle.setAttribute('fill', 'rgba(255,255,255,.45)')
      if (wishMessage) wishMessage.textContent = `Wish: ${item.wish} — may it bloom brighter every day.`
    })
    return group
  })
  stars.forEach(star => treeStars.appendChild(star))

  document.querySelectorAll('.reason-card').forEach(card => card.addEventListener('click', () => card.classList.toggle('flipped')))
  document.querySelectorAll('.dest-card').forEach(card => card.addEventListener('click', () => card.classList.toggle('active')))
  document.querySelectorAll('.check-item').forEach(item => item.addEventListener('click', () => item.classList.toggle('checked')))
  document.querySelectorAll('.note').forEach(note => note.addEventListener('click', () => {
    if (!noteReveal) return
    note.classList.remove('hidden')
    note.classList.add('revealed')
    noteReveal.textContent = note.textContent
    noteReveal.classList.add('visible')
  }))

  const cards = Array.from(document.querySelectorAll('.carousel-card'))
  let carouselIndex = 0
  function scrollCarousel(dir) {
    const card = cards[carouselIndex]
    if (!card) return
    card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
    carouselIndex = (carouselIndex + dir + cards.length) % cards.length
  }
  document.getElementById('prevCard').addEventListener('click', () => scrollCarousel(-1))
  document.getElementById('nextCard').addEventListener('click', () => scrollCarousel(1))

  // countdown
  const target = new Date(config.countdownDate)
  function updateCountdown() {
    const now = new Date()
    const diff = target - now
    if (diff <= 0) return
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    countdown.innerHTML = [days, hours, minutes, seconds].map((value, i) => `<div class="count-box"><div class="number">${String(value).padStart(2, '0')}</div><div>${['Days', 'Hours', 'Minutes', 'Seconds'][i]}</div></div>`).join('')
  }
  updateCountdown()
  setInterval(updateCountdown, 1000)

  // game
  let score = 0
  function spawnHeart() {
    const heart = document.createElement('div')
    heart.className = 'falling-heart'
    heart.textContent = Math.random() > .5 ? '💗' : '💖'
    heart.style.left = `${Math.random() * 90}%`
    heart.style.top = '-20px'
    heart.style.setProperty('--drift', `${Math.random() * 140 - 70}px`)
    heart.style.animationDuration = `${Math.random() * 0.8 + 1.2}s`
    gameArea.appendChild(heart)
    setTimeout(() => heart.remove(), 1400)
  }
  const gameLoop = setInterval(spawnHeart, 500)
  gameArea.addEventListener('pointermove', (event) => {
    const rect = gameArea.getBoundingClientRect()
    const x = event.clientX - rect.left
    catcher.style.left = `${Math.min(Math.max(x, 40), rect.width - 40)}px`
  })
  gameArea.addEventListener('click', () => {
    if (score >= 10) {
      clearInterval(gameLoop)
      gameOverlay.innerHTML = '<div><h3>You caught my heart ❤️</h3><p>Thank you for being the sweetest part of my world.</p></div>'
      gameOverlay.classList.add('show')
      launchConfetti()
    } else {
      score += 1
      const heart = document.createElement('div')
      heart.className = 'falling-heart'
      heart.textContent = '💘'
      heart.style.left = `${Math.random() * 90}%`
      heart.style.top = '16px'
      heart.style.setProperty('--drift', `${Math.random() * 140 - 70}px`)
      heart.style.animationDuration = `${Math.random() * 1 + 1.1}s`
      gameArea.appendChild(heart)
      setTimeout(() => heart.remove(), 1200)
    }
  })

  // bouquet
  const flowers = [
    { emoji: '🌹', text: 'You are my forever rose.' },
    { emoji: '🌷', text: 'You bring joy like spring.' },
    { emoji: '🌻', text: 'Your smile brightens every day.' },
    { emoji: '🪻', text: 'You are gentle and lovely.' },
    { emoji: '💜', text: 'You make my heart feel calm.' }
  ]
  bouquet.innerHTML = flowers.map(flower => `<button class="flower" data-flower="${flower.emoji === '🌻' ? 'sunflower' : flower.emoji === '🌹' ? 'rose' : flower.emoji === '🌷' ? 'tulip' : flower.emoji === '🪻' ? 'lily' : 'lavender'}">${flower.emoji}</button>`).join('')
  bouquet.querySelectorAll('.flower').forEach((btn, index) => btn.addEventListener('click', () => {
    bouquetMessage.textContent = flowers[index].text
  }))

  // particles
  const ctx = particleCanvas.getContext('2d')
  const particles = []
  function resizeCanvas() {
    particleCanvas.width = window.innerWidth
    particleCanvas.height = window.innerHeight
  }
  resizeCanvas()
  window.addEventListener('resize', resizeCanvas)
  for (let i = 0; i < 70; i++) particles.push({x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, r: Math.random() * 2 + 1, s: Math.random() * 0.8 + 0.2, dx: Math.random() * 0.3 - 0.15})
  function drawParticles() {
    ctx.clearRect(0, 0, particleCanvas.width, particleCanvas.height)
    particles.forEach(p => { p.x += p.dx; if (p.x < 0 || p.x > particleCanvas.width) p.dx *= -1; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill(); })
    requestAnimationFrame(drawParticles)
  }
  drawParticles()

  // reveal on scroll
  const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.target.classList.toggle('visible', entry.isIntersecting)), { threshold: .2 })
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

  // loading
  let load = 0
  const interval = setInterval(() => {
    load += 8
    progressFill.style.width = `${Math.min(load, 100)}%`
    if (load >= 100) {
      clearInterval(interval)
      setTimeout(() => {
        loadingScreen.classList.add('hidden')
        mainContent.style.display = 'block'
      }, 700)
    }
  }, 140)

  // secret ending
  secretBtn.addEventListener('click', () => {
    secretModal.classList.add('show')
    launchConfetti()
  })

  secretCloseBtn?.addEventListener('click', () => {
    secretModal.classList.remove('show')
  })

  // music toggle
  let playing = false

  const startMusic = () => {
    if (!audio || playing) return

    playing = true
    audio.volume = 0.16
    audio.loop = true
    audio.currentTime = 0
    audio.play()
      .then(() => {
        musicToggle.textContent = '⏸'
      })
      .catch(() => {
        playing = false
        musicToggle.textContent = '▶'
      })
  }

  const stopMusic = () => {
    if (!audio) return
    playing = false
    audio.pause()
    musicToggle.textContent = '▶'
  }

  musicToggle.addEventListener('click', () => {
    if (!audio) return

    if (playing) {
      stopMusic()
    } else {
      startMusic()
    }
  })

  setTimeout(startMusic, 900)
  window.addEventListener('pointerdown', startMusic, { once: true })
  window.addEventListener('keydown', startMusic, { once: true })

  // ripple
  document.addEventListener('pointerdown', (event) => {
    const ripple = document.createElement('span')
    ripple.className = 'ripple'
    ripple.style.left = `${event.clientX}px`
    ripple.style.top = `${event.clientY}px`
    document.body.appendChild(ripple)
    setTimeout(() => ripple.remove(), 800)
  })

  function launchConfetti() {
    const colors = ['#ff7fb4', '#b89cff', '#ffffff', '#f2c187']
    for (let i = 0; i < 30; i++) {
      const piece = document.createElement('span')
      piece.style.position = 'absolute'
      piece.style.left = `${Math.random() * 100}vw`
      piece.style.top = '-10px'
      piece.style.width = '8px'
      piece.style.height = '14px'
      piece.style.background = colors[Math.floor(Math.random() * colors.length)]
      piece.style.borderRadius = '2px'
      piece.style.animation = 'fall 1.2s linear forwards'
      piece.style.opacity = '1'
      confettiLayer.appendChild(piece)
      setTimeout(() => piece.remove(), 1300)
    }
  }
}
