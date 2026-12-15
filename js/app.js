// English Grammar Pro — Main Application Logic
// --- APP STATE ---
        let currentBook = 1;
        let activeTab = 'dashboard';
        let userStats = { streak: 1, totalDone: 0, accuracy: 0, topicProgress: {} };

        // Quiz State
        let activeQuizQuestions = [];
        let currentQuizIndex = 0;
        let correctCount = 0;
        let wrongCount = 0;
        let wrongQuestionsQueue = [];
        let currentActiveTopicId = null;

        // Flashcard State
        let activeFlashcards = [];
        let currentFCIndex = 0;
        let fcMasteredCount = 0;
        let fcReviewCount = 0;
        let isCardFlipped = false;

        
        // --- VISUAL THEME & GAMIFIED ITEM HELPERS ---
        let masteredWords = JSON.parse(localStorage.getItem('eng_pro_mastered_words') || '{}');

        function toggleWordMastered(wordKey, btnEl) {
            if (masteredWords[wordKey]) {
                delete masteredWords[wordKey];
            } else {
                masteredWords[wordKey] = true;
            }
            localStorage.setItem('eng_pro_mastered_words', JSON.stringify(masteredWords));
            if (btnEl) {
                const isM = !!masteredWords[wordKey];
                btnEl.className = isM
                    ? "px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-emerald-500 text-white shadow-sm transition inline-flex items-center gap-1"
                    : "px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-600 transition inline-flex items-center gap-1";
                btnEl.innerHTML = isM ? '<i class="fa-solid fa-circle-check"></i> Hafal!' : '<i class="fa-regular fa-circle-check"></i> Tandai Hafal';
            }
        }

        function buildMasteryButton(wordText) {
            const key = String(wordText).toLowerCase().trim().replace(/[^a-z0-9]/g, '_');
            const isM = !!masteredWords[key];
            return `
                <button onclick="event.stopPropagation(); toggleWordMastered('${key}', this)" class="${isM ? 'px-2.5 py-1 rounded-xl text-[11px] font-extrabold bg-emerald-500 text-white shadow-sm transition inline-flex items-center gap-1' : 'px-2.5 py-1 rounded-xl text-[11px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/50 hover:text-emerald-600 transition inline-flex items-center gap-1'}" title="Tandai kosakata ini sudah kamu kuasai">
                    ${isM ? '<i class="fa-solid fa-circle-check"></i> Hafal!' : '<i class="fa-regular fa-circle-check"></i> Tandai Hafal'}
                </button>
            `;
        }

        const colorHexSwatches = {
            "black": "#18181B", "white": "#FFFFFF", "scarlet": "#FF2400", "amber": "#FFBF00",
            "amethyst": "#9966CC", "aquamarine": "#7FFFD4", "auburn": "#A52A2A", "azure": "#007FFF",
            "beige": "#F5F5DC", "chartreuse": "#7FFF00", "emerald": "#50C878", "fuchsia": "#FF00FF",
            "indigo": "#4B0082", "ivory": "#FFFFF0", "lavender": "#B57EDC", "maroon": "#800000",
            "mauve": "#E0B0FF", "navy blue": "#000080", "turquoise": "#40E0D0", "vermilion": "#E34234"
        };

        const categoryVisualStyles = {
            "Colors": { icon: "🎨", border: "", badge: "bg-pink-100 dark:bg-pink-950/70 text-pink-700 dark:text-pink-300 border border-pink-200 dark:border-pink-800/60" },
            "Job Title": { icon: "💼", border: "", badge: "bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60" },
            "Job": { icon: "👔", border: "", badge: "bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60" },
            "Activity": { icon: "⚡", border: "", badge: "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60" },
            "Body": { icon: "🫀", border: "", badge: "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60" },
            "Appearance": { icon: "✨", border: "", badge: "bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60" },
            "Diseases": { icon: "🩺", border: "", badge: "bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800/60" },
            "Accessories": { icon: "⌚", border: "", badge: "bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60" },
            "Bathroom": { icon: "🚿", border: "", badge: "bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60" },
            "Laundry": { icon: "🧺", border: "", badge: "bg-teal-100 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800/60" },
            "Aquatic": { icon: "🏊", border: "", badge: "bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60" },
            "Agility": { icon: "🏹", border: "", badge: "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60" },
            "Extreme": { icon: "🪂", border: "", badge: "bg-orange-100 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60" },
            "Mountain": { icon: "🧗", border: "", badge: "bg-lime-100 dark:bg-lime-950/70 text-lime-700 dark:text-lime-300 border border-lime-200 dark:border-lime-800/60" },
            "People": { icon: "🏅", border: "", badge: "bg-yellow-100 dark:bg-yellow-950/70 text-yellow-800 dark:text-yellow-300 border border-yellow-200 dark:border-yellow-800/60" },
            "Medical": { icon: "💉", border: "", badge: "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60" },
            "Specialist": { icon: "👨‍⚕️", border: "", badge: "bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60" },
            "Routine": { icon: "⏰", border: "", badge: "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60" },
            "Dreams": { icon: "🌟", border: "", badge: "bg-violet-100 dark:bg-violet-950/70 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60" },
            "Academic": { icon: "🎓", border: "", badge: "bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60" },
            "Idiom": { icon: "💬", border: "", badge: "bg-fuchsia-100 dark:bg-fuchsia-950/70 text-fuchsia-700 dark:text-fuchsia-300 border border-fuchsia-200 dark:border-fuchsia-800/60" },
            "Business Idiom": { icon: "🚀", border: "", badge: "bg-fuchsia-100 dark:bg-fuchsia-950/70 text-fuchsia-700 dark:text-fuchsia-300 border border-fuchsia-200 dark:border-fuchsia-800/60" },
            "Home": { icon: "🏠", border: "", badge: "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60" },
            "Bedroom": { icon: "🛏️", border: "", badge: "bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60" },
            "Kitchen": { icon: "🍳", border: "", badge: "bg-orange-100 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60" },
            "School": { icon: "🎒", border: "", badge: "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60" },
            "Office": { icon: "🗂️", border: "", badge: "bg-sky-100 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60" },
            "Banking": { icon: "🏦", border: "", badge: "bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60" },
            "Market": { icon: "🛒", border: "", badge: "bg-lime-100 dark:bg-lime-950/70 text-lime-800 dark:text-lime-300 border border-lime-200 dark:border-lime-800/60" },
            "TV & Film": { icon: "🎬", border: "", badge: "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60" },
            "Feelings": { icon: "💛", border: "", badge: "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60" },
            "Travel": { icon: "✈️", border: "", badge: "bg-cyan-100 dark:bg-cyan-950/70 text-cyan-700 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800/60" },
            "Hotel": { icon: "🛎️", border: "", badge: "bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60" },
            "Sky & Weather": { icon: "⛈️", border: "", badge: "bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60" },
            "Weather": { icon: "☀️", border: "", badge: "bg-orange-100 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60" },
            "Space": { icon: "🚀", border: "", badge: "bg-indigo-100 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60" },
            "Zoo Idiom": { icon: "🦁", border: "", badge: "bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/60" },
            "Restaurant": { icon: "🍽️", border: "", badge: "bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60" }
        };

        let speechAccent = localStorage.getItem('eng_pro_accent') || 'en-US';
        let speechRate = parseFloat(localStorage.getItem('eng_pro_rate') || '0.9');

        function setSpeechAccent(lang) {
            speechAccent = lang;
            localStorage.setItem('eng_pro_accent', lang);
            document.querySelectorAll('.accent-toggle-btn').forEach(btn => {
                if (btn.dataset.lang === lang) {
                    btn.className = "accent-toggle-btn px-2.5 py-1 rounded-lg text-xs font-bold bg-brand-600 text-white shadow-sm transition";
                } else {
                    btn.className = "accent-toggle-btn px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 transition";
                }
            });
        }

        function toggleSpeechSpeed() {
            speechRate = (speechRate === 0.9) ? 0.65 : 0.9;
            localStorage.setItem('eng_pro_rate', String(speechRate));
            const lbl = document.getElementById('speech-speed-label');
            if (lbl) lbl.innerText = speechRate === 0.65 ? '🐢 Lambat (0.65x)' : '⚡ Normal (0.9x)';
        }

        function buildPronounceBadge(wordText, explicitIpa = null) {
            const ipa = explicitIpa || (typeof getHowToPronounce === 'function' ? getHowToPronounce(wordText) : '/-/');
            const safeWord = String(wordText).split('/')[0].split('(')[0].trim().replace(/'/g, "\\'");
            return `
                <div class="inline-flex items-center gap-1.5 flex-nowrap whitespace-nowrap shrink-0">
                    <span class="ipa-badge" title="Simbol Cara Baca Fonetik (IPA)">
                        <i class="fa-solid fa-wave-square text-[10px] text-emerald-500"></i> ${ipa}
                    </span>
                    <button onclick="event.stopPropagation(); speakWord('${safeWord}')" class="btn-3d w-7 h-7 rounded-md bg-zinc-900 hover:bg-zinc-700 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-200 transition inline-flex items-center justify-center shrink-0" title="Dengarkan Suara (${speechAccent})">
                        <i class="fa-solid fa-volume-high text-[10px]"></i>
                    </button>
                    <button onclick="event.stopPropagation(); speakWord('${safeWord}', 0.6)" class="btn-3d px-2 h-7 rounded-md bg-white dark:bg-neutral-800 border-stone-300 dark:border-neutral-700 text-zinc-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-neutral-700 transition inline-flex items-center justify-center text-[10px] font-semibold shrink-0" title="Dengarkan Mode Lambat (0.6x)">
                        0.6x
                    </button>
                </div>
            `;
        }



        function buildVerbCellPronounce(wordText, textColorClass) {
            const firstWord = String(wordText).split(',')[0].split('/')[0].trim();
            const safeWord = firstWord.replace(/'/g, "\\'");
            const ipa = (typeof getHowToPronounce === 'function') ? getHowToPronounce(firstWord) : '';
            return `
                <div class="flex flex-col gap-0.5">
                    <div class="inline-flex items-center gap-1.5 flex-nowrap">
                        <span class="${textColorClass}">${wordText}</span>
                        <button onclick="event.stopPropagation(); speakWord('${safeWord}')" class="w-6 h-6 rounded-md bg-stone-100 dark:bg-neutral-800 hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-100 dark:hover:text-zinc-900 text-zinc-600 dark:text-zinc-300 border border-stone-200 dark:border-neutral-700 transition inline-flex items-center justify-center shrink-0" title="Dengarkan '${safeWord}' (${speechAccent})">
                            <i class="fa-solid fa-volume-high text-[9px]"></i>
                        </button>
                    </div>
                    ${ipa ? `<span class="font-mono text-[10px] text-slate-400 dark:text-zinc-500">${ipa}</span>` : ''}
                </div>
            `;
        }

        function buildWordAudioChips(wordListStr, chipClass) {
            if (!wordListStr) return '';
            const words = String(wordListStr).split(',').map(w => w.trim()).filter(Boolean);
            return `
                <div class="flex flex-wrap gap-1.5 pt-0.5">
                    ${words.map(w => {
                        const safe = w.split('/')[0].trim().replace(/'/g, "\\'");
                        return `
                            <button type="button" onclick="event.stopPropagation(); speakWord('${safe}')" class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold border transition cursor-pointer ${chipClass}" title="Dengarkan '${safe}' (${speechAccent})">
                                <span>${w}</span>
                                <i class="fa-solid fa-volume-high text-[9px] opacity-70"></i>
                            </button>
                        `;
                    }).join('')}
                </div>
            `;
        }

        // --- INITIALIZATION ---
        
        function scrollHorizontalMenu(containerId, amount) {
            const el = document.getElementById(containerId);
            if (el) {
                el.scrollBy({ left: amount, behavior: 'smooth' });
            }
        }

        function updateScrollButtonVisibility() {
            document.querySelectorAll('.h-scroll-wrapper').forEach(wrapper => {
                const container = wrapper.querySelector('.overflow-x-auto');
                const leftBtn = wrapper.querySelector('.h-scroll-left');
                const rightBtn = wrapper.querySelector('.h-scroll-right');
                if (!container || !leftBtn || !rightBtn) return;
                const needsScroll = container.scrollWidth > container.clientWidth + 4;
                if (!needsScroll) {
                    leftBtn.classList.add('h-scroll-hidden');
                    rightBtn.classList.add('h-scroll-hidden');
                } else {
                    leftBtn.classList.remove('h-scroll-hidden');
                    rightBtn.classList.remove('h-scroll-hidden');
                }
            });
        }

        function initHorizontalScrollMenus() {
            const scrollContainers = document.querySelectorAll('.overflow-x-auto.no-scrollbar');
            scrollContainers.forEach((container, idx) => {
                if (container.dataset.scrollWrapped === '1') return;
                container.dataset.scrollWrapped = '1';
                if (!container.id) container.id = 'h-scroll-menu-' + idx;

                const wrapper = document.createElement('div');
                wrapper.className = 'h-scroll-wrapper w-full';

                const leftBtn = document.createElement('button');
                leftBtn.type = 'button';
                leftBtn.className = 'h-scroll-btn h-scroll-left';
                leftBtn.title = 'Geser ke Kiri';
                leftBtn.innerHTML = '<i class="fa-solid fa-chevron-left text-xs"></i>';
                leftBtn.onclick = () => scrollHorizontalMenu(container.id, -240);

                const rightBtn = document.createElement('button');
                rightBtn.type = 'button';
                rightBtn.className = 'h-scroll-btn h-scroll-right';
                rightBtn.title = 'Geser ke Kanan';
                rightBtn.innerHTML = '<i class="fa-solid fa-chevron-right text-xs"></i>';
                rightBtn.onclick = () => scrollHorizontalMenu(container.id, 240);

                container.parentNode.insertBefore(wrapper, container);
                container.classList.remove('pb-2', 'pb-1');
                container.classList.add('flex-1', 'scroll-smooth', 'items-center');
                wrapper.appendChild(leftBtn);
                wrapper.appendChild(container);
                wrapper.appendChild(rightBtn);
            });
            setTimeout(updateScrollButtonVisibility, 60);
        }

        window.addEventListener('resize', updateScrollButtonVisibility);

        window.onload = function() {
            initHorizontalScrollMenus();
            loadUserData();
            checkDarkModeInit();
            setSpeechAccent(speechAccent);
        };

        function loadUserData() {
            const saved = localStorage.getItem('english_grammar_pro_stats');
            if (saved) {
                try { userStats = JSON.parse(saved); } catch(e) {}
            }
            updateDashboardUI();
        }

        function saveUserData() {
            localStorage.setItem('english_grammar_pro_stats', JSON.stringify(userStats));
        }

        function checkDarkModeInit() {
            if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
                document.getElementById('dark-icon').className = 'fa-solid fa-sun text-sm text-[#FF9600]';
                const dim = document.getElementById('dark-icon-mobile'); if (dim) dim.className = 'fa-solid fa-sun text-[#FF9600]';
            } else {
                document.documentElement.classList.remove('dark');
                document.getElementById('dark-icon').className = 'fa-solid fa-moon text-sm text-[#FF9600]';
                const dim = document.getElementById('dark-icon-mobile'); if (dim) dim.className = 'fa-solid fa-moon';
            }
        }

        function toggleDarkMode() {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                document.getElementById('dark-icon').className = 'fa-solid fa-moon text-sm text-[#FF9600]';
                const dim = document.getElementById('dark-icon-mobile'); if (dim) dim.className = 'fa-solid fa-moon';
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                document.getElementById('dark-icon').className = 'fa-solid fa-sun text-sm text-[#FF9600]';
                const dim = document.getElementById('dark-icon-mobile'); if (dim) dim.className = 'fa-solid fa-sun text-[#FF9600]';
            }
        }

        // --- NAVIGATION ---

        function updateSidebarActive(activeKey) {
            document.querySelectorAll('.side-nav-item').forEach(el => {
                if (el.id === 'side-nav-' + activeKey) {
                    el.className = "side-nav-item flex w-full items-center gap-2.5 rounded-2xl border-2 border-brand-500/30 bg-brand-50 dark:bg-brand-950/50 px-3.5 py-2.5 text-xs font-extrabold tracking-wide text-brand-700 dark:text-brand-300 transition text-left";
                } else if (el.id === 'side-nav-home' || el.id === 'side-nav-exam') {
                    el.className = "side-nav-item flex w-full items-center gap-3 rounded-2xl border-2 border-transparent px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 transition";
                } else {
                    el.className = "side-nav-item flex w-full items-center gap-2.5 rounded-xl border-2 border-transparent px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 transition text-left";
                }
            });
            document.querySelectorAll('.mob-nav-item').forEach(el => {
                if (el.id === 'mob-nav-' + activeKey) {
                    el.className = "mob-nav-item flex flex-1 flex-col items-center justify-center gap-0.5 py-2 min-h-[54px] text-[10px] font-extrabold uppercase text-brand-600 dark:text-brand-400";
                } else {
                    el.className = "mob-nav-item flex flex-1 flex-col items-center justify-center gap-0.5 py-2 min-h-[54px] text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400";
                }
            });
        }

        function selectBook(bookNum) {
            currentBook = bookNum;
            document.getElementById('view-home').classList.add('hidden');
            document.getElementById('view-workspace').classList.remove('hidden');

            const titleEl = document.getElementById('app-title');
            const subEl = document.getElementById('app-subtitle');
            const badgeEl = document.getElementById('active-book-badge');

            updateSidebarActive(String(bookNum));
            for (let i = 1; i <= 9; i++) {
                const mc = document.getElementById(`materi-container-book${i}`);
                if (mc) mc.classList.add('hidden');
            }

            if (bookNum === 1) {
                titleEl.innerText = "A Brief English Grammar";
                subEl.innerText = "Modul Buku 1 (Dasar Gramatika)";
                badgeEl.innerText = "📗 Buku 1";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300";
                document.getElementById('materi-container-book1').classList.remove('hidden');
            } else if (bookNum === 2) {
                titleEl.innerText = "Understanding English Grammar";
                subEl.innerText = "Modul Buku 2 (Pola Kalimat & Frasa)";
                badgeEl.innerText = "📘 Buku 2";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300";
                document.getElementById('materi-container-book2').classList.remove('hidden');
            } else if (bookNum === 3) {
                titleEl.innerText = "Your Basic Grammar (IPN Press)";
                subEl.innerText = "Modul Buku 3 (Mujahidah & Ahmed Sardi)";
                badgeEl.innerText = "📙 Buku 3";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300";
                document.getElementById('materi-container-book3').classList.remove('hidden');
            } else if (bookNum === 4) {
                titleEl.innerText = "English Grammar in Use";
                subEl.innerText = "Modul Buku 4 (Raymond Murphy 5th Ed)";
                badgeEl.innerText = "📕 Buku 4";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300";
                document.getElementById('materi-container-book4').classList.remove('hidden');
            } else if (bookNum === 5) {
                titleEl.innerText = "IELTS Vocabulary & Synonym Booster";
                subEl.innerText = "Modul 5 (CEFR A2 ➔ B1 ➔ C1/C2, Reading Synonyms, Academic Vocab & Phrasal Verbs)";
                badgeEl.innerText = "🎯 Modul 5 (IELTS)";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300";
                document.getElementById('materi-container-book5').classList.remove('hidden');
                renderIeltsHub();
            } else if (bookNum === 6) {
                titleEl.innerText = "English is Easy! (Metode Carakita)";
                subEl.innerText = "Modul 6 (Lesson I–VI: Akan, Sudah, Sedang, Tanpa Akan/Sudah/Sedang, DI-, & Tanpa Kata Kerja)";
                badgeEl.innerText = "🩵 Modul 6 (EC)";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-cyan-100 text-cyan-800 dark:bg-cyan-950/60 dark:text-cyan-300";
                document.getElementById('materi-container-book6').classList.remove('hidden');
                renderBook6Hub();
            } else if (bookNum === 7) {
                titleEl.innerText = "Buku Daftar Kata & Aturan Praktis";
                subEl.innerText = "Modul 7 (474 Kata Kerja, 228 Kata Sifat, 239 Keterangan, Angka, Aturan & Ekspresi)";
                badgeEl.innerText = "📖 Modul 7 (Daftar Kata)";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-teal-100 text-teal-800 dark:bg-teal-950/60 dark:text-teal-300";
                document.getElementById('materi-container-book7').classList.remove('hidden');
                renderBook7Hub();
            } else if (bookNum === 8) {
                titleEl.innerText = "Daily Vocabulary (Kelas Bahasa Pare)";
                subEl.innerText = "Modul 8 (24 Topik Kosakata Harian, How to Pronounce IPA, Expressions & Games)";
                badgeEl.innerText = "🗣️ Modul 8 (Daily Vocab)";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300";
                document.getElementById('materi-container-book8').classList.remove('hidden');
                renderBook8Hub();
            } else if (bookNum === 9) {
                titleEl.innerText = "Kamus Inggris-Indonesia Lengkap";
                subEl.innerText = "Modul 9 (Kamus Komprehensif + Kelas Kata, How to Pronounce IPA & Contoh)";
                badgeEl.innerText = "📚 Modul 9 (Kamus A-Z)";
                badgeEl.className = "text-xs font-bold px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300";
                document.getElementById('materi-container-book9').classList.remove('hidden');
                renderBook9Hub();
            }

            switchTab('dashboard');
            renderLatihanTopics();
        }

        function goHome() {
            updateSidebarActive('home');
            document.getElementById('view-workspace').classList.add('hidden');
            document.getElementById('view-home').classList.remove('hidden');
            document.getElementById('app-title').innerText = "English Grammar & Vocab Studio";
            document.getElementById('app-subtitle').innerText = "Kurikulum 9 Modul Terpadu + How to Pronounce (IPA & Audio)";
            quitQuiz();
        }

        function switchTab(tabName) {
            activeTab = tabName;
            ['dashboard', 'latihan', 'materi', 'flashcard'].forEach(t => {
                const btn = document.getElementById(`tab-btn-${t}`);
                const content = document.getElementById(`tab-content-${t}`);
                if (!btn || !content) return;
                if (t === tabName) {
                    btn.className = "min-h-[44px] px-4 py-2.5 text-xs font-bold rounded-xl transition whitespace-nowrap bg-brand-600 text-white shadow-sm";
                    content.classList.remove('hidden');
                } else {
                    btn.className = "min-h-[44px] px-4 py-2.5 text-xs font-bold rounded-xl transition whitespace-nowrap bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700";
                    content.classList.add('hidden');
                }
            });

            if (tabName === 'dashboard') updateDashboardUI();
            else if (tabName === 'flashcard') filterFlashcards('book' + currentBook);
            else if (tabName === 'materi' && currentBook === 5) renderIeltsHub();
            else if (tabName === 'materi' && currentBook === 6) renderBook6Hub();
            else if (tabName === 'materi' && currentBook === 7) renderBook7Hub();
            else if (tabName === 'materi' && currentBook === 8) renderBook8Hub();
            else if (tabName === 'materi' && currentBook === 9) renderBook9Hub();
            setTimeout(updateScrollButtonVisibility, 60);
        }

        // --- DASHBOARD LOGIC ---
        function updateDashboardUI() {
            document.getElementById('stat-streak').innerText = `${userStats.streak} Hari`;
            document.getElementById('stat-total-done').innerText = userStats.totalDone;
            const hdrStreak = document.getElementById('hdr-streak');
            const hdrXp = document.getElementById('hdr-xp');
            const hdrCircle = document.getElementById('hdr-goal-circle');
            const hdrPct = document.getElementById('hdr-goal-pct');
            if (hdrStreak) hdrStreak.innerText = userStats.streak;
            if (hdrXp) hdrXp.innerText = userStats.totalDone;
            const goalPct = Math.min(100, Math.round((userStats.totalDone / 20) * 100));
            if (hdrCircle) hdrCircle.setAttribute('stroke-dasharray', `${(goalPct / 100) * 94.2} 94.2`);
            if (hdrPct) hdrPct.innerText = `${goalPct}%`;

            let totalAcc = 0, countAcc = 0;
            for (let k in userStats.topicProgress) {
                totalAcc += userStats.topicProgress[k].accuracy || 0;
                countAcc++;
            }
            let avgAcc = countAcc > 0 ? Math.round(totalAcc / countAcc) : 0;
            document.getElementById('stat-avg-accuracy').innerText = `${avgAcc}%`;

            const container = document.getElementById('topic-stats-container');
            container.innerHTML = '';
            
            let activePool = [];
            if (currentBook === 1) {
                activePool = [
                    {id: "b1_t1", name: "Sentence Structure"},
                    {id: "b1_t2", name: "Parts of Speech"},
                    {id: "b1_t3", name: "Tenses"}
                ];
            } else if (currentBook === 2) {
                activePool = [
                    {id: "b2_t1", name: "Words and Phrases"},
                    {id: "b2_t2", name: "Sentence Patterns"}
                ];
            } else if (currentBook === 3) {
                activePool = [
                    {id: "b3_t1", name: "Modal Auxiliary Verbs"},
                    {id: "b3_t2", name: "WH-Questions"},
                    {id: "b3_t3", name: "Linking Verbs"},
                    {id: "b3_t4", name: "Conjunctions (FANBOYS)"},
                    {id: "b3_t5", name: "Articles (A, An, The)"}
                ];
            } else if (currentBook === 4) {
                activePool = [
                    {id: "b4_t1", name: "Present Continuous vs Simple"},
                    {id: "b4_t2", name: "Present Perfect Continuous"},
                    {id: "b4_t3", name: "Must, Can't & Needn't"},
                    {id: "b4_t4", name: "Conditionals & Wish"},
                    {id: "b4_t5", name: "Passive Voice"}
                ];
            } else if (currentBook === 5) {
                activePool = [
                    {id: "b5_t1", name: "CEFR Synonym Ladder (A2-B1-C1)"},
                    {id: "b5_t2", name: "100 Reading Synonyms & Antonyms"},
                    {id: "b5_t3", name: "Advanced Academic Vocabulary"},
                    {id: "b5_t4", name: "Essential Phrasal Verbs"}
                ];
            } else if (currentBook === 6) {
                activePool = [
                    {id: "b6_t1", name: "Lesson I: AKAN (Will, Can, Should, May)"},
                    {id: "b6_t2", name: "Lesson II: SUDAH (Have/Has + KK3)"},
                    {id: "b6_t3", name: "Lesson III: SEDANG (Is/Am/Are & Was/Were)"},
                    {id: "b6_t4", name: "Lesson IV: Tanpa Akan/Sudah/Sedang"},
                    {id: "b6_t5", name: "Lesson V: Kata Kerja Awalan DI- (Pasif)"},
                    {id: "b6_t6", name: "Lesson VI: Tanpa Kata Kerja (Nominal)"}
                ];
            } else if (currentBook === 7) {
                activePool = [
                    {id: "b7_t1", name: "Kata Kerja (KK-I, KK-II, KK-III)"},
                    {id: "b7_t2", name: "Kata Sifat & Kata Keterangan"},
                    {id: "b7_t3", name: "Kata Ganti, Depan (AT/IN/ON) & Angka"},
                    {id: "b7_t4", name: "Penggabungan Modal & Kalimat"},
                    {id: "b7_t5", name: "Aturan Baku, 'There' & Ekspresi Umum"}
                ];
            } else if (currentBook === 8) {
                activePool = [
                    {id: "b8_t1", name: "Colors, Body & Health (Daily Vocab)"},
                    {id: "b8_t2", name: "Home, Bathroom, Sports & Routine"},
                    {id: "b8_t3", name: "Office, Banking, Travel & Idioms"}
                ];
            } else if (currentBook === 9) {
                activePool = [
                    {id: "b9_t1", name: "Kata Kerja & Kata Sifat Kamus (A–C)"},
                    {id: "b9_t2", name: "Kosakata Akademik & Hukum Kamus"}
                ];
            }

            activePool.forEach(top => {
                let prog = userStats.topicProgress[top.id] || { correct: 0, total: 0, accuracy: 0 };
                container.innerHTML += `
                    <div class="space-y-1.5">
                        <div class="flex justify-between items-center text-xs">
                            <span class="font-bold text-slate-700 dark:text-slate-200">${top.name}</span>
                            <span class="text-slate-400 font-semibold">${prog.accuracy || 0}% (${prog.correct}/${prog.total})</span>
                        </div>
                        <div class="w-full bg-slate-100 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                            <div class="bg-brand-600 h-full rounded-full transition-all duration-300" style="width: ${prog.accuracy || 0}%"></div>
                        </div>
                    </div>
                `;
            });
        }

        // --- LATIHAN & QUIZ ---
        function renderLatihanTopics() {
            const container = document.getElementById('topic-list-container');
            container.innerHTML = '';
            
            let topics = [];
            if (currentBook === 1) {
                topics = [
                    {id: "b1_t1", name: "1. Sentence Structure", desc: "Dasar kalimat & jenis-jenisnya."},
                    {id: "b1_t2", name: "2. Parts of Speech", desc: "Noun, Pronoun, Adjective, Adverb."},
                    {id: "b1_t3", name: "3. Tenses Dasar", desc: "Present, Past, & Continuous."}
                ];
            } else if (currentBook === 2) {
                topics = [
                    {id: "b2_t1", name: "1. Words and Phrases", desc: "Analisis frasa lanjutan."},
                    {id: "b2_t2", name: "2. Sentence Patterns", desc: "5 Pola dasar kalimat (SV, SVO, SVC, SVOO, SVOC)."}
                ];
            } else if (currentBook === 3) {
                topics = [
                    {id: "b3_t1", name: "1. Modal Auxiliary Verbs", desc: "Penggunaan can, may, must, should."},
                    {id: "b3_t2", name: "2. WH-Questions", desc: "Formulasi pertanyaan 5W1H (Who, Whom, Whose)."},
                    {id: "b3_t3", name: "3. Linking Verbs", desc: "Kata kerja penghubung (seem, look, taste)."},
                    {id: "b3_t4", name: "4. Conjunctions (FANBOYS)", desc: "Coordinating & correlative conjunctions."},
                    {id: "b3_t5", name: "5. Articles (A, An, The)", desc: "Penggunaan artikel spesifik & umum."}
                ];
            } else if (currentBook === 4) {
                topics = [
                    {id: "b4_t1", name: "1. Present Continuous vs Simple", desc: "Stative verbs & habit vs continuous."},
                    {id: "b4_t2", name: "2. Present Perfect Continuous", desc: "Durasi aksi (how long, for, since)."},
                    {id: "b4_t3", name: "3. Must, Can't & Needn't", desc: "Modal kepastian & ketidakperluan."},
                    {id: "b4_t4", name: "4. Conditionals & Wish", desc: "Kalimat pengandaian & penyesalan."},
                    {id: "b4_t5", name: "5. Passive Voice", desc: "Kalimat pasif standar Cambridge."}
                ];
            } else if (currentBook === 5) {
                topics = [
                    {id: "b5_t1", name: "1. CEFR Synonym Ladder (A2-B1-C1)", desc: "Tingkatan kosakata dari A2, B1/B2, hingga C1/C2 & antonim."},
                    {id: "b5_t2", name: "2. 100 Reading Synonyms & Antonyms", desc: "Sinonim dan antonim penting IELTS Academic Reading."},
                    {id: "b5_t3", name: "3. Advanced Academic Vocabulary", desc: "Kosakata ilmiah dan formal untuk IELTS Writing Task 2."},
                    {id: "b5_t4", name: "4. Essential Phrasal Verbs", desc: "Phrasal verbs natural untuk IELTS Speaking & Writing."}
                ];
            } else if (currentBook === 6) {
                topics = [
                    {id: "b6_t1", name: "1. Lesson I: AKAN (Will, Can, Should, May)", desc: "Pola kalimat masa depan & modal dasar (Positif, Negatif, Tanya)."},
                    {id: "b6_t2", name: "2. Lesson II: SUDAH (Have / Has + KK3)", desc: "Menyatakan sudah/belum (not/yet), since & for."},
                    {id: "b6_t3", name: "3. Lesson III: SEDANG (Sekarang & Lampau)", desc: "KK1+ING dengan is/am/are & was/were + while/when."},
                    {id: "b6_t4", name: "4. Lesson IV: Tanpa Akan/Sudah/Sedang", desc: "Fakta/kebiasaan (KK1+s/es), lampau (KK2) & do/does/did."},
                    {id: "b6_t5", name: "5. Lesson V: Awalan DI- (Kalimat Pasif)", desc: "Semua pola kalimat pasif (will be, have been, being + KK3)."},
                    {id: "b6_t6", name: "6. Lesson VI: Tanpa Kata Kerja (Nominal)", desc: "Kalimat dengan kata benda, kata sifat & kata keterangan."}
                ];
            } else if (currentBook === 7) {
                topics = [
                    {id: "b7_t1", name: "1. Kata Kerja (KK-I, KK-II, KK-III)", desc: "Uji hafalan bentuk kata kerja beraturan & tak beraturan."},
                    {id: "b7_t2", name: "2. Kata Sifat & Kata Keterangan", desc: "Kosakata deskriptif, frekuensi, waktu & jumlah (many/much)."},
                    {id: "b7_t3", name: "3. Kata Ganti, Depan & Angka", desc: "Pronouns, Preposisi AT/IN/ON, pembacaan angka & matematika."},
                    {id: "b7_t4", name: "4. Penggabungan Modal & Kalimat", desc: "Be able to, have to, relative pronouns (who/whom/whose/which)."},
                    {id: "b7_t5", name: "5. Aturan Baku, 'There' & Ekspresi", desc: "5 langkah cek kalimat, There is/are & ungkapan sehari-hari."}
                ];
            } else if (currentBook === 8) {
                topics = [
                    {id: "b8_t1", name: "1. Colors, Body & Health (Daily Vocab)", desc: "Kosakata warna, anatomi tubuh, penyakit & cara pengucapan IPA."},
                    {id: "b8_t2", name: "2. Home, Bathroom, Sports & Routine", desc: "Peralatan rumah, kamar mandi, olahraga & jam UK/US."},
                    {id: "b8_t3", name: "3. Office, Banking, Travel & Idioms", desc: "Ungkapan bisnis, perbankan, wisata & idiom harian."}
                ];
            } else if (currentBook === 9) {
                topics = [
                    {id: "b9_t1", name: "1. Kata Kerja & Kata Sifat Kamus (A–C)", desc: "Uji penguasaan entri kamus Inggris-Indonesia beserta pelafalan IPA."},
                    {id: "b9_t2", name: "2. Kosakata Akademik & Hukum Kamus", desc: "Kata kerja formal dan istilah lanjutan dalam kamus."}
                ];
            }

            topics.forEach(t => {
                container.innerHTML += `
                    <div onclick="startQuiz('${t.id}', '${t.name}')" class="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:border-brand-500 transition cursor-pointer flex justify-between items-center group">
                        <div class="space-y-1">
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white group-hover:text-brand-600 transition">${t.name}</h4>
                            <p class="text-xs text-slate-500 dark:text-slate-400">${t.desc}</p>
                        </div>
                        <button class="bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 text-xs font-bold px-3 py-2 rounded-xl group-hover:bg-brand-600 group-hover:text-white transition shrink-0 min-h-[44px]">
                            Mulai →
                        </button>
                    </div>
                `;
            });
        }

        function startQuiz(topicId, topicName) {
            currentActiveTopicId = topicId;
            wrongQuestionsQueue = [];
            
            let pool = [];
            if (currentBook === 1) pool = bankSoalBook1;
            else if (currentBook === 2) pool = bankSoalBook2;
            else if (currentBook === 3) pool = bankSoalBook3;
            else if (currentBook === 4) pool = bankSoalBook4;
            else if (currentBook === 5) pool = bankSoalBook5;
            else if (currentBook === 6) pool = bankSoalBook6;
            else if (currentBook === 7) pool = bankSoalBook7;
            else if (currentBook === 8) pool = bankSoalBook8;
            else if (currentBook === 9) pool = bankSoalBook9;

            activeQuizQuestions = pool.filter(q => q.topicId === topicId);

            if (activeQuizQuestions.length === 0) {
                alert("Soal untuk topik ini sedang disiapkan.");
                return;
            }

            currentQuizIndex = 0;
            correctCount = 0;
            wrongCount = 0;

            document.getElementById('latihan-menu').classList.add('hidden');
            document.getElementById('quiz-container').classList.remove('hidden');
            document.getElementById('quiz-topic-title').innerText = topicName;
            renderQuestion();
        }

        function renderQuestion() {
            if (currentQuizIndex >= activeQuizQuestions.length) {
                finishQuiz();
                return;
            }

            const q = activeQuizQuestions[currentQuizIndex];
            document.getElementById('quiz-question-counter').innerText = `Soal ${currentQuizIndex + 1} dari ${activeQuizQuestions.length}`;
            document.getElementById('quiz-question-text').innerText = q.question;

            const progPercent = (currentQuizIndex / activeQuizQuestions.length) * 100;
            document.getElementById('quiz-progress-bar').style.width = `${progPercent}%`;

            document.getElementById('quiz-feedback-box').classList.add('hidden');
            const optContainer = document.getElementById('quiz-options-container');
            const inputContainer = document.getElementById('quiz-input-container');

            if (q.type === 'mc') {
                optContainer.classList.remove('hidden');
                inputContainer.classList.add('hidden');
                optContainer.innerHTML = '';
                q.options.forEach((opt, idx) => {
                    let btn = document.createElement('button');
                    btn.className = "w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-brand-500 font-medium text-sm transition flex items-center justify-between min-h-[44px]";
                    btn.innerHTML = `<span>${opt}</span> <span class="w-6 h-6 rounded-full border border-slate-300 dark:border-slate-600 flex items-center justify-center text-xs text-slate-400 shrink-0">${String.fromCharCode(65 + idx)}</span>`;
                    btn.onclick = () => selectOption(idx);
                    optContainer.appendChild(btn);
                });
            } else {
                optContainer.classList.add('hidden');
                inputContainer.classList.remove('hidden');
                document.getElementById('quiz-text-answer').value = '';
                document.getElementById('quiz-input-error').classList.add('hidden');
            }
        }

        function selectOption(idx) {
            const q = activeQuizQuestions[currentQuizIndex];
            const buttons = document.getElementById('quiz-options-container').children;
            for (let i = 0; i < buttons.length; i++) {
                buttons[i].disabled = true;
                if (i === q.answer) {
                    buttons[i].className = "w-full text-left p-3.5 rounded-xl border border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-medium text-sm text-emerald-900 dark:text-emerald-200 flex items-center justify-between min-h-[44px]";
                } else if (i === idx && idx !== q.answer) {
                    buttons[i].className = "w-full text-left p-3.5 rounded-xl border border-rose-500 bg-rose-50 dark:bg-rose-950/40 font-medium text-sm text-rose-900 dark:text-rose-200 flex items-center justify-between min-h-[44px]";
                }
            }

            const isCorrect = (idx === q.answer);
            if (isCorrect) correctCount++;
            else { wrongCount++; wrongQuestionsQueue.push(q); }

            showFeedback(isCorrect, q.explanation);
        }

        function submitTextAnswer() {
            const inputVal = document.getElementById('quiz-text-answer').value.trim();
            const errorEl = document.getElementById('quiz-input-error');
            const inputField = document.getElementById('quiz-text-answer');

            if (!inputVal) {
                errorEl.innerText = "Jawaban tidak boleh kosong";
                errorEl.classList.remove('hidden');
                inputField.classList.add('animate-shake', 'border-rose-500');
                setTimeout(() => inputField.classList.remove('animate-shake'), 300);
                return;
            }

            const q = activeQuizQuestions[currentQuizIndex];
            const norm = s => s.toLowerCase().replace(/\s+/g, " ").trim();
            const isCorrect = norm(inputVal) === norm(q.answer);
            if (isCorrect) correctCount++;
            else { wrongCount++; wrongQuestionsQueue.push(q); }

            document.getElementById('quiz-input-container').classList.add('hidden');
            showFeedback(isCorrect, q.explanation);
        }

        function clearTextError() {
            document.getElementById('quiz-input-error').classList.add('hidden');
            document.getElementById('quiz-text-answer').classList.remove('border-rose-500');
        }

        function showFeedback(isCorrect, explanation) {
            const box = document.getElementById('quiz-feedback-box');
            const header = document.getElementById('quiz-feedback-header');
            const exp = document.getElementById('quiz-feedback-explanation');

            box.classList.remove('hidden');
            if (isCorrect) {
                box.className = "rounded-xl p-4 space-y-3 border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/40";
                header.className = "font-bold text-sm flex items-center gap-2 text-emerald-800 dark:text-emerald-300";
                header.innerHTML = `<i class="fa-solid fa-circle-check text-lg"></i> Jawaban Benar!`;
            } else {
                box.className = "rounded-xl p-4 space-y-3 border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/40";
                header.className = "font-bold text-sm flex items-center gap-2 text-rose-800 dark:text-rose-300";
                header.innerHTML = `<i class="fa-solid fa-circle-xmark text-lg"></i> Jawaban Kurang Tepat.`;
            }
            exp.innerText = explanation;
        }

        function nextQuestion() {
            currentQuizIndex++;
            renderQuestion();
        }

        function finishQuiz() {
            document.getElementById('quiz-container').classList.add('hidden');
            document.getElementById('quiz-result-container').classList.remove('hidden');

            const total = activeQuizQuestions.length;
            const score = Math.round((correctCount / total) * 100);

            document.getElementById('result-score').innerText = `${score}%`;
            document.getElementById('result-correct').innerText = correctCount;
            document.getElementById('result-wrong').innerText = wrongCount;

            userStats.totalDone += total;
            if (!userStats.topicProgress[currentActiveTopicId]) {
                userStats.topicProgress[currentActiveTopicId] = { correct: 0, total: 0, accuracy: 0, name: document.getElementById('quiz-topic-title').innerText };
            }
            let tp = userStats.topicProgress[currentActiveTopicId];
            tp.correct += correctCount;
            tp.total += total;
            tp.accuracy = Math.round((tp.correct / tp.total) * 100);

            saveUserData();

            const retryBtn = document.getElementById('btn-retry-wrong');
            if (wrongQuestionsQueue.length > 0) retryBtn.classList.remove('hidden');
            else retryBtn.classList.add('hidden');
        }

        function retryWrongAnswers() {
            if (wrongQuestionsQueue.length === 0) return;
            activeQuizQuestions = [...wrongQuestionsQueue];
            wrongQuestionsQueue = [];
            currentQuizIndex = 0;
            correctCount = 0;
            wrongCount = 0;

            document.getElementById('quiz-result-container').classList.add('hidden');
            document.getElementById('quiz-container').classList.remove('hidden');
            renderQuestion();
        }

        function returnToLatihanMenu() { quitQuiz(); }
        function quitQuiz() {
            document.getElementById('quiz-container').classList.add('hidden');
            document.getElementById('quiz-result-container').classList.add('hidden');
            document.getElementById('latihan-menu').classList.remove('hidden');
            updateDashboardUI();
        }

        // --- MATERI TABS ---
        function showMateriSection(sectionId, btn) {
            document.querySelectorAll('.materi-section-b1').forEach(s => s.classList.add('hidden'));
            document.getElementById(sectionId).classList.remove('hidden');
            document.querySelectorAll('.materi-tab-b1').forEach(t => {
                t.className = "materi-tab-b1 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap";
            });
            btn.className = "materi-tab-b1 min-h-[44px] bg-brand-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm";
        }

        function showMateriSectionB2(sectionId, btn) {
            document.querySelectorAll('.materi-section-b2').forEach(s => s.classList.add('hidden'));
            document.getElementById(sectionId).classList.remove('hidden');
            document.querySelectorAll('.materi-tab-b2').forEach(t => {
                t.className = "materi-tab-b2 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap";
            });
            btn.className = "materi-tab-b2 min-h-[44px] bg-brand-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm";
        }

        function showMateriSectionB3(sectionId, btn) {
            document.querySelectorAll('.materi-section-b3').forEach(s => s.classList.add('hidden'));
            document.getElementById(sectionId).classList.remove('hidden');
            document.querySelectorAll('.materi-tab-b3').forEach(t => {
                t.className = "materi-tab-b3 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap";
            });
            btn.className = "materi-tab-b3 min-h-[44px] bg-brand-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm";
        }

        function showMateriSectionB4(sectionId, btn) {
            document.querySelectorAll('.materi-section-b4').forEach(s => s.classList.add('hidden'));
            document.getElementById(sectionId).classList.remove('hidden');
            document.querySelectorAll('.materi-tab-b4').forEach(t => {
                t.className = "materi-tab-b4 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap";
            });
            btn.className = "materi-tab-b4 min-h-[44px] bg-brand-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm";
        }

        // --- IELTS HUB INTERACTIVE FUNCTIONS ---
        let currentLadderFilterCat = 'all';

        function showMateriSectionB5(sectionId, btn) {
            document.querySelectorAll('.materi-section-b5').forEach(s => s.classList.add('hidden'));
            const target = document.getElementById(sectionId);
            if (target) target.classList.remove('hidden');

            document.querySelectorAll('.materi-tab-b5').forEach(t => {
                t.className = "materi-tab-b5 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap flex items-center gap-2";
                const b = t.querySelector('span[id^="badge-b5-"]');
                if (b) b.className = "px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200";
            });

            if (btn) {
                btn.className = "materi-tab-b5 min-h-[44px] bg-brand-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm flex items-center gap-2";
                const b = btn.querySelector('span[id^="badge-b5-"]');
                if (b) b.className = "px-2 py-0.5 rounded-full text-[10px] font-black bg-white/20 text-white";
            }
        }

        let cachedVoices = [];
        function loadVoices() {
            if ('speechSynthesis' in window) {
                cachedVoices = window.speechSynthesis.getVoices() || [];
            }
        }
        if ('speechSynthesis' in window) {
            loadVoices();
            window.speechSynthesis.onvoiceschanged = loadVoices;
        }

        function pickVoiceForAccent(accent) {
            const voices = cachedVoices.length ? cachedVoices : (window.speechSynthesis.getVoices() || []);
            const target = accent.toLowerCase(); // 'en-us' or 'en-gb'
            const isUK = target === 'en-gb';

            // 1. Prioritas suara Google / Microsoft / Apple yang sesuai aksen
            let match = voices.find(v => {
                const lang = (v.lang || '').replace('_', '-').toLowerCase();
                const name = (v.name || '').toLowerCase();
                if (isUK) return lang === 'en-gb' && (name.includes('google') || name.includes('daniel') || name.includes('libby') || name.includes('sonia') || name.includes('uk') || name.includes('british'));
                return lang === 'en-us' && (name.includes('google') || name.includes('samantha') || name.includes('aria') || name.includes('guy') || name.includes('us') || name.includes('united states'));
            });
            if (match) return match;

            // 2. Cocokkan kode bahasa persis (en-gb / en-us)
            match = voices.find(v => (v.lang || '').replace('_', '-').toLowerCase() === target);
            if (match) return match;

            // 3. Cocokkan berdasarkan nama aksen
            match = voices.find(v => {
                const name = (v.name || '').toLowerCase();
                return isUK ? (name.includes('uk') || name.includes('british')) : (name.includes('us') || name.includes('american'));
            });
            if (match) return match;

            // 4. Fallback ke bahasa Inggris mana saja
            return voices.find(v => (v.lang || '').toLowerCase().startsWith('en')) || null;
        }

        function speakWord(text, customRate = null) {
            if (!('speechSynthesis' in window) || !text) return;
            window.speechSynthesis.cancel();
            const cleanText = String(text).replace(/[/[\]]/g, '').trim();
            if (!cleanText) return;

            setTimeout(() => {
                const utterance = new SpeechSynthesisUtterance(cleanText);
                utterance.lang = speechAccent;
                utterance.rate = customRate || speechRate;
                const voice = pickVoiceForAccent(speechAccent);
                if (voice) {
                    utterance.voice = voice;
                    utterance.lang = voice.lang;
                }
                window.speechSynthesis.speak(utterance);
            }, 40);
        }

        

        function filterLadderCategory(cat) {
            currentLadderFilterCat = cat;
            ['all', 'verb', 'adj', 'noun'].forEach(c => {
                const btn = document.getElementById('flt-' + c);
                if (!btn) return;
                if (c === cat) {
                    btn.className = "px-2.5 py-1 rounded-lg bg-brand-600 text-white font-bold transition shadow-sm";
                } else {
                    btn.className = "px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold hover:bg-slate-200 transition";
                }
            });
            searchIeltsHub();
        }

        function clearIeltsSearch() {
            const input = document.getElementById('ielts-search-input');
            if (input) {
                input.value = '';
                input.focus();
            }
            searchIeltsHub();
        }

        function resetIeltsFilter() {
            const input = document.getElementById('ielts-search-input');
            if (input) input.value = '';
            filterLadderCategory('all');
        }

        function renderIeltsHub() {
            searchIeltsHub();
        }

        function renderLadderCards(data) {
            const container = document.getElementById('ielts-ladder-cards');
            if (!container) return;
            container.innerHTML = '';

            if (!data || data.length === 0) {
                container.innerHTML = `
                    <div class="p-8 text-center text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                        <div class="w-10 h-10 mx-auto rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <p class="font-bold text-sm text-slate-700 dark:text-slate-200">Tidak ada kosakata yang cocok di bagian Tangga Level.</p>
                        <p class="text-xs text-slate-400">Coba ubah kata kunci atau ganti filter kategori.</p>
                        <button onclick="resetIeltsFilter()" class="mt-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white font-bold text-xs hover:bg-brand-700 transition">Reset Filter & Pencarian</button>
                    </div>
                `;
                return;
            }

            data.forEach(item => {
                const posBadge = item.pos === 'verb' ? 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300' :
                                 item.pos === 'adj' ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300' :
                                 item.pos === 'noun' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' :
                                 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300';
                
                const cleanWord = item.word.split('/')[0].trim();
                const idInfo = (typeof cefrWordIdMap !== 'undefined' && cefrWordIdMap[item.word]) ? cefrWordIdMap[item.word] : null;
                container.innerHTML += `
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-5 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-amber-400 transition space-y-4">
                        <div class="flex flex-wrap justify-between items-start gap-2">
                            <div class="space-y-1">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <h5 class="text-base md:text-lg font-black text-slate-900 dark:text-white tracking-tight">${item.word}</h5>
                                    <span class="text-xs font-bold px-2 py-0.5 rounded-md uppercase ${posBadge}">${item.pos}</span>
                                    ${idInfo ? `<span class="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">🇮🇩 Arti: ${idInfo.id}</span>` : ''}
                                </div>
                            </div>
                            ${buildPronounceBadge(cleanWord)}
                        </div>

                        <!-- 6-Tier CEFR Ladder (A1 -> A2 -> B1 -> B2 -> C1 -> C2) with Audio per Word -->
                        ${(() => {
                            const splitHalf = (str) => {
                                const arr = String(str || '').split(',').map(s => s.trim()).filter(Boolean);
                                const mid = Math.ceil(arr.length / 2);
                                return [arr.slice(0, mid).join(', '), arr.slice(mid).join(', ') || arr[arr.length - 1] || ''];
                            };
                            const [b1Auto, b2Auto] = splitHalf(item.b1_b2);
                            const [c1Auto, c2Auto] = splitHalf(item.c1_c2);
                            const a1Txt = item.a1 || item.word.split('/')[0].trim().toLowerCase();
                            const a2Txt = item.a2 || a1Txt;
                            const b1Txt = item.b1 || b1Auto;
                            const b2Txt = item.b2 || b2Auto;
                            const c1Txt = item.c1 || c1Auto;
                            const c2Txt = item.c2 || c2Auto;
                            return `
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                                <div class="p-3 rounded-xl bg-stone-50 dark:bg-neutral-900 border border-stone-200 dark:border-neutral-800 space-y-1.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Level A1 (Pemula)</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-stone-200 dark:bg-neutral-800 text-zinc-600 dark:text-zinc-300">Band 3–4</span>
                                    </div>
                                    ${buildWordAudioChips(a1Txt, 'bg-white dark:bg-neutral-800 border-stone-200 dark:border-neutral-700 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400')}
                                </div>
                                <div class="p-3 rounded-xl bg-slate-50 dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 space-y-1.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-slate-500">Level A2 (Dasar)</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-200 dark:bg-neutral-800 text-slate-600 dark:text-slate-300">Band 4.5–5</span>
                                    </div>
                                    ${buildWordAudioChips(a2Txt, 'bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-800 dark:text-slate-200 hover:border-slate-400')}
                                    ${idInfo ? `<p class="text-[11px] text-slate-500 dark:text-slate-400">🇮🇩 ${idInfo.a2_id}</p>` : ''}
                                </div>
                                <div class="p-3 rounded-xl bg-sky-50/60 dark:bg-sky-950/20 border border-sky-200/70 dark:border-sky-900/40 space-y-1.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-sky-700 dark:text-sky-400">Level B1 (Menengah)</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-300">Band 5.5–6</span>
                                    </div>
                                    ${buildWordAudioChips(b1Txt, 'bg-white dark:bg-neutral-900 border-sky-200 dark:border-sky-800 text-sky-900 dark:text-sky-200 hover:border-sky-400')}
                                </div>
                                <div class="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 space-y-1.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">Level B2 (Menengah Atas)</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-900/50 text-amber-800 dark:text-amber-300">Band 6.5–7</span>
                                    </div>
                                    ${buildWordAudioChips(b2Txt, 'bg-white dark:bg-neutral-900 border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 hover:border-amber-400')}
                                    ${idInfo ? `<p class="text-[11px] text-amber-700 dark:text-amber-300/80">🇮🇩 ${idInfo.b1_id}</p>` : ''}
                                </div>
                                <div class="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/40 space-y-1.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">Level C1 (Mahir)</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">Band 7.5–8</span>
                                    </div>
                                    ${buildWordAudioChips(c1Txt, 'bg-white dark:bg-neutral-900 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 hover:border-emerald-400')}
                                </div>
                                <div class="p-3 rounded-xl bg-teal-50/60 dark:bg-teal-950/20 border border-teal-200/70 dark:border-teal-900/40 space-y-1.5">
                                    <div class="flex items-center justify-between">
                                        <span class="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">Level C2 (Akademik)</span>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-300">Band 8.5–9</span>
                                    </div>
                                    ${buildWordAudioChips(c2Txt, 'bg-white dark:bg-neutral-900 border-teal-200 dark:border-teal-800 text-teal-900 dark:text-teal-200 hover:border-teal-400')}
                                    ${idInfo ? `<p class="text-[11px] text-teal-700 dark:text-teal-300/80">🇮🇩 ${idInfo.c1_id}</p>` : ''}
                                </div>
                            </div>
                            `;
                        })()}

                        <!-- Antonym Box -->
                        <div class="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/30 space-y-1.5">
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="text-xs font-bold px-2 py-0.5 rounded bg-rose-100 dark:bg-rose-900/50 text-rose-700 dark:text-rose-300 shrink-0">Lawan Kata (Antonym)</span>
                                ${idInfo ? `<span class="text-xs text-rose-700 dark:text-rose-300">🇮🇩 ${idInfo.ant_id}</span>` : ''}
                            </div>
                            ${buildWordAudioChips(item.antonyms, 'bg-white dark:bg-neutral-900 border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 hover:border-rose-400')}
                        </div>

                        <!-- IELTS Application & Sample -->
                        <div class="space-y-1.5 text-xs">
                            <div class="p-2.5 rounded-lg bg-blue-50/60 dark:bg-blue-950/30 text-blue-900 dark:text-blue-300 flex items-start gap-2 border border-blue-100 dark:border-blue-900/30">
                                <i class="fa-solid fa-lightbulb text-blue-500 mt-0.5"></i>
                                <div><strong class="font-bold">Tips Penguji:</strong> ${item.note}</div>
                            </div>
                            <div class="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 italic border border-slate-100 dark:border-slate-800">
                                <strong class="font-semibold text-slate-900 dark:text-slate-200 not-italic">Contoh IELTS:</strong> "${item.example}"
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        function renderReadingSynonyms(data) {
            const container = document.getElementById('reading-synonyms-container');
            if (!container) return;
            container.innerHTML = '';

            if (!data || data.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full p-8 text-center text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                        <div class="w-10 h-10 mx-auto rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <p class="font-bold text-sm text-slate-700 dark:text-slate-200">Tidak ada kata yang cocok di bagian Reading Synonyms.</p>
                        <p class="text-xs text-slate-400">Coba ubah kata kunci atau ganti filter kategori.</p>
                        <button onclick="resetIeltsFilter()" class="mt-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white font-bold text-xs hover:bg-brand-700 transition">Reset Filter & Pencarian</button>
                    </div>
                `;
                return;
            }

            data.forEach(item => {
                const cleanWord = item.word.split('/')[0].trim();
                const rInfo = (typeof readingWordIdMap !== 'undefined' && readingWordIdMap[item.word]) ? readingWordIdMap[item.word] : null;
                container.innerHTML += `
                    <div class="vocab-item-card rounded-2xl p-4 flex flex-col justify-between space-y-2.5">
                        <div class="flex justify-between items-start gap-2">
                            <div class="space-y-1">
                                <div class="flex items-center gap-2 flex-wrap">
                                    <span class="font-extrabold text-sm text-slate-900 dark:text-white">${item.word}</span>
                                    ${rInfo ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">🇮🇩 ${rInfo.id}</span>` : ''}
                                </div>
                                ${buildPronounceBadge(cleanWord)}
                            </div>
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300 uppercase shrink-0">${item.category}</span>
                        </div>
                        <div class="text-xs space-y-1.5 pt-1 border-t border-slate-100 dark:border-slate-700/60">
                            <div class="text-emerald-700 dark:text-emerald-400">
                                <span class="font-bold text-[11px]">Synonym:</span>
                                <span class="font-extrabold ml-1">${item.synonym}</span>
                                ${rInfo ? `<span class="block text-[11px] text-slate-500 dark:text-slate-400">🇮🇩 Persamaan: ${rInfo.syn_id}</span>` : ''}
                            </div>
                            <div class="text-rose-700 dark:text-rose-400">
                                <span class="font-bold text-[11px]">Antonym:</span>
                                <span class="font-extrabold ml-1">${item.antonym}</span>
                                ${rInfo ? `<span class="block text-[11px] text-slate-500 dark:text-slate-400">🇮🇩 Lawan kata: ${rInfo.ant_id}</span>` : ''}
                            </div>
                        </div>
                    </div>
                `;
            });
        }

        function renderAcademicWords(data) {
            const container = document.getElementById('academic-words-container');
            if (!container) return;
            container.innerHTML = '';

            if (!data || data.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full p-8 text-center text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                        <div class="w-10 h-10 mx-auto rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <p class="font-bold text-sm text-slate-700 dark:text-slate-200">Tidak ada kosakata yang cocok di bagian Kosakata Akademik.</p>
                        <p class="text-xs text-slate-400">Coba ubah kata kunci atau ganti filter kategori.</p>
                        <button onclick="resetIeltsFilter()" class="mt-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white font-bold text-xs hover:bg-brand-700 transition">Reset Filter & Pencarian</button>
                    </div>
                `;
                return;
            }

            data.forEach(item => {
                const idDef = (typeof academicWordIdMap !== 'undefined' && academicWordIdMap[item.num]) ? academicWordIdMap[item.num] : '';
                container.innerHTML += `
                    <div class="vocab-item-card rounded-2xl p-4 flex flex-col justify-between space-y-2.5">
                        <div class="flex justify-between items-start gap-2">
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="text-xs font-bold text-slate-400">#${item.num}</span>
                                <h6 class="font-extrabold text-sm text-slate-900 dark:text-white">${item.word}</h6>
                                <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 uppercase">${item.pos}</span>
                            </div>
                            ${buildPronounceBadge(item.word)}
                        </div>
                        <div class="space-y-1">
                            ${idDef ? `<p class="text-xs font-bold text-emerald-700 dark:text-emerald-400">🇮🇩 Arti: ${idDef}</p>` : ''}
                            <p class="text-[11px] text-slate-500 dark:text-slate-400 font-medium">🇬🇧 Def: ${item.def}</p>
                        </div>
                        <div class="p-2 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 italic">
                            "${item.sample}"
                        </div>
                    </div>
                `;
            });
        }

        function renderPhrasalVerbs(data) {
            const container = document.getElementById('phrasal-verbs-container');
            if (!container) return;
            container.innerHTML = '';

            if (!data || data.length === 0) {
                container.innerHTML = `
                    <div class="col-span-full p-8 text-center text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-2">
                        <div class="w-10 h-10 mx-auto rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400">
                            <i class="fa-solid fa-magnifying-glass"></i>
                        </div>
                        <p class="font-bold text-sm text-slate-700 dark:text-slate-200">Tidak ada phrasal verb yang cocok.</p>
                        <p class="text-xs text-slate-400">Phrasal verbs seluruhnya berkategori Verb (Kata Kerja).</p>
                        <button onclick="resetIeltsFilter()" class="mt-2 px-3 py-1.5 rounded-lg bg-brand-600 text-white font-bold text-xs hover:bg-brand-700 transition">Reset Filter & Pencarian</button>
                    </div>
                `;
                return;
            }

            data.forEach(item => {
                container.innerHTML += `
                    <div class="vocab-item-card rounded-2xl p-4 flex flex-col justify-between space-y-2.5">
                        <div class="flex justify-between items-center">
                            <h6 class="font-extrabold text-sm text-brand-600 dark:text-brand-400">${item.verb}</h6>
                            ${buildPronounceBadge(item.verb)}
                        </div>
                        <p class="text-xs font-semibold text-slate-700 dark:text-slate-200">${item.meaning}</p>
                        <div class="p-2 bg-slate-50 dark:bg-slate-900/60 rounded-lg border border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-400 italic">
                            "${item.sample}"
                        </div>
                    </div>
                `;
            });
        }

        function searchIeltsHub() {
            const searchInput = document.getElementById('ielts-search-input');
            const query = (searchInput?.value || '').toLowerCase().trim();
            const clearBtn = document.getElementById('btn-clear-search');
            const resetBtn = document.getElementById('btn-reset-filter');
            const statusText = document.getElementById('ielts-search-status-text');

            if (clearBtn) {
                if (query.length > 0) clearBtn.classList.remove('hidden');
                else clearBtn.classList.add('hidden');
            }

            const isFiltered = (currentLadderFilterCat !== 'all') || (query.length > 0);
            if (resetBtn) {
                if (isFiltered) resetBtn.classList.remove('hidden');
                else resetBtn.classList.add('hidden');
            }

            // 1. Filter Tangga CEFR
            let filteredLadder = cefrLadderData.filter(item => {
                const pos = (item.pos || '').toLowerCase();
                const matchCat = (currentLadderFilterCat === 'all') ||
                    (currentLadderFilterCat === 'verb' && pos.includes('verb') && !pos.includes('adverb')) ||
                    (currentLadderFilterCat === 'adj' && pos.includes('adj') && !pos.includes('adverb')) ||
                    (currentLadderFilterCat === 'noun' && pos.includes('noun'));
                
                const idLadder = (typeof cefrWordIdMap !== 'undefined' && cefrWordIdMap[item.word]) ? (cefrWordIdMap[item.word].id + ' ' + cefrWordIdMap[item.word].b1_id + ' ' + cefrWordIdMap[item.word].c1_id).toLowerCase() : '';
                const matchQuery = !query || idLadder.includes(query) ||
                    (item.word && item.word.toLowerCase().includes(query)) ||
                    (item.a2 && item.a2.toLowerCase().includes(query)) ||
                    (item.b1_b2 && item.b1_b2.toLowerCase().includes(query)) ||
                    (item.c1_c2 && item.c1_c2.toLowerCase().includes(query)) ||
                    (item.antonyms && item.antonyms.toLowerCase().includes(query)) ||
                    (item.note && item.note.toLowerCase().includes(query)) ||
                    (item.example && item.example.toLowerCase().includes(query));
                return matchCat && matchQuery;
            });
            renderLadderCards(filteredLadder);

            // 2. Filter Reading Synonyms
            let filteredReading = readingSynonymsData.filter(item => {
                const cat = (item.category || '').toLowerCase();
                const matchCat = (currentLadderFilterCat === 'all') ||
                    (currentLadderFilterCat === 'verb' && cat.includes('verb') && !cat.includes('adverb')) ||
                    (currentLadderFilterCat === 'adj' && cat.includes('adj') && !cat.includes('adverb')) ||
                    (currentLadderFilterCat === 'noun' && cat.includes('noun'));

                const idRead = (typeof readingWordIdMap !== 'undefined' && readingWordIdMap[item.word]) ? (readingWordIdMap[item.word].id + ' ' + readingWordIdMap[item.word].syn_id + ' ' + readingWordIdMap[item.word].ant_id).toLowerCase() : '';
                const matchQuery = !query || idRead.includes(query) ||
                    (item.word && item.word.toLowerCase().includes(query)) ||
                    (item.synonym && item.synonym.toLowerCase().includes(query)) ||
                    (item.antonym && item.antonym.toLowerCase().includes(query)) ||
                    (item.category && item.category.toLowerCase().includes(query));
                return matchCat && matchQuery;
            });
            renderReadingSynonyms(filteredReading);

            // 3. Filter Academic Words
            let filteredAcademic = academicWordsData.filter(item => {
                const pos = (item.pos || '').toLowerCase();
                const matchCat = (currentLadderFilterCat === 'all') ||
                    (currentLadderFilterCat === 'verb' && (pos.includes('v.') || pos.includes('verb')) && !pos.includes('adv')) ||
                    (currentLadderFilterCat === 'adj' && pos.includes('adj') && !pos.includes('adv')) ||
                    (currentLadderFilterCat === 'noun' && (pos.includes('n.') || pos.includes('noun')));

                const idAcad = (typeof academicWordIdMap !== 'undefined' && academicWordIdMap[item.num]) ? academicWordIdMap[item.num].toLowerCase() : '';
                const matchQuery = !query || idAcad.includes(query) ||
                    (item.word && item.word.toLowerCase().includes(query)) ||
                    (item.def && item.def.toLowerCase().includes(query)) ||
                    (item.sample && item.sample.toLowerCase().includes(query)) ||
                    (item.pos && item.pos.toLowerCase().includes(query));
                return matchCat && matchQuery;
            });
            renderAcademicWords(filteredAcademic);

            // 4. Filter Phrasal Verbs
            let filteredPhrasal = phrasalVerbsData.filter(item => {
                const matchCat = (currentLadderFilterCat === 'all') || (currentLadderFilterCat === 'verb');
                const matchQuery = !query ||
                    (item.verb && item.verb.toLowerCase().includes(query)) ||
                    (item.meaning && item.meaning.toLowerCase().includes(query)) ||
                    (item.sample && item.sample.toLowerCase().includes(query));
                return matchCat && matchQuery;
            });
            renderPhrasalVerbs(filteredPhrasal);

            // Update sub-tab badges
            const b1 = document.getElementById('badge-b5-1');
            const b2 = document.getElementById('badge-b5-2');
            const b3 = document.getElementById('badge-b5-3');
            const b4 = document.getElementById('badge-b5-4');
            if (b1) b1.innerText = filteredLadder.length;
            if (b2) b2.innerText = filteredReading.length;
            if (b3) b3.innerText = filteredAcademic.length;
            if (b4) b4.innerText = filteredPhrasal.length;

            const totalMatches = filteredLadder.length + filteredReading.length + filteredAcademic.length + filteredPhrasal.length;
            const totalPool = cefrLadderData.length + readingSynonymsData.length + academicWordsData.length + phrasalVerbsData.length;

            if (statusText) {
                if (!isFiltered) {
                    statusText.innerText = `Menampilkan semua kosakata (${totalPool} total kosakata)`;
                } else {
                    const catLabel = currentLadderFilterCat === 'verb' ? 'Verbs' :
                                     currentLadderFilterCat === 'adj' ? 'Adjectives' :
                                     currentLadderFilterCat === 'noun' ? 'Nouns' : 'Semua Kategori';
                    if (query) {
                        statusText.innerText = `Ditemukan ${totalMatches} kata cocok untuk "${query}" (Filter: ${catLabel})`;
                    } else {
                        statusText.innerText = `Ditemukan ${totalMatches} kata untuk kategori ${catLabel}`;
                    }
                }
            }
        }

        // --- FLASHCARD LOGIC ---
        function initFlashcards(filter = 'all') {
            if (filter === 'all') activeFlashcards = [...flashcardData];
            else if (filter === 'book1') activeFlashcards = flashcardData.filter(f => f.book === 1);
            else if (filter === 'book2') activeFlashcards = flashcardData.filter(f => f.book === 2);
            else if (filter === 'book3') activeFlashcards = flashcardData.filter(f => f.book === 3);
            else if (filter === 'book4') activeFlashcards = flashcardData.filter(f => f.book === 4);
            else if (filter === 'book5') activeFlashcards = flashcardData.filter(f => f.book === 5);
            else if (filter === 'book6') activeFlashcards = flashcardData.filter(f => f.book === 6);
            else if (filter === 'book7') activeFlashcards = flashcardData.filter(f => f.book === 7);
            else if (filter === 'book8') activeFlashcards = flashcardData.filter(f => f.book === 8);
            else if (filter === 'book9') activeFlashcards = flashcardData.filter(f => f.book === 9);

            currentFCIndex = 0;
            fcMasteredCount = 0;
            fcReviewCount = 0;
            isCardFlipped = false;

            document.getElementById('flashcard-card-container').classList.remove('hidden');
            document.getElementById('flashcard-result-container').classList.add('hidden');
            renderFlashcard();
        }

        function filterFlashcards(type) {
            const filterMap = {
                'all': 'fc-filter-all',
                'book1': 'fc-filter-b1',
                'book2': 'fc-filter-b2',
                'book3': 'fc-filter-b3',
                'book4': 'fc-filter-b4',
                'book5': 'fc-filter-b5',
                'book6': 'fc-filter-b6',
                'book7': 'fc-filter-b7',
                'book8': 'fc-filter-b8',
                'book9': 'fc-filter-b9' 
            };
            Object.keys(filterMap).forEach(k => {
                const btn = document.getElementById(filterMap[k]);
                if (!btn) return;
                if (k === type) {
                    btn.className = "min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-bold bg-brand-600 text-white shadow-sm transition";
                } else {
                    btn.className = "min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition";
                }
            });
            initFlashcards(type);
        }

        function renderFlashcard() {
            if (currentFCIndex >= activeFlashcards.length) {
                finishFlashcards();
                return;
            }

            const card = activeFlashcards[currentFCIndex];
            isCardFlipped = false;
            document.getElementById('flashcard-inner').style.transform = 'rotateY(0deg)';

            document.getElementById('fc-topic-label').innerText = `Buku ${card.book} • ${card.topic}`;
            document.getElementById('fc-question').innerText = card.front;
            document.getElementById('fc-answer').innerText = card.back;
            document.getElementById('fc-explanation').innerText = card.explanation;

            document.getElementById('fc-counter-info').innerText = `Kartu ${currentFCIndex + 1} dari ${activeFlashcards.length}`;
            document.getElementById('fc-stats-badge').innerText = `Hafal: ${fcMasteredCount} | Belum: ${fcReviewCount}`;
        }

        function flipCard() {
            const inner = document.getElementById('flashcard-inner');
            if (!isCardFlipped) {
                inner.style.transform = 'rotateY(180deg)';
                isCardFlipped = true;
            } else {
                inner.style.transform = 'rotateY(0deg)';
                isCardFlipped = false;
            }
        }

        function markFlashcard(isMastered) {
            if (isMastered) fcMasteredCount++;
            else {
                fcReviewCount++;
                activeFlashcards.push(activeFlashcards[currentFCIndex]);
            }
            currentFCIndex++;
            renderFlashcard();
        }

        function nextFlashcard() { currentFCIndex++; renderFlashcard(); }
        function prevFlashcard() { if (currentFCIndex > 0) { currentFCIndex--; renderFlashcard(); } }

        function finishFlashcards() {
            document.getElementById('flashcard-card-container').classList.add('hidden');
            document.getElementById('flashcard-result-container').classList.remove('hidden');

            document.getElementById('fc-res-mastered').innerText = fcMasteredCount;
            document.getElementById('fc-res-review').innerText = fcReviewCount;
        }

        function restartFlashcards() { initFlashcards('all'); }

        // --- COMBINED MODE MODAL ---
        function openCombinedMode() {
            document.getElementById('modal-combined').classList.remove('hidden');
            renderCombinedTopics('all');
            setTimeout(updateScrollButtonVisibility, 60);
        }

        function closeCombinedMode() {
            document.getElementById('modal-combined').classList.add('hidden');
        }

        function filterCombinedTopics(type) { renderCombinedTopics(type); }

        function renderCombinedTopics(type) {
            // Update filter button styling
            const filterTypes = ['all', 'b1', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7', 'b8', 'b9'];
            filterTypes.forEach(t => {
                const btn = document.getElementById(`cmb-filter-${t}`);
                if (btn) {
                    if (t === type) {
                        btn.className = "min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold bg-brand-600 text-white shrink-0";
                    } else {
                        btn.className = "min-h-[44px] px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 shrink-0";
                    }
                }
            });

            const listContainer = document.getElementById('combined-topics-list');
            listContainer.innerHTML = '';
            let topics = [];

            if (type === 'all' || type === 'b1') {
                topics.push({book: 1, name: "Sentence Structure", badge: "📗 Buku 1"});
                topics.push({book: 1, name: "Parts of Speech", badge: "📗 Buku 1"});
                topics.push({book: 1, name: "Tenses Dasar", badge: "📗 Buku 1"});
            }
            if (type === 'all' || type === 'b2') {
                topics.push({book: 2, name: "Words and Phrases", badge: "📘 Buku 2"});
                topics.push({book: 2, name: "Sentence Patterns (SV, SVO, SVC)", badge: "📘 Buku 2"});
            }
            if (type === 'all' || type === 'b3') {
                topics.push({book: 3, name: "Modal Auxiliary Verbs", badge: "📙 Buku 3"});
                topics.push({book: 3, name: "WH-Questions (5W1H)", badge: "📙 Buku 3"});
                topics.push({book: 3, name: "Linking Verbs", badge: "📙 Buku 3"});
                topics.push({book: 3, name: "Conjunctions (FANBOYS)", badge: "📙 Buku 3"});
                topics.push({book: 3, name: "Articles (A, An, The)", badge: "📙 Buku 3"});
            }
            if (type === 'all' || type === 'b4') {
                topics.push({book: 4, name: "Present Continuous vs Simple", badge: "📕 Buku 4"});
                topics.push({book: 4, name: "Present Perfect Continuous", badge: "📕 Buku 4"});
                topics.push({book: 4, name: "Must, Can't & Needn't", badge: "📕 Buku 4"});
                topics.push({book: 4, name: "Conditionals & Wish", badge: "📕 Buku 4"});
                topics.push({book: 4, name: "Passive Voice", badge: "📕 Buku 4"});
            }
            if (type === 'all' || type === 'b5') {
                topics.push({book: 5, name: "CEFR Synonym Ladder & IELTS Vocab", badge: "🎯 Modul 5"});
            }
            if (type === 'all' || type === 'b6') {
                topics.push({book: 6, name: "Lesson I–III: AKAN, SUDAH, SEDANG", badge: "🩵 Modul 6"});
                topics.push({book: 6, name: "Lesson IV–VI: Habit/Lampau, Awalan DI-, Nominal", badge: "🩵 Modul 6"});
            }
            if (type === 'all' || type === 'b7') {
                topics.push({book: 7, name: "474 Kata Kerja (KK1-KK3) & 467 Sifat/Keterangan", badge: "📖 Modul 7"});
                topics.push({book: 7, name: "Kata Ganti, Depan, Angka, Aturan & Ekspresi", badge: "📖 Modul 7"});
            }
            if (type === 'all' || type === 'b8') {
                topics.push({book: 8, name: "Daily Vocabulary Kelas Bahasa (24 Topik + How to Pronounce)", badge: "🗣️ Modul 8"});
            }
            if (type === 'all' || type === 'b9') {
                topics.push({book: 9, name: "Kamus Inggris-Indonesia Lengkap + IPA Pronunciation", badge: "📚 Modul 9"});
            }

            topics.forEach(tp => {
                listContainer.innerHTML += `
                    <div class="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-700 flex justify-between items-center text-xs gap-2">
                        <div class="flex items-center gap-2 truncate">
                            <span class="font-bold shrink-0">${tp.badge}</span>
                            <span class="text-slate-700 dark:text-slate-300 truncate font-medium">${tp.name}</span>
                        </div>
                        <button onclick="jumpToBookTopic(${tp.book})" class="text-brand-600 dark:text-brand-400 font-bold hover:underline shrink-0 min-h-[44px] px-2 flex items-center">
                            Baca →
                        </button>
                    </div>
                `;
            });
        }

        function jumpToBookTopic(bookNum) {
            closeCombinedMode();
            selectBook(bookNum);
            switchTab('materi');
        }


        // --- MODUL 6: ENGLISH IS EASY! (METODE CARAKITA) ---
        function showMateriSectionB6(sectionId, btn) {
            document.querySelectorAll('.materi-section-b6').forEach(s => s.classList.add('hidden'));
            const target = document.getElementById(sectionId);
            if (target) target.classList.remove('hidden');
            document.querySelectorAll('.materi-tab-b6').forEach(t => {
                t.className = "materi-tab-b6 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap";
            });
            if (btn) {
                btn.className = "materi-tab-b6 min-h-[44px] bg-cyan-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm";
            }
        }

        function toggleB6Answer(elId, answerText) {
            const box = document.getElementById(elId);
            if (!box) return;
            box.classList.toggle('hidden');
            speakWord(answerText);
        }

        function renderBook6Hub() {
            const wrapper = document.getElementById('b6-lessons-wrapper');
            if (!wrapper || wrapper.dataset.rendered === '1') return;
            wrapper.dataset.rendered = '1';

            wrapper.innerHTML = book6LessonsData.map((lesson, idx) => `
                <div id="${lesson.id}" class="materi-section-b6 ${idx === 0 ? '' : 'hidden'} space-y-5">
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-700 pb-3">
                            <h3 class="font-extrabold text-base md:text-lg text-slate-900 dark:text-white">${lesson.title}</h3>
                            <span class="bg-cyan-100 dark:bg-cyan-950 text-cyan-800 dark:text-cyan-300 text-xs font-bold px-2.5 py-1 rounded-lg">${lesson.badge}</span>
                        </div>
                        <p class="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">${lesson.intro}</p>

                        <div class="space-y-2.5">
                            <h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-400">Pola Kalimat Utama</h4>
                            <div class="grid grid-cols-1 gap-2.5">
                                ${lesson.patterns.map(p => `
                                    <div class="p-3.5 rounded-xl border ${p.color}">
                                        <span class="text-[11px] font-bold uppercase tracking-wider block mb-1">${p.label}</span>
                                        <p class="font-mono font-extrabold text-xs md:text-sm">${p.formula}</p>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                        <h4 class="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                            <i class="fa-solid fa-comments text-cyan-500"></i> Contoh Kalimat & Pengucapan
                        </h4>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            ${lesson.examples.map(ex => `
                                <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-100 dark:border-slate-700 flex justify-between items-start gap-3">
                                    <div class="space-y-1 text-xs">
                                        <p class="font-semibold text-slate-700 dark:text-slate-200">${ex.id}</p>
                                        <p class="font-bold text-cyan-700 dark:text-cyan-400">${ex.en}</p>
                                    </div>
                                    <button onclick="speakWord('${ex.en.replace(/'/g, "\\'")}')" class="w-8 h-8 rounded-lg bg-cyan-50 dark:bg-cyan-950/50 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-100 flex items-center justify-center shrink-0" title="Dengarkan">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                        <div class="flex flex-wrap items-center justify-between gap-2">
                            <h4 class="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                                <i class="fa-solid fa-pen-to-square text-amber-500"></i> Latihan Terjemahan Cepat (Dari Buku EC)
                            </h4>
                            <span class="text-[11px] text-slate-400">Coba terjemahkan dulu, lalu klik untuk cek jawaban</span>
                        </div>
                        <div class="space-y-2.5">
                            ${lesson.exercises.map((ex, eIdx) => {
                                const ansId = `b6-ans-${idx}-${eIdx}`;
                                const safeAns = ex.a.replace(/'/g, "\\'");
                                return `
                                    <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700 space-y-2">
                                        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <p class="text-xs font-semibold text-slate-800 dark:text-slate-200">${eIdx + 1}. ${ex.q}</p>
                                            <button onclick="toggleB6Answer('${ansId}', '${safeAns}')" class="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-[11px] transition shrink-0 self-start sm:self-auto">
                                                <i class="fa-solid fa-eye mr-1"></i> Lihat Jawaban & Suara
                                            </button>
                                        </div>
                                        <div id="${ansId}" class="hidden p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs font-bold text-emerald-800 dark:text-emerald-300 flex items-center justify-between gap-2">
                                            <span>${ex.a}</span>
                                            <button onclick="speakWord('${safeAns}')" class="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800"><i class="fa-solid fa-volume-high"></i></button>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `).join('');
        }

        // --- MODUL 7: BUKU DAFTAR KATA & ATURAN PRAKTIS EC ---
        let b7VerbType = 'all';
        let b7AdjAdvType = 'all';

        function showMateriSectionB7(sectionId, btn) {
            document.querySelectorAll('.materi-section-b7').forEach(s => s.classList.add('hidden'));
            const target = document.getElementById(sectionId);
            if (target) target.classList.remove('hidden');
            document.querySelectorAll('.materi-tab-b7').forEach(t => {
                t.className = "materi-tab-b7 min-h-[44px] bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap flex items-center gap-2";
                const b = t.querySelector('span[id^="badge-b7-"]');
                if (b) b.className = "px-2 py-0.5 rounded-full text-[10px] font-black bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200";
            });
            if (btn) {
                btn.className = "materi-tab-b7 min-h-[44px] bg-teal-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition whitespace-nowrap shadow-sm flex items-center gap-2";
                const b = btn.querySelector('span[id^="badge-b7-"]');
                if (b) b.className = "px-2 py-0.5 rounded-full text-[10px] font-black bg-white/20 text-white";
            }
        }

        function setBook7VerbType(type) {
            b7VerbType = type;
            ['all', 'irreg', 'reg'].forEach(t => {
                const btn = document.getElementById('b7-vf-' + t);
                if (!btn) return;
                btn.className = (t === type)
                    ? "px-2.5 py-1 rounded-lg bg-teal-600 text-white font-bold transition"
                    : "px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold transition";
            });
            filterBook7Verbs();
        }

        function clearBook7VerbSearch() {
            const inp = document.getElementById('b7-verb-search');
            if (inp) { inp.value = ''; inp.focus(); }
            filterBook7Verbs();
        }
        function clearBook7AdjAdvSearch() {
            const inp = document.getElementById('b7-adjadv-search');
            if (inp) { inp.value = ''; inp.focus(); }
            filterBook7AdjAdv();
        }
        function filterBook7Verbs() {
            const q = (document.getElementById('b7-verb-search')?.value || '').toLowerCase().trim();
            const clr = document.getElementById('b7-verb-clear');
            if (clr) { if (q.length > 0) clr.classList.remove('hidden'); else clr.classList.add('hidden'); }
            const tbody = document.getElementById('b7-verbs-tbody');
            const status = document.getElementById('b7-verb-status');
            const badge = document.getElementById('badge-b7-verbs');
            if (!tbody) return;

            const filtered = ecVerbsData.filter(v => {
                const matchType = b7VerbType === 'all' || (b7VerbType === 'irreg' ? v.irreg : !v.irreg);
                const matchQ = !q || v.id.toLowerCase().includes(q) || v.v1.toLowerCase().includes(q) || v.v2.toLowerCase().includes(q) || v.v3.toLowerCase().includes(q);
                return matchType && matchQ;
            });

            if (badge) badge.innerText = filtered.length;
            if (status) status.innerText = `Menampilkan ${filtered.length} dari ${ecVerbsData.length} kata kerja`;

            if (filtered.length === 0) {
                tbody.innerHTML = '<tr><td colspan="6" class="py-8 text-center text-slate-400">Tidak ada kata kerja yang cocok.</td></tr>';
                return;
            }

            tbody.innerHTML = filtered.map(v => {
                const speakAll = `${v.v1.split(',')[0].trim()}, ${v.v2.split(',')[0].trim()}, ${v.v3.split(',')[0].trim()}`.replace(/'/g, "\\'");
                const v2Class = v.irreg ? 'text-amber-700 dark:text-amber-400 font-bold' : 'text-slate-700 dark:text-slate-300 font-medium';
                const v3Class = v.irreg ? 'text-rose-700 dark:text-rose-400 font-bold' : 'text-slate-700 dark:text-slate-300 font-medium';
                return `
                    <tr class="hover:bg-slate-50 dark:hover:bg-slate-700/40 transition">
                        <td class="py-2.5 px-3 text-slate-400 font-bold align-top">${v.num}</td>
                        <td class="py-2.5 px-3 font-semibold text-slate-800 dark:text-slate-200 align-top">${v.id}</td>
                        <td class="py-2.5 px-3 align-top">${buildVerbCellPronounce(v.v1, 'font-bold text-teal-700 dark:text-teal-400')}</td>
                        <td class="py-2.5 px-3 align-top">${buildVerbCellPronounce(v.v2, v2Class)}</td>
                        <td class="py-2.5 px-3 align-top">${buildVerbCellPronounce(v.v3, v3Class)}</td>
                        <td class="py-2.5 px-3 text-right whitespace-nowrap align-top">
                            <div class="inline-flex items-center gap-1 flex-nowrap">
                                <button onclick="event.stopPropagation(); speakWord('${speakAll}')" class="btn-3d px-2.5 h-7 rounded-md bg-zinc-900 hover:bg-zinc-700 dark:bg-zinc-100 dark:hover:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-zinc-200 transition inline-flex items-center gap-1 text-[10px] font-semibold shrink-0" title="Putar V1, V2, V3 berurutan">
                                    <i class="fa-solid fa-play text-[9px]"></i> V1–V3
                                </button>
                                <button onclick="event.stopPropagation(); speakWord('${speakAll}', 0.6)" class="btn-3d px-2 h-7 rounded-md bg-white dark:bg-neutral-800 border-stone-300 dark:border-neutral-700 text-zinc-700 dark:text-zinc-300 hover:bg-stone-100 dark:hover:bg-neutral-700 transition inline-flex items-center justify-center text-[10px] font-semibold shrink-0" title="Putar V1–V3 mode lambat (0.6x)">
                                    0.6x
                                </button>
                            </div>
                        </td>
                    </tr>
                `;
            }).join('');
        }

        function setBook7AdjAdvType(type) {
            b7AdjAdvType = type;
            ['all', 'adj', 'adv'].forEach(t => {
                const btn = document.getElementById('b7-af-' + t);
                if (!btn) return;
                btn.className = (t === type)
                    ? "px-2.5 py-1 rounded-lg bg-teal-600 text-white font-bold transition"
                    : "px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-semibold transition";
            });
            filterBook7AdjAdv();
        }

        function filterBook7AdjAdv() {
            const q = (document.getElementById('b7-adjadv-search')?.value || '').toLowerCase().trim();
            const clr = document.getElementById('b7-adjadv-clear');
            if (clr) { if (q.length > 0) clr.classList.remove('hidden'); else clr.classList.add('hidden'); }
            const grid = document.getElementById('b7-adjadv-grid');
            const status = document.getElementById('b7-adjadv-status');
            const badge = document.getElementById('badge-b7-adjadv');
            if (!grid) return;

            let combined = [];
            if (b7AdjAdvType === 'all' || b7AdjAdvType === 'adj') {
                combined.push(...ecAdjData.map(x => ({ ...x, kind: 'Kata Sifat', badgeClass: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300' })));
            }
            if (b7AdjAdvType === 'all' || b7AdjAdvType === 'adv') {
                combined.push(...ecAdvData.map(x => ({ ...x, kind: 'Keterangan', badgeClass: 'bg-sky-100 text-sky-800 dark:bg-sky-950 dark:text-sky-300' })));
            }

            const filtered = combined.filter(item => !q || item.id.toLowerCase().includes(q) || item.en.toLowerCase().includes(q));
            if (badge) badge.innerText = filtered.length;
            if (status) status.innerText = `Menampilkan ${filtered.length} kata`;

            if (filtered.length === 0) {
                grid.innerHTML = '<div class="col-span-full p-8 text-center text-slate-400 bg-white dark:bg-slate-800 rounded-2xl border border-dashed">Tidak ada kata yang cocok.</div>';
                return;
            }

            grid.innerHTML = filtered.map(item => `
                <div class="vocab-item-card rounded-xl p-4 flex flex-col justify-between gap-2.5">
                    <div class="space-y-1.5">
                        <div class="flex items-center justify-between gap-1.5">
                            <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${item.badgeClass}">${item.kind} #${item.num}</span>
                        </div>
                        <p class="text-sm font-bold text-zinc-900 dark:text-zinc-100 leading-snug">${item.en}</p>
                        <p class="text-xs font-medium text-zinc-600 dark:text-zinc-400 leading-snug">🇮🇩 ${item.id}</p>
                    </div>
                    <div class="pt-2 border-t border-stone-100 dark:border-neutral-800 flex items-center justify-between gap-1.5 flex-wrap">
                        ${buildPronounceBadge(item.en.split(',')[0])}
                    </div>
                </div>
            `).join('');
        }

        function renderBook7StaticSections() {
            const s3 = document.getElementById('sec-b7-3');
            if (s3 && !s3.dataset.rendered) {
                s3.dataset.rendered = '1';
                s3.innerHTML = `
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">1. Kata Ganti (Pronouns) Lengkap</h3>
                        <div class="overflow-x-auto">
                            <table class="w-full text-left border-collapse text-xs">
                                <thead>
                                    <tr class="bg-teal-50 dark:bg-teal-950/50 text-teal-800 dark:text-teal-300">
                                        <th class="p-2.5 font-bold">Arti</th>
                                        <th class="p-2.5 font-bold">Subjek (Depan)</th>
                                        <th class="p-2.5 font-bold">Objek (Belakang KK)</th>
                                        <th class="p-2.5 font-bold">Kepemilikan + Benda</th>
                                        <th class="p-2.5 font-bold">Milik (Tanpa Benda)</th>
                                    </tr>
                                </thead>
                                <tbody class="divide-y divide-slate-100 dark:divide-slate-700">
                                    <tr><td class="p-2.5 font-semibold">Saya</td><td class="p-2.5 font-bold">I</td><td class="p-2.5">me</td><td class="p-2.5">my (book)</td><td class="p-2.5 font-bold text-teal-600">mine</td></tr>
                                    <tr><td class="p-2.5 font-semibold">Kamu / Kalian</td><td class="p-2.5 font-bold">You</td><td class="p-2.5">you</td><td class="p-2.5">your (bag)</td><td class="p-2.5 font-bold text-teal-600">yours</td></tr>
                                    <tr><td class="p-2.5 font-semibold">Kami / Kita</td><td class="p-2.5 font-bold">We</td><td class="p-2.5">us</td><td class="p-2.5">our (house)</td><td class="p-2.5 font-bold text-teal-600">ours</td></tr>
                                    <tr><td class="p-2.5 font-semibold">Mereka</td><td class="p-2.5 font-bold">They</td><td class="p-2.5">them</td><td class="p-2.5">their (teacher)</td><td class="p-2.5 font-bold text-teal-600">theirs</td></tr>
                                    <tr><td class="p-2.5 font-semibold">Dia (Laki-laki)</td><td class="p-2.5 font-bold">He</td><td class="p-2.5">him</td><td class="p-2.5">his (dog)</td><td class="p-2.5 font-bold text-teal-600">his</td></tr>
                                    <tr><td class="p-2.5 font-semibold">Dia (Perempuan)</td><td class="p-2.5 font-bold">She</td><td class="p-2.5">her</td><td class="p-2.5">her (friend)</td><td class="p-2.5 font-bold text-teal-600">hers</td></tr>
                                    <tr><td class="p-2.5 font-semibold">Dia (Benda/Hewan)</td><td class="p-2.5 font-bold">It</td><td class="p-2.5">it</td><td class="p-2.5">its (tail)</td><td class="p-2.5 text-slate-400">-</td></tr>
                                </tbody>
                            </table>
                        </div>
                        <p class="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl"><strong>Catatan:</strong> Untuk kepemilikan nama orang, tambahkan <strong>'s</strong>. Contoh: Buku Rudi = <em>Rudi's book</em>, Teman ayah saya = <em>My father's friend</em>.</p>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">2. Kata Depan (AT, IN, ON)</h3>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"><span class="font-bold text-teal-600">IN</span> — Kota/Negara/Benua<br><span class="text-slate-500">in Jakarta, in Indonesia, in Asia</span></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"><span class="font-bold text-teal-600">AT / ON</span> — Alamat spesifik<br><span class="text-slate-500">at Jalan Surapati 17, on Orchard Road</span></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"><span class="font-bold text-teal-600">AT</span> — Waktu spesifik<br><span class="text-slate-500">at 6 o'clock, at noon</span></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"><span class="font-bold text-teal-600">ON</span> — Hari / Tanggal<br><span class="text-slate-500">on Monday, on July 1st</span></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"><span class="font-bold text-teal-600">IN</span> — Bulan / Tahun<br><span class="text-slate-500">in January, in 2003</span></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700"><span class="font-bold text-teal-600">ON / IN</span> — Permukaan & Kendaraan<br><span class="text-slate-500">on the table, on a bus, in a taxi, on TV</span></div>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">3. Angka, Tanggal, Waktu & Operasi Matematika</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 space-y-2">
                                <h4 class="font-bold text-teal-700 dark:text-teal-400">Angka, Desimal & Bilangan Tingkat</h4>
                                <p>• Ribuan pakai <strong>koma (,)</strong>, desimal pakai <strong>titik (.)</strong>: 1,296.28 = <em>one thousand two hundred and ninety six point twenty eight</em>.</p>
                                <p>• Urutan: 1st (first), 2nd (second), 3rd (third), 4th (fourth), 5th (fifth).</p>
                                <p>• Tanggal: 21st December 2020 = <em>on the twenty first of December twenty twenty</em>.</p>
                                <p>• Nomor telepon / ruangan dibaca per angka: room 2428 = <em>room two four two eight</em>.</p>
                            </div>
                            <div class="p-4 rounded-xl bg-slate-50 dark:bg-slate-900 space-y-2">
                                <h4 class="font-bold text-teal-700 dark:text-teal-400">Waktu, Matematika, Pecahan & Ukuran</h4>
                                <p>• Jam 02.15 = <em>a quarter past two</em> | 02.30 = <em>half past two</em> | 02.45 = <em>a quarter to three</em>.</p>
                                <p>• 1+1=2 (<em>plus / added by</em>), 3-1=2 (<em>minus</em>), 3x2=6 (<em>times / multiplied by</em>), 8:2=4 (<em>divided by</em>).</p>
                                <p>• Pangkat & Akar: 3²=9 (<em>Three squared is nine</em>), √9=3 (<em>Square root of nine is three</em>).</p>
                                <p>• Pecahan & Ukuran: 1/2 (<em>half</em>), 1/4 (<em>a quarter</em>), 25% (<em>twenty five percent</em>), 2 m² (<em>two square meters</em>), 90° (<em>ninety degrees</em>).</p>
                            </div>
                        </div>
                    </div>
                `;
            }

            const s4 = document.getElementById('sec-b7-4');
            if (s4 && !s4.dataset.rendered) {
                s4.dataset.rendered = '1';
                s4.innerHTML = `
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">1. Menggabungkan AKAN, BISA, HARUS, SUDAH</h3>
                        <p class="text-xs text-slate-600 dark:text-slate-300">Kata <strong>can, should, will</strong> tidak boleh digabung langsung (salah: <em>I will can</em>). Gunakan padanannya:</p>
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                            <div class="p-3.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800">
                                <span class="font-bold text-teal-800 dark:text-teal-300">can ➔ (be) able to</span>
                                <p class="mt-1"><em>I <strong>will be able to</strong> speak English in two months.</em></p>
                                <p class="mt-1"><em>I <strong>have been able to</strong> swim now.</em></p>
                            </div>
                            <div class="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                                <span class="font-bold text-amber-800 dark:text-amber-300">should ➔ have to</span>
                                <p class="mt-1"><em>You <strong>may have to</strong> come again.</em></p>
                                <p class="mt-1"><em>He <strong>has to</strong> drink much water.</em></p>
                            </div>
                            <div class="p-3.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800">
                                <span class="font-bold text-indigo-800 dark:text-indigo-300">will ➔ (be) going to</span>
                                <p class="mt-1"><em>We <strong>may be going to</strong> buy a new house.</em></p>
                                <p class="mt-1"><em>I <strong>am going to</strong> come tomorrow.</em></p>
                            </div>
                        </div>
                        <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 text-xs space-y-1">
                            <p class="font-bold">Akan sudah / Harus sudah / Mungkin sudah (Modal + HAVE + KK3):</p>
                            <p>• <em>I <strong>will have worked</strong> next week.</em> (akan sudah bekerja) • <em>I <strong>should have paid</strong> the book.</em> (harus sudah membayar)</p>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">2. Menggabungkan Kalimat (Kata Sambung & Relative Clauses)</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 space-y-1.5">
                                <span class="font-bold text-teal-600">Orang & Benda (that / who / which / whom / whose)</span>
                                <p>• <strong>who</strong> (orang subjek): <em>The girl <strong>who</strong> is wearing a white shirt...</em></p>
                                <p>• <strong>whom</strong> (orang objek): <em>The man <strong>whom</strong> I met yesterday...</em></p>
                                <p>• <strong>whose</strong> (miliknya): <em>The man <strong>whose</strong> car you borrowed...</em></p>
                                <p>• <strong>which</strong> (benda): <em>The ship <strong>which</strong> is broken...</em></p>
                            </div>
                            <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900 space-y-1.5">
                                <span class="font-bold text-teal-600">Tempat, Waktu, Alasan & Bentuk Ringkas (-ing / KK3)</span>
                                <p>• <strong>where / when / why</strong>: <em>The village <strong>where</strong> I was born...</em></p>
                                <p>• <strong>to whom / with whom / without which</strong>: <em>without which we might have got lost.</em></p>
                                <p>• <strong>Ringkas Aktif (-ing)</strong>: <em>The man <strong>talking</strong> to my father is Amir.</em></p>
                                <p>• <strong>Ringkas Pasif (KK3)</strong>: <em>The goods <strong>made</strong> here have good quality.</em></p>
                            </div>
                        </div>
                    </div>
                `;
            }

            const s5 = document.getElementById('sec-b7-5');
            if (s5 && !s5.dataset.rendered) {
                s5.dataset.rendered = '1';
                const expressions = [
                    { cat: 'Sapaan', id: 'Halo, apa kabar? / Bagaimana kabarmu?', en: "Hello, how are you? / How's it going?" },
                    { cat: 'Sapaan', id: 'Hai, apa yang terjadi? / Apa yang baru?', en: "Hi, what's up? / What's new with you?" },
                    { cat: 'Terima Kasih', id: 'Terima kasih banyak / Saya menghargainya', en: 'Thanks a lot / I appreciate it' },
                    { cat: 'Terima Kasih', id: 'Sama-sama / Tidak masalah', en: "You're welcome / No problem" },
                    { cat: 'Permintaan Maaf', id: 'Maaf / Permisi / Saya meminta maaf', en: 'Sorry / Excuse me / I apologize / Pardon me' },
                    { cat: 'Penutup', id: 'Sampai jumpa lagi / Hati-hati', en: 'See you later / Take care / Have a nice day' },
                    { cat: 'Lainnya', id: 'Berapa harga ini? / Jam berapa sekarang?', en: 'How much is this? / What time is it?' },
                    { cat: 'Lainnya', id: 'Saya tidak mengerti. / Bisakah Anda membantu saya?', en: "I don't understand. / Can you help me?" }
                ];
                s5.innerHTML = `
                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-4">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">1. Beberapa Aturan Baku (5 Langkah Pengecekan Kalimat)</h3>
                        <ol class="list-decimal list-inside space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                            <li><strong>LAMPAU atau TIDAK:</strong> Lampau mengubah is/am/are ➔ <em>was/were</em>, have/has ➔ <em>had</em>, KK1 ➔ <em>KK2</em> (tanya/negatif pakai <em>did</em>).</li>
                            <li><strong>JAMAK atau TUNGGAL:</strong> Perhatikan <em>have/has</em>, <em>is/are</em>, <em>was/were</em>, serta <em>do/does</em> dan akhiran <em>-s/-es</em>.</li>
                            <li><strong>Menggunakan KATA KERJA atau TIDAK:</strong> Jika tidak ada kata kerja, wajib ada <em>be/is/am/are/was/were</em>.</li>
                            <li><strong>Menggunakan AKAN, SUDAH, SEDANG atau TIDAK.</strong></li>
                            <li><strong>Kata kerjanya menggunakan DI- (Pasif) atau TIDAK.</strong></li>
                        </ol>
                        <div class="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs space-y-1">
                            <p class="font-bold text-amber-800 dark:text-amber-300">Aturan Emas Wajib Ingat:</p>
                            <p>• <strong>Have/has/had</strong> (sudah) selalu diikuti <strong>KK-III</strong> • <strong>Do/does/did</strong> selalu diikuti <strong>KK-I</strong></p>
                            <p>• <strong>Will, can, should, may, might</strong> selalu diikuti <strong>KK-I</strong> • <strong>To</strong> diikuti <strong>KK-I</strong></p>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">2. Menyatakan ADA (There)</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900">• <strong>Ada (tunggal/tak terhitung):</strong> <em>There is a book / little water.</em></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900">• <strong>Ada (jamak):</strong> <em>There are some books.</em> (Lampau: <em>There were...</em>)</div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900">• <strong>Akan / Sudah / Harus ada:</strong> <em>There will be / has been / should be...</em></div>
                            <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900">• <strong>Tidak ada:</strong> <em>There is no money.</em> • <em>Nothing</em> (tak ada apa-apa) • <em>Nobody</em> (tak seorang pun)</div>
                        </div>
                    </div>

                    <div class="bg-white dark:bg-slate-800 rounded-2xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-3">
                        <h3 class="font-bold text-base text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-700 pb-2">3. Ekspresi Umum Sehari-hari</h3>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            ${expressions.map(e => `
                                <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-700 flex justify-between items-center gap-2 text-xs">
                                    <div>
                                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-300">${e.cat}</span>
                                        <p class="font-medium text-slate-600 dark:text-slate-300 mt-1">${e.id}</p>
                                        <p class="font-bold text-teal-700 dark:text-teal-400">${e.en}</p>
                                    </div>
                                    <button onclick="speakWord('${e.en.split('/')[0].replace(/'/g, "\\'")}')" class="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/50 text-teal-600 dark:text-teal-400 flex items-center justify-center shrink-0">
                                        <i class="fa-solid fa-volume-high text-xs"></i>
                                    </button>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }
        }

        function renderBook7Hub() {
            filterBook7Verbs();
            filterBook7AdjAdv();
            renderBook7StaticSections();
        }

        function startMixedExam() {
            closeCombinedMode();
            let combinedPool = [...bankSoalBook1, ...bankSoalBook2, ...bankSoalBook3, ...bankSoalBook4, ...bankSoalBook5, ...bankSoalBook6, ...bankSoalBook7, ...bankSoalBook8, ...bankSoalBook9];
            combinedPool.sort(() => Math.random() - 0.5);
            activeQuizQuestions = combinedPool.slice(0, 20);

            currentBook = 1;
            currentQuizIndex = 0;
            correctCount = 0;
            wrongCount = 0;
            currentActiveTopicId = "mixed_exam_9books";
            document.getElementById("app-title").innerText = "Ujian Campuran 9 Modul";
            document.getElementById("app-subtitle").innerText = "20 Soal Acak dari Seluruh Kurikulum";
            

            document.getElementById('view-home').classList.add('hidden');
            document.getElementById('view-workspace').classList.remove('hidden');
            switchTab('latihan');

            document.getElementById('latihan-menu').classList.add('hidden');
            document.getElementById('quiz-container').classList.remove('hidden');
            document.getElementById('quiz-topic-title').innerText = "📝 Ujian Gabungan 9 Modul";
            renderQuestion();
        }


        // --- MODUL 8: DAILY VOCABULARY (KELAS BAHASA) ---
        let activeDvChapter = 'all';

        function renderBook8Hub() {
            const chNav = document.getElementById('b8-chapter-pills');
            if (chNav && !chNav.dataset.rendered) {
                chNav.dataset.rendered = '1';
                chNav.innerHTML = `
                    <button onclick="setBook8Chapter('all')" id="b8-ch-all" class="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white shrink-0 transition shadow-sm">Semua Bab (${dailyVocabData.length})</button>
                    ${dailyVocabData.map(c => `
                        <button onclick="setBook8Chapter('${c.id}')" id="b8-ch-${c.id}" class="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 transition">${c.title}</button>
                    `).join('')}
                `;
            }
            initHorizontalScrollMenus();
            filterBook8Vocab();
        }

        function setBook8Chapter(chId) {
            activeDvChapter = chId;
            document.querySelectorAll('[id^="b8-ch-"]').forEach(b => {
                if (b.id === `b8-ch-${chId}`) {
                    b.className = "px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white shrink-0 transition shadow-sm";
                } else {
                    b.className = "px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 shrink-0 transition";
                }
            });
            initHorizontalScrollMenus();
            filterBook8Vocab();
        }

        function filterBook8Vocab() {
            const query = (document.getElementById('b8-search-input')?.value || '').toLowerCase().trim();
            const container = document.getElementById('b8-content-container');
            if (!container) return;

            const chapters = dailyVocabData.filter(c => activeDvChapter === 'all' || c.id === activeDvChapter);
            let htmlOut = '';

            chapters.forEach(ch => {
                const matchedItems = ch.items.filter(it =>
                    !query ||
                    it.vocab.toLowerCase().includes(query) ||
                    it.meaning.toLowerCase().includes(query) ||
                    it.ipa.toLowerCase().includes(query) ||
                    it.cat.toLowerCase().includes(query)
                );
                const matchedExp = ch.expressions.filter(ex =>
                    !query || ex.en.toLowerCase().includes(query) || ex.id.toLowerCase().includes(query)
                );

                if (matchedItems.length === 0 && matchedExp.length === 0) return;

                htmlOut += `
                    <div class="bg-white dark:bg-slate-900 rounded-2xl p-5 md:p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
                        <div class="flex flex-wrap justify-between items-start gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                            <div>
                                <span class="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">${ch.badge}</span>
                                <h4 class="font-extrabold text-base md:text-lg text-slate-900 dark:text-white">${ch.title}</h4>
                                <p class="text-xs text-slate-500 dark:text-slate-400">${ch.subtitle}</p>
                            </div>
                            <a href="books/daily-vocabulary-kelas-bahasa.pdf" target="_blank" class="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-300 text-xs font-bold hover:bg-rose-100 transition inline-flex items-center gap-1.5">
                                <i class="fa-solid fa-file-pdf"></i> Buka E-Book PDF
                            </a>
                        </div>

                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                            ${matchedItems.map(item => {
                                const style = categoryVisualStyles[item.cat] || { icon: "📌", border: "", badge: "bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300" };
                                const swatchHex = colorHexSwatches[item.vocab.toLowerCase()];
                                const swatchHtml = swatchHex ? `<span class="color-swatch-dot" style="background-color: ${swatchHex};" title="Preview Warna ${item.vocab}"></span>` : `<span class="text-base leading-none">${style.icon}</span>`;
                                return `
                                <div class="vocab-item-card ${style.border} rounded-2xl p-4 flex flex-col justify-between gap-3">
                                    <div class="space-y-1.5">
                                        <div class="flex justify-between items-start gap-2">
                                            <div class="flex items-center gap-2">
                                                ${swatchHtml}
                                                <span class="font-black text-base text-slate-900 dark:text-white tracking-tight">${item.vocab}</span>
                                            </div>
                                            <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${style.badge}">${item.cat}</span>
                                        </div>
                                        <p class="text-xs font-bold text-emerald-700 dark:text-emerald-400 pl-1">🇮🇩 ${item.meaning}</p>
                                    </div>
                                    <div class="pt-2.5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-1.5 flex-wrap">
                                        ${buildPronounceBadge(item.vocab, item.ipa)}
                                        ${buildMasteryButton(item.vocab)}
                                    </div>
                                </div>
                                `;
                            }).join('')}
                        </div>

                        ${matchedExp.length > 0 ? `
                        <div class="space-y-2 pt-2">
                            <h5 class="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                                <i class="fa-solid fa-comments text-rose-500"></i> Daily Expressions (Ungkapan Harian)
                            </h5>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                                ${matchedExp.map(ex => `
                                    <div class="p-3 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 flex justify-between items-center gap-3">
                                        <div class="text-xs space-y-0.5">
                                            <p class="font-bold text-slate-900 dark:text-white">"${ex.en}"</p>
                                            <p class="text-slate-500 dark:text-slate-400">${ex.id}</p>
                                        </div>
                                        <button onclick="speakWord('${ex.en.replace(/'/g, "\\'")}')" class="w-8 h-8 rounded-lg bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 shadow-sm flex items-center justify-center shrink-0" title="Dengarkan Kalimat">
                                            <i class="fa-solid fa-volume-high text-xs"></i>
                                        </button>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        ` : ''}

                        <div class="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-800/40 text-xs flex items-start gap-2.5">
                            <i class="fa-solid fa-gamepad text-amber-600 mt-0.5 text-sm"></i>
                            <div>
                                <strong class="font-bold text-amber-900 dark:text-amber-300">English Speaking Game:</strong>
                                <span class="text-amber-800 dark:text-amber-200"> ${ch.game}</span>
                            </div>
                        </div>
                    </div>
                `;
            });

            container.innerHTML = htmlOut || `<div class="p-8 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-dashed">Tidak ditemukan kosakata untuk pencarian "${query}".</div>`;
        }

        // --- MODUL 9: KAMUS INGGRIS-INDONESIA + HOW TO PRONOUNCE ---
        let activeKamusPos = 'all';

        function renderBook9Hub() {
            filterBook9Kamus();
        }

        function setBook9PosFilter(pos) {
            activeKamusPos = pos;
            ['all', 'kb.', 'kkt.', 'kki.', 'ks.'].forEach(p => {
                const btn = document.getElementById('b9-pos-' + p.replace('.', ''));
                if (!btn) return;
                if (p === pos) {
                    btn.className = "px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs transition";
                } else {
                    btn.className = "px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold text-xs transition";
                }
            });
            filterBook9Kamus();
        }

        function filterBook9Kamus() {
            const query = (document.getElementById('b9-search-input')?.value || '').toLowerCase().trim();
            const container = document.getElementById('b9-kamus-grid');
            const countEl = document.getElementById('b9-count-status');
            if (!container) return;

            const filtered = kamusInggrisIndoData.filter(item => {
                const matchPos = activeKamusPos === 'all' || item.pos.includes(activeKamusPos);
                const matchQ = !query ||
                    item.word.toLowerCase().includes(query) ||
                    item.def.toLowerCase().includes(query) ||
                    item.sample.toLowerCase().includes(query);
                return matchPos && matchQ;
            });

            if (countEl) countEl.innerText = `Menampilkan ${filtered.length} entri kamus utama`;

            container.innerHTML = filtered.map(item => {
                const isVerb = item.pos.includes('kkt') || item.pos.includes('kki');
                const isAdj = item.pos.includes('ks');
                const posPill = isVerb
                    ? 'bg-sky-100 dark:bg-sky-950/80 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800'
                    : isAdj
                    ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                    : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800';
                return `
                <div class="vocab-item-card rounded-2xl p-4 flex flex-col justify-between gap-3">
                    <div class="space-y-2">
                        <div class="flex flex-wrap justify-between items-center gap-2">
                            <div class="flex items-center gap-2">
                                <h5 class="font-black text-base md:text-lg text-slate-900 dark:text-white tracking-tight">${item.word}</h5>
                                <span class="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${posPill}">${item.pos}</span>
                            </div>
                            ${buildPronounceBadge(item.word, item.ipa)}
                        </div>
                        <p class="text-xs md:text-sm text-slate-800 dark:text-slate-100 leading-relaxed font-semibold">🇮🇩 ${item.def}</p>
                    </div>
                    <div class="space-y-2">
                        <div class="p-3 rounded-xl bg-amber-50/60 dark:bg-slate-800/90 border border-amber-200/60 dark:border-slate-700 flex justify-between items-center gap-2 text-xs text-slate-700 dark:text-slate-300 italic">
                            <span>💬 "${item.sample}"</span>
                            <button onclick="speakWord('${item.sample.replace(/'/g, "\\'")}')" class="w-7 h-7 rounded-lg bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition flex items-center justify-center shrink-0 shadow-sm" title="Dengarkan Contoh Kalimat">
                                <i class="fa-solid fa-volume-high text-xs"></i>
                            </button>
                        </div>
                        <div class="flex justify-end">
                            ${buildMasteryButton(item.word)}
                        </div>
                    </div>
                </div>
                `;
            }).join('');
        }
