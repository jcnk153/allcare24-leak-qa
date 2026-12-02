
document.addEventListener('click',function(e){
  var b=e.target.closest('.copy'); if(!b) return;
  var txt=b.parentElement.querySelector('pre').innerText;
  navigator.clipboard.writeText(txt).then(function(){var o=b.innerText;b.innerText='복사됨 ✓';setTimeout(function(){b.innerText=o},1400)});
});
