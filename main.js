const t=document.getElementById('menu-toggle'),m=document.getElementById('mobile-nav');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('active');t.textContent=o?'\u2715':'\u2630';t.setAttribute('aria-expanded',o)})}
