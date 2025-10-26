export function min(str) {
  const s = str.split('')
  if (s.length === 0) return 'пусто'
  let min = s[0]
  s.forEach(el => {
    if (el < min) {
      min = el
    }
  });
  return min
}