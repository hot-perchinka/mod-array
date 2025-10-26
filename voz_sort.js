export function voz(str) {
  let s =str.split('')
  let l = s.sort((a, b) => a - b)
  return l
}