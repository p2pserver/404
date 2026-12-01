(() => {
 const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
 const toast=$('#toast');let timer;
 function notify(msg){if(!toast)return;toast.textContent=msg;toast.classList.add('show');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('show'),2300)}
 const toggle=$('#categoryToggle'),extra=$('#extraCategories');
 // Header utilities are intentionally placeholders until their features launch.
 $$('.coming-soon-trigger').forEach(button=>button.addEventListener('click',()=>{
   const message=button.dataset.comingSoon||'This feature is coming soon.';
   if(typeof notify==='function') notify(message);
   else window.alert(message);
 }));

 const cards=$$('.coupon-grid .coupon-card'),input=$('#couponSearchInput'),empty=$('#emptyState');
 // Homepage deal tiles are display-only cards here; hide/remove any injected favorite hearts.
 $$('#couponGrid .favorite-button, #popularGiftsGrid .favorite-button').forEach(button=>button.remove());
 function filter(q,category=''){let count=0;const term=(q||'').trim().toLowerCase();cards.forEach(card=>{const hay=`${card.dataset.search||''} ${card.dataset.category||''} ${card.textContent}`.toLowerCase();const match=(!term||hay.includes(term))&&(!category||(card.dataset.category||'').toLowerCase()===category.toLowerCase());card.hidden=!match;if(match)count++});if(empty)empty.hidden=count!==0}
 $('#couponSearchForm')?.addEventListener('submit',e=>{e.preventDefault();filter(input?.value||'');$('#coupons')?.scrollIntoView({behavior:'smooth'})});
 $$('.category-link[data-category]').forEach(b=>b.addEventListener('click',()=>{const category=b.dataset.category||'';if(input)input.value=category;filter(category,category);$('#coupons')?.scrollIntoView({behavior:'smooth'})}));
 const track=$('#offerTrack'),dots=$$('#carouselDots span');
 $('.carousel-arrow.prev')?.addEventListener('click',()=>track?.scrollBy({left:-(track.clientWidth*.8),behavior:'smooth'}));
 $('.carousel-arrow.next')?.addEventListener('click',()=>track?.scrollBy({left:track.clientWidth*.8,behavior:'smooth'}));
 function updateDots(){if(!track||!dots.length)return;const first=$('.offer-card',track);if(!first)return;const w=first.getBoundingClientRect().width+16;const i=Math.min(dots.length-1,Math.round(track.scrollLeft/w));dots.forEach((d,n)=>d.classList.toggle('active',n===i))}
 track?.addEventListener('scroll',()=>requestAnimationFrame(updateDots),{passive:true});
 $$('.favorite-button').forEach(b=>b.addEventListener('click',()=>{const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));notify(on?'Offer saved to your favorites.':'Offer removed from favorites.')}));
 $$('.code-button').forEach(b=>b.addEventListener('click',async()=>{const code=b.closest('.coupon-card')?.dataset.code;if(!code)return;try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unavailable');await navigator.clipboard.writeText(code);b.textContent='Copied!';notify(`Coupon code ${code} copied.`);setTimeout(()=>b.textContent='Get Code',1800)}catch(e){notify(`Use coupon code: ${code}`)}}));
 const translations={
 en:{label:'English',categories:'Categories',babyKids:'Baby & Kids',beautyHealth:'Beauty & Health',electronics:'Electronics',fashion:'Fashion',travel:'Travel',dining:'Dining',homeGarden:'Home & Garden',pets:'Pets',heroCopy:'Find coupons, offers and capture savings — all in one app.',popularOffers:'🎯 Explore Popular Offers',trending:'🔥 Hottest Trending Deals',getApp:'Get the Sheek App',firstToKnow:'Be the First to Know!',entertainment:'Discover Fun and Entertainment',blog:'From the Sheek Blog',placeholder:'Search for coupons (e.g., Walmart, fashion, travel)'},
 es:{label:'Español',categories:'Categorías',babyKids:'Bebés y niños',beautyHealth:'Belleza y salud',electronics:'Electrónica',fashion:'Moda',travel:'Viajes',dining:'Restaurantes',homeGarden:'Hogar y jardín',pets:'Mascotas',heroCopy:'Encuentra cupones, ofertas y ahorra — todo en una app.',popularOffers:'🎯 Explora ofertas populares',trending:'🔥 Ofertas más populares',getApp:'Descarga la app Sheek',firstToKnow:'¡Sé el primero en enterarte!',entertainment:'Descubre diversión y entretenimiento',blog:'Del blog de Sheek',placeholder:'Busca cupones (moda, viajes...)'},
 fr:{label:'Français',categories:'Catégories',babyKids:'Bébés et enfants',beautyHealth:'Beauté et santé',electronics:'Électronique',fashion:'Mode',travel:'Voyage',dining:'Restaurants',homeGarden:'Maison et jardin',pets:'Animaux',heroCopy:'Trouvez des coupons et économisez — dans une seule application.',popularOffers:'🎯 Offres populaires',trending:'🔥 Offres tendance',getApp:'Téléchargez Sheek',firstToKnow:'Soyez les premiers informés !',entertainment:'Découvrez le divertissement',blog:'Le blog Sheek',placeholder:'Rechercher des coupons (mode, voyage...)'},
 pt:{label:'Português',categories:'Categorias',babyKids:'Bebês e crianças',beautyHealth:'Beleza e saúde',electronics:'Eletrônicos',fashion:'Moda',travel:'Viagem',dining:'Restaurantes',homeGarden:'Casa e jardim',pets:'Animais',heroCopy:'Encontre cupons, ofertas e economize — tudo em um app.',popularOffers:'🎯 Explore ofertas populares',trending:'🔥 Ofertas em alta',getApp:'Baixe o app Sheek',firstToKnow:'Saiba antes de todo mundo!',entertainment:'Descubra diversão e entretenimento',blog:'Do blog Sheek',placeholder:'Buscar cupons (moda, viagem...)'}
 };
 $('#subscribeForm')?.addEventListener('submit',e=>{e.preventDefault();const email=$('#emailInput')?.value.trim();if(!email)return;const message=$('#formMessage');if(message)message.textContent='Thanks! Connect an email marketing service to store subscriptions.';e.currentTarget.reset();notify('Demo subscription submitted.')});

 // Category template: coupon code copy, keyword search, and offer sorting.
 $$('[data-copy-code]').forEach(button=>button.addEventListener('click',async()=>{
   const code=button.dataset.copyCode||'';
   try{await navigator.clipboard.writeText(code);button.textContent='Copied!';notify('Coupon code copied.');setTimeout(()=>button.textContent='Get Code',1700)}
   catch(err){notify('Coupon code: '+code)}
 }));
 const categorySearch=$('#couponSearchForm'), categoryInput=$('#couponSearchInput');
 categorySearch?.addEventListener('submit',e=>{
   e.preventDefault();
   const q=(categoryInput?.value||'').trim().toLowerCase();
   let shown=0;
   $$('.category-coupon-card').forEach(card=>{const visible=!q||card.textContent.toLowerCase().includes(q)||(card.dataset.merchant||'').includes(q);card.hidden=!visible;if(visible)shown++});
   const empty=$('#categoryFilterEmpty');if(empty)empty.hidden=shown>0;
   const count=$('#categoryOfferCount');if(count)count.textContent=shown;
 });
 const sort=$('#krispySort'), offerList=$('#coupon-list');
 sort?.addEventListener('change',()=>{
   const items=$$('.category-coupon-card',offerList);
   if(sort.value==='title')items.sort((a,b)=>(a.dataset.title||'').localeCompare(b.dataset.title||''));
   else if(sort.value==='newest')items.reverse();
   items.forEach(item=>offerList.appendChild(item));
 });


 // Category page favorite buttons and follow-category control.
 $$('.coupon-favorite, .follow-category').forEach(button=>button.addEventListener('click',()=>{
   const active=button.getAttribute('aria-pressed')!=='true';
   button.setAttribute('aria-pressed',String(active));
   const icon=button.querySelector('i');
   if(icon){icon.classList.toggle('fa-regular',!active);icon.classList.toggle('fa-solid',active)}
   notify(active?'Saved to your favorites.':'Removed from favorites.');
 }));




 // One shared mobile category drawer for the landing page and category pages.
 const drawer=$('#krispyCategoryDrawer'), drawerToggle=$('#categoryMenuToggle')||$('#categoryToggle');
 const drawerClose=$('#categoryDrawerClose'), drawerOverlay=$('#categoryDrawerOverlay');
 const mobileDrawerQuery=window.matchMedia('(max-width: 767px)');
 function setDrawer(open){
   if(!drawer||!drawerToggle||!drawerOverlay)return;
   if(!mobileDrawerQuery.matches){open=false;return;}
   drawer.classList.toggle('is-open',open);
   drawerOverlay.classList.toggle('is-visible',open);
   drawerOverlay.hidden=!open;
   drawer.setAttribute('aria-hidden',String(!open));
   drawerToggle.setAttribute('aria-expanded',String(open));
   drawerToggle.setAttribute('aria-label',open?'Close categories':'Open categories');
   document.body.classList.toggle('krispy-drawer-open',open);
   if(open)drawerClose?.focus();
 }
 drawerToggle?.addEventListener('click',()=>{
   if(!mobileDrawerQuery.matches)return;
   setDrawer(!drawer.classList.contains('is-open'));
 });
 drawerClose?.addEventListener('click',()=>setDrawer(false));
 drawerOverlay?.addEventListener('click',()=>setDrawer(false));
 drawer?.querySelectorAll('.sidebar-category-link').forEach(link=>link.addEventListener('click',()=>setDrawer(false)));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')setDrawer(false)});
 mobileDrawerQuery.addEventListener?.('change',()=>setDrawer(false));

 // Advanced category filters: OR within each facet, AND between facets.
 const filterCards=$$('.category-coupon-card'), filterInputs=$$('#categoryFilters input[data-filter]');
 const merchantSearch=$('#merchantFilter'), clearFilters=$('#clearAllFilters');
 const filterEmpty=$('#categoryFilterEmpty'), filterNote=$('#filterResultsNote');
 function selectedValues(group){
   return filterInputs.filter(i=>i.dataset.filter===group&&i.checked).map(i=>i.value);
 }
 function runCategoryFilters(){
   const query=(categoryInput?.value||'').trim().toLowerCase();
   const merchantTerm=(merchantSearch?.value||'').trim().toLowerCase();
   const selected={type:selectedValues('type'),discount:selectedValues('discount'),brand:selectedValues('brand'),availability:selectedValues('availability')};
   let visible=0;
   filterCards.forEach(card=>{
     const text=(card.textContent+' '+(card.dataset.title||'')).toLowerCase();
     const merchant=(card.dataset.merchant||'').toLowerCase();
     const type=card.dataset.type||'online';
     const discount=Number(card.dataset.discount||0);
     const availability=[];
     if(card.dataset.verified==='verified')availability.push('verified');
     if(card.dataset.shipping==='shipping')availability.push('shipping');
     if(card.dataset.added==='today')availability.push('today');
     const matchesQuery=!query||text.includes(query)||merchant.includes(query);
     const matchesMerchant=!merchantTerm||merchant.includes(merchantTerm)||text.includes(merchantTerm);
     const matchesType=!selected.type.length||selected.type.includes(type);
     const matchesDiscount=!selected.discount.length||selected.discount.some(v=>discount>=Number(v));
     const matchesBrand=!selected.brand.length||selected.brand.some(v=>merchant.includes(v)||text.includes(v));
     const matchesAvailability=!selected.availability.length||selected.availability.every(v=>availability.includes(v));
     const show=matchesQuery&&matchesMerchant&&matchesType&&matchesDiscount&&matchesBrand&&matchesAvailability;
     card.hidden=!show;if(show)visible++;
   });
   if(filterEmpty)filterEmpty.hidden=visible!==0;
   if(filterNote)filterNote.textContent=`Showing ${visible} of ${filterCards.length} offers`;
   const count=$('#categoryOfferCount');if(count)count.textContent=visible;
 }
 filterInputs.forEach(input=>input.addEventListener('change',runCategoryFilters));
 merchantSearch?.addEventListener('input',runCategoryFilters);
 clearFilters?.addEventListener('click',()=>{
   filterInputs.forEach(input=>input.checked=false);
   if(merchantSearch)merchantSearch.value='';
   if(categoryInput)categoryInput.value='';
   runCategoryFilters();
 });
 // Collapsible filter groups, with accessible expanded state.
 $$('.filter-group-toggle').forEach(button=>button.addEventListener('click',()=>{
   const expanded=button.getAttribute('aria-expanded')==='true';
   button.setAttribute('aria-expanded',String(!expanded));
   const options=button.nextElementSibling;
   if(options)options.hidden=expanded;
 }));

})();

// Terms page search: filter the sections rendered in the static policy page.
(()=>{const form=document.getElementById('termsSearchForm'),input=document.getElementById('termsSearch'),sections=[...document.querySelectorAll('[data-terms-section]')],noResults=document.getElementById('termsNoResults');if(!form||!input)return;function filter(){const q=(input.value||'').trim().toLowerCase();let count=0;sections.forEach(section=>{const show=!q||section.textContent.toLowerCase().includes(q);section.hidden=!show;if(show)count++});if(noResults)noResults.classList.toggle('is-visible',count===0)}form.addEventListener('submit',event=>{event.preventDefault();filter()});input.addEventListener('input',filter)})();
