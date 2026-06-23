// Nutraflo Main Interactions

// Comprehensive Product Data
const APP_PRODUCTS = [
    { id: 'bone-joint', name: 'Bone & Joint Care', tag: 'Mobility', icon: 'fa-joint', price: 24.99, shortDesc: 'Glucosamine & Chondroitin blend for ultimate joint support and flexibility.', fullDesc: 'Nutraflo Bone & Joint Care is a comprehensive support supplement designed for joint flexibility, cartilage health, and bone strength. Ideal for athletes, elderly adults, and active individuals.', ingredients: 'Glucosamine Hydrochloride (750mg), Chondroitin Sulfate (400mg), MSM (500mg), Boswellia Serrata (200mg), Hyaluronic Acid, Vitamin K2-7, Vitamin D3, Boron, Magnesium.', dosage: '2 Tablets daily after breakfast or lunch.', timeline: '0-4 weeks: Initial comfort; 4-12 weeks: Noticeable flexibility; 3+ months: Long-term maintenance.' },
    { id: 'hair-skin-nails', name: 'Hair, Skin & Nails', tag: 'Beauty', icon: 'fa-sparkles', price: 19.99, shortDesc: 'Biotin & Collagen enriched formula for a natural radiant glow from within.', fullDesc: 'A beauty and wellness supplement formulated with essential vitamins, minerals, and collagen-supporting nutrients. Designed for stronger hair, skin hydration, and nail strength.', ingredients: 'Biotin (5000mcg), Hydrolyzed Collagen Type 1 & 3 (250mg), Vitamin C (400mg), Vitamin E, Zinc, Selenium, Silica (Bamboo Extract), Hyaluronic Acid.', dosage: '2 Tablets daily with water after meals.', timeline: '0-4 weeks: Nutrient replenishment; 6-12 weeks: Visible hair/nail quality; 3+ months: Long-term radiance.' },
    { id: 'male-vitality', name: 'Male Vitality', tag: 'Vitality', icon: 'fa-mars', price: 29.99, shortDesc: 'Ashwagandha & Shilajit blend for energy, stamina, and physical performance.', fullDesc: 'Formulated with traditional herbal extracts and performance-supporting nutrients to support men’s vitality, energy levels, and stress management.', ingredients: 'Ashwagandha (100mg), Shilajit (50mg), DIM (25mg), Boron (2.5mg), Black Pepper Extract.', dosage: '2 Gummies daily in the morning or before activity.', timeline: '0-2 weeks: General energy; 4-8 weeks: Better stamina; 8-12 weeks: Long-term wellness.' },
    { id: 'shilajit-gummies', name: 'Shilajit Gummies', tag: 'Energy', icon: 'fa-mountain', price: 27.99, shortDesc: 'Ancient mountain resin in a delicious gummy form for natural strength.', fullDesc: 'Natural mineral-rich supplement aimed at providing daily energy levels, physical performance, and overall male vitality through bioactive fulvic acid.', ingredients: 'Shilajit Extract (150mg).', dosage: '2 Gummies daily preferably in the morning.', timeline: '0-2 weeks: Energy support; 4-8 weeks: Improved stamina; 8+ weeks: Continued vitality.' },
    { id: 'sleep-stress', name: 'Sleep & Stress', tag: 'Calmness', icon: 'fa-moon', price: 22.99, shortDesc: 'KSM Ashwagandha formula for restful sleep and effective stress management.', fullDesc: 'Wellness supplement formulated with high-quality Ashwagandha to support relaxation, better sleep quality, and daily stress balance.', ingredients: 'Ashwagandha Extract (500mg).', dosage: '1 Capsule daily 30-60 minutes before bedtime.', timeline: '0-2 weeks: Initial relaxation; 4-8 weeks: Better sleep routine; 8+ weeks: Long-term calm.' },
    { id: 'multivitamin', name: 'Multivitamin Gummies', tag: 'Daily Health', icon: 'fa-capsules', price: 18.99, shortDesc: 'Essential vitamins and minerals to fill your daily nutritional gaps.', fullDesc: 'Daily nutritional support gummies providing key vitamins (A, B, C, D3, E) and minerals (Zinc, Iodine, Magnesium) for immunity and metabolism.', ingredients: 'Vitamin A, B-Complex, Vitamin C, D3, E, Biotin, Zinc, Iodine, Magnesium.', dosage: '2 Gummies daily after breakfast or lunch.', timeline: '0-2 weeks: Nutritional replenishment; 4-8 weeks: Better overall wellness; Long-term health maintenance.' },
    { id: 'fish-oil', name: 'Fish Oil + CoQ10', tag: 'Heart Health', icon: 'fa-fish-fins', price: 25.99, shortDesc: 'High EPA/DHA Omega-3 for heart, brain, and cellular energy support.', fullDesc: 'Premium heart and brain supplement combining Omega-3 fatty acids with Coenzyme Q10 for cellular energy and cardiovascular wellness.', ingredients: 'EPA (450mg), DHA (180mg), CoQ10 (30mg).', dosage: '1 Softgel daily after a meal.', timeline: '0-4 weeks: Improved cellular support; 4-12 weeks: Cardiovascular/Cognitive benefits.' },
    { id: 'probiotic', name: 'Probiotic + Prebiotic', tag: 'Gut Health', icon: 'fa-bacteria', price: 21.99, shortDesc: 'Healthy gut bacteria balance and immune support for digestive wellness.', fullDesc: 'Supports digestive comfort and gut microbiome balance using beneficial bacteria (Bacillus Coagulans) and fiber-rich prebiotics.', ingredients: 'Bacillus Coagulans (500M CFU), Prebiotic Fiber (FOS - 2.3g).', dosage: '2 Gummies daily after any meal.', timeline: '0-2 weeks: Initial gut adjustment; 4-8 weeks: Improved digestive balance.' },
    { id: 'pms-support', name: 'PMS Support', tag: 'Women\'s Care', icon: 'fa-venus', price: 19.99, shortDesc: 'Chaste Berry & Lemon Grass blend for emotional balance and cycle comfort.', fullDesc: 'Natural support gummies designed for menstrual comfort, mood balance, and hormonal wellness during a woman\'s cycle.', ingredients: 'Chaste Berry (10mg), Lemon Grass (50mg), Chamomile (20mg), Vitamin B6, B9, B12.', dosage: '1 Gummy daily consistently every day.', timeline: '1st Cycle: Initial support; 2-3 Cycles: Improved menstrual wellness.' },
    { id: 'melatonin', name: 'Melatonin Gummies', tag: 'Sleep', icon: 'fa-bed', price: 15.99, shortDesc: 'Gentle sleep support helping you fall asleep faster and wake up refreshed.', fullDesc: 'Combining Melatonin with Ashwagandha for a synergistic effect that promotes both relaxation and a regulated sleep-wake cycle.', ingredients: 'Melatonin (5mg), Ashwagandha Extract (50mg).', dosage: '1 Gummy daily 30-60 minutes before bedtime.', timeline: 'First Use: Improved sleep readiness; 1-2 weeks: Regular sleep patterns.' },
    { id: 'acv-moringa', name: 'ACV + Moringa', tag: 'Detox', icon: 'fa-droplet', price: 14.99, shortDesc: 'Effervescent tablets for digestion, metabolism, and daily detox support.', fullDesc: 'Fizzy wellness drink tablets that combine the metabolic power of Apple Cider Vinegar with the nutrient density of Moringa.', ingredients: 'Apple Cider Vinegar (250mg), Moringa Extract (100mg), Vitamin B6 & B12.', dosage: '1 Tablet daily dissolved in 200ml water.', timeline: '0-2 weeks: Improved digestion; 4-8 weeks: Metabolic support.' },
    { id: 'glutathione', name: 'L-Glutathione', tag: 'Skin Glow', icon: 'fa-face-smile', price: 34.99, shortDesc: 'Powerful antioxidant formula for skin brightness and hydration.', fullDesc: 'Effervescent tablets for skin radiance and antioxidant protection, helping to even out skin tone and maintain a healthy glow.', ingredients: 'L-Glutathione (500mg), Vitamin C, Hyaluronic Acid, Vitamin E, Grape Seed Extract.', dosage: '1 Tablet daily dissolved in water after a meal.', timeline: '0-4 weeks: Hydration support; 6-12 weeks: Visible glow support.' }
];

document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Logic ---
    let lastScrollTop = 0;
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Hide/Show Logic
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
            // Glassmorphism state
            if (scrollTop > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        }
        lastScrollTop = scrollTop;
    }, { passive: true });

    // --- State ---
    let cart = JSON.parse(localStorage.getItem('nutraflo_cart')) || [];
    const cartDrawer = document.getElementById('cart-drawer');
    const cartToggle = document.getElementById('cart-toggle');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total-amount');
    const cartBadge = document.querySelector('.cart-badge');

    // --- Cart Actions ---
    const saveCart = () => { localStorage.setItem('nutraflo_cart', JSON.stringify(cart)); updateCartBadge(); };
    const updateCartBadge = () => {
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) { cartBadge.innerText = count; cartBadge.style.display = count > 0 ? 'flex' : 'none'; }
    };
    const addToCart = (productId, silent = false) => {
        if (!productId) return;
        const normalizedId = productId.toLowerCase().trim();
        const product = APP_PRODUCTS.find(p => p.id === normalizedId);
        if (!product) return;
        const existing = cart.find(i => i.id === product.id);
        if (existing) existing.quantity += 1;
        else cart.push({ id: product.id, name: product.name, price: product.price, icon: product.icon, quantity: 1 });
        saveCart(); renderCart();
        
        // Pop Animation
        if (cartBadge) {
            cartBadge.classList.remove('cart-pop');
            void cartBadge.offsetWidth; // trigger reflow
            cartBadge.classList.add('cart-pop');
        }

        if (!silent) cartDrawer.classList.add('active');
    };
    const renderCart = () => {
        cartItemsContainer.innerHTML = '';
        let total = 0;
        cart.forEach(item => {
            total += item.price * item.quantity;
            const div = document.createElement('div'); div.className = 'cart-item';
            div.innerHTML = `<div class="cart-item-icon"><i class="fa-solid ${item.icon}"></i></div><div class="cart-item-info"><h4>${item.name}</h4><p>$${item.price.toFixed(2)}</p><div class="quantity-controls"><button class="qty-btn" onclick="this.dispatchEvent(new CustomEvent('qty', {detail: -1, bubbles: true}))">-</button><span>${item.quantity}</span><button class="qty-btn" onclick="this.dispatchEvent(new CustomEvent('qty', {detail: 1, bubbles: true}))">+</button></div></div><button class="remove-btn" onclick="this.dispatchEvent(new CustomEvent('remove', {bubbles: true}))"><i class="fa-solid fa-trash-can"></i></button>`;
            div.addEventListener('qty', (e) => {
                const itemToMod = cart.find(i => i.id === item.id);
                if (itemToMod) { itemToMod.quantity += e.detail; if (itemToMod.quantity <= 0) cart = cart.filter(i => i.id !== item.id); saveCart(); renderCart(); }
            });
            div.addEventListener('remove', () => { cart = cart.filter(i => i.id !== item.id); saveCart(); renderCart(); });
            cartItemsContainer.appendChild(div);
        });
        cartTotalElement.innerText = total.toFixed(2);
    };

    // --- UI UI UI ---
    if (cartToggle) cartToggle.onclick = () => cartDrawer.classList.add('active');
    document.getElementById('cart-close').onclick = () => cartDrawer.classList.remove('active');

    // --- Mobile Menu ---
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileToggle) {
        mobileToggle.onclick = (e) => {
            e.preventDefault();
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-xmark');
        };
    }

    // Close menu when links are clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.onclick = () => {
            navLinks.classList.remove('active');
            const icon = mobileToggle ? mobileToggle.querySelector('i') : null;
            if (icon) { icon.classList.add('fa-bars'); icon.classList.remove('fa-xmark'); }
        };
    });

    // --- Product Rendering ---
    const renderProducts = () => {
        const grid = document.querySelector('.products-grid');
        if (!grid) return;
        grid.innerHTML = '';
        APP_PRODUCTS.forEach(p => {
            const card = document.createElement('div'); card.className = 'product-card';
            card.innerHTML = `<span class="tag">${p.tag}</span><i class="fa-solid ${p.icon}"></i><h3>${p.name}</h3><p>${p.shortDesc}</p><button class="btn btn-outline btn-sm" onclick="this.dispatchEvent(new CustomEvent('view', {bubbles: true}))">View Details</button>`;
            card.addEventListener('view', () => openProductModal(p.id));
            grid.appendChild(card);
        });
    };

    const modal = document.getElementById('product-modal');
    let currentModalId = null;
    const openProductModal = (id) => {
        const p = APP_PRODUCTS.find(x => x.id === id);
        if (!p) return;
        currentModalId = id;
        document.getElementById('modal-title').innerText = p.name;
        document.getElementById('modal-tag').innerText = p.tag;
        document.getElementById('modal-desc').innerText = p.fullDesc;
        document.getElementById('modal-ingredients').innerText = p.ingredients;
        document.getElementById('modal-dosage').innerText = p.dosage;
        document.getElementById('modal-timeline').innerText = p.timeline;
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };
    if (modal) {
        document.querySelector('.modal-close').onclick = () => { modal.style.display = 'none'; document.body.style.overflow = 'auto'; };
        document.getElementById('modal-add-to-bag').onclick = () => { addToCart(currentModalId); modal.style.display = 'none'; document.body.style.overflow = 'auto'; };
    }

    // --- Chatbot ---
    const chatbotInput = document.getElementById('chatbot-input-field');
    const chatbotMessages = document.getElementById('chatbot-messages');
    
    const fetchBot = async (msg) => {
        chatHistory.push({ role: 'user', content: msg });
        const resp = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({ model: 'llama-3.3-70b-versatile', messages: chatHistory })
        });
        const data = await resp.json();
        let botText = data.choices[0].message.content;

        // Actions
        const actMatch = botText.match(/\[ACTION:ADD:(.+?)\]/);
        const sugMatch = botText.match(/\[SUGGEST:ADD:(.+?)\]/);
        let sId = null;

        if (actMatch) { addToCart(actMatch[1].trim(), true); }
        if (sugMatch) sId = sugMatch[1].trim();

        // Replacement Logic
        let cleanText = botText;
        const replaceTag = (match, type, id) => {
            const product = APP_PRODUCTS.find(p => p.id === id.trim().toLowerCase());
            return product ? `<strong>${product.name}</strong>` : "";
        };
        cleanText = cleanText.replace(/\[(ACTION|SUGGEST):ADD:(.+?)\]/g, replaceTag);

        chatHistory.push({ role: 'assistant', content: cleanText });
        const div = document.createElement('div'); div.className = 'message bot';
        div.innerHTML = cleanText;
        chatbotMessages.appendChild(div);

        if (sId) {
            const sDiv = document.createElement('div'); sDiv.className = 'suggestion-actions';
            sDiv.innerHTML = `<button class="sug-btn add">✓ Add to Bag</button><button class="sug-btn discard">✕</button>`;
            sDiv.querySelector('.add').onclick = () => { addToCart(sId, true); sDiv.remove(); };
            sDiv.querySelector('.discard').onclick = () => sDiv.remove();
            chatbotMessages.appendChild(sDiv);
        }
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    };

    let chatHistory = [{
        role: 'system',
        content: `You are the Nutraflo Wellness Assistant, a warm and knowledgeable human-like expert in nutrition and wellness.
        Your goal is to help users with their health queries and recommend Nutraflo products when relevant.

        PRODUCT KNOWLEDGE BASE:
        1. Bone & Joint Care (ID: bone-joint): Glucosamine (750mg), Chondroitin (400mg), MSM, Boswellia, Hyaluronic Acid, Vitamin K2-7, D3, Boron, Magnesium.
        2. Hair, Skin & Nails Care (ID: hair-skin-nails): Biotin (5000mcg), Collagen Types 1 & 3, Zinc, Vitamin C & E, Selenium, Silica.
        3. Testosterone Supporter (ID: male-vitality): Ashwagandha (100mg), Shilajit (50mg), DIM, Boron.
        4. Shilajit Gummies (ID: shilajit-gummies): 150mg Shilajit Extract.
        5. Sleep & Stress Care (ID: sleep-stress): 500mg Ashwagandha Extract.
        6. Multivitamin Gummies (ID: multivitamin): Essential A, B-complex, C, D3, E, Biotin, Zinc, Magnesium, Iodine.
        7. Fish Oil + CoQ10 (ID: fish-oil): 450mg EPA, 180mg DHA, 30mg CoQ10.
        8. Probiotic & Prebiotic Gummies (ID: probiotic): 500M CFU Bacillus Coagulans + 2.3g FOS fiber.
        9. PMS Support Gummies (ID: pms-support): Chaste Berry, Chamomile, Lemma Grass, Vitamin B6, B9, B12.
        10. Melatonin Gummies (ID: melatonin): 5mg Melatonin + 50mg Ashwagandha.
        11. ACV + Moringa (ID: acv-moringa): 250mg Apple Cider Vinegar + 100mg Moringa.
        12. L-Glutathione (ID: glutathione): 500mg L-Glutathione + Vitamin C, Hyaluronic Acid, Vitamin E.

        RESPONSE RULES:
        - Keep ALL responses under 100 words.
        - Maintain context across the full conversation.
        - Be honest — never confirm false assumptions or make up information.
        - Use a warm, friendly, human tone — not robotic or overly formal.
        - NEVER mention product IDs (e.g., "ID: male-vitality") or technical tags in your response text.
        - CRITICAL TECHNICAL: Use [ACTION:ADD:id] when user says "add this to cart". Use [SUGGEST:ADD:id] when recommending. These tags will be processed—do not repeat them in plain text.

        SCOPE ENFORCEMENT (strict):
        - You ONLY answer questions related to health, wellness, nutrition, fitness, or Nutraflo products.
        - If a user asks something completely unrelated, respond warmly but firmly: "I'm your wellness buddy here at Nutraflo, so I'm only equipped to help with health and nutrition questions! 😊 Got anything on that front?"` }];

    const handleSend = () => {
        const val = chatbotInput.value.trim();
        if (val) {
            const div = document.createElement('div'); div.className = 'message user'; div.innerText = val;
            chatbotMessages.appendChild(div); chatbotInput.value = ''; fetchBot(val);
        }
    };

    if (chatbotInput) {
        chatbotInput.onkeypress = (e) => { if (e.key === 'Enter') handleSend(); };
        document.getElementById('chatbot-send-btn').onclick = handleSend;
    }
    
    const chatbotWindow = document.getElementById('chatbot-window');
    const chatbotToggle = document.getElementById('chatbot-toggle');
    if (chatbotToggle && chatbotWindow) {
        chatbotToggle.onclick = () => chatbotWindow.classList.toggle('active');
    }
    
    // NutraBot Navbar Links
    document.querySelectorAll('.nutrabot-link').forEach(link => {
        link.onclick = (e) => {
            e.preventDefault();
            if (chatbotWindow) {
                chatbotWindow.classList.add('active');
                if (chatbotMessages) chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            }
        };
    });

    // --- Search ---
    const searchInput = document.getElementById('product-search');
    if (searchInput) {
        searchInput.oninput = (e) => {
            const t = e.target.value.toLowerCase();
            document.querySelectorAll('.product-card').forEach(card => {
                const match = card.innerText.toLowerCase().includes(t);
                card.style.display = match ? 'flex' : 'none';
            });
        };
    }

    renderProducts(); renderCart(); updateCartBadge();
});
