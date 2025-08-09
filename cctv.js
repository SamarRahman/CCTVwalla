 /* Sample product data */
    const products = [
      {id:8, title:'Ahuja 5MP', brand:'Ahuja', type:'IP', resolution:'5MP', night:true, price:5999, rating:4.5, img:'ajhua.webp', desc:'Professional-grade IP camera with PoE support.'},
      {id:1, title:'Trueview Dome Pro 2K', brand:'Trueview', type:'Dome', resolution:'2K (4MP)', night:true, price:3999, rating:4.4, img:'trueview 4mp.jpg', desc:'Compact indoor/outdoor dome camera with weatherproof housing.'},
      {id:2, title:'Trueview 3+3Mp 4G Mini Pt Solar Powered Security Camera,', brand:'Trueview', type:'Bullet', resolution:'4K (3+3MP)', night:true, price:8499, rating:4.8, img:'trueview_solar .webp', desc:'Trueview 3+3Mp 4G Mini Pt Solar Powered Linkage Security Camera, 1296p Advanced CCTV Surveillance Solution, Outdoor Camera, Water Proof, 2 Way Talk.'},
      {id:3, title:'CamMini 1080p', brand:'SafeEye', type:'Mini', resolution:'1080p (2MP)', night:false, price:2499, rating:4.1, img:'cammini 1080p.jpg', desc:'Affordable mini camera for indoor use.'},
      {id:4, title:'PTZ Voyager', brand:'OrbitCam', type:'PTZ', resolution:'4K (8MP)', night:true, price:29999, rating:4.7, img:'ptz.webp',desc:'Motorized PTZ camera with 30x zoom.'},
      {id:5, title:'Wireless HomeCam', brand:'HomeGuard', type:'Wireless', resolution:'1080p (2MP)', night:true, price:3499, rating:4.2, img:'homeguard.jpg', desc:'Battery-powered wireless camera with two-way audio.'},
      {id:6, title:'IP Pro 5MP', brand:'conceptPro', type:'IP', resolution:'5MP', night:true, price:5999, rating:4.5, img:'conceptpro.webp', desc:'Professional-grade IP camera with PoE support.'},
      {id:7, title:'CP plus Pro 5MP', brand:'CPPLUS', type:'IP', resolution:'5MP', night:true, price:5999, rating:4.5, img:'cpplus.webp', desc:'Professional-grade IP camera with PoE support.'}
    ];

    // state
    let state = {filters:{brands:[],types:[],res:[],night:null,minPrice:null,maxPrice:null},sort:'new',query:'',cart:{}};

    /* --- init UI --- */
    const brandsEl = document.getElementById('brands');
    const typesEl = document.getElementById('types');
    const resEl = document.getElementById('resolutions');
    const productGrid = document.getElementById('productGrid');
    const resultCount = document.getElementById('resultCount');
    const cartCount = document.getElementById('cartCount');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartItemsEl = document.getElementById('cartItems');
    const cartTotalEl = document.getElementById('cartTotal');

    // derive unique filters
    const unique = (arr, key)=>[...new Set(arr.map(x=>x[key]))];
    const brandList = unique(products,'brand');
    const typeList = unique(products,'type');
    const resList = unique(products,'resolution');

    function buildCheckboxList(container, items, kind){
      container.innerHTML = items.map(i=>`<label class="checkbox"><input type="checkbox" data-kind="${kind}" value="${i}"> ${i}</label>`).join('');
    }
    buildCheckboxList(brandsEl, brandList, 'brand');
    buildCheckboxList(typesEl, typeList, 'type');
    buildCheckboxList(resEl, resList, 'res');

    // product rendering
    function renderProducts(){
      let list = products.slice();
      // search
      if(state.query) list = list.filter(p=> (p.title+p.brand+p.type+p.resolution+p.desc).toLowerCase().includes(state.query.toLowerCase()));
      // brand filter
      if(state.filters.brands.length) list = list.filter(p=>state.filters.brands.includes(p.brand));
      if(state.filters.types.length) list = list.filter(p=>state.filters.types.includes(p.type));
      if(state.filters.res.length) list = list.filter(p=>state.filters.res.includes(p.resolution));
      if(state.filters.night!==null) list = list.filter(p=>p.night===state.filters.night);
      if(state.filters.minPrice!=null) list = list.filter(p=>p.price>=state.filters.minPrice);
      if(state.filters.maxPrice!=null) list = list.filter(p=>p.price<=state.filters.maxPrice);

      // sort
      if(state.sort==='price-asc') list.sort((a,b)=>a.price-b.price);
      if(state.sort==='price-desc') list.sort((a,b)=>b.price-a.price);
      if(state.sort==='rating') list.sort((a,b)=>b.rating-a.rating);
      if(state.sort==='new') list.sort((a,b)=>b.id-b.id); // demo: original order

      resultCount.textContent = list.length;

      productGrid.innerHTML = list.map(p=>`
        <article class="card" data-id="${p.id}">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <h3>${p.title}</h3>
          <div style="color:var(--muted);font-size:13px">${p.brand} • ${p.type}</div>
          <div style="margin-top:8px">₹ ${p.price.toLocaleString()}</div>
          <div class="price-row">
            <button class="btn btn-outline" data-action="view" data-id="${p.id}">View</button>
            <button class="btn" data-action="add" data-id="${p.id}" style="background:var(--accent);color:#fff">Add</button>
          </div>
        </article>
      `).join('');
    }

    renderProducts();

    // search handlers
    document.getElementById('searchInput').addEventListener('input', e=>{state.query=e.target.value;renderProducts()});
    document.getElementById('sortSelect').addEventListener('change', e=>{state.sort=e.target.value;renderProducts()});

    // filters
    document.querySelectorAll('input[data-kind]').forEach(cb=>cb.addEventListener('change', e=>{
      const kind = e.target.dataset.kind;
      const val = e.target.value;
      const listKey = kind==='brand'?'brands':kind==='type'?'types':'res';
      if(e.target.checked) state.filters[listKey].push(val); else state.filters[listKey] = state.filters[listKey].filter(x=>x!==val);
      renderProducts();
    }));

    document.getElementById('nightVisionCheck').addEventListener('change', e=>{
      state.filters.night = e.target.checked?true:null;
      renderProducts();
    });

    document.getElementById('applyPrice').addEventListener('click', ()=>{
      const min = parseInt(document.getElementById('minPrice').value)||null;
      const max = parseInt(document.getElementById('maxPrice').value)||null;
      state.filters.minPrice = min; state.filters.maxPrice = max; renderProducts();
    });

    document.getElementById('clearFilters').addEventListener('click', ()=>{state.filters={brands:[],types:[],res:[],night:null,minPrice:null,maxPrice:null};document.querySelectorAll('input[type=checkbox]').forEach(i=>i.checked=false);document.getElementById('minPrice').value='';document.getElementById('maxPrice').value='';renderProducts();});

    // product view modal
    const modal = document.getElementById('productModal');
    function openModal(id){
      const p = products.find(x=>x.id==id);
      document.getElementById('modalImg').src = p.img;
      document.getElementById('modalTitle').textContent = p.title;
      document.getElementById('modalBrand').textContent = p.brand + ' • ' + p.type;
      document.getElementById('modalDesc').textContent = p.desc;
      document.getElementById('modalRes').textContent = p.resolution;
      document.getElementById('modalNight').textContent = p.night? 'Yes':'No';
      document.getElementById('modalPrice').textContent = p.price.toLocaleString();
      modal.classList.add('open'); modal.setAttribute('aria-hidden','false');
      document.getElementById('addToCartModal').dataset.id = id;
    }
    function closeModal(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');}
    productGrid.addEventListener('click', e=>{
      const act = e.target.dataset.action;
      const id = e.target.dataset.id;
      if(act==='view') openModal(id);
      if(act==='add') addToCart(parseInt(id));
    });
    document.getElementById('closeModal').addEventListener('click', closeModal);
    modal.addEventListener('click', e=>{ if(e.target===modal) closeModal(); });

    document.getElementById('addToCartModal').addEventListener('click', e=>{ addToCart(parseInt(e.target.dataset.id)); closeModal(); });

    // cart logic
    function loadCart(){
      try{state.cart = JSON.parse(localStorage.getItem('cctv_cart')||'{}');}catch(e){state.cart={}}; updateCartUI();
    }
    function saveCart(){localStorage.setItem('cctv_cart',JSON.stringify(state.cart)); updateCartUI();}
    function addToCart(id){ const key = String(id); state.cart[key] = (state.cart[key]||0)+1; saveCart(); }
    function removeFromCart(id){ delete state.cart[String(id)]; saveCart(); }
    function changeQty(id, qty){ if(qty<=0) removeFromCart(id); else {state.cart[String(id)] = qty; saveCart();} }

    function updateCartUI(){
      const entries = Object.entries(state.cart);
      cartCount.textContent = entries.reduce((s,[_,q])=>s+q,0);
      cartItemsEl.innerHTML = entries.map(([id,q])=>{
        const p = products.find(x=>x.id==id);
        return `<div class="cart-item"><img src="${p.img}" /><div style="flex:1"><div>${p.title}</div><div style="color:var(--muted)">₹ ${p.price.toLocaleString()}</div></div><div style="text-align:right"><input type="number" min="0" value="${q}" data-id="${id}" style="width:64px;margin-bottom:6px"/><br/><button class="btn btn-outline" data-remove="${id}">Remove</button></div></div>`;
      }).join('') || '<div style="color:var(--muted)">Cart is empty</div>';

      const total = entries.reduce((s,[id,q])=>{ const p = products.find(x=>x.id==id); return s + (p.price * q); },0);
      cartTotalEl.textContent = total.toLocaleString();
    }

    // cart drawer handlers
    document.getElementById('openCart').addEventListener('click', ()=>{cartDrawer.classList.add('open');});
    document.getElementById('closeCart').addEventListener('click', ()=>{cartDrawer.classList.remove('open');});
    document.getElementById('clearCart').addEventListener('click', ()=>{state.cart={};saveCart();});
    cartItemsEl.addEventListener('click', e=>{ if(e.target.dataset.remove) { removeFromCart(e.target.dataset.remove); } });
    cartItemsEl.addEventListener('change', e=>{ if(e.target.matches('input[type=number]')) changeQty(e.target.dataset.id, parseInt(e.target.value)||0); });

    document.getElementById('checkoutBtn').addEventListener('click', ()=>{
      alert('Checkout demo — integrate with backend or payment gateway to complete orders.');
    });

    // click outside to close cart
    document.addEventListener('click', e=>{
      if(!cartDrawer.contains(e.target) && !document.getElementById('openCart').contains(e.target) && cartDrawer.classList.contains('open')){
        //cartDrawer.classList.remove('open');
      }
    });

    // initial load
    loadCart();

    // delegate view button from product modal and grid
    document.addEventListener('click', e=>{
      if(e.target.dataset && e.target.dataset.id && e.target.dataset.action==='view') openModal(e.target.dataset.id);
    });
