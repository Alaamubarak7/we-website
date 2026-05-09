// ====== RECIPES DATABASE ======
const recipesDB = {
    // Margherita Pizza (video: vcfNpDtVqOw)
    'vcfNpDtVqOw': {
        title: 'Margherita Pizza',
        category: 'Italian',
        time: 30,
        calories: 320,
        servings: 4,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1400',
        ingredients: [
            { name: 'cups flour', base: 2, unit: 'cups' },
            { name: 'cup tomato sauce', base: 1, unit: 'cup' },
            { name: 'g mozzarella', base: 200, unit: 'g' },
            { name: 'tbsp olive oil', base: 2, unit: 'tbsp' },
            { name: 'tsp yeast', base: 1, unit: 'tsp' },
            { name: 'basil leaves', base: 5, unit: 'leaves' }
        ],
        steps: [
            { title_en: 'Prepare the dough', title_ar: 'تحضير العجين', desc_en: 'Mix flour, yeast, salt, and olive oil. Knead for 10 minutes until smooth.', desc_ar: 'اخلط الدقيق، الخميرة، الملح وزيت الزيتون. اعجن لمدة 10 دقائق حتى تصبح ناعمة.' },
            { title_en: 'Make the sauce', title_ar: 'تحضير الصلصة', desc_en: 'Blend tomatoes with garlic, basil, and olive oil. Season with salt and pepper.', desc_ar: 'اخلط الطماطم مع الثوم والريحان وزيت الزيتون. تبّل بالملح والفلفل.' },
            { title_en: 'Assemble the pizza', title_ar: 'تجميع البيتزا', desc_en: 'Spread sauce on dough, add mozzarella cheese and fresh basil leaves.', desc_ar: 'افرد الصلصة على العجين، أضف جبن الموزاريلا وأوراق الريحان الطازجة.' },
            { title_en: 'Bake', title_ar: 'الخبز', desc_en: 'Bake at 220°C for 15-20 minutes until golden and crispy.', desc_ar: 'اخبز على درجة حرارة 220 مئوية لمدة 15-20 دقيقة حتى يصبح ذهبياً ومقرمشاً.' }
        ],
        nutrition: [
            { nutrient: 'Calories', amount: '320 kcal' },
            { nutrient: 'Protein', amount: '12g' },
            { nutrient: 'Carbs', amount: '45g' },
            { nutrient: 'Fat', amount: '10g' },
            { nutrient: 'Fiber', amount: '3g' },
            { nutrient: 'Sugar', amount: '5g' }
        ]
    },
    // Fresh Garden Salad (video: jh43NWgSd1s)
    'jh43NWgSd1s': {
        title: 'Fresh Garden Salad',
        category: 'Healthy',
        time: 15,
        calories: 150,
        servings: 4,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=1400',
        ingredients: [
            { name: 'cups lettuce', base: 4, unit: 'cups' },
            { name: 'cherry tomatoes', base: 10, unit: 'pieces' },
            { name: 'cucumber', base: 1, unit: 'piece' },
            { name: 'tbsp olive oil', base: 2, unit: 'tbsp' },
            { name: 'lemon juice', base: 1, unit: 'tbsp' },
            { name: 'salt and pepper', base: 1, unit: 'to taste' }
        ],
        steps: [
            { title_en: 'Wash vegetables', title_ar: 'غسل الخضروات', desc_en: 'Wash all vegetables thoroughly.', desc_ar: 'اغسل جميع الخضروات جيداً.' },
            { title_en: 'Chop ingredients', title_ar: 'تقطيع المكونات', desc_en: 'Chop lettuce, cucumber, and tomatoes into bite-sized pieces.', desc_ar: 'قطع الخس والخيار والطماطم إلى قطع صغيرة.' },
            { title_en: 'Mix dressing', title_ar: 'تحضير الصلصة', desc_en: 'Whisk olive oil, lemon juice, salt and pepper.', desc_ar: 'اخفق زيت الزيتون وعصير الليمون والملح والفلفل.' },
            { title_en: 'Toss and serve', title_ar: 'الخلط والتقديم', desc_en: 'Combine vegetables with dressing and toss well.', desc_ar: 'امزج الخضروات مع الصلصة وقلب جيداً.' }
        ],
        nutrition: [
            { nutrient: 'Calories', amount: '150 kcal' },
            { nutrient: 'Protein', amount: '3g' },
            { nutrient: 'Carbs', amount: '12g' },
            { nutrient: 'Fat', amount: '10g' },
            { nutrient: 'Fiber', amount: '4g' },
            { nutrient: 'Sugar', amount: '6g' }
        ]
    },
    // Classic Burger (video: tOhT4wxT_pI or burger456vid)
    'tOhT4wxT_pI': {
        title: 'Classic Burger',
        category: 'American',
        time: 25,
        calories: 550,
        servings: 4,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1400',
        ingredients: [
            { name: 'ground beef', base: 500, unit: 'g' },
            { name: 'burger buns', base: 4, unit: 'pieces' },
            { name: 'lettuce leaves', base: 4, unit: 'leaves' },
            { name: 'tomato slices', base: 4, unit: 'slices' },
            { name: 'cheese slices', base: 4, unit: 'slices' },
            { name: 'tbsp burger sauce', base: 4, unit: 'tbsp' }
        ],
        steps: [
            { title_en: 'Form patties', title_ar: 'تشكيل البرجر', desc_en: 'Shape ground beef into 4 equal patties, season with salt and pepper.', desc_ar: 'شكل اللحم المفروم إلى 4 أقراص متساوية، تبّل بالملح والفلفل.' },
            { title_en: 'Cook patties', title_ar: 'طهي الأقراص', desc_en: 'Grill or pan-fry patties for 4-5 minutes per side.', desc_ar: 'اشوي أو اقلي الأقراص لمدة 4-5 دقائق لكل جانب.' },
            { title_en: 'Toast buns', title_ar: 'تحميص الخبز', desc_en: 'Lightly toast burger buns on the grill.', desc_ar: 'حمص خبز البرجر قليلاً على الشواية.' },
            { title_en: 'Assemble burgers', title_ar: 'تجميع البرجر', desc_en: 'Layer lettuce, tomato, patty, cheese, and sauce on buns.', desc_ar: 'ضع الخس والطماطم والقرص والجبن والصلصة على الخبز.' }
        ],
        nutrition: [
            { nutrient: 'Calories', amount: '550 kcal' },
            { nutrient: 'Protein', amount: '35g' },
            { nutrient: 'Carbs', amount: '40g' },
            { nutrient: 'Fat', amount: '28g' },
            { nutrient: 'Fiber', amount: '3g' },
            { nutrient: 'Sugar', amount: '7g' }
        ]
    },
    // Salmon Sushi Roll (video: 7e-LcvK56Z8)
    '7e-LcvK56Z8': {
        title: 'Salmon Sushi Roll',
        category: 'Japanese',
        time: 45,
        calories: 280,
        servings: 4,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=1400',
        ingredients: [
            { name: 'sushi rice', base: 2, unit: 'cups' },
            { name: 'nori sheets', base: 4, unit: 'sheets' },
            { name: 'fresh salmon', base: 200, unit: 'g' },
            { name: 'avocado', base: 1, unit: 'piece' },
            { name: 'cucumber', base: 1, unit: 'piece' },
            { name: 'soy sauce', base: 1, unit: 'to serve' }
        ],
        steps: [
            { title_en: 'Cook rice', title_ar: 'طهي الأرز', desc_en: 'Cook sushi rice and season with rice vinegar.', desc_ar: 'اطهي أرز السوشي وتبّل بخل الأرز.' },
            { title_en: 'Prepare fillings', title_ar: 'تحضير الحشوات', desc_en: 'Slice salmon, avocado, and cucumber into thin strips.', desc_ar: 'قطع السلمون والأفوكادو والخيار إلى شرائح رفيعة.' },
            { title_en: 'Roll sushi', title_ar: 'لف السوشي', desc_en: 'Place rice on nori, add fillings, and roll tightly.', desc_ar: 'ضع الأرز على النوري، أضف الحشوات، ولف بإحكام.' },
            { title_en: 'Slice and serve', title_ar: 'التقطيع والتقديم', desc_en: 'Cut rolls into 8 pieces each. Serve with soy sauce.', desc_ar: 'قطع اللفائف إلى 8 قطع لكل واحدة. قدم مع صلصة الصويا.' }
        ],
        nutrition: [
            { nutrient: 'Calories', amount: '280 kcal' },
            { nutrient: 'Protein', amount: '18g' },
            { nutrient: 'Carbs', amount: '35g' },
            { nutrient: 'Fat', amount: '8g' },
            { nutrient: 'Fiber', amount: '2g' },
            { nutrient: 'Sugar', amount: '3g' }
        ]
    },
    // Chocolate Cake (video: xwKGZS3EE7Q)
    'xwKGZS3EE7Q': {
        title: 'Chocolate Cake',
        category: 'Desserts',
        time: 60,
        calories: 450,
        servings: 8,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1400',
        ingredients: [
            { name: 'cups flour', base: 2, unit: 'cups' },
            { name: 'cups sugar', base: 2, unit: 'cups' },
            { name: 'cocoa powder', base: 0.75, unit: 'cup' },
            { name: 'eggs', base: 2, unit: 'pieces' },
            { name: 'milk', base: 1, unit: 'cup' },
            { name: 'baking powder', base: 2, unit: 'tsp' }
        ],
        steps: [
            { title_en: 'Preheat oven', title_ar: 'تسخين الفرن', desc_en: 'Preheat oven to 180°C and grease cake pan.', desc_ar: 'سخن الفرن إلى 180 درجة مئوية وادهن قالب الكيك.' },
            { title_en: 'Mix dry ingredients', title_ar: 'خلط المكونات الجافة', desc_en: 'Whisk flour, sugar, cocoa powder, and baking powder.', desc_ar: 'اخفق الدقيق والسكر ومسحوق الكاكاو والبيكنج باودر.' },
            { title_en: 'Add wet ingredients', title_ar: 'إضافة المكونات السائلة', desc_en: 'Add eggs, milk, and oil. Mix until smooth.', desc_ar: 'أضف البيض والحليب والزيت. اخلط حتى يصبح ناعماً.' },
            { title_en: 'Bake', title_ar: 'الخبز', desc_en: 'Bake for 35-40 minutes. Cool before frosting.', desc_ar: 'اخبز لمدة 35-40 دقيقة. اتركه ليبرد قبل التزيين.' }
        ],
        nutrition: [
            { nutrient: 'Calories', amount: '450 kcal' },
            { nutrient: 'Protein', amount: '6g' },
            { nutrient: 'Carbs', amount: '65g' },
            { nutrient: 'Fat', amount: '20g' },
            { nutrient: 'Fiber', amount: '3g' },
            { nutrient: 'Sugar', amount: '45g' }
        ]
    },
    // Pad Thai Noodles (video: 70vfRls1vqA)
    '70vfRls1vqA': {
        title: 'Pad Thai Noodles',
        category: 'Asian',
        time: 20,
        calories: 380,
        servings: 4,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1400',
        ingredients: [
            { name: 'rice noodles', base: 200, unit: 'g' },
            { name: 'shrimp', base: 200, unit: 'g' },
            { name: 'eggs', base: 2, unit: 'pieces' },
            { name: 'bean sprouts', base: 1, unit: 'cup' },
            { name: 'peanuts', base: 0.5, unit: 'cup' },
            { name: 'tbsp fish sauce', base: 3, unit: 'tbsp' }
        ],
        steps: [
            { title_en: 'Soak noodles', title_ar: 'نقع النودلز', desc_en: 'Soak rice noodles in warm water until soft.', desc_ar: 'انقع نودلز الأرز في ماء دافئ حتى تصبح طرية.' },
            { title_en: 'Cook shrimp', title_ar: 'طهي الجمبري', desc_en: 'Stir-fry shrimp until pink, set aside.', desc_ar: 'اقلي الجمبري حتى يصبح وردياً، ثم اتركه جانباً.' },
            { title_en: 'Scramble eggs', title_ar: 'قلي البيض', desc_en: 'Push shrimp aside, crack eggs and scramble.', desc_ar: 'ازح الجمبري جانباً، اكسر البيض واقليه.' },
            { title_en: 'Combine and serve', title_ar: 'الخلط والتقديم', desc_en: 'Add noodles, sauce, and bean sprouts. Toss well. Top with peanuts.', desc_ar: 'أضف النودلز والصلصة وبراعم الفاصوليا. قلب جيداً. زيّن بالفول السوداني.' }
        ],
        nutrition: [
            { nutrient: 'Calories', amount: '380 kcal' },
            { nutrient: 'Protein', amount: '22g' },
            { nutrient: 'Carbs', amount: '55g' },
            { nutrient: 'Fat', amount: '10g' },
            { nutrient: 'Fiber', amount: '4g' },
            { nutrient: 'Sugar', amount: '8g' }
        ]
    }
};

// Add alias for burger custom ID
recipesDB['burger456vid'] = recipesDB['tOhT4wxT_pI'];

// ====== HELPER: Extract YouTube ID ======
function getYouTubeId(input) {
    if (!input) return '';
    const trimmed = input.trim();
    // If it's exactly 11 characters (YouTube ID format)
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
    // YouTube patterns
    const patterns = [
        /(?:youtube\.com\/watch\?v=)([^&]+)/,
        /(?:youtu\.be\/)([^?]+)/,
        /(?:youtube\.com\/embed\/)([^/?]+)/,
        /(?:youtube\.com\/v\/)([^/?]+)/
    ];
    for (let p of patterns) {
        const match = trimmed.match(p);
        if (match) return match[1];
    }
    return '';
}

// ====== LOAD RECIPE ON DETAILS PAGE ======
function loadRecipeDetails() {
    const params = new URLSearchParams(window.location.search);
    let videoParam = params.get('video');
    if (!videoParam) {
        videoParam = 'vcfNpDtVqOw'; // fallback to pizza
    }
    
    // First, try to use the raw parameter as a key (for custom IDs like burger456vid)
    let recipe = recipesDB[videoParam];
    
    // If not found, try to extract YouTube ID and look up again
    if (!recipe) {
        const videoId = getYouTubeId(videoParam);
        if (videoId && recipesDB[videoId]) {
            recipe = recipesDB[videoId];
        }
    }
    
    if (!recipe) {
        // Recipe not found
        document.getElementById('recipeTitle').textContent = 'Recipe Not Found';
        document.getElementById('videoErrorMsg').style.display = 'block';
        document.getElementById('recipeVideoContainer').style.display = 'none';
        return;
    }
    
    // Update page title
    document.title = `YumYum - ${recipe.title}`;
    
    // Update hero section
    document.getElementById('heroImage').src = recipe.image;
    document.getElementById('recipeBadge').textContent = recipe.category;
    document.getElementById('recipeTitle').textContent = recipe.title;
    document.getElementById('recipeTime').textContent = recipe.time;
    document.getElementById('recipeCalories').textContent = recipe.calories;
    document.getElementById('recipeServings').textContent = recipe.servings;
    document.getElementById('recipeRating').textContent = recipe.rating;
    
    // Set base servings for calculator
    window.baseServings = recipe.servings;
    window.currentServings = recipe.servings;
    const servingsCountSpan = document.getElementById('servingsCount');
    if (servingsCountSpan) servingsCountSpan.textContent = recipe.servings;
    
    // Update ingredients list with data-base attributes
    const ingredientsList = document.getElementById('ingredientsList');
    ingredientsList.innerHTML = '';
    recipe.ingredients.forEach(ing => {
        const li = document.createElement('li');
        li.innerHTML = `<span class="amount" data-base="${ing.base}">${ing.base}</span> <span>${ing.name}</span>`;
        ingredientsList.appendChild(li);
    });
    
    // Update steps
    const stepsContainer = document.getElementById('recipeStepsContainer');
    const currentLang = localStorage.getItem('lang') || 'en';
    stepsContainer.innerHTML = '<h2 data-lang="instructions"><i class="fas fa-list-ol"></i> Instructions</h2>';
    recipe.steps.forEach((step, idx) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'step';
        const title = currentLang === 'ar' ? step.title_ar : step.title_en;
        const desc = currentLang === 'ar' ? step.desc_ar : step.desc_en;
        stepDiv.innerHTML = `
            <div class="step-number">${idx + 1}</div>
            <div class="step-text">
                <h4>${title}</h4>
                <p>${desc}</p>
            </div>
        `;
        stepsContainer.appendChild(stepDiv);
    });
    
    // Update nutrition table
    const nutritionBody = document.getElementById('nutritionBody');
    nutritionBody.innerHTML = '';
    recipe.nutrition.forEach(nut => {
        const row = document.createElement('tr');
        row.innerHTML = `<td>${nut.nutrient}</td><td>${nut.amount}</td>`;
        nutritionBody.appendChild(row);
    });
    
    // Initialize video player
    const playerEl = document.getElementById('player');
    const videoContainer = document.getElementById('recipeVideoContainer');
    const errorMsg = document.getElementById('videoErrorMsg');
    
    // For custom IDs without a real YouTube video, we may not have a video ID
    let finalVideoId = null;
    if (recipesDB[videoParam] && videoParam !== getYouTubeId(videoParam)) {
        // This is a custom alias like burger456vid - we might not have a real video
        // In that case, we could either hide video or use a default message
        errorMsg.style.display = 'block';
        errorMsg.textContent = '⚠️ Video not available for this recipe.';
        videoContainer.style.display = 'none';
    } else {
        finalVideoId = getYouTubeId(videoParam);
        if (playerEl && finalVideoId) {
            playerEl.setAttribute('data-plyr-embed-id', finalVideoId);
            try {
                new Plyr(playerEl);
                errorMsg.style.display = 'none';
                videoContainer.style.display = 'block';
            } catch(e) {
                console.error('Plyr error:', e);
                errorMsg.style.display = 'block';
                videoContainer.style.display = 'none';
            }
        } else {
            errorMsg.style.display = 'block';
            videoContainer.style.display = 'none';
        }
    }
}

// ====== RECIPES PAGE FILTERING ======
const categoryFilter = document.getElementById('categoryFilter');
const timeFilter = document.getElementById('timeFilter');
const recipeCards = document.querySelectorAll('.recipe-card');

function filterRecipes() {
    const category = categoryFilter ? categoryFilter.value : 'all';
    const time = timeFilter ? timeFilter.value : 'all';
    recipeCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        const cardTime = parseInt(card.getAttribute('data-time'));
        let showCategory = category === 'all' || cardCategory === category;
        let showTime = time === 'all' || cardTime <= parseInt(time);
        card.style.display = (showCategory && showTime) ? 'block' : 'none';
    });
}

if (categoryFilter) categoryFilter.addEventListener('change', filterRecipes);
if (timeFilter) timeFilter.addEventListener('change', filterRecipes);

// Grid / List View
const gridViewBtn = document.getElementById('gridView');
const listViewBtn = document.getElementById('listView');
const recipesContainer = document.getElementById('recipesContainer');

if (gridViewBtn) {
    gridViewBtn.addEventListener('click', () => {
        recipesContainer.classList.remove('list-view');
        recipesContainer.classList.add('recipes-grid');
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
    });
}
if (listViewBtn) {
    listViewBtn.addEventListener('click', () => {
        recipesContainer.classList.add('list-view');
        recipesContainer.classList.remove('recipes-grid');
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
    });
}

// Search from localStorage
window.addEventListener('load', () => {
    const query = localStorage.getItem('searchQuery');
    if (query && recipeCards.length > 0) {
        recipeCards.forEach(card => {
            const title = card.querySelector('h3').textContent.toLowerCase();
            const desc = card.querySelector('p').textContent.toLowerCase();
            card.style.display = (title.includes(query) || desc.includes(query)) ? 'block' : 'none';
        });
        localStorage.removeItem('searchQuery');
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('category');
    if (catParam && categoryFilter) {
        categoryFilter.value = catParam;
        filterRecipes();
    }
    
    // Load recipe details if on details page
    if (window.location.pathname.includes('recipe-details.html')) {
        loadRecipeDetails();
    }
});