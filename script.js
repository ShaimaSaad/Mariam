
const pages = [...document.querySelectorAll('.book-page')];
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const pageLabel = document.getElementById('pageLabel');
const progressBar = document.getElementById('progressBar');
const homeBtn = document.getElementById('homeBtn');
const printBtn = document.getElementById('printBtn');
const readBtn = document.getElementById('readBtn');

let currentIndex = 0;
let speaking = false;

function showIndex(index){
  if(index < 0 || index >= pages.length) return;
  if(window.speechSynthesis) window.speechSynthesis.cancel();
  speaking = false;
  pages[currentIndex].classList.remove('active');
  currentIndex = index;
  pages[currentIndex].classList.add('active');
  window.scrollTo({top:0, behavior:'smooth'});

  const page = pages[currentIndex];
  const key = page.dataset.page;
  pageLabel.textContent = key === '0' ? 'Cover' : key === 'contents' ? 'Contents' : `Chapter ${key}`;
  progressBar.style.width = `${(currentIndex / (pages.length - 1)) * 100}%`;
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === pages.length - 1;
  nextBtn.textContent = currentIndex === pages.length - 1 ? 'The End 💗' : 'Next →';
  history.replaceState(null,'', currentIndex <= 1 ? '#' + page.id : '#chapter-' + key);
}

function findPageIndexByKey(key){
  return pages.findIndex(p => p.dataset.page === String(key));
}

prevBtn.addEventListener('click',()=>showIndex(currentIndex-1));
nextBtn.addEventListener('click',()=>showIndex(currentIndex+1));
homeBtn.addEventListener('click',()=>showIndex(0));
printBtn.addEventListener('click',()=>window.print());

document.querySelectorAll('[data-page]').forEach(el=>{
  if(el.classList.contains('book-page')) return;
  el.addEventListener('click',()=>{
    const key = el.dataset.page;
    const index = findPageIndexByKey(key);
    if(index >= 0) showIndex(index);
  });
});

document.addEventListener('keydown',(e)=>{
  if(e.key === 'ArrowRight') showIndex(currentIndex+1);
  if(e.key === 'ArrowLeft') showIndex(currentIndex-1);
});

readBtn.addEventListener('click',()=>{
  if(!('speechSynthesis' in window)){
    alert('Read-aloud is not supported in this browser.');
    return;
  }
  if(speaking){
    speechSynthesis.cancel();
    speaking = false;
    readBtn.textContent = '🔊';
    return;
  }
  const page = pages[currentIndex];
  const text = page.innerText.replace(/START THE STORY.*/i,'').trim();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = 0.94;
  utter.pitch = 1.06;
  utter.onend = ()=>{speaking=false; readBtn.textContent='🔊';};
  speechSynthesis.speak(utter);
  speaking = true;
  readBtn.textContent = '⏹️';
});

const hash = location.hash;
if(hash){
  const target = document.querySelector(hash);
  if(target && target.classList.contains('book-page')){
    const idx = pages.indexOf(target);
    if(idx >= 0) currentIndex = idx;
  }
}
pages.forEach((p,i)=>p.classList.toggle('active',i===currentIndex));
showIndex(currentIndex);
