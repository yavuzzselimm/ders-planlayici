// Renk yardımcıları. Ders renkleri kullanıcı seçtiği için dinamik; bu yüzden Tailwind sınıfı
// yerine inline style üretiyoruz.

// "#3b82f6" gibi bir renge saydamlık ekler: withAlpha('#3b82f6', 0.12) -> "#3b82f61f"
// CSS 8 haneli hex'i (#RRGGBBAA) destekler; son iki hane saydamlıktır (00 = görünmez, ff = tam).
export function withAlpha(hex, alpha) {
  const alphaHex = Math.round(alpha * 255)
    .toString(16)
    .padStart(2, '0')
  return `${hex}${alphaHex}`
}

// Renkli bir zeminin üstüne beyaz mı koyu yazı mı yazılmalı?
// YIQ formülü: gözün yeşile daha, maviye daha az duyarlı olmasını hesaba katan parlaklık ölçüsü.
// Sarı gibi açık renklerde koyu, mavi/mor gibi koyu renklerde beyaz yazı okunur.
export function getContrastText(hex) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  const brightness = (r * 299 + g * 587 + b * 114) / 1000
  return brightness >= 160 ? '#1e293b' : '#ffffff'
}

// Dersin rengiyle dolu bir yüzey: düz rengin üstüne hafif ışık→gölge gradyanı (derinlik verir)
// ve okunur yazı rengi. style={colorSurface(course.color)} şeklinde kullanılır.
export function colorSurface(hex) {
  return {
    backgroundColor: hex,
    backgroundImage: 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(0,0,0,0.14))',
    color: getContrastText(hex),
  }
}
