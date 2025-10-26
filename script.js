import { ub } from './ub_sort.js'
import { voz } from './voz_sort.js'
import { max } from './max.js';
import { min } from './min.js';
import { mult } from './mult.js';

const st = document.querySelector('.st')
const but1 = document.querySelector('.but1')
const but2 = document.querySelector('.but2')
const but3 = document.querySelector('.but3')
const but4 = document.querySelector('.but4')
const but5 = document.querySelector('.but5')
const out1 = document.querySelector('.out1')
const out2 = document.querySelector('.out2')
const out3 = document.querySelector('.out3')
const out4 = document.querySelector('.out4')
const out5 = document.querySelector('.out5')
const mis_out = document.querySelector('.miss_out')


but1.addEventListener('click', () => {
  let i = st.value
  let r = ub(i)
  out1.textContent = JSON.stringify(r)
})
but2.addEventListener('click', () => {
  let i = st.value
  let r = voz(i)
  out2.textContent = JSON.stringify(r)
})
but3.addEventListener('click', () => {
  let i = st.value
  let r = max(i)
  out3.textContent = r
})
but4.addEventListener('click', () => {
  let i = st.value
  let r = min(i)
  out4.textContent = r
})
but5.addEventListener('click', () => {
  let i = st.value
  let r = mult(i)
  out5.textContent = r
})