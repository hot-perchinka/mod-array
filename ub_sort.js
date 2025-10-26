export function ub(str) {
  let s =str.split('')
  let l = s.sort((a, b) => b - a)
  return l
}