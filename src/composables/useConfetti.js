const COLORS = ['#42b883','#f5c842','#4a9eff','#9b6dff','#ff7043','#26c6da','#ff9f43']

export function useConfetti() {
  function burst(x, y) {
    const wrap = document.getElementById('confetti-wrap')
    if (!wrap) return
    for (let i = 0; i < 24; i++) {
      const el = document.createElement('div')
      el.style.cssText = `
        position:absolute;
        width:${6 + Math.random() * 6}px;
        height:${6 + Math.random() * 6}px;
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        left:${x + (Math.random() - 0.5) * 220}px;
        top:${y - 10}px;
        background:${COLORS[i % COLORS.length]};
        animation:cFall ${0.8 + Math.random() * 0.6}s ease-in ${Math.random() * 0.25}s forwards;
      `
      wrap.appendChild(el)
      setTimeout(() => el.remove(), 2000)
    }
  }
  return { burst }
}
