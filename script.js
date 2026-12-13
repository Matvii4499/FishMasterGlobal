* { box-sizing: border-box; }

body {
  margin: 0;
  background: #090d16;
  color: #f4f7fb;
  font-family: Arial, sans-serif;
  line-height: 1.6;
}

header, main {
  max-width: 800px;
  margin: 0 auto;
  padding: 16px;
}

header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  border-bottom: 1px solid #00f0ff;
}

nav, .lang { display: flex; gap: 16px; }

a { color: #f4f7fb; text-decoration: none; }
a:hover { color: #ff77ba; }
a.active { color: #00f0ff; text-decoration: underline; }
.brand { color: #00f0ff; font-weight: bold; }

h1 { color: #a3ff12; }
h3 { color: #00f0ff; margin-bottom: 0; }

section { display: none; }
section.active { display: block; }

#home { text-align: center; }
#home svg { width: 100%; max-width: 320px; }

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.grid figure { margin: 0; text-align: center; }
.grid img, .grid .empty {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
}
.empty {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #10192b;
  font-size: 56px;
}

/* Анімація: поплавок і клювання */
.float {
  transform-origin: 160px 158px;
  animation: bob 6s ease-in-out infinite;
}
.light { animation: blink 1.5s ease-in-out infinite; }

/* Хвиля та кола на воді */
.wave, .ripple { fill: none; stroke: #00f0ff; stroke-width: 2; }
.wave { animation: flow 4s linear infinite; }
.ripple {
  opacity: 0;
  transform-box: fill-box;
  transform-origin: center;
  animation: ripple 3s ease-out infinite;
}
.r2 { animation-delay: 1s; }
.r3 { animation-delay: 2s; }

/* Рибка та бульбашки */
.swim { animation: swim 9s linear infinite; }
.bubble { opacity: 0; animation: rise 4s ease-in infinite; }
.b2 { animation-delay: 1.3s; }
.b3 { animation-delay: 2.6s; }

/* Плавна поява розділів і карток */
section.active { animation: appear 0.5s ease-out; }
.grid figure { transition: transform 0.3s; }
.grid figure:hover { transform: translateY(-6px); }

@keyframes bob {
  0%, 50%, 100% { transform: translateY(0) rotate(-4deg); }
  25%, 75% { transform: translateY(8px) rotate(4deg); }
  82% { transform: translateY(30px); }
  86% { transform: translateY(4px); }
  90% { transform: translateY(22px); }
}
@keyframes blink { 50% { opacity: 0.4; } }
@keyframes flow { to { transform: translateX(80px); } }
@keyframes ripple {
  from { transform: scale(0.5); opacity: 0.9; }
  to { transform: scale(2.4); opacity: 0; }
}
@keyframes swim {
  from { transform: translateX(-60px); }
  to { transform: translateX(380px); }
}
@keyframes rise {
  20% { opacity: 0.8; }
  to { transform: translateY(-60px); opacity: 0; }
}
@keyframes appear {
  from { opacity: 0; transform: translateY(16px); }
}

@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
