export function max(str) {
  const s = str.split('')
  if (s.length === 0) return 'пусто'
  let max = s[0]
  s.forEach(el => {
    if (el > max) {
      max = el
    }
  })
  return max
}