(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");
  /* year */
  var y=document.getElementById("year"); if(y){ y.textContent=String(new Date().getFullYear()); }
  /* header */
  var header=document.getElementById("siteHeader");
  function onScrollHeader(){ if(header){ header.classList.toggle("scrolled", window.scrollY>40); } }
  window.addEventListener("scroll", onScrollHeader, {passive:true}); onScrollHeader();
  /* mobile menu */
  var toggle=document.getElementById("menuToggle"), menu=document.getElementById("mobileMenu");
  function setMenu(open){
    if(!toggle||!menu) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open?"Close menu":"Open menu");
    menu.hidden=!open;
    document.body.style.overflow=open?"hidden":"";
  }
  if(toggle){ toggle.addEventListener("click", function(){ setMenu(toggle.getAttribute("aria-expanded")!=="true"); }); }
  if(menu){ menu.addEventListener("click", function(e){ if(e.target.closest("a")) setMenu(false); }); }
  document.addEventListener("keydown", function(e){ if(e.key==="Escape") setMenu(false); });
  /* reveals */
  var revealEls=document.querySelectorAll(".reveal,.reveal-lines,.reveal-img");
  if(reduced || !("IntersectionObserver" in window)){
    revealEls.forEach(function(el){ el.classList.add("in-view"); });
  } else {
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in-view"); io.unobserve(en.target); } });
    }, {threshold:0.12, rootMargin:"0px 0px -6% 0px"});
    revealEls.forEach(function(el){ io.observe(el); });
  }
  /* parallax */
  if(!reduced){
    var pEls=Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
    var ticking=false;
    function parallax(){
      ticking=false;
      var vh=window.innerHeight;
      pEls.forEach(function(el){
        var wrap=el.closest("[data-parallax-wrap]")||el.parentElement;
        var r=wrap.getBoundingClientRect();
        if(r.bottom<0||r.top>vh) return;
        var speed=parseFloat(el.getAttribute("data-parallax"))||8;
        var progress=(r.top+r.height/2-vh/2)/vh; /* -0.5..0.5 roughly */
        var shift=Math.max(-speed,Math.min(speed, -progress*speed*1.4));
        el.style.transform="translateY("+shift.toFixed(1)+"px) scale(1.08)";
      });
    }
    function requestParallax(){ if(!ticking){ ticking=true; requestAnimationFrame(parallax); } }
    window.addEventListener("scroll", requestParallax, {passive:true});
    window.addEventListener("resize", requestParallax);
    parallax();
  }
  /* hero cursor depth */
  if(!reduced && window.matchMedia("(pointer:fine)").matches){
    var hero=document.querySelector(".hero"), heroImg=document.querySelector(".hero-media img");
    if(hero&&heroImg){
      hero.addEventListener("mousemove", function(e){
        var r=hero.getBoundingClientRect();
        var x=(e.clientX-r.left)/r.width-0.5, yy=(e.clientY-r.top)/r.height-0.5;
        heroImg.style.transform="translate("+(x*-18)+"px,"+(yy*-12)+"px) scale(1.06)";
      });
      hero.addEventListener("mouseleave", function(){ heroImg.style.transform=""; });
    }
  }
  /* faq accordion */
  var items=document.querySelectorAll(".faq-item");
  items.forEach(function(item){
    var btn=item.querySelector(".faq-q"), panel=item.querySelector(".faq-a");
    if(!btn||!panel) return;
    btn.addEventListener("click", function(){
      var isOpen=item.classList.contains("open");
      items.forEach(function(it){ it.classList.remove("open"); var b=it.querySelector(".faq-q"), p=it.querySelector(".faq-a"); if(b)b.setAttribute("aria-expanded","false"); if(p)p.style.maxHeight="0px"; });
      if(!isOpen){ item.classList.add("open"); btn.setAttribute("aria-expanded","true"); panel.style.maxHeight=panel.scrollHeight+"px"; }
    });
  });
  /* booking form (static concept: validated locally, clearly not sent) */
  var form=document.getElementById("bookingForm");
  if(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var status=document.getElementById("formStatus");
      var name=document.getElementById("fName"), contact=document.getElementById("fContact");
      function fail(field,msg){ status.textContent=msg; status.classList.add("error"); field.setAttribute("aria-invalid","true"); field.focus(); }
      [name,contact].forEach(function(f){ if(f) f.removeAttribute("aria-invalid"); });
      status.classList.remove("error");
      if(!name.value.trim()){ fail(name,"Please add your name so we know who to greet."); return; }
      var c=contact.value.trim();
      var looksEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c);
      var looksPhone=/^[+()\-.\s\d]{7,}$/.test(c);
      if(!looksEmail && !looksPhone){ fail(contact,"Please add a valid email address or phone number."); return; }
      status.textContent="Thank you, "+name.value.trim().split(" ")[0]+". Your request is ready — this concept form is not connected yet, so nothing has been sent. Connect it to the practice inbox before launch and we will reply to arrange your consultation.";
      form.reset();
    });
  }
})();
