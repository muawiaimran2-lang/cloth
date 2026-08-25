// ============================================================
// HOTEL AGE — shared behaviour
// Lightweight, dependency-free.
// ============================================================

(function(){
  "use strict";

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector('.burger');
  var panel = document.querySelector('.mobile-panel');
  if(burger && panel){
    burger.addEventListener('click', function(){
      var open = burger.classList.toggle('open');
      panel.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    panel.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){
        burger.classList.remove('open');
        panel.classList.remove('open');
      });
    });
  }

  /* ---------- header shadow on scroll ---------- */
  var header = document.querySelector('.site-header');
  if(header){
    var lastY = 0;
    window.addEventListener('scroll', function(){
      var y = window.scrollY;
      header.style.boxShadow = y > 12 ? '0 12px 30px -20px rgba(0,0,0,0.6)' : 'none';
      lastY = y;
    }, {passive:true});
  }

  /* ---------- scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window && revealEls.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -40px 0px'});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- product category filter (products page) ---------- */
  var catBar = document.querySelector('.cat-bar');
  if(catBar){
    var buttons = catBar.querySelectorAll('.cat-btn');
    var items = document.querySelectorAll('[data-cat]');
    var countLabel = document.querySelector('[data-count]');

    function applyFilter(cat){
      var visible = 0;
      items.forEach(function(item){
        var match = (cat === 'all') || (item.getAttribute('data-cat') === cat);
        if(match){ item.classList.remove('hide'); visible++; }
        else { item.classList.add('hide'); }
      });
      if(countLabel){
        countLabel.textContent = visible + (visible === 1 ? ' piece' : ' pieces');
      }
    }

    buttons.forEach(function(btn){
      btn.addEventListener('click', function(){
        buttons.forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
  }

  /* ---------- contact form (no backend — routes to WhatsApp) ---------- */
  var form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = form.querySelector('#name').value.trim();
      var phone = form.querySelector('#phone').value.trim();
      var message = form.querySelector('#message').value.trim();

      var text = 'Hello Hotel Age, my name is ' + name + ' (' + phone + ').%0A%0A' + encodeURIComponent(message);
      var waLink = 'https://wa.me/923056232108?text=' + text;

      var success = document.getElementById('form-success');
      form.style.display = 'none';
      if(success){
        success.classList.add('show');
      }
      window.open(waLink, '_blank');
    });
  }

  /* ---------- year ---------- */
  document.querySelectorAll('[data-year]').forEach(function(el){
    el.textContent = new Date().getFullYear();
  });

})();
