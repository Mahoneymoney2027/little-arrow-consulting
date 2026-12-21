(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');});
    n.addEventListener('click',function(e){if(e.target.tagName==='A'){n.classList.remove('open');t.setAttribute('aria-expanded','false');}});}
  var y=document.getElementById('yr'); if(y){y.textContent=new Date().getFullYear();}
  var f=document.getElementById('inquiry');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){var el=document.getElementById(id);return el?el.value.trim():'';};
    var subject='Consultation Inquiry - '+(v('f-name')||'Website')+(v('f-company')?' ('+v('f-company')+')':'');
    var body=['Name: '+v('f-name'),'Company: '+v('f-company'),'Email: '+v('f-email'),'Phone: '+v('f-phone'),
      'Service Needed: '+v('f-service'),'Preferred Support: '+v('f-mode'),'','Project Details:',v('f-details')].join('\n');
    window.location.href='mailto:johnathan@littlearrowenterprisesllc.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
  });}
})();
