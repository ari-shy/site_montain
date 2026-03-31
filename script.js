const progress=document.querySelector("progress")

function progressValue(){
  const viewportHeight=window.innerHeight
  const pageHeight= document.body.offsetHeight
  const currentPosition=window.scrollY

  const avaibleHeight=pageHeight-viewportHeight

  const persent=(currentPosition/avaibleHeight)*100
  progress.value=persent;
}
window.addEventListener('scroll', progressValue)
window.addEventListener('resize',progressValue)