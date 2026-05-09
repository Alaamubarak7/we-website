// ====== MEAL PLANNER ======

// حفظ واسترجاع حقول الوجبات العادية
const mealInputs = document.querySelectorAll('.meal-input:not(.video-input)');
mealInputs.forEach((input, index) => {
    const saved = localStorage.getItem(`meal_${index}`);
    if (saved) input.value = saved;
    input.addEventListener('input', () => localStorage.setItem(`meal_${index}`, input.value));
});

// حفظ واسترجاع روابط الفيديو
const videoInputs = document.querySelectorAll('.video-input');
videoInputs.forEach((input, index) => {
    const saved = localStorage.getItem(`video_${index}`);
    if (saved) input.value = saved;
    input.addEventListener('input', () => localStorage.setItem(`video_${index}`, input.value));
});

// Clear All
const clearAll = document.getElementById('clearAll');
if (clearAll) {
    clearAll.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all meals?')) {
            mealInputs.forEach((input, index) => {
                input.value = '';
                localStorage.removeItem(`meal_${index}`);
            });
            videoInputs.forEach((input, index) => {
                input.value = '';
                localStorage.removeItem(`video_${index}`);
            });
        }
    });
}

// Print
const printPlan = document.getElementById('printPlan');
if (printPlan) printPlan.addEventListener('click', () => window.print());

// Notes
const plannerNotes = document.getElementById('plannerNotes');
const saveNotes = document.getElementById('saveNotes');
if (plannerNotes) {
    const savedNotes = localStorage.getItem('plannerNotes');
    if (savedNotes) plannerNotes.value = savedNotes;
}
if (saveNotes) {
    saveNotes.addEventListener('click', () => {
        localStorage.setItem('plannerNotes', plannerNotes.value);
        saveNotes.textContent = '✅ Saved!';
        setTimeout(() => { saveNotes.innerHTML = '<i class="fas fa-save"></i> Save Notes'; }, 2000);
    });
}

// ====== VIDEO MODAL with Plyr ======
const videoModal = document.getElementById('videoModal');
const modalPlayerEl = document.getElementById('modalPlayer');
const closeModal = document.getElementById('closeModal');
let modalPlayer = null;

// استخراج معرف YouTube من رابط أو ID
function getYouTubeId(input) {
    if (!input) return '';
    const trimmed = input.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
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

// فتح النافذة وتشغيل الفيديو
function openModal(videoId) {
    if (!videoId) {
        alert('⚠️ Invalid YouTube link or ID.');
        return;
    }
    // تعيين ID الفيديو
    modalPlayerEl.setAttribute('data-plyr-embed-id', videoId);
    // تدمير أي مشغل سابق
    if (modalPlayer) {
        modalPlayer.destroy();
        modalPlayer = null;
    }
    // إنشاء مشغل جديد
    try {
        modalPlayer = new Plyr(modalPlayerEl);
        videoModal.style.display = 'flex';
    } catch(e) {
        console.error('Plyr error:', e);
        alert('Failed to load video player.');
    }
}

// إغلاق النافذة
function closeModalHandler() {
    videoModal.style.display = 'none';
    if (modalPlayer) {
        modalPlayer.destroy();
        modalPlayer = null;
    }
    modalPlayerEl.removeAttribute('data-plyr-embed-id');
}

// أحداث الإغلاق
closeModal.addEventListener('click', closeModalHandler);
window.addEventListener('click', (e) => {
    if (e.target === videoModal) closeModalHandler();
});

// إضافة أزرار التشغيل لجداول الفيديو
const playButtons = document.querySelectorAll('.play-video-btn');
playButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const videoInput = videoInputs[idx];
        if (videoInput && videoInput.value.trim() !== '') {
            const videoId = getYouTubeId(videoInput.value);
            if (videoId) {
                openModal(videoId);
            } else {
                alert('Please enter a valid YouTube link or ID (e.g., https://youtu.be/abc123 or abc123)');
            }
        } else {
            alert('Please enter a YouTube link or ID first.');
        }
    });
});

// الضغط على Enter في حقل الفيديو (اختياري إضافي)
videoInputs.forEach((input, idx) => {
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && input.value.trim() !== '') {
            const videoId = getYouTubeId(input.value);
            if (videoId) {
                openModal(videoId);
            } else {
                alert('Please enter a valid YouTube link or ID');
            }
        }
    });
});