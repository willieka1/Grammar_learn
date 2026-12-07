// js/data-ebooks.js — Data Modul 8 (Daily Vocabulary), Modul 9 (Kamus Inggris-Indonesia) & Global IPA Pronunciation Map

// 1. Peta IPA Otomatis untuk Modul Lainnya (IELTS, Carakita, Daftar Kata)
const globalIpaMap = {
    "eat": "/iːt/", "consume": "/kənˈsjuːm/", "devour": "/dɪˈvaʊər/", "drink": "/drɪŋk/", "hydrate": "/ˈhaɪ.dreɪt/",
    "important": "/ɪmˈpɔː.tənt/", "significant": "/sɪɡˈnɪf.ɪ.kənt/", "crucial": "/ˈkruː.ʃəl/", "paramount": "/ˈpær.ə.maʊnt/",
    "good": "/ɡʊd/", "beneficial": "/ˌben.ɪˈfɪʃ.əl/", "exemplary": "/ɪɡˈzem.plər.i/", "bad": "/bæd/", "detrimental": "/ˌdet.rɪˈmen.təl/",
    "deleterious": "/ˌdel.ɪˈtɪə.ri.əs/", "big": "/bɪɡ/", "substantial": "/səbˈstæn.ʃəl/", "colossal": "/kəˈlɒs.əl/",
    "small": "/smɔːl/", "marginal": "/ˈmɑː.dʒɪ.nəl/", "negligible": "/ˈneɡ.lɪ.dʒə.bəl/", "increase": "/ɪnˈkriːs/",
    "escalate": "/ˈes.kə.leɪt/", "proliferate": "/prəˈlɪf.ər.eɪt/", "decrease": "/dɪˈkriːs/", "diminish": "/dɪˈmɪn.ɪʃ/",
    "dwindle": "/ˈdwɪn.dəl/", "show": "/ʃəʊ/", "demonstrate": "/ˈdem.ən.streɪt/", "elucidate": "/ɪˈluː.sɪ.deɪt/",
    "think": "/θɪŋk/", "consider": "/kənˈsɪd.ər/", "contemplate": "/ˈkɒn.təm.pleɪt/", "help": "/help/", "facilitate": "/fəˈsɪl.ɪ.teɪt/",
    "alleviate": "/əˈliː.vi.eɪt/", "change": "/tʃeɪndʒ/", "modify": "/ˈmɒd.ɪ.faɪ/", "transform": "/trænsˈfɔːm/",
    "problem": "/ˈprɒb.ləm/", "issue": "/ˈɪʃ.uː/", "predicament": "/prɪˈdɪk.ə.mənt/", "conundrum": "/kəˈnʌn.drəm/",
    "result": "/rɪˈzʌlt/", "consequence": "/ˈkɒn.sɪ.kwəns/", "ramification": "/ˌræm.ɪ.fɪˈkeɪ.ʃən/",
    "rich": "/rɪtʃ/", "affluent": "/ˈæf.lu.ənt/", "opulent": "/ˈɒp.jʊ.lənt/", "poor": "/pɔːr/", "impoverished": "/ɪmˈpɒv.ər.ɪʃt/",
    "destitute": "/ˈdes.tɪ.tjuːt/", "fast": "/fɑːst/", "rapid": "/ˈræp.ɪd/", "expeditious": "/ˌek.spəˈdɪʃ.əs/",
    "happy": "/ˈhæp.i/", "delighted": "/dɪˈlaɪ.tɪd/", "elated": "/ɪˈleɪ.tɪd/", "ecstatic": "/ɪkˈstæt.ɪk/",
    "sad": "/sæd/", "melancholic": "/ˌmel.ənˈkɒl.ɪk/", "despondent": "/dɪˈspɒn.dənt/",
    "disarrange": "/ˌdɪs.əˈreɪndʒ/", "scramble": "/ˈskræm.bəl/", "refer to": "/rɪˈfɜː tuː/", "put up": "/pʊt ʌp/",
    "be": "/biː/", "arrange": "/əˈreɪndʒ/", "hold": "/həʊld/", "judge": "/dʒʌdʒ/", "adopt": "/əˈdɒpt/",
    "accept": "/əkˈsept/", "accuse": "/əˈkjuːz/", "achieve": "/əˈtʃiːv/", "acknowledge": "/əkˈnɒl.ɪdʒ/",
    "acquire": "/əˈkwaɪər/", "adapt": "/əˈdæpt/", "add": "/æd/", "admire": "/ədˈmaɪər/", "admit": "/ədˈmɪt/",
    "advise": "/ədˈvaɪz/", "afford": "/əˈfɔːd/", "agree": "/əˈɡriː/", "allow": "/əˈlaʊ/", "announce": "/əˈnaʊns/",
    "answer": "/ˈɑːn.sər/", "apologize": "/əˈpɒl.ə.dʒaɪz/", "appear": "/əˈpɪər/", "apply": "/əˈplaɪ/", "appoint": "/əˈpɔɪnt/",
    "appreciate": "/əˈpriː.ʃi.eɪt/", "approach": "/əˈprəʊtʃ/", "approve": "/əˈpruːv/", "argue": "/ˈɑːɡ.juː/", "arise": "/əˈraɪz/",
    "arrive": "/əˈraɪv/", "ask": "/ɑːsk/", "assist": "/əˈsɪst/", "assume": "/əˈsjuːm/", "attach": "/əˈtætʃ/",
    "attack": "/əˈtæk/", "attempt": "/əˈtempt/", "attend": "/əˈtend/", "attract": "/əˈtrækt/", "avoid": "/əˈvɔɪd/",
    "awake": "/əˈweɪk/", "bake": "/beɪk/", "beat": "/biːt/", "become": "/bɪˈkʌm/", "begin": "/bɪˈɡɪn/",
    "believe": "/bɪˈliːv/", "belong": "/bɪˈlɒŋ/", "bend": "/bend/", "bet": "/bet/", "bite": "/baɪt/",
    "bleed": "/bliːd/", "blow": "/bləʊ/", "borrow": "/ˈbɒr.əʊ/", "break": "/breɪk/",
    "bring": "/brɪŋ/", "build": "/bɪld/", "burn": "/bɜːn/", "buy": "/baɪ/", "call": "/kɔːl/",
    "carry": "/ˈkær.i/", "catch": "/kætʃ/", "choose": "/tʃuːz/", "clean": "/kliːn/", "close": "/kləʊz/",
    "come": "/kʌm/", "compare": "/kəmˈpeər/", "complain": "/kəmˈpleɪn/", "complete": "/kəmˈpliːt/", "confirm": "/kənˈfɜːm/",
    "connect": "/kəˈnekt/", "continue": "/kənˈtɪn.juː/", "cook": "/kʊk/", "copy": "/ˈkɒp.i/", "cost": "/kɒst/",
    "count": "/kaʊnt/", "create": "/kriˈeɪt/", "cry": "/kraɪ/", "cut": "/kʌt/", "dance": "/dɑːns/",
    "decide": "/dɪˈsaɪd/", "deliver": "/dɪˈlɪv.ər/", "describe": "/dɪˈskraɪb/", "design": "/dɪˈzaɪn/", "destroy": "/dɪˈstrɔɪ/",
    "develop": "/dɪˈvel.əp/", "die": "/daɪ/", "dig": "/dɪɡ/", "discuss": "/dɪˈskʌs/", "divide": "/dɪˈvaɪd/",
    "do": "/duː/", "draw": "/drɔː/", "dream": "/driːm/", "drive": "/draɪv/", "drop": "/drɒp/",
    "earn": "/ɜːn/", "educate": "/ˈed.jʊ.keɪt/", "encourage": "/ɪnˈkʌr.ɪdʒ/", "enjoy": "/ɪnˈdʒɔɪ/", "enter": "/ˈen.tər/",
    "examine": "/ɪɡˈzæm.ɪn/", "expect": "/ɪkˈspekt/", "explain": "/ɪkˈspleɪn/", "fall": "/fɔːl/", "feed": "/fiːd/",
    "feel": "/fiːl/", "fight": "/faɪt/", "fill": "/fɪl/", "find": "/faɪnd/", "finish": "/ˈfɪn.ɪʃ/",
    "fly": "/flaɪ/", "follow": "/ˈfɒl.əʊ/", "forget": "/fəˈɡet/", "forgive": "/fəˈɡɪv/", "freeze": "/friːz/",
    "get": "/ɡet/", "give": "/ɡɪv/", "go": "/ɡəʊ/", "grow": "/ɡrəʊ/", "hang": "/hæŋ/",
    "happen": "/ˈhæp.ən/", "hate": "/heɪt/", "have": "/hæv/", "hear": "/hɪər/", "hide": "/haɪd/",
    "hit": "/hɪt/", "hope": "/həʊp/", "hurt": "/hɜːt/", "imagine": "/ɪˈmædʒ.ɪn/", "improve": "/ɪmˈpruːv/",
    "include": "/ɪnˈkluːd/", "inform": "/ɪnˈfɔːm/", "invite": "/ɪnˈvaɪt/", "join": "/dʒɔɪn/", "jump": "/dʒʌmp/",
    "keep": "/kiːp/", "know": "/nəʊ/", "laugh": "/lɑːf/", "learn": "/lɜːn/", "leave": "/liːv/",
    "lend": "/lend/", "let": "/let/", "lie": "/laɪ/", "like": "/laɪk/", "listen": "/ˈlɪs.ən/",
    "live": "/lɪv/", "look": "/lʊk/", "lose": "/luːz/", "love": "/lʌv/", "make": "/meɪk/",
    "manage": "/ˈmæn.ɪdʒ/", "mean": "/miːn/", "meet": "/miːt/", "mention": "/ˈmen.ʃən/", "miss": "/mɪs/",
    "move": "/muːv/", "need": "/niːd/", "notice": "/ˈnəʊ.tɪs/", "offer": "/ˈɒf.ər/", "open": "/ˈəʊ.pən/",
    "order": "/ˈɔː.dər/", "own": "/əʊn/", "paint": "/peɪnt/", "pass": "/pɑːs/", "pay": "/peɪ/",
    "plan": "/plæn/", "play": "/pleɪ/", "prefer": "/prɪˈfɜːr/", "prepare": "/prɪˈpeər/", "protect": "/prəˈtekt/",
    "prove": "/pruːv/", "provide": "/prəˈvaɪd/", "pull": "/pʊl/", "push": "/pʊʃ/", "put": "/pʊt/",
    "reach": "/riːtʃ/", "read": "/riːd/", "realize": "/ˈrɪə.laɪz/", "receive": "/rɪˈsiːv/", "recognize": "/ˈrek.əɡ.naɪz/",
    "remember": "/rɪˈmem.bər/", "remind": "/rɪˈmaɪnd/", "repair": "/rɪˈpeər/", "repeat": "/rɪˈpiːt/", "replace": "/rɪˈpleɪs/",
    "reply": "/rɪˈplaɪ/", "report": "/rɪˈpɔːt/", "require": "/rɪˈkwaɪər/", "return": "/rɪˈtɜːn/", "ride": "/raɪd/",
    "ring": "/rɪŋ/", "rise": "/raɪz/", "run": "/rʌn/", "save": "/seɪv/", "say": "/seɪ/",
    "see": "/siː/", "seem": "/siːm/", "sell": "/sel/", "send": "/send/", "serve": "/sɜːv/",
    "set": "/set/", "shake": "/ʃeɪk/", "share": "/ʃeər/", "shine": "/ʃaɪn/", "shoot": "/ʃuːt/",
    "shut": "/ʃʌt/", "sing": "/sɪŋ/", "sit": "/sɪt/", "sleep": "/sliːp/", "smell": "/smel/",
    "smile": "/smaɪl/", "speak": "/spiːk/", "spend": "/spend/", "stand": "/stænd/", "start": "/stɑːt/",
    "stay": "/steɪ/", "steal": "/stiːl/", "stop": "/stɒp/", "study": "/ˈstʌd.i/", "succeed": "/səkˈsiːd/",
    "suggest": "/səˈdʒest/", "support": "/səˈpɔːt/", "swim": "/swɪm/", "take": "/teɪk/", "talk": "/tɔːk/",
    "teach": "/tiːtʃ/", "tell": "/tel/", "throw": "/θrəʊ/", "touch": "/tʌtʃ/", "translate": "/trænzˈleɪt/",
    "travel": "/ˈtræv.əl/", "try": "/traɪ/", "turn": "/tɜːn/", "understand": "/ˌʌn.dəˈstænd/", "use": "/juːz/",
    "visit": "/ˈvɪz.ɪt/", "wait": "/weɪt/", "wake": "/weɪk/", "walk": "/wɔːk/", "want": "/wɒnt/",
    "warn": "/wɔːn/", "wash": "/wɒʃ/", "watch": "/wɒtʃ/", "wear": "/weər/", "win": "/wɪn/",
    "wish": "/wɪʃ/", "work": "/wɜːk/", "worry": "/ˈwʌr.i/", "write": "/raɪt/"
};

function getHowToPronounce(wordText) {
    if (!wordText) return "/-/";
    const clean = String(wordText).split('/')[0].split(',')[0].split('(')[0].trim().toLowerCase();
    if (globalIpaMap[clean]) return globalIpaMap[clean];

    if (typeof dailyVocabData !== 'undefined') {
        for (const ch of dailyVocabData) {
            const found = ch.items.find(i => i.vocab.toLowerCase() === clean);
            if (found && found.ipa) return found.ipa;
        }
    }
    if (typeof kamusInggrisIndoData !== 'undefined') {
        const foundK = kamusInggrisIndoData.find(k => k.word.toLowerCase() === clean);
        if (foundK && foundK.ipa) return foundK.ipa;
    }

    let p = clean
        .replace(/tion$/g, 'ʃən')
        .replace(/sion$/g, 'ʒən')
        .replace(/cious$/g, 'ʃəs')
        .replace(/tious$/g, 'ʃəs')
        .replace(/ough/g, 'ʌf')
        .replace(/ight/g, 'aɪt')
        .replace(/ph/g, 'f')
        .replace(/sh/g, 'ʃ')
        .replace(/ch/g, 'tʃ')
        .replace(/th/g, 'θ')
        .replace(/qu/g, 'kw')
        .replace(/ee/g, 'iː')
        .replace(/oo/g, 'uː')
        .replace(/ing$/g, 'ɪŋ')
        .replace(/ed$/g, 'd')
        .replace(/er$/g, 'ər')
        .replace(/ly$/g, 'li');
    return `/${p}/`;
}

// 2. DATA MODUL 8: DAILY VOCABULARY (KELAS BAHASA PARE)
const dailyVocabData = [
    {
        id: "dv_ch1",
        title: "1. What Colors am I Wearing?",
        subtitle: "Warna, Profesi Kreatif & Aktivitas Desain",
        badge: "Chapter 1 • Hal. 3–12",
        items: [
            { vocab: "Black", meaning: "Hitam", ipa: "/blæk/", cat: "Colors" },
            { vocab: "White", meaning: "Putih", ipa: "/waɪt/", cat: "Colors" },
            { vocab: "Scarlet", meaning: "Merah menyala", ipa: "/ˈskɑːr.lət/", cat: "Colors" },
            { vocab: "Amber", meaning: "Kuning sawo", ipa: "/ˈæm.bər/", cat: "Colors" },
            { vocab: "Amethyst", meaning: "Ungu lembayung", ipa: "/ˈæm.ɪ.θɪst/", cat: "Colors" },
            { vocab: "Aquamarine", meaning: "Biru laut / hijau kebiruan", ipa: "/ˌæk.wə.məˈriːn/", cat: "Colors" },
            { vocab: "Auburn", meaning: "Cokelat kemerahan", ipa: "/ˈɔː.bərn/", cat: "Colors" },
            { vocab: "Azure", meaning: "Biru langit", ipa: "/ˈæʒ.ər/", cat: "Colors" },
            { vocab: "Beige", meaning: "Cokelat kekuningan", ipa: "/beɪʒ/", cat: "Colors" },
            { vocab: "Chartreuse", meaning: "Hijau muda kekuningan", ipa: "/ʃɑːrˈtruːz/", cat: "Colors" },
            { vocab: "Emerald", meaning: "Hijau zamrud", ipa: "/ˈem.rəld/", cat: "Colors" },
            { vocab: "Fuchsia", meaning: "Merah muda terang", ipa: "/ˈfjuː.ʃə/", cat: "Colors" },
            { vocab: "Indigo", meaning: "Biru nila", ipa: "/ˈɪn.dɪ.ɡəʊ/", cat: "Colors" },
            { vocab: "Ivory", meaning: "Putih gading", ipa: "/ˈaɪ.vər.i/", cat: "Colors" },
            { vocab: "Lavender", meaning: "Ungu muda", ipa: "/ˈlæv.ɪn.dər/", cat: "Colors" },
            { vocab: "Maroon", meaning: "Merah tua", ipa: "/məˈruːn/", cat: "Colors" },
            { vocab: "Mauve", meaning: "Ungu lembayung pucat", ipa: "/məʊv/", cat: "Colors" },
            { vocab: "Navy blue", meaning: "Biru dongker", ipa: "/ˈneɪ.vi bluː/", cat: "Colors" },
            { vocab: "Turquoise", meaning: "Biru kehijauan", ipa: "/ˈtɜː.kwɔɪz/", cat: "Colors" },
            { vocab: "Vermilion", meaning: "Merah terang", ipa: "/vəˈmɪl.jən/", cat: "Colors" },
            { vocab: "Garment Technologist", meaning: "Teknolog Garmen", ipa: "/ˈɡɑː.mənt tekˈnɒl.ə.dʒɪst/", cat: "Job Title" },
            { vocab: "Fashion Forecaster", meaning: "Peramal Mode", ipa: "/ˈfæʃ.ən ˈfɔː.kɑː.stər/", cat: "Job Title" },
            { vocab: "Visual Merchandiser", meaning: "Penata Dagang Visual", ipa: "/ˈvɪʒ.u.əl ˈmɜː.tʃən.daɪ.zər/", cat: "Job Title" },
            { vocab: "Graphic Designer", meaning: "Perancang Grafis", ipa: "/ˈɡræf.ɪk dɪˈzaɪ.nər/", cat: "Job Title" },
            { vocab: "Select the shades of paint", meaning: "Memilih nuansa cat", ipa: "/sɪˈlekt ðə ʃeɪdz ɒv peɪnt/", cat: "Activity" }
        ],
        expressions: [
            { en: "She doesn't come to the class because she is feeling green.", id: "Dia tidak datang ke kelas karena dia sedang sakit." },
            { en: "Are you good at matching colors?", id: "Apakah kamu jago dalam mengombinasikan warna?" },
            { en: "What makes you feel blue?", id: "Apa yang membuatmu merasa sedih?" },
            { en: "I'm looking for a red sweater in a size medium.", id: "Saya sedang mencari sweater merah ukuran sedang." }
        ],
        game: "Call My Bluff: Tulis 2 pernyataan bohong dan 1 pernyataan benar tentang dirimu, lalu minta pasangan belajar menebak mana yang benar dengan bertanya dalam Bahasa Inggris."
    },
    {
        id: "dv_ch2",
        title: "2. A Sight for Sore Eyes",
        subtitle: "Anatomi Tubuh, Ciri Fisik, Kesehatan & Aksesoris",
        badge: "Chapter 2 • Hal. 13–28",
        items: [
            { vocab: "Abdomen", meaning: "Perut", ipa: "/ˈæb.də.mən/", cat: "Body" },
            { vocab: "Adam's apple", meaning: "Jakun", ipa: "/ˈæd.əmz ˈæp.əl/", cat: "Body" },
            { vocab: "Artery", meaning: "Pembuluh nadi", ipa: "/ˈɑː.tər.i/", cat: "Body" },
            { vocab: "Ankle", meaning: "Pergelangan kaki", ipa: "/ˈæŋ.kəl/", cat: "Body" },
            { vocab: "Cartilage", meaning: "Tulang rawan", ipa: "/ˈkɑː.təl.ɪdʒ/", cat: "Body" },
            { vocab: "Clavicle / Collarbone", meaning: "Tulang selangka", ipa: "/ˈklæv.ɪ.kəl/", cat: "Body" },
            { vocab: "Diaphragm", meaning: "Diafragma", ipa: "/ˈdaɪ.ə.fræm/", cat: "Body" },
            { vocab: "Esophagus", meaning: "Kerongkongan", ipa: "/iˈsɒf.ə.ɡəs/", cat: "Body" },
            { vocab: "Larynx", meaning: "Pangkal tenggorokan", ipa: "/ˈlær.ɪŋks/", cat: "Body" },
            { vocab: "Mandible", meaning: "Rahang bawah", ipa: "/ˈmæn.dɪ.bəl/", cat: "Body" },
            { vocab: "Patella", meaning: "Tempurung lutut", ipa: "/pəˈtel.ə/", cat: "Body" },
            { vocab: "Shoulder blade", meaning: "Tulang belikat", ipa: "/ˈʃəʊl.dər bleɪd/", cat: "Body" },
            { vocab: "Freckled", meaning: "Berbintik kecokelatan", ipa: "/ˈfrek.əld/", cat: "Appearance" },
            { vocab: "Tanned", meaning: "Berkulit cokelat terbakar matahari", ipa: "/tænd/", cat: "Appearance" },
            { vocab: "Broad-shouldered", meaning: "Berpundak tegap", ipa: "/ˌbrɔːdˈʃəʊl.dəd/", cat: "Appearance" },
            { vocab: "Pneumonia", meaning: "Radang paru-paru", ipa: "/njuːˈməʊ.ni.ə/", cat: "Diseases" },
            { vocab: "Sprain", meaning: "Keseleo atau terkilir", ipa: "/spreɪn/", cat: "Diseases" },
            { vocab: "Appendicitis", meaning: "Radang usus buntu", ipa: "/əˌpen.dɪˈsaɪ.tɪs/", cat: "Diseases" },
            { vocab: "Concussion", meaning: "Gegar otak", ipa: "/kənˈkʌʃ.ən/", cat: "Diseases" },
            { vocab: "Cufflinks", meaning: "Kancing manset", ipa: "/ˈkʌf.lɪŋks/", cat: "Accessories" }
        ],
        expressions: [
            { en: "You look pale. Are you sick?", id: "Kamu terlihat pucat. Apakah kamu sakit?" },
            { en: "Last night I was caught in the rain, now I feel dizzy.", id: "Tadi malam aku terjebak hujan, sekarang aku merasa pusing." },
            { en: "My mom has straight hair while my dad has curly hair.", id: "Ibuku memiliki rambut lurus, sedangkan ayahku berambut keriting." }
        ],
        game: "Guess the Feeling: Peragakan ekspresi sifat/kondisi tubuh di depan kelas dan minta teman menebak dengan pola kalimat 'Are you...?'"
    },
    {
        id: "dv_ch3",
        title: "3. Have You Taken a Shower?",
        subtitle: "Perlengkapan Kamar Mandi, Laundry & Kebersihan",
        badge: "Chapter 3 • Hal. 29–35",
        items: [
            { vocab: "Faucet / Tap", meaning: "Keran air", ipa: "/ˈfɔː.sɪt/", cat: "Bathroom" },
            { vocab: "Washbasin / Sink", meaning: "Wastafel", ipa: "/ˈwɒʃˌbeɪ.sən/", cat: "Bathroom" },
            { vocab: "Water dipper", meaning: "Gayung", ipa: "/ˈwɔː.tər ˈdɪp.ər/", cat: "Bathroom" },
            { vocab: "Dental floss", meaning: "Benang pembersih gigi", ipa: "/ˈden.təl flɒs/", cat: "Bathroom" },
            { vocab: "Mouthwash", meaning: "Obat kumur", ipa: "/ˈmaʊθ.wɒʃ/", cat: "Bathroom" },
            { vocab: "Tweezers", meaning: "Pinset", ipa: "/ˈtwiː.zəz/", cat: "Bathroom" },
            { vocab: "Loofah", meaning: "Spons mandi serat", ipa: "/ˈluː.fə/", cat: "Bathroom" },
            { vocab: "Plunger", meaning: "Alat penyedot WC mampat", ipa: "/ˈplʌn.dʒər/", cat: "Bathroom" },
            { vocab: "Laundry hamper", meaning: "Keranjang baju kotor", ipa: "/ˈlɔːn.dri ˈhæm.pər/", cat: "Laundry" },
            { vocab: "Fabric softener", meaning: "Pelembut pakaian", ipa: "/ˈfæb.rɪk ˈsɒf.ən.ər/", cat: "Laundry" },
            { vocab: "Clothespin / Peg", meaning: "Jepitan jemuran baju", ipa: "/ˈkləʊðz.pɪn/", cat: "Laundry" },
            { vocab: "Plumber", meaning: "Tukang ledeng / pipa air", ipa: "/ˈplʌm.ər/", cat: "Job Title" }
        ],
        expressions: [
            { en: "Turn off the faucet when not in use!", id: "Matikan kerannya saat tidak digunakan!" },
            { en: "Call the plumber! Our toilet is clogged.", id: "Panggil tukang ledeng! Toilet kita mampat." },
            { en: "Hang the clothes on the clothesline outside!", id: "Gantung pakaiannya di tali jemuran di luar!" }
        ],
        game: "Silently Mouthing: Lafalkan kosakata kamar mandi tanpa mengeluarkan suara, lalu biarkan tim menebak kata dari gerakan bibirmu."
    },
    {
        id: "dv_ch4",
        title: "4. What Will You Do to Keep in Shape?",
        subtitle: "Olahraga Air, Fisik, Bola, Ekstrem & Profesi Atlet",
        badge: "Chapter 4 • Hal. 36–47",
        items: [
            { vocab: "Triathlon", meaning: "Kompetisi tiga cabang (renang, sepeda, lari)", ipa: "/traɪˈæθ.lɒn/", cat: "Aquatic" },
            { vocab: "Archery", meaning: "Panahan", ipa: "/ˈɑː.tʃər.i/", cat: "Agility" },
            { vocab: "Fencing", meaning: "Olahraga anggar", ipa: "/ˈfen.sɪŋ/", cat: "Agility" },
            { vocab: "Equestrianism", meaning: "Olahraga berkuda", ipa: "/ɪˈkwes.tri.ə.nɪ.zəm/", cat: "Agility" },
            { vocab: "Pole vault", meaning: "Lompat galah", ipa: "/ˈpəʊl vɔːlt/", cat: "Agility" },
            { vocab: "Abseiling", meaning: "Turun tebing vertikal dengan tali", ipa: "/ˈæb.seɪ.lɪŋ/", cat: "Extreme" },
            { vocab: "Paragliding", meaning: "Paralayang", ipa: "/ˈpær.əˌɡlaɪ.dɪŋ/", cat: "Extreme" },
            { vocab: "Bouldering", meaning: "Panjat tebing tanpa tali pengaman tinggi", ipa: "/ˈbəʊl.dər.ɪŋ/", cat: "Mountain" },
            { vocab: "Referee / Umpire", meaning: "Wasit pertandingan", ipa: "/ˌref.əˈriː/", cat: "People" },
            { vocab: "Spectator", meaning: "Penonton di stadion", ipa: "/spekˈteɪ.tər/", cat: "People" }
        ],
        expressions: [
            { en: "I need to get fit and lose some weight.", id: "Saya harus menjadi bugar dan menurunkan berat badan." },
            { en: "How often do you play sports?", id: "Seberapa sering kamu berolahraga?" }
        ],
        game: "Desert Area: Pilih hanya 2 benda penting yang boleh dibawa saat diasingkan ke gurun pasir, lalu pertahankan alasan logismu dalam Bahasa Inggris."
    },
    {
        id: "dv_ch5",
        title: "5. Get Well Soon! & Daily Routines",
        subtitle: "Rumah Sakit, Tindakan Medis, Rutinitas & Jam (British vs US)",
        badge: "Chapter 5 & 6 • Hal. 48–68",
        items: [
            { vocab: "Syringe", meaning: "Jarum suntik", ipa: "/sɪˈrɪndʒ/", cat: "Medical" },
            { vocab: "Stethoscope", meaning: "Stetoskop", ipa: "/ˈsteθ.ə.skəʊp/", cat: "Medical" },
            { vocab: "Stretcher", meaning: "Tandu / usungan pasien", ipa: "/ˈstretʃ.ər/", cat: "Medical" },
            { vocab: "Crutches", meaning: "Tongkat penyangga ketiak (kruk)", ipa: "/ˈkrʌtʃ.ɪz/", cat: "Medical" },
            { vocab: "Scalpel", meaning: "Pisau bedah", ipa: "/ˈskæl.pəl/", cat: "Medical" },
            { vocab: "Prescription", meaning: "Resep dokter", ipa: "/prɪˈskrɪp.ʃən/", cat: "Medical" },
            { vocab: "Gauze", meaning: "Kain kasa", ipa: "/ɡɔːz/", cat: "Medical" },
            { vocab: "Ointment", meaning: "Salep", ipa: "/ˈɔɪnt.mənt/", cat: "Medical" },
            { vocab: "Obstetrician", meaning: "Dokter kandungan", ipa: "/ˌɒb.stəˈtrɪʃ.ən/", cat: "Specialist" },
            { vocab: "Paediatrician", meaning: "Dokter spesialis anak", ipa: "/ˌpiː.di.əˈtrɪʃ.ən/", cat: "Specialist" },
            { vocab: "Snooze the alarm", meaning: "Menunda alarm bangun", ipa: "/snuːz ði əˈlɑːm/", cat: "Routine" },
            { vocab: "Do the housework", meaning: "Mengerjakan pekerjaan rumah tangga", ipa: "/duː ðə ˈhaʊs.wɜːk/", cat: "Routine" }
        ],
        expressions: [
            { en: "I'd like to make an appointment with the dentist, please.", id: "Tolong, saya ingin membuat janji dengan dokter gigi." },
            { en: "Take one of these pills three times a day.", id: "Minum satu pil ini tiga kali sehari." },
            { en: "It's quarter past six (UK) / It's six fifteen (US).", id: "Sekarang pukul 06:15." }
        ],
        game: "Supermarket Memory Chain: Buat lingkaran dan sambung kalimat 'I went to the supermarket to buy...' secara alfabetis dari A hingga Z."
    },
    {
        id: "dv_ch6",
        title: "6. Beyond Your Wildest Dreams & Home",
        subtitle: "Beasiswa, Idiom Impian, Ruangan Rumah & Perabotan",
        badge: "Chapter 7 & 8 • Hal. 69–92",
        items: [
            { vocab: "Accomplishment", meaning: "Prestasi / pencapaian", ipa: "/əˈkʌm.plɪʃ.mənt/", cat: "Dreams" },
            { vocab: "Determination", meaning: "Tekad bulat / penentuan", ipa: "/dɪˌtɜː.mɪˈneɪ.ʃən/", cat: "Dreams" },
            { vocab: "Scholarship", meaning: "Beasiswa", ipa: "/ˈskɒl.ə.ʃɪp/", cat: "Academic" },
            { vocab: "Motivation letter", meaning: "Surat motivasi beasiswa", ipa: "/ˌməʊ.tɪˈveɪ.ʃən ˈlet.ər/", cat: "Academic" },
            { vocab: "Recommendation letter", meaning: "Surat rekomendasi", ipa: "/ˌrek.ə.menˈdeɪ.ʃən ˈlet.ər/", cat: "Academic" },
            { vocab: "Go the extra mile", meaning: "Berusaha jauh lebih keras dari biasanya", ipa: "/ɡəʊ ði ˈek.strə maɪl/", cat: "Idiom" },
            { vocab: "To start from scratch", meaning: "Memulai dari nol / awal sekali", ipa: "/tuː stɑːt frɒm skrætʃ/", cat: "Idiom" },
            { vocab: "Attic", meaning: "Loteng", ipa: "/ˈæt.ɪk/", cat: "Home" },
            { vocab: "Duvet", meaning: "Selimut tebal isi bulu/kapas", ipa: "/ˈduː.veɪ/", cat: "Bedroom" },
            { vocab: "Cutlery", meaning: "Peralatan makan (sendok, garpu, pisau)", ipa: "/ˈkʌt.lər.i/", cat: "Kitchen" },
            { vocab: "Cleaver", meaning: "Pisau daging besar / golok dapur", ipa: "/ˈkliː.vər/", cat: "Kitchen" },
            { vocab: "Ladle", meaning: "Sendok sayur besar (irus)", ipa: "/ˈleɪ.dəl/", cat: "Kitchen" }
        ],
        expressions: [
            { en: "By the end of the year, I will go abroad to continue my study.", id: "Pada akhir tahun, aku akan ke luar negeri untuk melanjutkan studiku." },
            { en: "Could you help me wash the dishes?", id: "Bisakah kamu membantuku mencuci piring?" }
        ],
        game: "Snake and Ladder Storytelling: Lempar dadu dan ceritakan pengalaman masa lalu (benar atau bohong) saat berhenti di kotak TELL."
    },
    {
        id: "dv_ch7",
        title: "7. Hit the Books! & Move Up in the World",
        subtitle: "Pendidikan, Sekolah, Peralatan Kantor, Jabatan & Bisnis",
        badge: "Chapter 9 & 10 • Hal. 93–121",
        items: [
            { vocab: "Kindergarten", meaning: "Taman Kanak-Kanak (TK)", ipa: "/ˈkɪn.dəˌɡɑː.tən/", cat: "School" },
            { vocab: "Bachelor's degree", meaning: "Gelar Sarjana (S1)", ipa: "/ˈbætʃ.əl.əz dɪˈɡriː/", cat: "School" },
            { vocab: "Protractor", meaning: "Busur derajat", ipa: "/prəˈtræk.tər/", cat: "School" },
            { vocab: "Magnifying glass", meaning: "Kaca pembesar", ipa: "/ˈmæɡ.nɪ.faɪ.ɪŋ ɡlɑːs/", cat: "School" },
            { vocab: "Counsellor guidance teacher", meaning: "Guru Bimbingan Konseling (BK)", ipa: "/ˈkaʊn.səl.ər ˈɡaɪ.dəns/", cat: "School" },
            { vocab: "Briefcase", meaning: "Tas kerja kantor", ipa: "/ˈbriːf.keɪs/", cat: "Office" },
            { vocab: "Cubicle", meaning: "Bilik meja kerja", ipa: "/ˈkjuː.bɪ.kəl/", cat: "Office" },
            { vocab: "Paper shredder", meaning: "Mesin penghancur kertas", ipa: "/ˈpeɪ.pər ˈʃred.ər/", cat: "Office" },
            { vocab: "Chief Executive Officer (CEO)", meaning: "Direktur Utama", ipa: "/tʃiːf ɪɡˈzek.jʊ.tɪv ˈɒf.ɪ.sər/", cat: "Job" },
            { vocab: "Transcribe document", meaning: "Menyalin dokumen", ipa: "/trænˈskraɪb ˈdɒk.jʊ.mənt/", cat: "Office" },
            { vocab: "Have a lot on my plate", meaning: "Sedang sangat sibuk / banyak tanggung jawab", ipa: "/hæv ə lɒt ɒn maɪ pleɪt/", cat: "Business Idiom" },
            { vocab: "Think outside of the box", meaning: "Berpikir kreatif di luar kebiasaan", ipa: "/θɪŋk aʊtˈsaɪd ɒv ðə bɒks/", cat: "Business Idiom" }
        ],
        expressions: [
            { en: "Since everyone is here, let's start our meeting.", id: "Karena semua orang sudah di sini, mari kita mulai rapatnya." },
            { en: "I put off writing the report until the last day, and now I have to work overtime!", id: "Saya menunda menulis laporan sampai hari terakhir, dan sekarang harus lembur!" }
        ],
        game: "Tongue Twister Whisper: Bisikkan kalimat pelafalan sulit ('Peter Piper picked a peck of pickled peppers') secara berantai dari baris depan ke belakang."
    },
    {
        id: "dv_ch8",
        title: "8. Banking, Market, TV, Travel & Nature",
        subtitle: "Keuangan, Belanja, Perasaan, Wisata, Transportasi, Hotel & Alam",
        badge: "Chapter 11–24 • Hal. 122–270",
        items: [
            { vocab: "Collateral", meaning: "Agunan / jaminan pinjaman", ipa: "/kəˈlæt.ər.əl/", cat: "Banking" },
            { vocab: "Mortgage", meaning: "Kredit pemilikan rumah / hipotek", ipa: "/ˈmɔː.ɡɪdʒ/", cat: "Banking" },
            { vocab: "Reimbursement", meaning: "Penggantian dana", ipa: "/ˌriː.ɪmˈbɜːs.mənt/", cat: "Banking" },
            { vocab: "Counterfeit money", meaning: "Uang palsu", ipa: "/ˈkaʊn.tə.fɪt ˈmʌn.i/", cat: "Banking" },
            { vocab: "Greengrocer", meaning: "Toko penjual sayur dan buah segar", ipa: "/ˈɡriːnˌɡrəʊ.sər/", cat: "Market" },
            { vocab: "Fishmonger", meaning: "Penjual ikan", ipa: "/ˈfɪʃˌmʌŋ.ɡər/", cat: "Market" },
            { vocab: "Delicatessen", meaning: "Toko makanan olahan/impor siap saji", ipa: "/ˌdel.ɪ.kəˈtes.ən/", cat: "Market" },
            { vocab: "Cliffhanger", meaning: "Akhir cerita bersambung yang menegangkan", ipa: "/ˈklɪfˌhæŋ.ər/", cat: "TV & Film" },
            { vocab: "Binge watch", meaning: "Menonton maraton banyak episode sekaligus", ipa: "/bɪndʒ wɒtʃ/", cat: "TV & Film" },
            { vocab: "Ecstatic", meaning: "Gembira luar biasa", ipa: "/ɪkˈstæt.ɪk/", cat: "Feelings" },
            { vocab: "On cloud nine", meaning: "Sangat bahagia", ipa: "/ɒn klaʊd naɪn/", cat: "Feelings" },
            { vocab: "Under the weather", meaning: "Kurang enak badan", ipa: "/ˈʌn.dər ðə ˈweð.ər/", cat: "Feelings" },
            { vocab: "Itinerary", meaning: "Rencana jadwal perjalanan", ipa: "/aɪˈtɪn.ər.ər.i/", cat: "Travel" },
            { vocab: "Picturesque", meaning: "Indah memesona seperti lukisan", ipa: "/ˌpɪk.tʃərˈesk/", cat: "Travel" },
            { vocab: "Concierge", meaning: "Petugas layanan tamu hotel", ipa: "/ˌkɒn.siˈeəʒ/", cat: "Hotel" },
            { vocab: "Cumulonimbus", meaning: "Awan tebal vertikal pembawa hujan badai", ipa: "/ˌkjuː.mjʊ.ləʊˈnɪm.bəs/", cat: "Sky & Weather" },
            { vocab: "Scorching", meaning: "Panas terik menyengat", ipa: "/ˈskɔː.tʃɪŋ/", cat: "Weather" },
            { vocab: "Astronaut / Cosmonaut", meaning: "Antariksawan / penjelajah ruang angkasa", ipa: "/ˈæs.trə.nɔːt/", cat: "Space" },
            { vocab: "The elephant in the room", meaning: "Masalah besar yang jelas ada tapi dihindari dibahas", ipa: "/ði ˈel.ɪ.fənt ɪn ðə ruːm/", cat: "Zoo Idiom" },
            { vocab: "A la carte", meaning: "Pemesanan menu hidangan secara terpisah", ipa: "/ˌɑː lɑː ˈkɑːt/", cat: "Restaurant" }
        ],
        expressions: [
            { en: "Could you print a copy of my bank statement?", id: "Bisakah Anda mencetak salinan rekening koran saya?" },
            { en: "Let me pick up the tab. It's my treat.", id: "Biar aku yang bayar tagihannya. Ini traktiranku." },
            { en: "We were on cloud nine when hearing the announcement about our victory.", id: "Kami sangat bahagia ketika mendengar pengumuman kemenangan kami." }
        ],
        game: "Taboo Game: Jelaskan sebuah kata kepada timmu dalam bahasa Inggris tanpa boleh menyebutkan 5 kata kunci terlarang yang tertulis di kartu."
    }
];

// 3. DATA MODUL 9: KAMUS INGGRIS-INDONESIA (YOHANES ARISTIANTO) + IPA PRONUNCIATION
const kamusInggrisIndoData = [
    { word: "a priori", pos: "kk.", ipa: "/ˌeɪ praɪˈɔː.raɪ/", def: "berdasar teori daripada kenyataan yang sebenarnya.", sample: "An a priori assumption requires empirical verification." },
    { word: "abacus", pos: "kb.", ipa: "/ˈæb.ə.kəs/", def: "sempoa, sipoa (alat hitung tradisional).", sample: "The merchant calculated the total swiftly using a wooden abacus." },
    { word: "abandon", pos: "kkt. / kb.", ipa: "/əˈbæn.dən/", def: "1 meninggalkan (kapal/tempat). 2 memutuskan/membuang (harapan). 3 menyerahkan.", sample: "The crew had to abandon the sinking ship." },
    { word: "abashed", pos: "ks.", ipa: "/əˈbæʃt/", def: "malu, bingung, kebingungan, merasa canggung.", sample: "He looked slightly abashed when his error was pointed out." },
    { word: "abate", pos: "kki.", ipa: "/əˈbeɪt/", def: "1 mereda (angin ribut/badai). 2 mengurang, berkurang (rasa sakit).", sample: "We waited inside the shelter until the storm abated." },
    { word: "abbreviate", pos: "kkt.", ipa: "/əˈbriː.vi.eɪt/", def: "menyingkatkan, memendekkan kata atau teks.", sample: "You can abbreviate 'Information Technology' as IT." },
    { word: "abdicate", pos: "kkt. / kki.", ipa: "/ˈæb.dɪ.keɪt/", def: "1 turun takhta. 2 melepaskan tanggung jawab (to abdicate one's responsibility).", sample: "The aging king decided to abdicate in favor of his son." },
    { word: "abduct", pos: "kkt.", ipa: "/æbˈdʌkt/", def: "menculik, melarikan seseorang secara paksa.", sample: "The witness saw a stranger attempt to abduct the victim." },
    { word: "aberration", pos: "kb.", ipa: "/ˌæb.əˈreɪ.ʃən/", def: "penyimpangan, penyelewengan dari kebiasaan normal.", sample: "The sudden drop in sales was merely a temporary aberration." },
    { word: "abeyance", pos: "kb.", ipa: "/əˈbeɪ.əns/", def: "penundaan sementara; in abeyance = ditangguhkan pembahasannya.", sample: "The matter was held in abeyance until the committee presented its report." },
    { word: "abhor", pos: "kkt.", ipa: "/əbˈhɔːr/", def: "sangat membenci, jijik akan, tidak menyukai sama sekali.", sample: "Honest citizens abhor corruption and bribery." },
    { word: "abiding", pos: "ks.", ipa: "/əˈbaɪ.dɪŋ/", def: "kekal, abadi, tak kunjung hilang.", sample: "She has an abiding interest in classical literature." },
    { word: "ability", pos: "kb.", ipa: "/əˈbɪl.ə.ti/", def: "kecakapan, bakat, kemampuan, kesanggupan.", sample: "His ability to solve complex problems impressed the board." },
    { word: "abject", pos: "ks.", ipa: "/ˈæb.dʒekt/", def: "hina dina, sangat menyedihkan (abject poverty = kemiskinan ekstrem).", sample: "Many families in the war zone live in abject poverty." },
    { word: "ablaze", pos: "ks.", ipa: "/əˈbleɪz/", def: "1 terbakar berkobar-kobar. 2 terang benderang berkilauan.", sample: "The main street was ablaze with colorful festival lights." },
    { word: "abolish", pos: "kkt.", ipa: "/əˈbɒl.ɪʃ/", def: "menghapuskan, mengakhiri, meniadakan aturan atau praktik.", sample: "The government voted to abolish the outdated tax." },
    { word: "abound", pos: "kki.", ipa: "/əˈbaʊnd/", def: "berlimpah-limpah, penuh dengan (abound with/in).", sample: "The tropical river abounds with rare species of fish." },
    { word: "aboveboard", pos: "ks.", ipa: "/əˌbʌvˈbɔːd/", def: "tulus hati, ikhlas, jujur, terbuka tanpa tipu daya.", sample: "The management of that business has proved completely aboveboard." },
    { word: "abridge", pos: "kkt.", ipa: "/əˈbrɪdʒ/", def: "memendekkan, mempersingkat buku/kamus, mengikhtisarkan.", sample: "The publisher asked the author to abridge the 800-page novel." },
    { word: "abrogate", pos: "kkt.", ipa: "/ˈæb.rə.ɡeɪt/", def: "mencabut secara resmi, membatalkan perjanjian atau undang-undang.", sample: "Neither nation wished to abrogate the peace treaty." },
    { word: "abrupt", pos: "ks.", ipa: "/əˈbrʌpt/", def: "1 mendadak, tiba-tiba. 2 kasar sikapnya. 3 curam, terjal.", sample: "The meeting came to an abrupt end when the alarm rang." },
    { word: "absent-minded", pos: "ks.", ipa: "/ˌæb.səntˈmaɪn.dɪd/", def: "pelupa, linglung, suka melamun.", sample: "The absent-minded professor left his umbrella on the train." },
    { word: "absolve", pos: "kkt.", ipa: "/əbˈzɒlv/", def: "membebaskan dari tuduhan, janji, atau kesalahan.", sample: "The investigation absolved him from all blame." },
    { word: "absorb", pos: "kkt.", ipa: "/əbˈzɔːb/", def: "1 menyerap, mengisap. 2 memikat perhatian, menangkap ilmu.", sample: "Dry sand absorbs water very quickly." },
    { word: "abstain", pos: "kki.", ipa: "/æbˈsteɪn/", def: "1 berpantang. 2 tidak memberikan suara dalam pemilihan.", sample: "Three committee members decided to abstain from voting." },
    { word: "abstruse", pos: "ks.", ipa: "/æbˈstruːs/", def: "musykil, sangat sulit dimengerti, mendalam.", sample: "Quantum physics can be an abstruse subject for beginners." },
    { word: "abundance", pos: "kb.", ipa: "/əˈbʌn.dəns/", def: "kelimpahan, keadaan berlimpah-ruah.", sample: "The region is blessed with an abundance of natural resources." },
    { word: "accelerate", pos: "kkt. / kki.", ipa: "/əkˈsel.ə.reɪt/", def: "mempercepat, melajukan pertumbuhan atau kendaraan.", sample: "New investments will accelerate economic recovery." },
    { word: "accentuate", pos: "kkt.", ipa: "/əkˈsen.tʃu.eɪt/", def: "menonjolkan, menekankan, mengutamakan.", sample: "The speaker accentuated the importance of safety measures." },
    { word: "accommodating", pos: "ks.", ipa: "/əˈkɒm.ə.deɪ.tɪŋ/", def: "peramah, baik hati, suka menolong dan menyesuaikan diri.", sample: "The hotel staff were extremely accommodating to our requests." },
    { word: "accomplished", pos: "ks.", ipa: "/əˈkʌm.plɪʃt/", def: "ulung, sangat pandai, mahir, berprestasi tinggi.", sample: "She is an accomplished pianist and composer." },
    { word: "accordance", pos: "kb.", ipa: "/əˈkɔː.dəns/", def: "in accordance with = sesuai dengan, menurut aturan.", sample: "The project was completed in accordance with your instructions." },
    { word: "accountable", pos: "ks.", ipa: "/əˈkaʊn.tə.bəl/", def: "bertanggung jawab, dapat dimintai pertanggungjawaban.", sample: "Every public official must be held accountable for their actions." },
    { word: "accumulate", pos: "kkt. / kki.", ipa: "/əˈkjuː.mjʊ.leɪt/", def: "mengumpulkan, menghimpun, bertumpuk sedikit demi sedikit.", sample: "Dust quickly accumulates on desks if the room is not cleaned." },
    { word: "accurate", pos: "ks.", ipa: "/ˈæk.jə.rət/", def: "teliti, cermat, saksama, tepat.", sample: "Please provide an accurate report of the expenses." },
    { word: "acquiesce", pos: "kki.", ipa: "/ˌæk.wiˈes/", def: "menyetujui dengan diam-diam tanpa protes atau bantahan.", sample: "They had no choice but to acquiesce in the new policy." },
    { word: "acquit", pos: "kkt.", ipa: "/əˈkwɪt/", def: "membebaskan terdakwa dari tuntutan hukum.", sample: "The jury voted to acquit the defendant due to lack of evidence." },
    { word: "acumen", pos: "kb.", ipa: "/ˈæk.jʊ.mən/", def: "kecerdasan tajam, kelihaian memahami situasi (business acumen).", sample: "Her sharp business acumen turned the small shop into an empire." },
    { word: "adamant", pos: "ks.", ipa: "/ˈæd.ə.mənt/", def: "tetap teguh tidak berubah pikiran, tak mau menyerah.", sample: "He was adamant that the deadline should not be postponed." },
    { word: "adept", pos: "ks. / kb.", ipa: "/əˈdept/", def: "mahir, cakap, terampil, seorang ahli.", sample: "She is remarkably adept at learning foreign languages." },
    { word: "adequate", pos: "ks.", ipa: "/ˈæd.ɪ.kwət/", def: "cukup, memadai untuk kebutuhan atau tugas.", sample: "Make sure you get adequate sleep before the exam." },
    { word: "adhere", pos: "kki.", ipa: "/ədˈhɪər/", def: "1 melekat, menempel. 2 setia, taat mematuhi aturan.", sample: "All participants must adhere strictly to the safety regulations." },
    { word: "adjacent", pos: "ks.", ipa: "/əˈdʒeɪ.sənt/", def: "berdekatan, bersebelahan, berbatasan langsung.", sample: "Our office is adjacent to the central train station." },
    { word: "adjourn", pos: "kkt. / kki.", ipa: "/əˈdʒɜːn/", def: "menunda sidang/rapat, menangguhkan, beristirahat.", sample: "The judge decided to adjourn the hearing until Tuesday." },
    { word: "admonish", pos: "kkt.", ipa: "/ədˈmɒn.ɪʃ/", def: "memperingatkan dengan tegas namun membangun, menegur.", sample: "The teacher admonished the students for being noisy." },
    { word: "adroit", pos: "ks.", ipa: "/əˈdrɔɪt/", def: "cakap, tangkas, cekatan, cerdik dan lihai.", sample: "An adroit negotiator knows when to compromise." },
    { word: "adversary", pos: "kb.", ipa: "/ˈæd.və.ser.i/", def: "lawan, musuh dalam pertandingan atau perdebatan.", sample: "He respected his political adversary despite their differences." },
    { word: "adversity", pos: "kb.", ipa: "/ədˈvɜː.sə.ti/", def: "kesengsaraan, kemalangan, masa-masa sulit.", sample: "True courage is tested in times of adversity." },
    { word: "advocate", pos: "kb. / kkt.", ipa: "/ˈæd.və.keɪt/", def: "1 penyokong, penganjur, pengacara. 2 menganjurkan, membela.", sample: "Doctors advocate exercising at least thirty minutes a day." },
    { word: "affable", pos: "ks.", ipa: "/ˈæf.ə.bəl/", def: "ramah-tamah, sopan, baik hati dan mudah didekati.", sample: "Our new neighbor is a very affable gentleman." },
    { word: "affluent", pos: "ks.", ipa: "/ˈæf.lu.ənt/", def: "makmur, kaya raya, berlimpah harta.", sample: "They live in an affluent suburb of the capital." },
    { word: "aggravate", pos: "kkt.", ipa: "/ˈæɡ.rə.veɪt/", def: "1 memperburuk keadaan/penyakit. 2 menjengkelkan hati.", sample: "Scratching the rash will only aggravate the infection." },
    { word: "agile", pos: "ks.", ipa: "/ˈædʒ.aɪl/", def: "tangkas, gesit, lincah, cerdas berpikir.", sample: "Mountain goats are incredibly agile on steep cliffs." },
    { word: "alacrity", pos: "kb.", ipa: "/əˈlæk.rə.ti/", def: "kelincahan, kesigapan, kerelaan penuh semangat.", sample: "She accepted the job offer with great alacrity." },
    { word: "allay", pos: "kkt.", ipa: "/əˈleɪ/", def: "menenangkan, menghilangkan kecemasan, meredakan.", sample: "The pilot's calm voice helped allay the passengers' fears." },
    { word: "alleviate", pos: "kkt.", ipa: "/əˈliː.vi.eɪt/", def: "mengurangi, meringankan, meredakan rasa sakit atau beban.", sample: "This medicine will help alleviate your headache." },
    { word: "allocate", pos: "kkt.", ipa: "/ˈæl.ə.keɪt/", def: "memberikan, menyediakan, membagikan jatah dana/ruang.", sample: "The government allocated funds for rural schools." },
    { word: "aloof", pos: "ks. / kk.", ipa: "/əˈluːf/", def: "menyendiri, mengambil jarak, tampak dingin tidak ikut campur.", sample: "He stood aloof from the office gossip." },
    { word: "altruistic", pos: "ks.", ipa: "/ˌæl.truˈɪs.tɪk/", def: "mementingkan kepentingan orang lain tanpa pamrih.", sample: "Volunteering at the shelter was a purely altruistic act." },
    { word: "ambiguous", pos: "ks.", ipa: "/æmˈbɪɡ.ju.əs/", def: "berarti dua, bermakna ganda, kurang jelas maksudnya.", sample: "The contract clause was worded in an ambiguous manner." },
    { word: "ameliorate", pos: "kkt.", ipa: "/əˈmiː.li.ə.reɪt/", def: "memperbaiki keadaan, menjadikan lebih baik.", sample: "New policies were introduced to ameliorate working conditions." },
    { word: "amiable", pos: "ks.", ipa: "/ˈeɪ.mi.ə.bəl/", def: "ramah, menyenangkan, penuh persahabatan.", sample: "They had an amiable conversation over coffee." },
    { word: "ample", pos: "ks.", ipa: "/ˈæm.pəl/", def: "banyak, luas, sangat cukup dan memadai.", sample: "There is ample parking space behind the building." },
    { word: "analogous", pos: "ks.", ipa: "/əˈnæl.ə.ɡəs/", def: "sejalan, serupa, dapat disamakan dalam fungsi.", sample: "The human heart is analogous to a mechanical pump." },
    { word: "animosity", pos: "kb.", ipa: "/ˌæn.ɪˈmɒs.ə.ti/", def: "dendam, kebencian mendalam, rasa permusuhan.", sample: "Despite the fierce debate, there was no personal animosity." },
    { word: "annihilate", pos: "kkt.", ipa: "/əˈnaɪ.ə.leɪt/", def: "menghancurkan lebur, membinasakan, membasmi.", sample: "The champion annihilated his opponent in the final round." },
    { word: "anomaly", pos: "kb.", ipa: "/əˈnɒm.ə.li/", def: "kelainan, keganjilan, penyimpangan dari aturan biasa.", sample: "Snow in May is a rare weather anomaly in this area." },
    { word: "anticipate", pos: "kkt.", ipa: "/ænˈtɪs.ɪ.peɪt/", def: "mengharapkan, memperkirakan dan mengantisipasi lebih dulu.", sample: "We anticipate a high turnout for tomorrow's seminar." },
    { word: "apathetic", pos: "ks.", ipa: "/ˌæp.əˈθet.ɪk/", def: "apatis, acuh tak acuh, tidak peduli.", sample: "Young voters must not remain apathetic about elections." },
    { word: "aplomb", pos: "kb.", ipa: "/əˈplɒm/", def: "kepercayaan diri yang tenang dan mantap saat menghadapi situasi sulit.", sample: "She handled the tough interview questions with complete aplomb." },
    { word: "appease", pos: "kkt.", ipa: "/əˈpiːz/", def: "menenangkan, meredakan kemarahan, memenuhi tuntutan.", sample: "A quick apology helped appease the angry customer." },
    { word: "appraise", pos: "kkt.", ipa: "/əˈpreɪz/", def: "menilai kecakapan, menaksir harga atau mutu.", sample: "An expert was hired to appraise the antique painting." },
    { word: "apprehensive", pos: "ks.", ipa: "/ˌæp.rɪˈhen.sɪv/", def: "khawatir, cemas, prihatin akan sesuatu yang belum terjadi.", sample: "Many graduates feel apprehensive about entering the job market." },
    { word: "arduous", pos: "ks.", ipa: "/ˈɑː.dʒu.əs/", def: "sukar, sulit, membutuhkan tenaga dan ketekunan besar.", sample: "Climbing the highest peak was an arduous journey." },
    { word: "articulate", pos: "ks. / kkt.", ipa: "/ɑːˈtɪk.jə.lət/", def: "1 pandai berbicara dan mengeluarkan pikiran dengan jelas. 2 mengucapkan dengan jelas.", sample: "She is an articulate spokesperson for environmental reform." },
    { word: "ascertain", pos: "kkt.", ipa: "/ˌæs.əˈteɪn/", def: "mengetahui dengan pasti, memastikan kebenaran.", sample: "Investigators worked to ascertain the cause of the fire." },
    { word: "assiduous", pos: "ks.", ipa: "/əˈsɪd.ju.əs/", def: "tekun, rajin, bekerja dengan penuh perhatian.", sample: "He was assiduous in checking every detail of the manuscript." },
    { word: "assuage", pos: "kkt.", ipa: "/əˈsweɪdʒ/", def: "meredakan ketakutan/kemarahan, menghilangkan rasa haus.", sample: "Cold water helped assuage our thirst after the hike." },
    { word: "astute", pos: "ks.", ipa: "/əˈstjuːt/", def: "lihai, cerdik, tajam dalam menilai situasi.", sample: "An astute investor spots opportunities before others do." },
    { word: "audacious", pos: "ks.", ipa: "/ɔːˈdeɪ.ʃəs/", def: "sangat berani mengambil risiko, nekat.", sample: "The team proposed an audacious plan to double production." },
    { word: "augment", pos: "kkt.", ipa: "/ɔːɡˈment/", def: "memperbesar, menambah, memperkuat penghasilan atau jumlah.", sample: "He writes freelance articles to augment his monthly salary." },
    { word: "auspicious", pos: "ks.", ipa: "/ɔːˈspɪʃ.əs/", def: "menguntungkan, memberi pertanda baik bagi masa depan.", sample: "The sunny morning was an auspicious start to our wedding." },
    { word: "authentic", pos: "ks.", ipa: "/ɔːˈθen.tɪk/", def: "asli, tulen, dapat dipercaya kebenarannya.", sample: "The museum confirmed that the ancient manuscript is authentic." },
    { word: "avarice", pos: "kb.", ipa: "/ˈæv.ər.ɪs/", def: "ketamakan, keserakahan akan harta kekayaan.", sample: "His endless avarice eventually ruined his reputation." },
    { word: "avert", pos: "kkt.", ipa: "/əˈvɜːt/", def: "1 menghindarkan, mencegah bencana. 2 memalingkan pandangan.", sample: "Quick thinking by the driver helped avert a serious accident." },
    { word: "baffle", pos: "kkt.", ipa: "/ˈbæf.əl/", def: "membingungkan, membuat heran dan sulit dipecahkan.", sample: "The complex riddle continued to baffle the students." },
    { word: "banal", pos: "ks.", ipa: "/bəˈnɑːl/", def: "dangkal, klise, biasa dan tidak orisinal.", sample: "The movie was criticized for its predictable and banal dialogue." },
    { word: "belligerent", pos: "ks. / kb.", ipa: "/bəˈlɪdʒ.ər.ənt/", def: "suka berkelahi/berperang, bersikap agresif memusuhi.", sample: "The coach calmed down the belligerent player." },
    { word: "benevolent", pos: "ks.", ipa: "/bəˈnev.əl.ənt/", def: "penuh kebajikan, murah hati, suka menolong sesama.", sample: "A benevolent donor paid for the new hospital wing." },
    { word: "bewilder", pos: "kkt.", ipa: "/bɪˈwɪl.dər/", def: "membingungkan, membuat tercengang.", sample: "The maze of narrow streets can bewilder first-time visitors." },
    { word: "bolster", pos: "kkt. / kb.", ipa: "/ˈbəʊl.stər/", def: "menyokong, mendukung, memperkuat semangat atau argumen.", sample: "New evidence helped bolster the defense lawyer's case." },
    { word: "boisterous", pos: "ks.", ipa: "/ˈbɔɪ.stər.əs/", def: "riuh, ramai, penuh semangat bergembira.", sample: "The children played a boisterous game in the yard." },
    { word: "bona fide", pos: "ks.", ipa: "/ˌbəʊ.nə ˈfaɪ.di/", def: "jujur, asli, sah, dapat dipercaya.", sample: "Make sure you are dealing with a bona fide travel agent." },
    { word: "brevity", pos: "kb.", ipa: "/ˈbrev.ə.ti/", def: "keringkasan, singkatnya waktu atau tulisan.", sample: "The essay was praised for its clarity and brevity." },
    { word: "brisk", pos: "ks.", ipa: "/brɪsk/", def: "cepat, tangkas, segar bersemangat (brisk walk).", sample: "He takes a brisk walk around the park every morning." },
    { word: "buoyant", pos: "ks.", ipa: "/ˈbɔɪ.ənt/", def: "1 ringan dapat mengapung. 2 tetap optimis dan gembira.", sample: "Despite the rain, the campers remained in a buoyant mood." },
    { word: "burgeon", pos: "kki.", ipa: "/ˈbɜː.dʒən/", def: "berkembang pesat, tumbuh dengan cepat.", sample: "E-commerce has burgeoned over the past decade." },
    { word: "cajole", pos: "kkt.", ipa: "/kəˈdʒəʊl/", def: "membujuk dengan rayuan manis agar mau melakukan sesuatu.", sample: "He managed to cajole his friend into joining the trip." },
    { word: "calamity", pos: "kb.", ipa: "/kəˈlæm.ə.ti/", def: "malapetaka, bencana besar.", sample: "Early warning systems can reduce the impact of a natural calamity." },
    { word: "candid", pos: "ks.", ipa: "/ˈkæn.dɪd/", def: "terus terang, jujur, tulus ikhlas apa adanya.", sample: "Thank you for giving me your candid opinion." },
    { word: "capricious", pos: "ks.", ipa: "/kəˈprɪʃ.əs/", def: "berubah-ubah tanpa alasan jelas, tak terduga (cuaca/sifat).", sample: "Mountain weather is notorious for being capricious." },
    { word: "catalyst", pos: "kb.", ipa: "/ˈkæt.əl.ɪst/", def: "katalisator, pemicu percepatan perubahan.", sample: "The new railway became a catalyst for regional trade." },
    { word: "cautious", pos: "ks.", ipa: "/ˈkɔː.ʃəs/", def: "berhati-hati, waspada terhadap risiko.", sample: "Drivers must be extra cautious on slippery roads." },
    { word: "ceaseless", pos: "ks.", ipa: "/ˈsiːs.ləs/", def: "terus-menerus tanpa henti, tiada putusnya.", sample: "Their success was the result of ceaseless effort." },
    { word: "censure", pos: "kb. / kkt.", ipa: "/ˈsen.ʃər/", def: "celaan keras, kecaman resmi; mengecam.", sample: "The senator faced severe censure for his remarks." },
    { word: "chivalrous", pos: "ks.", ipa: "/ˈʃɪv.əl.rəs/", def: "sangat sopan, bersifat kesatria dan menghormati.", sample: "Offering his seat to the elderly passenger was a chivalrous gesture." },
    { word: "circumspect", pos: "ks.", ipa: "/ˈsɜː.kəm.spekt/", def: "sangat berhati-hati mempertimbangkan segala keadaan.", sample: "Diplomats must be circumspect in their public statements." },
    { word: "clandestine", pos: "ks.", ipa: "/klænˈdes.tɪn/", def: "gelap, rahasia, dilakukan secara sembunyi-sembunyi.", sample: "The resistance group held clandestine meetings at night." },
    { word: "coalesce", pos: "kki.", ipa: "/ˌkəʊ.əˈles/", def: "bergabung, bersatu padu menjadi satu kesatuan.", sample: "Several small clubs coalesced to form a national federation." },
    { word: "cogent", pos: "ks.", ipa: "/ˈkəʊ.dʒənt/", def: "meyakinkan, kuat dan logis (alasan/argumen).", sample: "She presented a cogent argument that convinced the panel." },
    { word: "coherent", pos: "ks.", ipa: "/kəʊˈhɪə.rənt/", def: "masuk akal, bertalian secara logis dan rapi.", sample: "A good essay must have a coherent structure." },
    { word: "collaborate", pos: "kki.", ipa: "/kəˈlæb.ə.reɪt/", def: "bekerja sama dalam suatu proyek atau karya.", sample: "The two universities agreed to collaborate on medical research." },
    { word: "commensurate", pos: "ks.", ipa: "/kəˈmen.ʃər.ət/", def: "sepadan, setaraf, seimbang dengan kemampuan/usaha.", sample: "Salary will be commensurate with qualifications and experience." },
    { word: "compassionate", pos: "ks.", ipa: "/kəmˈpæʃ.ən.ət/", def: "penuh rasa belas kasihan, ingin menolong sesama.", sample: "A compassionate nurse comforted the anxious patient." },
    { word: "compatible", pos: "ks.", ipa: "/kəmˈpæt.ə.bəl/", def: "cocok, serasi, rukun, dapat bekerja bersama tanpa konflik.", sample: "Make sure the new software is compatible with your computer." },
    { word: "compel", pos: "kkt.", ipa: "/kəmˈpel/", def: "memaksa, mendorong dengan kuat.", sample: "Heavy snowfall compelled the authorities to close the highway." },
    { word: "competent", pos: "ks.", ipa: "/ˈkɒm.pɪ.tənt/", def: "cakap, mampu, terampil di bidangnya.", sample: "He is a highly competent mechanic." },
    { word: "complacent", pos: "ks.", ipa: "/kəmˈpleɪ.sənt/", def: "terlalu cepat puas diri sehingga lengah.", sample: "Even after winning, the team refused to become complacent." },
    { word: "comprehensive", pos: "ks.", ipa: "/ˌkɒm.prɪˈhen.sɪv/", def: "luas dan lengkap, mencakup segala aspek.", sample: "The book provides a comprehensive guide to English grammar." },
    { word: "concise", pos: "ks.", ipa: "/kənˈsaɪs/", def: "ringkas, singkat namun padat dan jelas.", sample: "Keep your summary concise and easy to read." },
    { word: "concur", pos: "kki.", ipa: "/kənˈkɜːr/", def: "setuju, sependapat dengan keputusan atau pernyataan.", sample: "All board members concurred with the chairman's proposal." },
    { word: "condone", pos: "kkt.", ipa: "/kənˈdəʊn/", def: "memaafkan atau membiarkan perbuatan salah terjadi.", sample: "The school does not condone bullying of any kind." },
    { word: "conducive", pos: "ks.", ipa: "/kənˈdjuː.sɪv/", def: "mendatangkan, mendukung terciptanya hasil yang baik.", sample: "A quiet library is conducive to focused study." },
    { word: "conspicuous", pos: "ks.", ipa: "/kənˈspɪk.ju.əs/", def: "mencolok mata, sangat mudah terlihat.", sample: "The bright red sign was conspicuous from across the street." },
    { word: "contemplate", pos: "kkt. / kki.", ipa: "/ˈkɒn.təm.pleɪt/", def: "merenungkan secara mendalam, mempertimbangkan.", sample: "She sat by the lake to contemplate her future career." },
    { word: "contiguous", pos: "ks.", ipa: "/kənˈtɪɡ.ju.əs/", def: "berdampingan, bersebelahan, berbatasan langsung.", sample: "The two farms are contiguous along the river bank." },
    { word: "corroborate", pos: "kkt.", ipa: "/kəˈrɒb.ə.reɪt/", def: "membenarkan, memperkuat dengan bukti nyata.", sample: "Two witnesses came forward to corroborate her story." },
    { word: "counterfeit", pos: "ks. / kkt.", ipa: "/ˈkaʊn.tə.fɪt/", def: "palsu, tiruan; memalsukan uang atau dokumen.", sample: "Cashiers use ultraviolet lamps to detect counterfeit banknotes." }
];

// 4. BANK SOAL MODUL 8 & MODUL 9
const bankSoalBook8 = [
    {
        topicId: "b8_t1",
        topicName: "Colors, Body & Health (Daily Vocab)",
        book: 8,
        type: "mc",
        question: "Apa arti ungkapan 'She is feeling green' atau 'under the weather' dalam percakapan sehari-hari?",
        options: [
            "Dia sedang menyukai warna hijau",
            "Dia sedang sakit / kurang enak badan",
            "Dia sedang berada di taman",
            "Dia sedang sangat bahagia"
        ],
        answer: 1,
        explanation: "Dalam Daily Vocabulary (Kelas Bahasa), 'feeling green' dan 'under the weather' adalah idiom yang berarti sedang sakit atau kurang enak badan."
    },
    {
        topicId: "b8_t1",
        topicName: "Colors, Body & Health (Daily Vocab)",
        book: 8,
        type: "mc",
        question: "Manakah kosakata bahasa Inggris dan pelafalan IPA yang tepat untuk 'Tulang selangka'?",
        options: [
            "Cartilage (/ˈkɑː.təl.ɪdʒ/)",
            "Clavicle / Collarbone (/ˈklæv.ɪ.kəl/)",
            "Patella (/pəˈtel.ə/)",
            "Mandible (/ˈmæn.dɪ.bəl/)"
        ],
        answer: 1,
        explanation: "'Clavicle' atau 'Collarbone' (/ˈklæv.ɪ.kəl/) adalah tulang selangka. Cartilage = tulang rawan, Patella = tempurung lutut, Mandible = rahang bawah."
    },
    {
        topicId: "b8_t2",
        topicName: "Home, Bathroom, Sports & Routine",
        book: 8,
        type: "mc",
        question: "Saat toilet mampat, alat penyedot karet yang digunakan disebut apa dan siapa profesi yang dipanggil?",
        options: [
            "Loofah & Electrician",
            "Plunger (/ˈplʌn.dʒər/) & Plumber (/ˈplʌm.ər/)",
            "Tweezers & Launderer",
            "Faucet & Gardener"
        ],
        answer: 1,
        explanation: "'Plunger' (/ˈplʌn.dʒər/) adalah alat penyedot WC mampat, dan 'Plumber' (/ˈplʌm.ər/ - huruf 'b' tidak dibaca/silent) adalah tukang ledeng."
    },
    {
        topicId: "b8_t2",
        topicName: "Home, Bathroom, Sports & Routine",
        book: 8,
        type: "mc",
        question: "Bagaimana cara menyebutkan pukul 06:45 dalam gaya British (UK)?",
        options: [
            "It's quarter past six.",
            "It's half past six.",
            "It's quarter to seven.",
            "It's twenty-five to seven."
        ],
        answer: 2,
        explanation: "Dalam British style, menit 45 menggunakan 'quarter to [jam berikutnya]', sehingga 06:45 adalah 'It's quarter to seven' (kurang 15 menit menuju jam 7)."
    },
    {
        topicId: "b8_t3",
        topicName: "Office, Banking, Travel & Idioms",
        book: 8,
        type: "mc",
        question: "Dalam kalimat 'Let me pick up the tab. It's my treat', apa arti dari 'pick up the tab'?",
        options: [
            "Mengambil komputer tablet di meja",
            "Membayar tagihan makanan / mentraktir",
            "Memesan kamar hotel",
            "Menukar mata uang asing"
        ],
        answer: 1,
        explanation: "'Pick up the tab' dan 'It's my treat' adalah ekspresi sehari-hari saat seseorang menawarkan diri untuk membayar tagihan (mentraktir)."
    },
    {
        topicId: "b8_t3",
        topicName: "Office, Banking, Travel & Idioms",
        book: 8,
        type: "text",
        question: "Ketik kata bahasa Inggris untuk 'Rencana jadwal perjalanan wisata' (pelafalan: /aɪˈtɪn.ər.ər.i/):",
        answer: "itinerary",
        explanation: "'Itinerary' (/aɪˈtɪn.ər.ər.i/) berarti daftar rencana perjalanan beserta rute dan waktunya."
    }
];

const bankSoalBook9 = [
    {
        topicId: "b9_t1",
        topicName: "Kata Kerja & Kata Sifat Kamus (A–C)",
        book: 9,
        type: "mc",
        question: "Berdasarkan Kamus Inggris-Indonesia, kata kerja 'abate' (/əˈbeɪt/) memiliki arti...",
        options: [
            "Menculik dengan paksa",
            "Mereda (badai) atau berkurang (rasa sakit)",
            "Menghapuskan undang-undang",
            "Berbicara tanpa persiapan"
        ],
        answer: 1,
        explanation: "'Abate' (kki.) berarti mereda (misal: The storm abated) atau berkurang (The pain abated)."
    },
    {
        topicId: "b9_t1",
        topicName: "Kata Kerja & Kata Sifat Kamus (A–C)",
        book: 9,
        type: "mc",
        question: "Manakah kata sifat dalam kamus yang berarti 'tulus hati, ikhlas, jujur, tidak ada tipu daya'?",
        options: [
            "Abrupt (/əˈbrʌpt/)",
            "Aboveboard (/əˌbʌvˈbɔːd/)",
            "Abstruse (/æbˈstruːs/)",
            "Aloof (/əˈluːf/)"
        ],
        answer: 1,
        explanation: "'Aboveboard' (ks.) berarti tulus hati, jujur, dan terbuka (His actions are aboveboard)."
    },
    {
        topicId: "b9_t2",
        topicName: "Kosakata Akademik & Hukum Kamus",
        book: 9,
        type: "mc",
        question: "Kata 'corroborate' (/kəˈrɒb.ə.reɪt/) dalam kamus memiliki arti...",
        options: [
            "Membenarkan atau menguatkan dengan bukti nyata",
            "Merusak logam karena karat",
            "Menunda rapat pengadilan",
            "Membujuk dengan rayuan"
        ],
        answer: 0,
        explanation: "'Corroborate' (kkt.) berarti membenarkan atau menguatkan suatu pernyataan dengan fakta/bukti."
    },
    {
        topicId: "b9_t2",
        topicName: "Kosakata Akademik & Hukum Kamus",
        book: 9,
        type: "text",
        question: "Ketik kata bahasa Inggris dari kamus yang berarti 'ringkas, singkat namun padat' (pelafalan: /kənˈsaɪs/):",
        answer: "concise",
        explanation: "'Concise' (/kənˈsaɪs/) berarti ringkas atau singkat (contoh: a concise report / concise dictionary)."
    }
];

if (typeof flashcardData !== 'undefined') {
    flashcardData.push(
        { book: 8, topic: "Daily Vocab • Health", front: "How to pronounce 'Stethoscope' & artinya?", back: "/ˈsteθ.ə.skəʊp/ — Stetoskop", explanation: "Alat medis untuk mendengarkan detak jantung dan pernapasan pasien." },
        { book: 8, topic: "Daily Vocab • Idioms", front: "Apa arti idiom 'Go the extra mile' (/ɡəʊ ði ˈek.strə maɪl/)?", back: "Bekerja atau berusaha jauh lebih keras dari yang diharapkan", explanation: "Digunakan saat seseorang memberikan usaha ekstra untuk mencapai tujuan." },
        { book: 8, topic: "Daily Vocab • Travel", front: "How to pronounce 'Itinerary' & artinya?", back: "/aɪˈtɪn.ər.ər.i/ — Rencana perjalanan", explanation: "Daftar jadwal dan tujuan wisata selama bepergian." },
        { book: 9, topic: "Kamus Inggris-Indonesia", front: "Alleviate (/əˈliː.vi.eɪt/) — kkt.", back: "Mengurangi, meredakan, meringankan", explanation: "Contoh: This medicine will alleviate your pain." },
        { book: 9, topic: "Kamus Inggris-Indonesia", front: "Astute (/əˈstjuːt/) — ks.", back: "Lihai, cerdik, tajam pikirannya", explanation: "Contoh: He is an astute businessman." },
        { book: 9, topic: "Kamus Inggris-Indonesia", front: "Cogent (/ˈkəʊ.dʒənt/) — ks.", back: "Meyakinkan, kuat dan logis (argumen)", explanation: "Contoh: To present cogent arguments in favor of a plan." }
    );
}
