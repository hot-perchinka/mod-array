export function mult(str) {
  let s = str.split('')
  if (s.length === 0) return 'пусто'
  let l = s.reduce((ac, el) => ac*el,1)
  return l
}