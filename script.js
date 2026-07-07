// ==========================================
// 🧠 نظام التأنيث والتذكير الذكي للمنصة 🧠
// ==========================================

const genderDictionary = {
  masculine: {
    'بطل': 'بطل',
    'البطل': 'البطل',
    'يا بطل': 'يا بطل',
    'مبرمج': 'مبرمج',
    'المبرمج': 'المبرمج',
    'طالب': 'طالب',
    'الطالب': 'الطالب',
    'متفوق': 'متفوق',
    'المتفوق': 'المتفوق',
    'ذكي': 'ذكي',
    'الذكي': 'الذكي',
    'شاطر': 'شاطر',
    'الشاطر': 'الشاطر',
    'قد الدنيا': 'قد الدنيا',
    'عبقري': 'عبقري',
    'العبقري': 'العبقري',
    'مبدع': 'مبدع',
    'المبدع': 'المبدع',
    'ناجح': 'ناجح',
    'الناجح': 'الناجح',
    'قوي': 'قوي',
    'القوي': 'القوي',
    'متميز': 'متميز',
    'المتميز': 'المتميز',
    'مهندس': 'مهندس',
    'المهندس': 'المهندس',
    'خبير': 'خبير',
    'الخبير': 'الخبير',
    'محترف': 'محترف',
    'المحترف': 'المحترف',
    'ماهر': 'ماهر',
    'الماهر': 'الماهر',
    'فذ': 'فذ',
    'الفذ': 'الفذ',
    'مستخدم': 'مستخدم',
    'المستخدم': 'المستخدم',
  },
  feminine: {
    'بطل': 'بطلة',
    'البطل': 'البطلة',
    'يا بطل': 'يا بطلة',
    'مبرمج': 'مبرمجة',
    'المبرمج': 'المبرمجة',
    'طالب': 'طالبة',
    'الطالب': 'الطالبة',
    'متفوق': 'متفوقة',
    'المتفوق': 'المتفوقة',
    'ذكي': 'ذكية',
    'الذكي': 'الذكية',
    'شاطر': 'شاطرة',
    'الشاطر': 'الشاطرة',
    'قد الدنيا': 'قد الدنيا',
    'عبقري': 'عبقرية',
    'العبقري': 'العبقرية',
    'مبدع': 'مبدعة',
    'المبدع': 'المبدعة',
    'ناجح': 'ناجحة',
    'الناجح': 'الناجحة',
    'قوي': 'قوية',
    'القوي': 'القوية',
    'متميز': 'متميزة',
    'المتميز': 'المتميزة',
    'مهندس': 'مهندسة',
    'المهندس': 'المهندسة',
    'خبير': 'خبيرة',
    'الخبير': 'الخبيرة',
    'محترف': 'محترفة',
    'المحترف': 'المحترفة',
    'ماهر': 'ماهرة',
    'الماهر': 'الماهرة',
    'فذ': 'فذة',
    'الفذ': 'الفذة',
    'مستخدم': 'مستخدمة',
    'المستخدم': 'المستخدمة',
  }
};

function genderizeText(text, gender) {
  if (!text || typeof text !== 'string') return text;
  if (gender !== 'أنثى') return text;
  
  let result = text;
  for (const [masculine, feminine] of Object.entries(genderDictionary.feminine)) {
    const regex = new RegExp(`\\b${masculine}\\b`, 'gi');
    result = result.replace(regex, feminine);
  }
  return result;
}

function applyGenderToAllTexts(gender) {
  if (!gender || gender === '') return;
  
  const elementsToUpdate = document.querySelectorAll(
    '#activeStudentWelcomeMessage, #menuStudentName, #navStudentName, .chat-msg.bot, ' +
    '.forum-welcome-banner h2, .forum-welcome-banner p, .hero-text p, .typing-text-container, ' +
    '.sub-wishes, .dropdown-header .student-name, #notificationText, .login-desc, ' +
    '.signup-text, .search-popup-title, .contact-actions-title'
  );
  
  elementsToUpdate.forEach(el => {
    if (el && el.innerText) {
      const originalText = el.innerText;
      const genderedText = genderizeText(originalText, gender);
      if (genderedText !== originalText) {
        el.innerText = genderedText;
      }
    }
  });
}

// ==========================================
// 📢 نظام الإشعارات الموحد
// ==========================================

function showNotification(text, type = "success") {
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  const gender = student ? student.gender : 'ذكر';
  
  let genderedText = genderizeText(text, gender);
  
  const notification = document.getElementById('customNotification');
  const notificationText = document.getElementById('notificationText');
  if (notificationText) {
    notificationText.innerText = genderedText;
  }
  
  if (notification) {
    if (type === "error") {
      notification.style.backgroundColor = "#ef4444";
      notification.style.color = "#fff";
    } else if (type === "info") {
      notification.style.backgroundColor = "#eab308";
      notification.style.color = "#000";
    } else {
      notification.style.backgroundColor = "#10b981";
      notification.style.color = "#fff";
    }
    notification.style.display = 'flex';
    notification.style.animation = 'slideInRight 0.5s ease forwards';
    setTimeout(() => {
      notification.style.animation = 'slideOutRight 0.5s ease forwards';
      setTimeout(() => {
        notification.style.display = 'none';
      }, 500);
    }, 4000);
  }
}

// ==========================================
// ✨ جسيمات الخلفية المتحركة ✨
// ==========================================

function createParticles() {
  const container = document.getElementById('particlesContainer');
  if (!container) return;
  
  for (let i = 0; i < 50; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    const size = Math.random() * 6 + 2;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDuration = (10 + Math.random() * 20) + 's';
    particle.style.animationDelay = (Math.random() * 10) + 's';
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    container.appendChild(particle);
  }
}

function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function animateNumbers() {
  const statNumbers = document.querySelectorAll('.stat-number');
  statNumbers.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current = 0;
    const increment = target / 80;
    const duration = 2000;
    const stepTime = duration / 80;
    
    const counter = setInterval(() => {
      current += increment;
      if (current >= target) {
        el.textContent = formatNumber(target);
        clearInterval(counter);
      } else {
        el.textContent = formatNumber(Math.floor(current));
      }
    }, stepTime);
  });
}

// ==========================================
// 🎯 خلفية الأكواد المتحركة 🎯
// ==========================================

const codebg = document.getElementById("codebg");
const codes = ["Python", "JavaScript", "AI", "HTML", "CSS", "C++", "Machine Learning", "Cyber Security", "</>", "if(x==1)", "print('Ahmed')"];

if (codebg) {
  for(let i=0; i<40; i++){
    let span=document.createElement("span");
    span.classList.add("code");
    span.innerText=codes[Math.floor(Math.random()*codes.length)];
    span.style.left=Math.random()*100+"%";
    span.style.animationDuration=(15+Math.random()*15)+"s";
    span.style.fontSize=(14+Math.random()*10)+"px";
    codebg.appendChild(span);
  }
}

// ==========================================
// 🌓 نظام الوضع المضيء والداكن 🌓
// ==========================================

const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'light') {
  document.body.classList.add('light-mode');
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    if (document.body.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
    } else {
      localStorage.setItem('theme', 'dark');
    }
  });
}

// ==========================================
// ⌨️ تأثير الكتابة التلقائي ⌨️
// ==========================================

const typingText = "تم صنع هذه المنصة بهدف تهيئة الطالب لـ فهم مادة البرمجة والذكاء الاصطناعي بسهولة وتبسيط في الشرح في وقت البكالوريا وما بعده.";
let index = 0;

function playTypingAnimation() {
  const typingTextEl = document.getElementById("typingText");
  if (typingTextEl && index < typingText.length) {
    typingTextEl.innerHTML += typingText.charAt(index);
    index++;
    setTimeout(playTypingAnimation, 40);
  }
}

// ==========================================
// 🚀 دليل الترحيب للمستخدم الجديد 🚀
// ==========================================

function showWelcomeCard() {
  const hasSeenWelcome = localStorage.getItem('welcome_card_seen');
  const isLoggedIn = !!localStorage.getItem('active_session_student');
  
  if (isLoggedIn || hasSeenWelcome) return;

  const welcomeModal = document.getElementById('welcomeCardModal');
  if (welcomeModal) {
    welcomeModal.style.display = 'flex';
  }
}

function closeWelcomeCard() {
  const welcomeModal = document.getElementById('welcomeCardModal');
  if (welcomeModal) {
    welcomeModal.style.display = 'none';
  }
  localStorage.setItem('welcome_card_seen', 'true');
}

document.addEventListener('DOMContentLoaded', function() {
  const startFromWelcomeBtn = document.getElementById('startFromWelcomeBtn');
  if (startFromWelcomeBtn) {
    startFromWelcomeBtn.addEventListener('click', function() {
      closeWelcomeCard();
      const signupModal = document.getElementById('signupModal');
      if (signupModal) {
        signupModal.style.display = 'flex';
      }
    });
  }

  const closeWelcomeCardBtn = document.getElementById('closeWelcomeCardBtn');
  if (closeWelcomeCardBtn) {
    closeWelcomeCardBtn.addEventListener('click', closeWelcomeCard);
  }

  const welcomeModal = document.getElementById('welcomeCardModal');
  if (welcomeModal) {
    welcomeModal.addEventListener('click', function(e) {
      if (e.target === this) {
        closeWelcomeCard();
      }
    });
  }
});

// ==========================================
// 🚀 عند تحميل الصفحة 🚀
// ==========================================

window.addEventListener('load', () => {
  createParticles();
  playTypingAnimation();
  setTimeout(animateNumbers, 1000);
  setTimeout(showWelcomeCard, 1500);
  
  const storedStudent = JSON.parse(localStorage.getItem('active_session_student'));
  if (storedStudent) {
    activateStudentSession(storedStudent);
  }
});

// ==========================================
// 🔐 التحقق من تسجيل الدخول على جهاز آخر 🔐
// ==========================================

function getDeviceId() {
  let deviceId = localStorage.getItem('device_id');
  if (!deviceId) {
    deviceId = 'device_' + Math.random().toString(36).substring(2, 10) + '_' + Date.now().toString(36);
    localStorage.setItem('device_id', deviceId);
  }
  return deviceId;
}

function checkAndActivateSession(student) {
  const sessionKey = 'active_session_' + student.phone;
  const currentSession = localStorage.getItem(sessionKey);
  const currentTime = Date.now();
  
  if (currentSession) {
    const sessionData = JSON.parse(currentSession);
    if (currentTime - sessionData.timestamp > 24 * 60 * 60 * 1000) {
      localStorage.removeItem(sessionKey);
    } 
    else if (sessionData.deviceId !== getDeviceId() && sessionData.phone === student.phone) {
      showNotification('⚠️ هذا الحساب مسجل الدخول بالفعل على جهاز آخر! سيتم تسجيل الخروج من الجهاز السابق.', 'error');
      localStorage.removeItem(sessionKey);
      localStorage.removeItem('active_session_student');
      logoutUser();
      return false;
    }
  }
  
  localStorage.setItem(sessionKey, JSON.stringify({
    phone: student.phone,
    deviceId: getDeviceId(),
    timestamp: currentTime
  }));
  
  return true;
}

function logoutUser() {
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (student) {
    const sessionKey = 'active_session_' + student.phone;
    localStorage.removeItem(sessionKey);
  }
  localStorage.removeItem('active_session_student');
  isLoggedIn = false;
  
  if (studentProfileNav) studentProfileNav.style.display = 'none';
  if (visitorAuthContainer) visitorAuthContainer.style.display = 'flex';
  if (activeStudentCourses) activeStudentCourses.style.display = 'none';

  document.querySelectorAll('.guest-only-link').forEach(link => {
    link.style.display = 'block';
  });

  switchToHomeView();
  showNotification('تم تسجيل الخروج بسبب تسجيل الدخول من جهاز آخر.');
}

// ==========================================
// 📚 بيانات الكورسات والمحاضرات 📚
// ==========================================

const courseLecturesData = {
  'py_month_1': {
    title: 'كورس أساسيات بايثون والمتغيرات',
    description: 'البداية الحقيقية لك في عالم البرمجة! سنتعلم أساسيات لغة بايثون، المتغيرات، وأنواع البيانات.',
    price: 150,
    lectures: [
      { id: 'p1_l1', title: 'مقدمة في البرمجة ولغة بايثون', videoId: 'dQw4w9WgXcQ', description: 'تعريف البرمجة، تاريخ بايثون، وأهمية تعلم البرمجة.' },
      { id: 'p1_l2', title: 'المتغيرات وأنواع البيانات', videoId: 'dQw4w9WgXcQ', description: 'تعريف المتغيرات، أنواع البيانات (Strings, Integers, Floats, Booleans).' },
      { id: 'p1_l3', title: 'الإدخال والإخراج في بايثون', videoId: 'dQw4w9WgXcQ', description: 'استخدام input() و print() للتفاعل مع المستخدم.' },
      { id: 'p1_l4', title: 'العوامل في بايثون', videoId: 'dQw4w9WgXcQ', description: 'العوامل الحسابية، المنطقية، والمقارنة.' }
    ]
  },
  'py_month_2': {
    title: 'كورس الشروط والتحكم والحلقات التكرارية',
    description: 'سنتعلم اتخاذ القرارات في كودك البرمجي باستخدام If-Statements وكتابة حلقات تكرارية ذكية.',
    price: 150,
    lectures: [
      { id: 'p2_l1', title: 'جمل الشرط if و else', videoId: 'dQw4w9WgXcQ', description: 'اتخاذ القرارات في البرمجة باستخدام if, elif, else.' },
      { id: 'p2_l2', title: 'حلقات for التكرارية', videoId: 'dQw4w9WgXcQ', description: 'التكرار باستخدام for loop مع range() والقوائم.' },
      { id: 'p2_l3', title: 'حلقات while التكرارية', videoId: 'dQw4w9WgXcQ', description: 'التكرار باستخدام while loop وكيفية التحكم فيها.' },
      { id: 'p2_l4', title: 'break و continue', videoId: 'dQw4w9WgXcQ', description: 'التحكم في مسار الحلقات التكرارية.' }
    ]
  },
  'py_month_3': {
    title: 'كورس الهياكل والقوائم والدوال البرمجية',
    description: 'تنظيم الكود بطريقة احترافية! هياكل البيانات وتصميم دوال قابلة لإعادة الاستخدام.',
    price: 150,
    lectures: [
      { id: 'p3_l1', title: 'القوائم (Lists) في بايثون', videoId: 'dQw4w9WgXcQ', description: 'إنشاء القوائم، إضافة وحذف العناصر، والوصول إليها.' },
      { id: 'p3_l2', title: 'القواميس (Dictionaries)', videoId: 'dQw4w9WgXcQ', description: 'إنشاء القواميس، الوصول للقيم، والتعديل عليها.' },
      { id: 'p3_l3', title: 'الدوال البرمجية (Functions)', videoId: 'dQw4w9WgXcQ', description: 'إنشاء دوال، تمرير المعاملات، وإرجاع القيم.' },
      { id: 'p3_l4', title: 'المشاريع الصغيرة والتطبيقات', videoId: 'dQw4w9WgXcQ', description: 'تطبيق عملي على كل ما تعلمناه.' }
    ]
  },
  'py_3_months_pack': {
    title: 'باقة الـ 3 شهور معاً - بايثون كاملة',
    description: 'باقة متكاملة من كورسات بايثون للصف الأول الثانوي تغطي المنهج كاملاً.',
    price: 300,
    lectures: [
      { id: 'pack_l1', title: 'مقدمة في البرمجة ولغة بايثون', videoId: 'dQw4w9WgXcQ', description: 'تعريف البرمجة وتاريخ بايثون.' },
      { id: 'pack_l2', title: 'المتغيرات وأنواع البيانات', videoId: 'dQw4w9WgXcQ', description: 'كل ما تحتاج معرفته عن المتغيرات.' },
      { id: 'pack_l3', title: 'جمل الشرط if و else', videoId: 'dQw4w9WgXcQ', description: 'اتخاذ القرارات في الكود.' },
      { id: 'pack_l4', title: 'حلقات for و while', videoId: 'dQw4w9WgXcQ', description: 'التكرار والحلقات بأنواعها.' },
      { id: 'pack_l5', title: 'القوائم والقواميس', videoId: 'dQw4w9WgXcQ', description: 'هياكل البيانات في بايثون.' },
      { id: 'pack_l6', title: 'الدوال البرمجية', videoId: 'dQw4w9WgXcQ', description: 'تصميم دوال قابلة لإعادة الاستخدام.' }
    ]
  },
  'py_exam_free': {
    title: 'المراجعة النهائية لـ 1ث',
    description: 'جلسات مراجعة مكثفة مجانية ليلة الامتحان.',
    price: 0,
    lectures: [
      { id: 'free_l1', title: 'مراجعة شاملة على بايثون', videoId: 'dQw4w9WgXcQ', description: 'مراجعة كل مفاهيم بايثون في جلسة واحدة.' },
      { id: 'free_l2', title: 'حل نماذج الامتحانات', videoId: 'dQw4w9WgXcQ', description: 'حل نماذج رسمية وتوقع الأسئلة.' }
    ]
  },
  'ai_month_1': {
    title: 'كورس مبادئ الذكاء الاصطناعي والتعلم الآلي',
    description: 'افهم الأساس النظري والعملي لعلم الذكاء الاصطناعي.',
    price: 150,
    lectures: [
      { id: 'ai1_l1', title: 'مقدمة في الذكاء الاصطناعي', videoId: 'dQw4w9WgXcQ', description: 'تعريف الذكاء الاصطناعي وتاريخه.' },
      { id: 'ai1_l2', title: 'التعلم الآلي وأنواعه', videoId: 'dQw4w9WgXcQ', description: 'التعلم تحت الإشراف، بدون إشراف، والتعزيزي.' },
      { id: 'ai1_l3', title: 'البيانات وأهميتها في التعلم الآلي', videoId: 'dQw4w9WgXcQ', description: 'جمع البيانات وتنظيفها وتجهيزها.' }
    ]
  },
  'ai_month_2': {
    title: 'كورس الشبكات العصبية والتعرف على الأنماط',
    description: 'الغوص في أعماق الشبكات العصبية الاصطناعية.',
    price: 150,
    lectures: [
      { id: 'ai2_l1', title: 'مقدمة في الشبكات العصبية', videoId: 'dQw4w9WgXcQ', description: 'تعريف الشبكات العصبية وتركيبها.' },
      { id: 'ai2_l2', title: 'طبقات الشبكة العصبية', videoId: 'dQw4w9WgXcQ', description: 'طبقات المدخلات، المخفية، والمخرجات.' },
      { id: 'ai2_l3', title: 'التدريب والانتشار العكسي', videoId: 'dQw4w9WgXcQ', description: 'كيف تتعلم الشبكات العصبية.' }
    ]
  },
  'ai_month_3': {
    title: 'كورس الأنظمة الخبيرة ومعالجة اللغات الطبيعية',
    description: 'فهم اللغات الطبيعية وبناء أنظمة خبيرة.',
    price: 150,
    lectures: [
      { id: 'ai3_l1', title: 'مقدمة في معالجة اللغات الطبيعية (NLP)', videoId: 'dQw4w9WgXcQ', description: 'تعريف NLP واستخداماتها.' },
      { id: 'ai3_l2', title: 'الأنظمة الخبيرة', videoId: 'dQw4w9WgXcQ', description: 'بناء أنظمة خبيرة قادرة على اتخاذ القرارات.' },
      { id: 'ai3_l3', title: 'تطبيقات الذكاء الاصطناعي', videoId: 'dQw4w9WgXcQ', description: 'تطبيقات عملية للذكاء الاصطناعي.' }
    ]
  },
  'ai_3_months_pack': {
    title: 'الباقة البلاتينية للـ 3 شهور معاً - الذكاء الاصطناعي',
    description: 'باقة متكاملة من كورسات الذكاء الاصطناعي للصف الثاني البكالوري.',
    price: 300,
    lectures: [
      { id: 'aipack_l1', title: 'مقدمة في الذكاء الاصطناعي', videoId: 'dQw4w9WgXcQ', description: 'تعريف الذكاء الاصطناعي وتاريخه.' },
      { id: 'aipack_l2', title: 'التعلم الآلي أساسيات', videoId: 'dQw4w9WgXcQ', description: 'أنواع التعلم الآلي.' },
      { id: 'aipack_l3', title: 'الشبكات العصبية مقدمة', videoId: 'dQw4w9WgXcQ', description: 'تركيب الشبكات العصبية.' },
      { id: 'aipack_l4', title: 'معالجة اللغات الطبيعية', videoId: 'dQw4w9WgXcQ', description: 'NLP والأنظمة الخبيرة.' }
    ]
  },
  'ai_exam_free': {
    title: 'المراجعة النهائية للبكالوريا',
    description: 'مراجعة شاملة للبكالوريا المصرية.',
    price: 0,
    lectures: [
      { id: 'aifree_l1', title: 'مراجعة شاملة للذكاء الاصطناعي', videoId: 'dQw4w9WgXcQ', description: 'كل ما تحتاجه للامتحان.' },
      { id: 'aifree_l2', title: 'حل نماذج البكالوريا', videoId: 'dQw4w9WgXcQ', description: 'حل نماذج رسمية.' }
    ]
  }
};

let currentCourseId = '';
let currentLectureId = '';
let watchedLectures = [];

function loadWatchedLectures() {
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (student) {
    const key = 'watched_lectures_' + student.phone;
    watchedLectures = JSON.parse(localStorage.getItem(key)) || [];
  }
}

function saveWatchedLectures() {
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (student) {
    const key = 'watched_lectures_' + student.phone;
    localStorage.setItem(key, JSON.stringify(watchedLectures));
  }
}

// ==========================================
// 📚 دالة الانتقال لمحاضرات الكورس 📚
// ==========================================

function goToCourseLectures(courseId) {
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (!student) {
    showNotification('برجاء تسجيل الدخول أولاً!', 'error');
    return;
  }

  const exemptionKey = 'exemption_request_' + student.phone;
  const exemptionRequest = JSON.parse(localStorage.getItem(exemptionKey));
  const isExempted = exemptionRequest && exemptionRequest.status === 'approved';

  const purchased = student.purchasedCourses || [];
  const courseData = courseLecturesData[courseId];
  if (!courseData) {
    showNotification('لم يتم العثور على محاضرات لهذا الكورس!', 'error');
    return;
  }

  const isFree = courseData.price === 0;
  
  if (!isFree && !purchased.includes(courseId) && !isExempted) {
    showNotification('عذراً، لم تشتري هذا الكورس بعد! يمكنك شراؤه من الأسفل.', 'error');
    return;
  }

  currentCourseId = courseId;

  document.getElementById('mainHomepageView').style.display = 'none';
  document.getElementById('studentProfileView').style.display = 'none';
  document.getElementById('studentForumView').style.display = 'none';
  document.getElementById('courseLecturesView').style.display = 'block';
  document.getElementById('lecturePlayerView').style.display = 'none';

  document.getElementById('lectureCourseTitle').innerText = courseData.title;
  document.getElementById('lectureCourseSubTitle').innerText = '📖 ' + courseData.title;
  document.getElementById('lectureCourseDesc').innerText = courseData.description;

  const container = document.getElementById('lecturesListContainer');
  container.innerHTML = '';

  loadWatchedLectures();

  courseData.lectures.forEach((lecture, index) => {
    const isWatched = watchedLectures.includes(lecture.id);
    const lectureCard = document.createElement('div');
    lectureCard.className = 'forum-post-card';
    lectureCard.style.cursor = 'pointer';
    lectureCard.style.animation = 'fadeInUp 0.5s ease forwards';
    lectureCard.style.animationDelay = (index * 0.1) + 's';
    lectureCard.innerHTML = `
      <div style="display: flex; align-items: center; gap: 15px; margin-bottom: 10px; flex-wrap: wrap;">
        <div style="width: 40px; height: 40px; border-radius: 50%; background: ${isWatched ? '#10b981' : '#00bfff'}; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; flex-shrink: 0;">
          ${isWatched ? '<i class="fas fa-check"></i>' : index + 1}
        </div>
        <div style="flex: 1; min-width: 150px;">
          <h4 style="color: ${isWatched ? '#10b981' : '#ffffff'}; font-size: 16px;">${lecture.title}</h4>
          <p style="color: var(--text-muted); font-size: 13px; margin-top: 3px;">${lecture.description.substring(0, 60)}${lecture.description.length > 60 ? '...' : ''}</p>
        </div>
        <div style="display: flex; gap: 8px;">
          ${isWatched ? '<span style="background: rgba(16, 185, 129, 0.15); color: #10b981; padding: 3px 10px; border-radius: 12px; font-size: 11px; font-weight: bold;"><i class="fas fa-check-circle"></i> تم</span>' : ''}
          <button class="btn-enter-course" onclick="openLectureFromCard('${courseId}', '${lecture.id}')" style="padding: 6px 14px; font-size: 12px;">
            <i class="fas fa-play"></i> مشاهدة
          </button>
        </div>
      </div>
    `;
    container.appendChild(lectureCard);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.goToCourseLectures = goToCourseLectures;

function openLectureFromCard(courseId, lectureId) {
  openLecture(courseId, lectureId);
}

window.openLectureFromCard = openLectureFromCard;

function openLecture(courseId, lectureId) {
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (!student) {
    showNotification('برجاء تسجيل الدخول أولاً!', 'error');
    return;
  }

  const courseData = courseLecturesData[courseId];
  if (!courseData) return;

  const lecture = courseData.lectures.find(l => l.id === lectureId);
  if (!lecture) return;

  currentLectureId = lectureId;

  document.getElementById('courseLecturesView').style.display = 'none';
  document.getElementById('lecturePlayerView').style.display = 'block';

  document.getElementById('lecturePlayerTitle').innerText = lecture.title;
  document.getElementById('lecturePlayerSubTitle').innerText = lecture.title;
  document.getElementById('lecturePlayerDescription').innerText = lecture.description;
  document.getElementById('lectureVideoFrame').src = `https://www.youtube.com/embed/${lecture.videoId}`;

  loadLectureQuestions(lectureId);
  triggerLectureWatchStats(lecture.title);

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.openLecture = openLecture;

function markLectureAsWatched() {
  if (!currentLectureId) {
    showNotification('لا توجد محاضرة مفتوحة حالياً!', 'error');
    return;
  }

  if (!watchedLectures.includes(currentLectureId)) {
    watchedLectures.push(currentLectureId);
    saveWatchedLectures();
    showNotification('تم تسجيل المحاضرة كمشاهدة ✅', 'success');
    goToCourseLectures(currentCourseId);
  } else {
    showNotification('لقد شاهدت هذه المحاضرة بالفعل!', 'info');
  }
}

window.markLectureAsWatched = markLectureAsWatched;

function downloadLectureMaterial() {
  showNotification('جاري تحضير مادة المحاضرة للتحميل... 📥', 'info');
  setTimeout(() => {
    showNotification('سيتم تفعيل خاصية التحميل قريباً!', 'info');
  }, 1000);
}

window.downloadLectureMaterial = downloadLectureMaterial;

function loadLectureQuestions(lectureId) {
  const container = document.getElementById('lectureQuestionsContainer');
  const key = 'lecture_questions_' + lectureId;
  const questions = JSON.parse(localStorage.getItem(key)) || [];

  if (questions.length === 0) {
    container.innerHTML = '<p style="color: var(--text-muted); font-size: 14px;">لا توجد أسئلة حتى الآن، كن أول من يسأل! 💡</p>';
    return;
  }

  container.innerHTML = '';
  questions.forEach((q, idx) => {
    const qDiv = document.createElement('div');
    qDiv.style.cssText = 'background: rgba(255,255,255,0.02); padding: 12px 15px; border-radius: 8px; margin-bottom: 8px; border-right: 3px solid #ffcc00;';
    qDiv.style.animation = 'fadeInUp 0.3s ease forwards';
    qDiv.style.animationDelay = (idx * 0.1) + 's';
    qDiv.innerHTML = `
      <div style="font-weight: bold; color: #ffcc00; font-size: 14px;">${q.author}</div>
      <div style="color: #e2e8f0; font-size: 14px; margin-top: 5px;">${q.text}</div>
      <div style="color: var(--text-muted); font-size: 11px; margin-top: 5px;">${q.time}</div>
    `;
    container.appendChild(qDiv);
  });
}

function askLectureQuestion() {
  const input = document.getElementById('lectureQuestionInput');
  const text = input.value.trim();
  if (!text) {
    showNotification('برجاء كتابة سؤالك أولاً!', 'error');
    return;
  }

  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (!student) {
    showNotification('برجاء تسجيل الدخول أولاً!', 'error');
    return;
  }

  if (!currentLectureId) {
    showNotification('لا توجد محاضرة مفتوحة!', 'error');
    return;
  }

  const key = 'lecture_questions_' + currentLectureId;
  const questions = JSON.parse(localStorage.getItem(key)) || [];
  questions.push({
    author: student.name,
    text: text,
    time: new Date().toLocaleString('ar-EG', { hour12: true })
  });
  localStorage.setItem(key, JSON.stringify(questions));

  input.value = '';
  loadLectureQuestions(currentLectureId);
  showNotification('تم نشر سؤالك بنجاح! 📝', 'success');
}

window.askLectureQuestion = askLectureQuestion;

// ==========================================
// 🎯 دالة معالج أزرار الكورسات 🎯
// ==========================================

function handleCourseAction(courseId, courseTitle, price) {
  console.log('🔍 handleCourseAction called with:', { courseId, courseTitle, price });
  
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (!student) {
    showNotification("برجاء تسجيل الدخول أولاً!", "error");
    return;
  }

  const exemptionKey = 'exemption_request_' + student.phone;
  const exemptionRequest = JSON.parse(localStorage.getItem(exemptionKey));
  const isExempted = exemptionRequest && exemptionRequest.status === 'approved';

  const purchased = student.purchasedCourses || [];
  const isFree = price === 0 || courseId === 'py_exam_free' || courseId === 'ai_exam_free';

  console.log('📊 Course status:', { isFree, isExempted, isPurchased: purchased.includes(courseId) });

  if (isFree || purchased.includes(courseId) || isExempted) {
    console.log(`✅ دخول الكورس: ${courseTitle} (${courseId})`);
    window.goToCourseLectures(courseId);
  } else {
    console.log(`❌ غير مشترك في: ${courseTitle} (${courseId}) - بدء عملية الشراء`);
    initiateCoursePurchase(courseId, courseTitle, price);
  }
}

window.handleCourseAction = handleCourseAction;

// ==========================================
// 🛒 نظام شراء الكورسات المطور 🛒
// ==========================================

let selectedCourseIdToBuy = "";
let selectedCourseTitleToBuy = "";
let selectedCoursePriceToBuy = 0;

function initiateCoursePurchase(courseId, courseTitle, price) {
  console.log('🛒 initiateCoursePurchase called:', { courseId, courseTitle, price });
  
  const student = JSON.parse(localStorage.getItem('active_session_student'));
  if (!student) {
    showNotification("برجاء تسجيل الدخول أولاً لتتمكن من الاشتراك في الكورس!", "info");
    return;
  }

  const initializedStudent = initializeStudentStats(student);
  const purchased = initializedStudent.purchasedCourses || [];

  const isFree = price === 0 || courseId === 'py_exam_free' || courseId === 'ai_exam_free';
  
  if (isFree) {
    if (!purchased.includes(courseId)) {
      initializedStudent.purchasedCourses.push(courseId);
      saveStudentUpdatedStats(initializedStudent);
    }
    goToCourseLectures(courseId);
    return;
  }

  if (purchased.includes(courseId)) {
    goToCourseLectures(courseId);
    return;
  }

  selectedCourseIdToBuy = courseId;
  selectedCourseTitleToBuy = courseTitle;
  selectedCoursePriceToBuy = price;

  console.log('📦 Selected course for purchase:', { 
    id: selectedCourseIdToBuy, 
    title: selectedCourseTitleToBuy, 
    price: selectedCoursePriceToBuy 
  });

  const purchaseCourseTitleText = document.getElementById('purchaseCourseTitleText');
  const purchaseCoursePriceText = document.getElementById('purchaseCoursePriceText');
  const purchaseCurrentWalletText = document.getElementById('purchaseCurrentWalletText');
  
  if (purchaseCourseTitleText) purchaseCourseTitleText.innerText = courseTitle;
  if (purchaseCoursePriceText) purchaseCoursePriceText.innerText = price + ' جنيه';
  if (purchaseCurrentWalletText) purchaseCurrentWalletText.innerText = (initializedStudent.walletBalance || 0) + ' جنيه';

  const coursePurchaseConfirmModal = document.getElementById('coursePurchaseConfirmModal');
  if (coursePurchaseConfirmModal) {
    coursePurchaseConfirmModal.style.display = 'flex';
    showNotification(`📚 جارٍ عرض تفاصيل اشتراك كورس: "${courseTitle}" بسعر ${price} جنيه. ملاحظة: لا يوجد استرجاع للمبالغ بعد الدفع!`, 'info');
  } else {
    console.error('❌ Modal not found: coursePurchaseConfirmModal');
    showNotification('حدث خطأ في عرض نافذة الشراء!', 'error');
  }
}

window.initiateCoursePurchase = initiateCoursePurchase;

// ==========================================
// 🎯 تشغيل تحكم الـ Modals وتفاعل القائمة 🎯
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  const loginModal = document.getElementById('loginModal');
  const signupModal = document.getElementById('signupModal');
  const signupConfirmModal = document.getElementById('signupConfirmModal'); 
  const searchModal = document.getElementById('searchModal');
  const contactActionsModal = document.getElementById('contactActionsModal');
  const startLearningModal = document.getElementById('startLearningModal');
  const notepadModal = document.getElementById('notepadModal');
  const interactiveQuizModal = document.getElementById('interactiveQuizModal');
  const paymentGatewayModal = document.getElementById('paymentGatewayModal');
  const coursePurchaseConfirmModal = document.getElementById('coursePurchaseConfirmModal');
  const welcomeCardModal = document.getElementById('welcomeCardModal');
  
  const signupForm = document.getElementById('signupForm');
  const loginForm = document.getElementById('loginForm');
  
  const openLoginBtn = document.getElementById('openLoginBtn');   
  const openSignupBtn = document.getElementById('openSignupBtn'); 
  const openSearchBtn = document.getElementById('openSearchBtn');
  const startLearningBtn = document.getElementById('startLearningBtn');
  const startInteractiveQuizBtn = document.getElementById('startInteractiveQuizBtn');
  const closeInteractiveQuizBtn = document.getElementById('closeInteractiveQuizBtn');
  const submitInteractiveQuizBtn = document.getElementById('submitInteractiveQuizBtn');
  const closePaymentGatewayBtn = document.getElementById('closePaymentGatewayBtn');
  const confirmPaymentGatewaySubmissionBtn = document.getElementById('confirmPaymentGatewaySubmissionBtn');
  
  const toSignupFromLogin = document.getElementById('toSignupFromLogin'); 
  const toLogin = document.getElementById('toLogin');
  
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const navLinks = document.getElementById('navLinks');

  const visitorAuthContainer = document.getElementById('visitorAuthContainer');
  const studentProfileNav = document.getElementById('studentProfileNav');
  const navStudentName = document.getElementById('navStudentName');
  const navAvatarCircle = document.getElementById('navAvatarCircle');
  const userDropdownMenu = document.getElementById('userDropdownMenu');
  const menuStudentName = document.getElementById('menuStudentName');
  const menuStudentGrade = document.getElementById('menuStudentGrade');
  const logoutBtn = document.getElementById('logoutBtn');
  const activeStudentCourses = document.getElementById('activeStudentCourses');
  const activeStudentGradeText = document.getElementById('activeStudentGradeText');
  const activeStudentWelcomeMessage = document.getElementById('activeStudentWelcomeMessage');
  const activeStudentCoursesContainer = document.getElementById('activeStudentCoursesContainer');

  const studentProfileView = document.getElementById('studentProfileView');
  const openProfileDashboardBtn = document.getElementById('openProfileDashboardBtn');
  const dbStudentFullName = document.getElementById('dbStudentFullName');
  const dbStudentPhone = document.getElementById('dbStudentPhone');
  const dbStudentEmail = document.getElementById('dbStudentEmail');
  const dbGoToCoursesBtn = document.getElementById('dbGoToCoursesBtn');

  const visitorOnlyContent = document.getElementById('visitorOnlyContent');

  const notepadTriggerBtn = document.getElementById('notepadTriggerBtn');
  const notepadTextArea = document.getElementById('notepadTextArea');
  const saveNotepadBtn = document.getElementById('saveNotepadBtn');
  const closeNotepadBtn = document.getElementById('closeNotepadBtn');
  const notepadStatus = document.getElementById('notepadStatus');

  const mainHomepageView = document.getElementById('mainHomepageView');
  const studentForumView = document.getElementById('studentForumView');
  const btnBackFromForum = document.getElementById('btnBackFromForum');
  const goToForumBtnMenu = document.getElementById('goToForumBtnMenu');
  const goToHomeBtnMenu = document.getElementById('goToHomeBtnMenu');
  const goToMyCoursesBtnMenu = document.getElementById('goToMyCoursesBtnMenu');
  const btnPublishQuestion = document.getElementById('btnPublishQuestion');
  const forumQuestionInput = document.getElementById('forumQuestionInput');
  const forumPostsContainer = document.getElementById('forumPostsContainer');
  const homeLinkNav = document.getElementById('homeLinkNav');

  const navUserWallet = document.getElementById('navUserWallet');
  const openWalletFromMenuBtn = document.getElementById('openWalletFromMenuBtn');
  const goToWalletTabDirectBtn = document.getElementById('goToWalletTabDirectBtn');
  const instantChargeWalletBtn = document.getElementById('instantChargeWalletBtn');
  const walletAmountInput = document.getElementById('walletAmountInput');
  const chargeCenterCodeBtn = document.getElementById('chargeCenterCodeBtn');
  const sidebarChargeCenterBtn = document.getElementById('sidebarChargeCenterBtn');
  const chargeCenterCodeBtnDrop = document.getElementById('chargeCenterCodeBtnDrop');
  const downloadBillingExcelBtn = document.getElementById('downloadBillingExcelBtn');
  const billingHistoryTableBody = document.getElementById('billingHistoryTableBody');
  const profileWalletBalanceText = document.getElementById('profileWalletBalanceText');

  const exemptionRequestsView = document.getElementById('exemptionRequestsView');
  const btnBackFromExemption = document.getElementById('btnBackFromExemption');
  const goToExemptionFromProfileBtn = document.getElementById('goToExemptionFromProfileBtn');
  const sidebarExemptionBtn = document.getElementById('sidebarExemptionBtn');
  const openExemptionRequestFromMenuBtn = document.getElementById('openExemptionRequestFromMenuBtn');
  const exemptionRequestForm = document.getElementById('exemptionRequestForm');
  const exemptionStatusText = document.getElementById('exemptionStatusText');
  const exemptionStatusSubText = document.getElementById('exemptionStatusSubText');
  const exemptionBadgeContainer = document.getElementById('exemptionBadgeContainer');

  // ==========================================
  // 🛒 أزرار شراء الكورس في المودال 🛒
  // ==========================================

  const closePurchaseModalBtn = document.getElementById('closePurchaseModalBtn');
  if (closePurchaseModalBtn) {
    closePurchaseModalBtn.addEventListener('click', () => {
      if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
      showNotification('تم إلغاء عملية الشراء.', 'info');
    });
  }

  const btnCancelPurchaseConfirm = document.getElementById('btnCancelPurchaseConfirm');
  if (btnCancelPurchaseConfirm) {
    btnCancelPurchaseConfirm.addEventListener('click', () => {
      if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
      showNotification('تم إلغاء عملية الشراء.', 'info');
    });
  }

  const btnProceedPurchaseConfirm = document.getElementById('btnProceedPurchaseConfirm');
  if (btnProceedPurchaseConfirm) {
    btnProceedPurchaseConfirm.addEventListener('click', function() {
      console.log('🛒 confirmPurchase clicked');
      console.log('selectedCourseIdToBuy:', selectedCourseIdToBuy);
      console.log('selectedCourseTitleToBuy:', selectedCourseTitleToBuy);
      console.log('selectedCoursePriceToBuy:', selectedCoursePriceToBuy);
      
      let student = JSON.parse(localStorage.getItem('active_session_student'));
      if (!student) {
        showNotification('برجاء تسجيل الدخول أولاً!', 'error');
        if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
        return;
      }

      if (!selectedCourseIdToBuy || !selectedCourseTitleToBuy) {
        showNotification('حدث خطأ في بيانات الكورس المطلوب!', 'error');
        if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
        return;
      }

      student = initializeStudentStats(student);
      const balance = student.walletBalance || 0;

      if (balance < selectedCoursePriceToBuy) {
        if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
        showNotification(`❌ عذرًا رصيدك الحالي (${balance} جنيه) غير كافٍ لشراء هذا الكورس بقيمة (${selectedCoursePriceToBuy} جنيه)، من فضلك اشحن رصيدك!`, "error");
        switchToProfileView('wallet');
        return;
      }

      student.walletBalance -= selectedCoursePriceToBuy;
      if (!student.purchasedCourses) student.purchasedCourses = [];
      
      if (!student.purchasedCourses.includes(selectedCourseIdToBuy)) {
        student.purchasedCourses.push(selectedCourseIdToBuy);
      }

      const randomInvoice = Math.random().toString(36).substring(2, 12).toUpperCase();
      const randomId = Math.floor(100000 + Math.random() * 900000).toString();
      const currentTime = new Date().toLocaleString('ar-EG', { hour12: true });

      if (!student.billingHistory) student.billingHistory = [];
      student.billingHistory.unshift({
        id: randomId,
        invoiceNumber: randomInvoice,
        method: "شراء كورس (رصيد المحفظة)",
        time: currentTime,
        status: "approved",
        amount: selectedCoursePriceToBuy,
        courseName: selectedCourseTitleToBuy
      });

      saveStudentUpdatedStats(student);
      
      if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
      
      const purchaseMessage = `✅ تم الاشتراك بنجاح في كورس "${selectedCourseTitleToBuy}"! 💰 تم خصم ${selectedCoursePriceToBuy} جنيه من محفظتك. ⚠️ تنبيه: المبلغ غير قابل للاسترداد أو الاسترجاع تحت أي ظرف! تفضل بالدخول إلى المحاضرات الآن! 🚀`;
      showNotification(purchaseMessage, 'success');
      
      const studentGrade = student.grade || "الصف الأول الثانوي";
      generateStudentCourses(studentGrade);
      
      setTimeout(() => {
        goToCourseLectures(selectedCourseIdToBuy);
      }, 2000);
    });
  }

  // ==========================================
  // 🚀 تفعيل جلسة الطالب مع التحقق
  // ==========================================

  let isLoggedIn = false;
  let tempSignupData = null;
  let currentPaymentMethod = 'instapay';
  let activeChargeAmount = 0;

  function activateStudentSession(student) {
    if (!checkAndActivateSession(student)) {
      return false;
    }

    isLoggedIn = true;
    
    const studentWithStats = initializeStudentStats(student);
    localStorage.setItem('active_session_student', JSON.stringify(studentWithStats));

    if (visitorOnlyContent) visitorOnlyContent.style.display = 'none';

    document.querySelectorAll('.guest-only-link').forEach(link => {
      link.style.display = 'none';
    });

    if (visitorAuthContainer) visitorAuthContainer.style.display = 'none';
    if (studentProfileNav) studentProfileNav.style.display = 'flex';
    
    if (navStudentName) navStudentName.innerText = studentWithStats.name;
    if (navAvatarCircle) navAvatarCircle.innerText = studentWithStats.name ? studentWithStats.name.charAt(0) : 'أ';
    
    const studentGrade = studentWithStats.grade || "الصف الأول الثانوي";
    const gender = studentWithStats.gender || 'ذكر';

    if (menuStudentName) menuStudentName.innerText = studentWithStats.name;
    if (menuStudentGrade) menuStudentGrade.innerText = studentGrade;

    if (activeStudentCourses) activeStudentCourses.style.display = 'block';
    if (activeStudentGradeText) activeStudentGradeText.innerText = studentGrade;

    if (dbStudentFullName) dbStudentFullName.innerText = studentWithStats.name;
    if (dbStudentPhone) dbStudentPhone.innerHTML = `<i class="fas fa-phone-alt" style="color: #00bfff;"></i> ` + studentWithStats.phone;
    if (dbStudentEmail) dbStudentEmail.innerHTML = `<i class="fas fa-envelope" style="color: #00bfff;"></i> ` + studentWithStats.phone + `@alsaibrani.com`;
    
    const fatherPhoneText = studentWithStats.fatherPhone || "غير مسجل";
    const schoolText = studentWithStats.school || "غير مسجل";
    const govText = studentWithStats.governorate || "غير مسجل";

    const fPhoneSpan = document.querySelector('#dbStudentFatherPhone span');
    const schoolSpan = document.querySelector('#dbStudentSchool span');
    const govSpan = document.querySelector('#dbStudentGovernorate span');
    const gradeSpan = document.querySelector('#dbStudentGrade span');

    if (fPhoneSpan) fPhoneSpan.innerText = fatherPhoneText;
    if (schoolSpan) schoolSpan.innerText = schoolText;
    if (govSpan) govSpan.innerText = govText;
    if (gradeSpan) gradeSpan.innerText = studentGrade;

    if (activeStudentWelcomeMessage) {
      const name = studentWithStats.name;
      let message = `أهلاً بك يا بطل ${name} في منصة أحمد السيبراني لـ ${studentGrade}، والسيبراني بيقولك شد حيلك كدا يا بطل علشان تبقي مبرمج قد الدنيا😂`;
      if (gender === 'أنثى') {
        message = message
          .replace(/يا بطل/g, 'يا بطلة')
          .replace(/بطل/g, 'بطلة')
          .replace(/مبرمج/g, 'مبرمجة')
          .replace(/قد الدنيا/g, 'قد الدنيا');
      }
      activeStudentWelcomeMessage.innerHTML = message;
    }

    applyGenderToAllTexts(gender);

    const exemptionKey = 'exemption_request_' + student.phone;
    const exemptionRequest = JSON.parse(localStorage.getItem(exemptionKey));
    const isExempted = exemptionRequest && exemptionRequest.status === 'approved';
    if (isExempted && exemptionBadgeContainer) {
      exemptionBadgeContainer.style.display = 'block';
    } else if (exemptionBadgeContainer) {
      exemptionBadgeContainer.style.display = 'none';
    }

    updateStudentStatsUI(studentWithStats);
    generateStudentCourses(studentGrade, isExempted);
    
    if (welcomeCardModal) {
      welcomeCardModal.style.display = 'none';
    }
    
    return true;
  }

  window.activateStudentSession = activateStudentSession;

  // ==========================================
  // 📊 إدارة إحصائيات الطالب 📊
  // ==========================================

  function initializeStudentStats(student) {
    if (!student.stats) {
      student.stats = {
        averageScore: 0,
        examsCompleted: 0,
        totalExams: 142,
        videosWatched: 0,
        totalVideos: 290,
        lectureOpenTime: 0, 
        videoWatchCount: 0,
        examOpenCount: 0,
        examCompleteCount: 0
      };
    }
    if (student.walletBalance === undefined) {
      student.walletBalance = 0;
    }
    if (!student.usedCodes) {
      student.usedCodes = [];
    }
    if (!student.purchasedCourses) {
      student.purchasedCourses = [];
    }
    if (!student.billingHistory) {
      student.billingHistory = [
        {
          id: "428049",
          invoiceNumber: "bAn0qQrqoZ",
          method: "--لم يتم الدفع--",
          time: "--لم يتم الدفع--",
          status: "pending", 
          amount: 50
        }
      ];
    }
    return student;
  }

  function saveStudentUpdatedStats(student) {
    localStorage.setItem('active_session_student', JSON.stringify(student));
    
    let studentsList = JSON.parse(localStorage.getItem('students_db')) || [];
    studentsList = studentsList.map(s => {
      if (s.phone === student.phone) {
        s.stats = student.stats;
        s.walletBalance = student.walletBalance;
        s.usedCodes = student.usedCodes || [];
        s.purchasedCourses = student.purchasedCourses || [];
        s.billingHistory = student.billingHistory;
      }
      return s;
    });
    localStorage.setItem('students_db', JSON.stringify(studentsList));
    
    updateStudentStatsUI(student);
  }

  function updateStudentStatsUI(student) {
    const initializedStudent = initializeStudentStats(student);
    const stats = initializedStudent.stats;
    const balance = initializedStudent.walletBalance || 0;
    const gender = initializedStudent.gender || 'ذكر';

    const navWalletSpan = document.querySelector('#navUserWallet span');
    if (navWalletSpan) navWalletSpan.innerText = `${balance} جنيه`;
    if (profileWalletBalanceText) profileWalletBalanceText.innerText = `${balance} جنيه`;

    const circleAvg = document.getElementById('circleAverageScore');
    const circleExams = document.getElementById('circleExamsCompleted');
    const circleVideos = document.getElementById('circleVideosWatched');

    const scorePercent = Math.round(stats.averageScore);
    const examPercent = Math.round((stats.examsCompleted / stats.totalExams) * 100);
    const videoPercent = Math.round((stats.videosWatched / stats.totalVideos) * 100);

    if (circleAvg) {
      circleAvg.style.background = `conic-gradient(#a855f7 ${scorePercent}%, #020b1e 0)`;
      const textAverageScore = document.getElementById('textAverageScore');
      if (textAverageScore) textAverageScore.innerText = `${scorePercent} %`;
      const labelAverageScore = document.getElementById('labelAverageScore');
      if (labelAverageScore) {
        let labelText = scorePercent >= 85 ? 'عاش جداً!' : (scorePercent >= 50 ? 'جيد!' : 'ابدأ الآن');
        labelAverageScore.innerText = genderizeText(labelText, gender);
      }
    }

    if (circleExams) {
      circleExams.style.background = `conic-gradient(#00aeef ${examPercent}%, #020b1e 0)`;
      const textExamsCompleted = document.getElementById('textExamsCompleted');
      if (textExamsCompleted) textExamsCompleted.innerText = `${examPercent} %`;
      const badgeExamsCount = document.getElementById('badgeExamsCount');
      if (badgeExamsCount) badgeExamsCount.innerText = `${stats.examsCompleted} امتحان من ${stats.totalExams}`;
    }

    if (circleVideos) {
      circleVideos.style.background = `conic-gradient(#ec4899 ${videoPercent}%, #020b1e 0)`;
      const textVideosWatched = document.getElementById('textVideosWatched');
      if (textVideosWatched) textVideosWatched.innerText = `${videoPercent} %`;
      const badgeVideosCount = document.getElementById('badgeVideosCount');
      if (badgeVideosCount) badgeVideosCount.innerText = `${stats.videosWatched} فيديو من ${stats.totalVideos}`;
    }

    const certWidget = document.getElementById('certificateWidgetCardSection');
    if (certWidget) {
      if (scorePercent >= 80 && stats.examCompleteCount > 0) {
        certWidget.style.display = 'block';
        const certName = document.getElementById('certStudentName');
        if (certName) certName.innerText = initializedStudent.name;
        const certDate = document.getElementById('certIssueDate');
        if (certDate) certDate.innerText = new Date().toLocaleDateString('ar-EG');
      } else {
        certWidget.style.display = 'none';
      }
    }

    const statLectureTime = document.getElementById('statLectureTime');
    const statVideoViews = document.getElementById('statVideoViews');
    const statExamOpens = document.getElementById('statExamOpens');
    const statExamsCompletedText = document.getElementById('statExamsCompleted');

    if (statLectureTime) statLectureTime.innerText = `${stats.lectureOpenTime} دقيقة`;
    if (statVideoViews) statVideoViews.innerText = `${stats.videoWatchCount} مرة`;
    if (statExamOpens) statExamOpens.innerText = `${stats.examOpenCount} مرة`;
    if (statExamsCompletedText) statExamsCompletedText.innerText = `${stats.examCompleteCount} مرة`;

    if (billingHistoryTableBody) {
      billingHistoryTableBody.innerHTML = '';
      initializedStudent.billingHistory.forEach(bill => {
        const tr = document.createElement('tr');
        tr.style.borderBottom = '1px solid rgba(255,255,255,0.1)';
        tr.style.animation = 'fadeInUp 0.3s ease forwards';
        tr.innerHTML = `
          <td style="padding: 12px 10px; color: #a3aed0;">${bill.invoiceNumber}</td>
          <td style="padding: 12px 10px; color: #f59e0b;">${bill.method}</td>
          <td style="padding: 12px 10px; color: #cbd5e1;">${bill.time}</td>
          <td style="padding: 12px 10px;">
            <span style="background: ${bill.status === 'approved' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)'}; color: ${bill.status === 'approved' ? '#10b981' : '#ef4444'}; padding: 4px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;">
              ${bill.status === 'approved' ? 'مقبول ومدفوع' : 'لم يتم الدفع'}
            </span>
          </td>
          <td style="padding: 12px 10px; font-weight: bold;">${bill.amount.toFixed(2)} جنيه</td>
          <td style="padding: 12px 10px; color: #a3aed0;">${bill.id}</td>
        `;
        billingHistoryTableBody.appendChild(tr);
      });
    }

    updatePlatformLeaderboard(initializedStudent);
  }

  // ==========================================
  // 🏆 لوحة المتصدرين 🏆
  // ==========================================

  function updatePlatformLeaderboard(currentStudent) {
    const leaderboardBody = document.getElementById('leaderboardTableBody');
    if (!leaderboardBody) return;

    const studentScorePoints = Math.round((currentStudent.stats.examsCompleted * 50) + (currentStudent.stats.averageScore * 10));
    const gender = currentStudent.gender || 'ذكر';

    let eliteList = [
      { name: "محمد شريف عبد الحميد", grade: "الصف الثاني البكالوري", score: 8750 },
      { name: "فاطمة حامد مطر", grade: "الصف الأول الثانوي", score: 7920 },
      { name: "محمود بدوي الجزار", grade: "الصف الثاني البكالوري", score: 6540 },
      { name: "أروى سامح الشامي", grade: "الصف الأول الثانوي", score: 5800 }
    ];

    let studentName = currentStudent.name;
    let youText = gender === 'أنثى' ? '(أنتِ) ⭐' : '(أنت) ⭐';
    
    eliteList.push({
      name: studentName,
      grade: currentStudent.grade || "الصف الأول الثانوي",
      score: studentScorePoints,
      isActiveStudent: true
    });

    eliteList.sort((a, b) => b.score - a.score);

    leaderboardBody.innerHTML = '';
    eliteList.forEach((user, idx) => {
      const position = idx + 1;
      let badgeHTML = `<span class="leader-badge">${position}</span>`;
      if (position === 1) badgeHTML = `<span class="leader-badge gold"><i class="fas fa-crown"></i></span>`;
      else if (position === 2) badgeHTML = `<span class="leader-badge silver"><i class="fas fa-medal"></i></span>`;
      else if (position === 3) badgeHTML = `<span class="leader-badge bronze"><i class="fas fa-medal"></i></span>`;

      const tr = document.createElement('tr');
      tr.className = user.isActiveStudent ? 'leaderboard-row active-user' : 'leaderboard-row';
      tr.style.background = position % 2 === 0 ? 'rgba(255,255,255,0.01)' : 'transparent';
      tr.style.animation = 'fadeInUp 0.4s ease forwards';
      tr.style.animationDelay = (idx * 0.1) + 's';
      tr.innerHTML = `
        <td>${badgeHTML}</td>
        <td style="font-weight: bold; color: ${user.isActiveStudent ? '#ffcc00' : 'white'}">${user.name} ${user.isActiveStudent ? youText : ''}</td>
        <td style="color: var(--text-muted); font-size:13px;">${user.grade}</td>
        <td style="font-weight: bold; color: #10b981;">${user.score} نقطة</td>
      `;
      leaderboardBody.appendChild(tr);
    });
  }

  window.switchProfileTab = function(tabName) {
    document.querySelectorAll('.profile-menu-btn').forEach(item => {
      item.classList.remove('active');
    });
    
    const profileTab = document.getElementById('profileTabContent');
    const walletTab = document.getElementById('walletTabContent');
    const btnTabProfile = document.getElementById('btnTabProfile');
    const btnTabWallet = document.getElementById('btnTabWallet');

    if (tabName === 'profile') {
      if (profileTab) profileTab.style.display = 'block';
      if (walletTab) walletTab.style.display = 'none';
      if (btnTabProfile) btnTabProfile.classList.add('active');
    } else if (tabName === 'wallet') {
      if (profileTab) profileTab.style.display = 'none';
      if (walletTab) walletTab.style.display = 'flex';
      if (btnTabWallet) btnTabWallet.classList.add('active');
      
      const currentActiveStudent = JSON.parse(localStorage.getItem('active_session_student'));
      if (currentActiveStudent) {
        updateStudentStatsUI(currentActiveStudent);
      }
    }
  };

  // ==========================================
  // 🎯 تبديل واجهات الصفحة 🎯
  // ==========================================

  function switchToHomeView() {
    if (studentForumView) studentForumView.style.display = 'none';
    if (studentProfileView) studentProfileView.style.display = 'none';
    if (exemptionRequestsView) exemptionRequestsView.style.display = 'none';
    if (document.getElementById('courseLecturesView')) document.getElementById('courseLecturesView').style.display = 'none';
    if (document.getElementById('lecturePlayerView')) document.getElementById('lecturePlayerView').style.display = 'none';
    if (mainHomepageView) mainHomepageView.style.display = 'block';

    if (isLoggedIn) {
      if (visitorOnlyContent) visitorOnlyContent.style.display = 'none';
      if (activeStudentCourses) activeStudentCourses.style.display = 'block';
    } else {
      if (visitorOnlyContent) visitorOnlyContent.style.display = 'block';
      if (activeStudentCourses) activeStudentCourses.style.display = 'none';
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchToProfileView(defaultTab = 'profile') {
    if (mainHomepageView) mainHomepageView.style.display = 'none';
    if (studentForumView) studentForumView.style.display = 'none';
    if (studentProfileView) studentProfileView.style.display = 'block';
    if (exemptionRequestsView) exemptionRequestsView.style.display = 'none';
    if (document.getElementById('courseLecturesView')) document.getElementById('courseLecturesView').style.display = 'none';
    if (document.getElementById('lecturePlayerView')) document.getElementById('lecturePlayerView').style.display = 'none';
    if (userDropdownMenu) userDropdownMenu.style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    switchProfileTab(defaultTab);

    const currentActiveStudent = JSON.parse(localStorage.getItem('active_session_student'));
    if (currentActiveStudent) {
      updateStudentStatsUI(currentActiveStudent);
    }
  }

  function switchToForumView() {
    if (!isLoggedIn) {
      showNotification("يجب تسجيل الدخول أولاً لتتمكن من تصفح منتدى الطلبة!", "info");
      switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal);
      return;
    }
    if (mainHomepageView) mainHomepageView.style.display = 'none';
    if (studentProfileView) studentProfileView.style.display = 'none';
    if (exemptionRequestsView) exemptionRequestsView.style.display = 'none';
    if (document.getElementById('courseLecturesView')) document.getElementById('courseLecturesView').style.display = 'none';
    if (document.getElementById('lecturePlayerView')) document.getElementById('lecturePlayerView').style.display = 'none';
    if (studentForumView) studentForumView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    loadForumPosts(); 
  }

  function switchToExemptionView() {
    if (!isLoggedIn) {
      showNotification("يجب تسجيل الدخول أولاً لتتمكن من تقديم طلب إعفاء!", "info");
      switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal);
      return;
    }
    if (mainHomepageView) mainHomepageView.style.display = 'none';
    if (studentProfileView) studentProfileView.style.display = 'none';
    if (studentForumView) studentForumView.style.display = 'none';
    if (document.getElementById('courseLecturesView')) document.getElementById('courseLecturesView').style.display = 'none';
    if (document.getElementById('lecturePlayerView')) document.getElementById('lecturePlayerView').style.display = 'none';
    if (exemptionRequestsView) exemptionRequestsView.style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
    loadExemptionStatus();
  }

  // ==========================================
  // 📋 طلبات الإعفاء 📋
  // ==========================================

  function loadExemptionStatus() {
    const student = JSON.parse(localStorage.getItem('active_session_student'));
    if (!student) return;

    const exemptionKey = 'exemption_request_' + student.phone;
    const existingRequest = JSON.parse(localStorage.getItem(exemptionKey));

    if (existingRequest) {
      if (existingRequest.status === 'pending') {
        exemptionStatusText.innerText = '⏳ طلبك قيد المراجعة والتدقيق';
        exemptionStatusSubText.innerText = 'سيتم الرد على طلبك خلال 48 ساعة كحد أقصى. شكراً لصبرك!';
      } else if (existingRequest.status === 'approved') {
        exemptionStatusText.innerText = '✅ تم قبول طلب الإعفاء بنجاح! 🎉';
        exemptionStatusSubText.innerText = 'تم إعفاؤك من رسوم الكورسات الدراسية. يمكنك الآن الوصول إلى جميع المحاضرات مجاناً.';
        if (exemptionBadgeContainer) exemptionBadgeContainer.style.display = 'block';
        const studentGrade = student.grade || "الصف الأول الثانوي";
        generateStudentCourses(studentGrade, true);
      } else if (existingRequest.status === 'rejected') {
        exemptionStatusText.innerText = '❌ تم رفض طلب الإعفاء';
        exemptionStatusSubText.innerText = 'يرجى التواصل مع الدعم الفني لمعرفة سبب الرفض أو إعادة تقديم الطلب بمستندات صحيحة.';
      }
    } else {
      exemptionStatusText.innerText = '📋 لا توجد طلبات إعفاء سابقة';
      exemptionStatusSubText.innerText = 'يمكنك تقديم طلب جديد من خلال النموذج أعلاه.';
    }
  }

  if (exemptionRequestForm) {
    exemptionRequestForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const student = JSON.parse(localStorage.getItem('active_session_student'));
      if (!student) {
        showNotification('برجاء تسجيل الدخول أولاً!', 'error');
        return;
      }

      const fatherName = document.getElementById('exemptionFatherName').value.trim();
      const fatherPhone = document.getElementById('exemptionFatherPhone').value.trim();
      const nationalId = document.getElementById('exemptionNationalId').value.trim();
      const deathCert = document.getElementById('exemptionDeathCertificate').files[0];
      const fatherId = document.getElementById('exemptionFatherId').files[0];
      const birthCert = document.getElementById('exemptionBirthCertificate').files[0];

      if (!fatherName || !nationalId || !deathCert || !fatherId || !birthCert) {
        showNotification('يرجى ملء جميع الحقول المطلوبة وإرفاق المستندات!', 'error');
        return;
      }

      if (nationalId.length !== 14) {
        showNotification('الرقم القومي يجب أن يتكون من 14 رقماً بالضبط!', 'error');
        return;
      }

      const exemptionKey = 'exemption_request_' + student.phone;
      const requestData = {
        studentName: student.name,
        studentPhone: student.phone,
        fatherName: fatherName,
        fatherPhone: fatherPhone || 'غير متوفر',
        nationalId: nationalId,
        deathCertificate: deathCert.name,
        fatherIdCard: fatherId.name,
        birthCertificate: birthCert.name,
        submittedAt: new Date().toLocaleString('ar-EG', { hour12: true }),
        status: 'pending'
      };

      localStorage.setItem(exemptionKey, JSON.stringify(requestData));
      exemptionRequestForm.reset();
      
      showNotification('تم تقديم طلب الإعفاء بنجاح! سيتم مراجعته خلال 48 ساعة. 🙏', 'success');
      loadExemptionStatus();
    });
  }

  if (goToExemptionFromProfileBtn) {
    goToExemptionFromProfileBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchToExemptionView();
    });
  }

  if (sidebarExemptionBtn) {
    sidebarExemptionBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchToExemptionView();
    });
  }

  if (openExemptionRequestFromMenuBtn) {
    openExemptionRequestFromMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchToExemptionView();
    });
  }

  if (btnBackFromExemption) {
    btnBackFromExemption.addEventListener('click', switchToHomeView);
  }

  if (homeLinkNav) {
    homeLinkNav.addEventListener('click', (e) => {
      e.preventDefault();
      switchToHomeView();
    });
  }

  if (goToHomeBtnMenu) {
    goToHomeBtnMenu.addEventListener('click', (e) => {
      e.preventDefault();
      switchToHomeView();
    });
  }

  if (goToForumBtnMenu) {
    goToForumBtnMenu.addEventListener('click', (e) => {
      e.preventDefault();
      switchToForumView();
    });
  }

  if (openProfileDashboardBtn) {
    openProfileDashboardBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchToProfileView('profile');
    });
  }

  if (openWalletFromMenuBtn) {
    openWalletFromMenuBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchToProfileView('wallet');
    });
  }

  if (navUserWallet) {
    navUserWallet.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isLoggedIn) {
        switchToProfileView('wallet');
      } else {
        showNotification("برجاء تسجيل الدخول أولاً للوصول لمحفظتك الشخصية!", "info");
        switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal);
      }
    });
  }

  if (goToWalletTabDirectBtn) {
    goToWalletTabDirectBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchProfileTab('wallet');
    });
  }

  if (dbGoToCoursesBtn) {
    dbGoToCoursesBtn.addEventListener('click', (e) => {
      e.preventDefault();
      switchToHomeView();
    });
  }

  if (goToMyCoursesBtnMenu) {
    goToMyCoursesBtnMenu.addEventListener('click', (e) => {
      e.preventDefault();
      switchToHomeView();
    });
  }

  if (btnBackFromForum) {
    btnBackFromForum.addEventListener('click', switchToHomeView);
  }

  // ==========================================
  // 📝 المفكرة الذكية 📝
  // ==========================================

  const getNotepadStorageKey = () => {
    const student = JSON.parse(localStorage.getItem('active_session_student'));
    return student ? 'saibrani_notes_' + student.phone : 'saibrani_notes_guest';
  };

  const loadSavedNotes = () => {
    const key = getNotepadStorageKey();
    const savedNotes = localStorage.getItem(key) || '';
    if (notepadTextArea) notepadTextArea.value = savedNotes;
  };

  const saveNotes = () => {
    const key = getNotepadStorageKey();
    if (notepadTextArea) {
      localStorage.setItem(key, notepadTextArea.value);
    }
    if (notepadStatus) {
      notepadStatus.style.display = 'inline-block';
      setTimeout(() => {
        notepadStatus.style.display = 'none';
      }, 1500);
    }
  };

  if (notepadTriggerBtn) {
    notepadTriggerBtn.addEventListener('click', () => {
      loadSavedNotes();
      if (notepadModal) notepadModal.style.display = 'flex';
    });
  }

  if (closeNotepadBtn) {
    closeNotepadBtn.addEventListener('click', () => {
      saveNotes();
      if (notepadModal) notepadModal.style.display = 'none';
    });
  }

  if (saveNotepadBtn) {
    saveNotepadBtn.addEventListener('click', () => {
      saveNotes();
      showNotification('تم حفظ ملاحظاتك اليومية بنجاح 📝', 'success');
    });
  }

  if (notepadTextArea) {
    notepadTextArea.addEventListener('input', () => {
      const key = getNotepadStorageKey();
      localStorage.setItem(key, notepadTextArea.value);
      if (notepadStatus) notepadStatus.style.display = 'inline-block';
    });
  }

  // ==========================================
  // 💳 نظام الشحن والدفع 💳
  // ==========================================

  if (instantChargeWalletBtn) {
    instantChargeWalletBtn.addEventListener('click', () => {
      const chargeAmount = parseFloat(walletAmountInput.value);
      if (isNaN(chargeAmount) || chargeAmount <= 0) {
        showNotification('برجاء كتابة مبلغ شحن صحيح أكبر من 0 جنيه مصري!', 'error');
        return;
      }

      activeChargeAmount = chargeAmount;

      const refundConfirmBox = document.createElement('div');
      refundConfirmBox.className = 'modal-overlay';
      refundConfirmBox.style.display = 'flex';
      refundConfirmBox.innerHTML = `
        <div class="modal-box" style="text-align: center; max-width: 400px; padding: 30px; animation: scaleIn 0.3s ease;">
          <h3 style="color: #ffcc00; margin-bottom: 15px;"><i class="fas fa-exclamation-circle"></i> تنبيه هام جداً</h3>
          <p style="margin-bottom: 25px; font-weight: bold; color: white; line-height: 1.6;">
            يرجى العلم بأنه لا يوجد استرداد للأموال المدفوعة بعد إتمام عملية الشحن الفوري للمحفظة.<br>هل أنت موافق وتريد الاستمرار؟
          </p>
          <div style="display: flex; gap: 15px; justify-content: center;">
            <button class="btn primary" id="confirmRefundCancel" style="background: #4b5563; padding: 10px 20px;">إلغاء</button>
            <button class="btn primary" id="confirmRefundYes" style="background: #2563eb; padding: 10px 20px;">موافق</button>
          </div>
        </div>
      `;
      document.body.appendChild(refundConfirmBox);

      document.getElementById('confirmRefundCancel').onclick = () => {
        document.body.removeChild(refundConfirmBox);
      };

      document.getElementById('confirmRefundYes').onclick = () => {
        document.body.removeChild(refundConfirmBox);
        
        document.getElementById('paymentGatewayAmountText').innerText = `${activeChargeAmount} جنيه`;
        switchPaymentMethod('instapay');
        switchModal(paymentGatewayModal, loginModal, signupModal, searchModal, contactActionsModal, startLearningModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal);
      };
    });
  }

  if (confirmPaymentGatewaySubmissionBtn) {
    confirmPaymentGatewaySubmissionBtn.addEventListener('click', () => {
      let student = JSON.parse(localStorage.getItem('active_session_student'));
      if (student && activeChargeAmount > 0) {
        
        if (currentPaymentMethod === 'instapay') {
          const senderNum = document.getElementById('instapaySenderNumber').value.trim();
          const screenshot = document.getElementById('instapayScreenshot').files[0];
          if (senderNum.length !== 11) {
            showNotification('خطأ: يجب إدخال رقم هاتف التحويل المكون من 11 رقماً بالضبط!', 'error');
            return;
          }
          if (!screenshot) {
            showNotification('خطأ: يرجى إرفاق صورة لقطة شاشة لإثبات تحويل إنستا باي!', 'error');
            return;
          }
        } else if (currentPaymentMethod === 'cash') {
          const senderNum = document.getElementById('cashSenderNumber').value.trim();
          const screenshot = document.getElementById('cashScreenshot').files[0];
          if (senderNum.length !== 11) {
            showNotification('خطأ: يجب إدخال رقم هاتف التحويل المكون من 11 رقماً بالضبط!', 'error');
            return;
          }
          if (!screenshot) {
            showNotification('خطأ: يرجى إرفاق صورة لقطة شاشة لإثبات تحويل المحفظة الإلكترونية!', 'error');
            return;
          }
        } else if (currentPaymentMethod === 'fawry') {
          const senderNum = document.getElementById('fawrySenderNumber').value.trim();
          const screenshot = document.getElementById('fawryScreenshot').files[0];
          if (senderNum.length !== 11) {
            showNotification('خطأ: يجب إدخال رقم هاتف العميل فوري المكون من 11 رقماً بالضبط!', 'error');
            return;
          }
          if (!screenshot) {
            showNotification('خطأ: يرجى إرفاق صورة لقطة شاشة لإيصال دفع فوري!', 'error');
            return;
          }
        }

        student = initializeStudentStats(student);
        student.walletBalance += activeChargeAmount;

        let selectedMethodName = "فيزا فوري";
        if (currentPaymentMethod === 'instapay') {
          selectedMethodName = "إنستا باي (InstaPay)";
        } else if (currentPaymentMethod === 'cash') {
          selectedMethodName = "كاش موبايل (Vodafone Cash)";
        } else if (currentPaymentMethod === 'fawry') {
          selectedMethodName = "فوري باي (Fawry Pay)";
        }

        const randomInvoice = Math.random().toString(36).substring(2, 12).toUpperCase();
        const randomId = Math.floor(100000 + Math.random() * 900000).toString();
        const currentTime = new Date().toLocaleString('ar-EG', { hour12: true });

        student.billingHistory.unshift({
          id: randomId,
          invoiceNumber: randomInvoice,
          method: selectedMethodName,
          time: currentTime,
          status: "approved",
          amount: activeChargeAmount
        });

        saveStudentUpdatedStats(student);
        walletAmountInput.value = "0";
        if (paymentGatewayModal) paymentGatewayModal.style.display = 'none';
        
        showNotification(`تم استلام طلب التحويل بنجاح! تم شحن حسابك بمبلغ ${activeChargeAmount} جنيه مصري عبر ${selectedMethodName} بنجاح 🌟`, 'success');
        activeChargeAmount = 0;
        
        document.getElementById('instapaySenderNumber').value = '';
        document.getElementById('instapayScreenshot').value = '';
        document.getElementById('cashSenderNumber').value = '';
        document.getElementById('cashScreenshot').value = '';
        document.getElementById('fawrySenderNumber').value = '';
        document.getElementById('fawryScreenshot').value = '';
      }
    });
  }

  if (closePaymentGatewayBtn) {
    closePaymentGatewayBtn.addEventListener('click', () => {
      if (paymentGatewayModal) paymentGatewayModal.style.display = 'none';
    });
  }

  // ==========================================
  // 🎫 كود الشحن بالسنتر 🎫
  // ==========================================

  function triggerCenterCodeModal() {
    const codeModal = document.createElement('div');
    codeModal.className = 'modal-overlay';
    codeModal.style.display = 'flex';
    codeModal.innerHTML = `
      <div class="modal-box" style="text-align: center; max-width: 400px; padding: 30px; animation: scaleIn 0.3s ease;">
        <h3 style="color: #00bfff; margin-bottom: 15px;"><i class="fas fa-barcode"></i> إدخال كود الشحن بالسنتر</h3>
        <p style="margin-bottom: 20px; font-size:14px; color:#cbd5e1;">أدخل كود الكارت المكون من أرقام أو الكود التجريبي المجاني SAIBRANI2026</p>
        <input type="text" id="centerCodeInput" placeholder="اكتب كود السنتر هنا" style="background:#020b1e; border: 1px solid #00bfff; padding:10px; border-radius:6px; color:white; width:100%; text-align:center; margin-bottom:20px; outline:none; font-weight:bold;">
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button class="btn primary" id="cancelCenterCode" style="background: #4b5563; padding: 10px 20px;">إلغاء</button>
          <button class="btn primary" id="submitCenterCode" style="background: #00aeef; padding: 10px 20px;">شحن الآن</button>
        </div>
      </div>
    `;
    document.body.appendChild(codeModal);

    document.getElementById('cancelCenterCode').onclick = () => {
      document.body.removeChild(codeModal);
    };

    document.getElementById('submitCenterCode').onclick = () => {
      const typedCode = document.getElementById('centerCodeInput').value.trim();
      if (!typedCode) {
        showNotification('برجاء كتابة كود السنتر للمتابعة!', 'error');
        return;
      }

      let student = JSON.parse(localStorage.getItem('active_session_student'));
      if (student) {
        student = initializeStudentStats(student);
        student.usedCodes = student.usedCodes || [];

        const normalizedCode = typedCode.toUpperCase();

        if (normalizedCode !== "SAIBRANI2026") {
          showNotification('خطأ: كود الشحن المدخل غير صحيح أو غير موجود بالمنظومة!', 'error');
          return;
        }

        if (student.usedCodes.includes(normalizedCode)) {
          showNotification('خطأ: لقد قمت باستخدام كود الشحن هذا مسبقاً على حسابك الحالي ولا يمكن تكراره!', 'error');
          return;
        }

        let rewardAmount = 50;
        student.walletBalance += rewardAmount;
        student.usedCodes.push(normalizedCode);

        const randomInvoice = Math.random().toString(36).substring(2, 12).toUpperCase();
        const randomId = Math.floor(100000 + Math.random() * 900000).toString();
        const currentTime = new Date().toLocaleString('ar-EG', { hour12: true });

        student.billingHistory.unshift({
          id: randomId,
          invoiceNumber: randomInvoice,
          method: "كود سنتر مجاني",
          time: currentTime,
          status: "approved",
          amount: rewardAmount
        });

        saveStudentUpdatedStats(student);
        document.body.removeChild(codeModal);
        showNotification(`تم قبول الكود بنجاح! تم شحن محفظتك بـ ${rewardAmount} جنيه مصري. 🌟`, 'success');
      }
    };
  }

  if (chargeCenterCodeBtn) {
    chargeCenterCodeBtn.addEventListener('click', triggerCenterCodeModal);
  }
  if (sidebarChargeCenterBtn) {
    sidebarChargeCenterBtn.addEventListener('click', triggerCenterCodeModal);
  }
  if (chargeCenterCodeBtnDrop) {
    chargeCenterCodeBtnDrop.addEventListener('click', (e) => {
      e.preventDefault();
      triggerCenterCodeModal();
    });
  }

  if (downloadBillingExcelBtn) {
    downloadBillingExcelBtn.addEventListener('click', () => {
      showNotification('جاري تجميع تقارير الفواتير وتوليد ملف Excel المالي...', 'success');
    });
  }

  // ==========================================
  // 📝 الاختبار التفاعلي 📝
  // ==========================================

  if (startInteractiveQuizBtn) {
    startInteractiveQuizBtn.addEventListener('click', () => {
      let student = JSON.parse(localStorage.getItem('active_session_student'));
      if (student) {
        student = initializeStudentStats(student);
        student.stats.examOpenCount += 1;
        saveStudentUpdatedStats(student);
      }
      interactiveQuizModal.style.display = 'flex';
    });
  }

  if (closeInteractiveQuizBtn) {
    closeInteractiveQuizBtn.addEventListener('click', () => {
      interactiveQuizModal.style.display = 'none';
    });
  }

  if (submitInteractiveQuizBtn) {
    submitInteractiveQuizBtn.addEventListener('click', () => {
      const selectedAns = document.querySelector('input[name="quiz_ans"]:checked');
      if (!selectedAns) {
        showNotification('برجاء اختيار إجابة أولاً لمتابعة التقييم!', 'info');
        return;
      }

      let student = JSON.parse(localStorage.getItem('active_session_student'));
      if (student) {
        student = initializeStudentStats(student);
        
        const isCorrect = selectedAns.value === "4";
        const pointsObtained = isCorrect ? 100 : 0;
        
        student.stats.examCompleteCount += 1;
        student.stats.examsCompleted = Math.min(student.stats.examsCompleted + 1, student.stats.totalExams);
        
        const totalExamsCalculated = student.stats.examCompleteCount;
        student.stats.averageScore = Math.round(((student.stats.averageScore * (totalExamsCalculated - 1)) + pointsObtained) / totalExamsCalculated);
        
        saveStudentUpdatedStats(student);
        interactiveQuizModal.style.display = 'none';

        if (isCorrect) {
          showNotification('إجابة صحيحة وذكية جداً! تم تحديث إحصائياتك الفعلية بنجاح 🧠✅', 'success');
        } else {
          showNotification('إجابة خاطئة! ركز جيداً وحاول مجدداً لتفهم الهياكل البرمجية.', 'error');
        }
      }
    });
  }

  window.triggerLectureWatchStats = function(lectureTitle) {
    let student = JSON.parse(localStorage.getItem('active_session_student'));
    if (student) {
      student = initializeStudentStats(student);
      
      student.stats.lectureOpenTime += 15; 
      student.stats.videoWatchCount += 1;
      student.stats.videosWatched = Math.min(student.stats.videosWatched + 1, student.stats.totalVideos);
      
      saveStudentUpdatedStats(student);
      showNotification(`جاري فتح ${lectureTitle} بنجاح! تم تحديث زمن مشاهدتك للمحاضرات الفعلي بالمنصة بنجاح 📈🎬`, 'success');
    } else {
      showNotification(`يجب تسجيل الدخول أولاً للوصول إلى محتوى المحاضرة!`, 'info');
    }
  };
  // ==========================================
// 🔐 نظام تسجيل الدخول (Login) مع السيرفر 🚀
// ==========================================

if (loginForm) {
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const loginPhone = document.getElementById('loginPhoneInput').value;
        const loginPassword = document.getElementById('loginPasswordInput').value;

        const adminPhone = "01019382904";
        const adminPassword = "ahmed\\2009";

        try {
            const result = await apiLogin(loginPhone, loginPassword);
            
            if (result.success) {
                if (result.isAdmin) {
                    showNotification("🔐 مرحباً أيها المدير! جاري توجيهك إلى لوحة التحكم الإدارية...", "success");
                    const adminSession = {
                        isAdmin: true,
                        phone: adminPhone,
                        name: "أحمد السيبراني (المدير)",
                        role: "admin",
                        loginTime: new Date().toISOString()
                    };
                    localStorage.setItem('admin_session', JSON.stringify(adminSession));
                    localStorage.setItem('active_session_student', JSON.stringify({
                        ...adminSession,
                        grade: "admin",
                        gender: "ذكر"
                    }));
                    if (loginModal) loginModal.style.display = 'none';
                    setTimeout(() => {
                        window.location.href = 'admin-dashboard.html';
                    }, 500);
                    return;
                } else {
                    const gender = result.student.gender || 'ذكر';
                    const welcomeMsg = gender === 'أنثى' ? '🌟 أهلاً بك يا بطلة! تم تسجيل الدخول بنجاح.' : '🌟 أهلاً بك يا بطل! تم تسجيل الدخول بنجاح.';
                    showNotification(welcomeMsg);
                    localStorage.setItem('active_session_student', JSON.stringify(result.student));
                    const activated = activateStudentSession(result.student);
                    if (activated && loginModal) loginModal.style.display = 'none';
                    return;
                }
            } else {
                showNotification(result.message || "❌ خطأ: رقم الهاتف أو كلمة السر غير صحيحة!", "error");
                return;
            }
        } catch (error) {
            console.error('❌ خطأ في الاتصال بالسيرفر:', error);
            showNotification("⚠️ جاري استخدام التخزين المحلي كبديل...", "info");
            
            if (loginPhone === adminPhone && loginPassword === adminPassword) {
                showNotification("🔐 مرحباً أيها المدير! (وضع الطوارئ)", "success");
                const adminSession = {
                    isAdmin: true,
                    phone: adminPhone,
                    name: "أحمد السيبراني (المدير)",
                    role: "admin",
                    loginTime: new Date().toISOString()
                };
                localStorage.setItem('admin_session', JSON.stringify(adminSession));
                localStorage.setItem('active_session_student', JSON.stringify({
                    ...adminSession,
                    grade: "admin",
                    gender: "ذكر"
                }));
                if (loginModal) loginModal.style.display = 'none';
                setTimeout(() => {
                    window.location.href = 'admin-dashboard.html';
                }, 500);
                return;
            }

            let studentsList = JSON.parse(localStorage.getItem('students_db')) || [];
            const currentStudent = studentsList.find(s => s.phone === loginPhone && s.password === loginPassword);

            if (!currentStudent) {
                showNotification("❌ خطأ: رقم الهاتف أو كلمة السر غير صحيحة!", "error");
                return;
            }

            if (currentStudent.status === 'pending') {
                showNotification("⏳ عذراً، حسابك ما زال قيد المراجعة.", "info");
            } else if (currentStudent.status === 'approved') {
                const gender = currentStudent.gender || 'ذكر';
                const welcomeMsg = gender === 'أنثى' ? '🌟 أهلاً بك يا بطلة! تم تسجيل الدخول بنجاح.' : '🌟 أهلاً بك يا بطل! تم تسجيل الدخول بنجاح.';
                showNotification(welcomeMsg);
                localStorage.setItem('active_session_student', JSON.stringify(currentStudent));
                const activated = activateStudentSession(currentStudent);
                if (activated && loginModal) loginModal.style.display = 'none';
            }
        }
    });
}

  // ==========================================
  // 🎭 نظام النوافذ المنبثقة 🎭
  // ==========================================

  const switchModal = (toOpen, ...toCloseArray) => {
    toCloseArray.forEach(modal => { if(modal) modal.style.display = 'none'; });
    if (toOpen) toOpen.style.display = 'flex';
    toOpen.style.animation = 'fadeInUp 0.3s ease';
    if (navLinks) navLinks.classList.remove('active'); 
  };

  if(openLoginBtn) openLoginBtn.addEventListener('click', (e) => { e.preventDefault(); switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal); });
  if(openSignupBtn) openSignupBtn.addEventListener('click', (e) => { e.preventDefault(); switchModal(signupModal, loginModal, searchModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal); });
  if(openSearchBtn) openSearchBtn.addEventListener('click', (e) => { e.preventDefault(); switchModal(searchModal, loginModal, signupModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal); });
  if(startLearningBtn) startLearningBtn.addEventListener('click', (e) => { e.preventDefault(); switchModal(startLearningModal, loginModal, signupModal, searchModal, contactActionsModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal); });
  
  if(toSignupFromLogin) toSignupFromLogin.addEventListener('click', (e) => { e.preventDefault(); switchModal(signupModal, loginModal, searchModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal); });
  if(toLogin) toLogin.addEventListener('click', (e) => { e.preventDefault(); switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal); });

  document.querySelectorAll('.close-modal').forEach(btn => {
    btn.onclick = () => {
      if (loginModal) loginModal.style.display = 'none';
      if (signupModal) signupModal.style.display = 'none';
      if (signupConfirmModal) signupConfirmModal.style.display = 'none';
      if (searchModal) searchModal.style.display = 'none';
      if (contactActionsModal) contactActionsModal.style.display = 'none';
      if (startLearningModal) startLearningModal.style.display = 'none';
      if (notepadModal) notepadModal.style.display = 'none';
      if (interactiveQuizModal) interactiveQuizModal.style.display = 'none';
      if (paymentGatewayModal) paymentGatewayModal.style.display = 'none';
      if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
      if (welcomeCardModal) welcomeCardModal.style.display = 'none';
    }
  });

  window.onclick = (e) => {
    if (e.target === loginModal || e.target === signupModal || e.target === signupConfirmModal || e.target === searchModal || e.target === contactActionsModal || e.target === startLearningModal || e.target === notepadModal || e.target === interactiveQuizModal || e.target === paymentGatewayModal || e.target === coursePurchaseConfirmModal || e.target === welcomeCardModal) {
      if (loginModal) loginModal.style.display = 'none';
      if (signupModal) signupModal.style.display = 'none';
      if (signupConfirmModal) signupConfirmModal.style.display = 'none';
      if (searchModal) searchModal.style.display = 'none';
      if (contactActionsModal) contactActionsModal.style.display = 'none';
      if (startLearningModal) startLearningModal.style.display = 'none';
      if (notepadModal) notepadModal.style.display = 'none';
      if (interactiveQuizModal) interactiveQuizModal.style.display = 'none';
      if (paymentGatewayModal) paymentGatewayModal.style.display = 'none';
      if (coursePurchaseConfirmModal) coursePurchaseConfirmModal.style.display = 'none';
      if (welcomeCardModal) welcomeCardModal.style.display = 'none';
    }
    if (studentProfileNav && !studentProfileNav.contains(e.target)) {
        if (userDropdownMenu) userDropdownMenu.style.display = 'none';
    }
  };

  if (studentProfileNav) {
    studentProfileNav.addEventListener('click', (e) => {
        e.stopPropagation();
        const isClosed = !userDropdownMenu || userDropdownMenu.style.display === 'none' || userDropdownMenu.style.display === '';
        if (userDropdownMenu) userDropdownMenu.style.display = isClosed ? 'flex' : 'none';
    });
  }

  // ==========================================
  // 📝 نظام التسجيل (Signup) - مع منع التسجيل المكرر 📝
  // ==========================================

  if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault(); 
      const firstName = document.getElementById('signupFirstName').value;
      const secondName = document.getElementById('signupSecondName').value;
      const thirdName = document.getElementById('signupThirdName').value;
      const lastName = document.getElementById('signupLastName').value;
      const phone = document.getElementById('signupPhone').value;
      const fatherPhone = document.getElementById('signupFatherPhone').value;
      const school = document.getElementById('signupSchool').value;
      const governorate = document.getElementById('signupGovernorate').value;
      const gender = document.getElementById('signupGender').value;
      const grade = document.getElementById('signupGrade').value; 
      const password = document.getElementById('signupPassword').value;
      const confirmPassword = document.getElementById('signupConfirmPassword').value;

      if (phone.length !== 11) {
        showNotification("❌ خطأ: رقم الهاتف يجب أن يتكون من 11 رقماً بالضبط!", "error");
        return;
      }

      if (password.length <= 8) {
        showNotification("❌ خطأ: كلمة السر يجب أن تكون أكثر من 8 خانات (9 رموز أو أكثر)!", "error");
        return;
      }

      if (/\s/.test(password)) {
        showNotification("❌ خطأ: كلمة السر لا يجب أن تحتوي على أي مسافات!", "error");
        return;
      }

      if (password !== confirmPassword) {
        showNotification("❌ خطأ: كلمتا السر غير متطابقتين! يرجى التحقق وإعادة المحاولة.", "error");
        return;
      }

      let studentsList = JSON.parse(localStorage.getItem('students_db')) || [];
      const isExist = studentsList.find(s => s.phone === phone);
      
      if (isExist) {
        showNotification(`⚠️ عذراً، هذا الرقم (${phone}) مسجل بالفعل في المنصة من قبل ولا يمكن إنشاء حساب جديد به. برجاء استخدام رقم هاتف آخر أو تسجيل الدخول إذا كنت تملك هذا الحساب.`, "error");
        return;
      }

      const fullName = `${firstName} ${secondName} ${thirdName} ${lastName}`.trim();

      tempSignupData = {
        name: fullName,
        phone: phone,
        fatherPhone: fatherPhone,
        school: school,
        governorate: governorate,
        gender: gender,
        grade: grade, 
        password: password,
        status: 'approved' 
      };

      if (signupModal) signupModal.style.display = 'none';
      if (signupConfirmModal) signupConfirmModal.style.display = 'flex';
    });
  }

  const btnCancelSignupConfirm = document.getElementById('btnCancelSignupConfirm');
  const btnProceedSignupConfirm = document.getElementById('btnProceedSignupConfirm');

  if (btnCancelSignupConfirm) {
    btnCancelSignupConfirm.addEventListener('click', () => {
      if (signupConfirmModal) signupConfirmModal.style.display = 'none';
      if (signupModal) signupModal.style.display = 'flex';
    });
  }

  if (btnProceedSignupConfirm) {
    btnProceedSignupConfirm.addEventListener('click', () => {
      if (!tempSignupData) return;

      let studentsList = JSON.parse(localStorage.getItem('students_db')) || [];
      
      const isExist = studentsList.find(s => s.phone === tempSignupData.phone);
      if (isExist) {
        showNotification(`⚠️ عذراً، هذا الرقم (${tempSignupData.phone}) مسجل بالفعل في المنصة من قبل!`, "error");
        if (signupConfirmModal) signupConfirmModal.style.display = 'none';
        return;
      }

      studentsList.push(tempSignupData);
      localStorage.setItem('students_db', JSON.stringify(studentsList));
      
      showNotification("✅ تم تفعيل حسابك تلقائياً بنجاح! جاري تسجيل الدخول...");
      
      localStorage.setItem('active_session_student', JSON.stringify(tempSignupData));
      activateStudentSession(tempSignupData);
      
      signupForm.reset();
      if (signupConfirmModal) signupConfirmModal.style.display = 'none';
      tempSignupData = null; 
    });
  }

  // ==========================================
  // 🔐 نظام تسجيل الدخول (Login) مع تبويب الإدارة السري 🔐
  // ==========================================

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const loginPhone = document.getElementById('loginPhoneInput').value;
      const loginPassword = document.getElementById('loginPasswordInput').value;

      // ✅ التحقق من بيانات الدخول السري للوحة التحكم الإدارية
      const adminPhone = "01019382904";
      const adminPassword = "ahmed\\2009";

      if (loginPhone === adminPhone && loginPassword === adminPassword) {
        // 🚀 تسجيل الدخول كمسؤول - توجيه إلى لوحة التحكم الإدارية
        showNotification("🔐 مرحباً أيها المدير! جاري توجيهك إلى لوحة التحكم الإدارية...", "success");
        
        // تخزين جلسة المدير
        const adminSession = {
          isAdmin: true,
          phone: adminPhone,
          name: "أحمد السيبراني (المدير)",
          role: "admin",
          loginTime: new Date().toISOString()
        };
        localStorage.setItem('admin_session', JSON.stringify(adminSession));
        localStorage.setItem('active_session_student', JSON.stringify({
          ...adminSession,
          grade: "admin",
          gender: "ذكر"
        }));
        
        // إخفاء مودال تسجيل الدخول
        if (loginModal) loginModal.style.display = 'none';
        
        // توجيه إلى لوحة التحكم الإدارية
        setTimeout(() => {
          window.location.href = 'admin-dashboard.html';
        }, 500);
        return;
      }

      // 🔽 باقي الطلاب - تسجيل الدخول العادي
      let studentsList = JSON.parse(localStorage.getItem('students_db')) || [];
      const currentStudent = studentsList.find(s => s.phone === loginPhone && s.password === loginPassword);

      if (!currentStudent) {
        showNotification("❌ خطأ: رقم الهاتف أو كلمة السر غير صحيحة!", "error");
        return;
      }

      if (currentStudent.status === 'pending') {
        showNotification("⏳ عذراً، حسابك ما زال قيد المراجعة ولم يتم الموافقة عليه وتفعيله من الإدارة بعد.", "info");
      } else if (currentStudent.status === 'approved') {
        const gender = currentStudent.gender || 'ذكر';
        const welcomeMsg = gender === 'أنثى' ? '🌟 أهلاً بك يا بطلة! تم تسجيل الدخول بنجاح.' : '🌟 أهلاً بك يا بطل! تم تسجيل الدخول بنجاح.';
        showNotification(welcomeMsg);
        
        localStorage.setItem('active_session_student', JSON.stringify(currentStudent));
        const activated = activateStudentSession(currentStudent);
        if (activated && loginModal) loginModal.style.display = 'none';
      }
    });
  }

  const btnBackFromLectures = document.getElementById('btnBackFromLectures');
  if (btnBackFromLectures) {
    btnBackFromLectures.addEventListener('click', switchToHomeView);
  }

  const btnBackToLectures = document.getElementById('btnBackToLectures');
  if (btnBackToLectures) {
    btnBackToLectures.addEventListener('click', () => {
      document.getElementById('lecturePlayerView').style.display = 'none';
      if (currentCourseId) {
        goToCourseLectures(currentCourseId);
      } else {
        document.getElementById('courseLecturesView').style.display = 'block';
      }
    });
  }

  // ==========================================
  // 📚 عرض الكورسات الخاصة بالطالب 📚
  // ==========================================

  function generateStudentCourses(grade, isExempted = false) {
    if (!activeStudentCoursesContainer) return;
    activeStudentCoursesContainer.innerHTML = ''; 

    const student = JSON.parse(localStorage.getItem('active_session_student'));
    const purchased = student && student.purchasedCourses ? student.purchasedCourses : [];
    
    function createCourseCard(courseId, courseTitle, price, badge, imgSrc, tag, title, desc, originalPrice) {
      const isPurchased = purchased.includes(courseId);
      const isFree = price === 0 || courseId === 'py_exam_free' || courseId === 'ai_exam_free';
      const isAvailable = isPurchased || isFree || isExempted;
      
      const lockedClass = '';
      
      const btnText = isPurchased ? 'دخول المحاضرة' : (isFree ? 'ابدأ مجاناً' : (isExempted ? 'دخول المحاضرة' : 'شراء الكورس'));
      const btnIcon = isPurchased ? 'fa-sign-in-alt' : (isFree ? 'fa-graduation-cap' : (isExempted ? 'fa-sign-in-alt' : 'fa-shopping-cart'));
      
      const btnStyle = 'background:linear-gradient(135deg, #00bfff, #00aeef);';
      
      return `
        <div class="luxury-course-card ${lockedClass}" style="animation: scaleIn 0.5s ease forwards;">
          <div class="luxury-card-img-wrapper">
            <div class="luxury-card-badge">${badge}</div>
            <img src="${imgSrc}" alt="${title}" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <div class="luxury-placeholder-cover" style="display:none;">
              <i class="fas ${isFree ? 'fa-gift' : 'fa-code'}" style="font-size: 50px; color: ${isFree ? '#10b981' : '#00bfff'}; margin-bottom: 10px;"></i>
              <span style="font-size:12px; color: #a3aed0;">أحمد السيبراني</span>
            </div>
          </div>
          <div class="luxury-card-content">
            <div class="luxury-card-tag">${tag}</div>
            <h3 class="luxury-card-title">${title}</h3>
            <p class="luxury-card-desc">${desc}</p>
            <div class="luxury-card-footer">
              <span class="luxury-card-price" style="${originalPrice ? 'text-decoration: line-through; font-size:14px; color:var(--text-muted); margin-left: 5px;' : ''}">${originalPrice ? originalPrice + 'ج' : ''}</span>
              <span class="luxury-card-price" style="${isFree ? 'color:#10b981;' : (isExempted && !isPurchased && !isFree ? 'color:#8b5cf6;' : '')}">${isFree ? 'مجاناً!' : (isExempted && !isPurchased && !isFree ? 'معفى ✅' : price + ' جنيه')}</span>
              <button class="btn-enter-course" style="${btnStyle}" onclick="handleCourseAction('${courseId}', '${courseTitle}', ${price})">
                <i class="fas ${btnIcon}"></i> ${btnText}
              </button>
            </div>
          </div>
        </div>
      `;
    }

    if (grade === "الصف الأول الثانوي") {
      activeStudentCoursesContainer.innerHTML = `
        ${createCourseCard('py_month_1', 'كورس أساسيات بايثون والمتغيرات لـ 1ث', 150, 'الشهر الأول', '666.JPEG', 'بايثون - الشهر الأول', 'كورس أساسيات بايثون والمتغيرات 💻', 'البداية الحقيقية لك في عالم البرمجة! سنتعلم أساسيات لغة بايثون، المتغيرات، وأنواع البيانات.', '300ج')}
        ${createCourseCard('py_month_2', 'كورس الشروط والتحكم والحلقات التكرارية لـ 1ث', 150, 'الشهر الثاني', '111.png', 'بايثون - الشهر الثاني', 'كورس الشروط والتحكم والحلقات التكرارية 🔄', 'سنتعلم اتخاذ القرارات في كودك البرمجي باستخدام If-Statements وكتابة حلقات تكرارية ذكية.', '300ج')}
        ${createCourseCard('py_month_3', 'كورس الهياكل والقوائم والدوال البرمجية لـ 1ث', 150, 'الشهر الثالث', '888.JPEG', 'بايثون - الشهر الثالث', 'كورس الهياكل والقوائم والدوال البرمجية 📦', 'تنظيم الكود بطريقة احترافية! هياكل البيانات وتصميم دوال قابلة لإعادة الاستخدام.', '300ج')}
        ${createCourseCard('py_3_months_pack', 'باقة الـ 3 شهور معاً لـ 1ث', 300, 'توفير كبير!', '999.JPEG', 'بايثون - عرض الفصل الأول', 'باقة الـ 3 شهور معاً (الفصل الأول كاملاً) 🎓', 'احصل على كورس الشهر الأول والثاني والثالث مجتمعين في كورس واحد وبخصم مالي خاص.', '550ج')}
        ${createCourseCard('py_exam_free', 'المراجعة النهائية لـ 1ث', 0, 'مجاني بالكامل', '111.png', 'ليلة الامتحان - الأول الثانوي', 'المراجعة النهائية وبنك الأسئلة المتوقعة 📝', 'جلسات مراجعة مكثفة مجانية ليلة الامتحان لحل النماذج الرسمية.', '')}
      `;
    } else if (grade === "الصف الثاني البكالوري") {
      activeStudentCoursesContainer.innerHTML = `
        ${createCourseCard('ai_month_1', 'كورس مبادئ الذكاء الاصطناعي والتعلم الآلي لـ 2ث', 150, 'الشهر الأول', '222.JPEG', 'الذكاء الاصطناعي - الشهر الأول', 'كورس مبادئ الذكاء الاصطناعي والتعلم الآلي 🤖', 'افهم الأساس النظري والعملي لعلم الذكاء الاصطناعي، وكيف تتعلم الآلة من البيانات.', '300ج')}
        ${createCourseCard('ai_month_2', 'كورس الشبكات العصبية والتعرف على الأنماط لـ 2ث', 150, 'الشهر الثاني', '333.JPEG', 'الذكاء الاصطناعي - الشهر الثاني', 'كورس الشبكات العصبية والتعرف على الأنماط 🧠', 'الغوص في أعماق الشبكات العصبية الاصطناعية وبناء طبقات المدخلات والمخرجات.', '300ج')}
        ${createCourseCard('ai_month_3', 'كورس الأنظمة الخبيرة ومعالجة اللغات الطبيعية لـ 2ث', 150, 'الشهر الثالث', '444.JPEG', 'الذكاء الاصطناعي - الشهر الثالث', 'كورس الأنظمة الخبيرة ومعالجة اللغات الطبيعية 🗣️', 'فهم اللغات الطبيعية وبناء أنظمة خبيرة قادرة على التحليل والرد.', '300ج')}
        ${createCourseCard('ai_3_months_pack', 'الباقة البلاتينية للـ 3 شهور معاً لـ 2ث', 300, 'توفير كبير!', '555.JPEG', 'الذكاء الاصطناعي - العرض البلاتيني', 'باقة الـ 3 شهور معاً (الفصل الدراسي كاملاً) 🏆', 'امتلك باقة المنهج الأقوى للبكالوريا لعلوم الذكاء الاصطناعي بالكامل.', '550ج')}
        ${createCourseCard('ai_exam_free', 'المراجعة النهائية لـ 2ث بكالوريا', 0, 'مجاني بالكامل', '111.png', 'ليلة الامتحان - الثاني البكالوري', 'المراجعة النهائية وبنك الأسئلة المتوقعة للبكالوريا ✏️', 'أقوى مراجعة مجانية شاملة لتغطية كافة نماذج البكالوريا المصرية.', '')}
      `;
    }
  }

  // ==========================================
  // 💬 نظام منتدى الطلبة 💬
  // ==========================================

  function previewForumImage(input) {
    const preview = document.getElementById('forumImagePreview');
    if (input.files && input.files.length > 0) {
      preview.innerHTML = `<span style="color: #10b981; font-size: 13px;"><i class="fas fa-check-circle"></i> تم اختيار صورة: ${input.files[0].name}</span>`;
    } else {
      preview.innerHTML = '';
    }
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  }

  async function publishQuestionWithImage() {
    const questionText = document.getElementById('forumQuestionInput').value.trim();
    const imageInput = document.getElementById('forumImageInput');
    
    if (!questionText && (!imageInput || !imageInput.files || imageInput.files.length === 0)) {
      showNotification("من فضلك اكتب نص السؤال أو اختر صورة أولاً!", "error");
      return;
    }

    const currentStudent = JSON.parse(localStorage.getItem('active_session_student'));
    if (!currentStudent) {
      showNotification("يجب تسجيل الدخول لتتمكن من النشر!", "error");
      return;
    }

    let imageData = null;
    if (imageInput && imageInput.files && imageInput.files.length > 0) {
      try {
        const file = imageInput.files[0];
        if (file.size > 5 * 1024 * 1024) {
          showNotification("حجم الصورة كبير جداً! الحد الأقصى 5 ميجابايت.", "error");
          return;
        }
        imageData = await fileToBase64(file);
      } catch (error) {
        showNotification("حدث خطأ أثناء تحميل الصورة!", "error");
        return;
      }
    }

    let posts = JSON.parse(localStorage.getItem('forum_posts_db')) || [];
    const newPost = {
      id: Date.now(),
      author: currentStudent.name,
      authorPhone: currentStudent.phone,
      content: questionText || "📸 صورة",
      grade: currentStudent.grade || "الصف الأول الثانوي",
      image: imageData,
      comments: [],
      createdAt: new Date().toISOString(),
      updatedAt: null
    };

    posts.unshift(newPost);
    localStorage.setItem('forum_posts_db', JSON.stringify(posts));
    
    if (forumQuestionInput) forumQuestionInput.value = '';
    if (imageInput) imageInput.value = '';
    document.getElementById('forumImagePreview').innerHTML = '';
    
    showNotification("تم نشر سؤالك بنجاح في منتدى الطلبة! 🎉");
    loadForumPosts();
  }

  function deleteForumPost(postId) {
    const currentStudent = JSON.parse(localStorage.getItem('active_session_student'));
    if (!currentStudent) {
      showNotification("يجب تسجيل الدخول!", "error");
      return;
    }

    let posts = JSON.parse(localStorage.getItem('forum_posts_db')) || [];
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
      showNotification("المنشور غير موجود!", "error");
      return;
    }

    if (posts[postIndex].authorPhone !== currentStudent.phone) {
      showNotification("لا يمكنك حذف منشور ليس لك!", "error");
      return;
    }

    const confirmDelete = confirm(`هل أنت متأكد من حذف هذا المنشور؟`);
    if (!confirmDelete) return;

    posts.splice(postIndex, 1);
    localStorage.setItem('forum_posts_db', JSON.stringify(posts));
    
    showNotification("تم حذف المنشور بنجاح! 🗑️", "success");
    loadForumPosts();
  }

  function editForumPost(postId) {
    const currentStudent = JSON.parse(localStorage.getItem('active_session_student'));
    if (!currentStudent) {
      showNotification("يجب تسجيل الدخول!", "error");
      return;
    }

    let posts = JSON.parse(localStorage.getItem('forum_posts_db')) || [];
    const postIndex = posts.findIndex(p => p.id === postId);
    
    if (postIndex === -1) {
      showNotification("المنشور غير موجود!", "error");
      return;
    }

    if (posts[postIndex].authorPhone !== currentStudent.phone) {
      showNotification("لا يمكنك تعديل منشور ليس لك!", "error");
      return;
    }

    const oldContent = posts[postIndex].content;
    const newContent = prompt("عدّل محتوى المنشور:", oldContent);
    
    if (newContent === null) return;
    
    if (newContent.trim() === "") {
      showNotification("المحتوى لا يمكن أن يكون فارغاً!", "error");
      return;
    }

    posts[postIndex].content = newContent.trim();
    posts[postIndex].updatedAt = new Date().toISOString();
    
    localStorage.setItem('forum_posts_db', JSON.stringify(posts));
    
    showNotification("تم تعديل المنشور بنجاح! ✏️", "success");
    loadForumPosts();
  }

  function addCommentToPost(postId) {
    const commentInput = document.getElementById(`commentInput_${postId}`);
    const commentText = commentInput.value.trim();
    
    if (!commentText) {
      showNotification("يرجى كتابة نص الرد أولاً!", "error");
      return;
    }

    const currentStudent = JSON.parse(localStorage.getItem('active_session_student'));
    if (!currentStudent) {
      showNotification("يرجى تسجيل الدخول للرد على زملائك!", "error");
      return;
    }

    let posts = JSON.parse(localStorage.getItem('forum_posts_db')) || [];
    posts = posts.map(post => {
      if (post.id === postId) {
        if (!post.comments) post.comments = [];
        post.comments.push({
          author: currentStudent.name,
          text: commentText
        });
      }
      return post;
    });

    localStorage.setItem('forum_posts_db', JSON.stringify(posts));
    commentInput.value = ''; 
    showNotification("تم نشر إجابتك ومساعدة زميلك بنجاح! 🌟");
    loadForumPosts(); 
  }

  function loadForumPosts() {
    if (!forumPostsContainer) return;
    forumPostsContainer.innerHTML = '';
    
    let posts = JSON.parse(localStorage.getItem('forum_posts_db'));
    if (!posts) {
      posts = [
        {
          id: 1,
          author: "فاطمة حامد إبراهيم مطر",
          authorPhone: "01000000001",
          content: "عايزة اعرف الفرق الجوهري بين Tuple و List في بايثون يا مبرمجين؟",
          grade: "الصف الأول الثانوي",
          image: null,
          comments: [
            { author: "أحمد محمود فرج", text: "الـ List تقدر تعدل عليها بعد ما تعملها (Mutable) لكن الـ Tuple مستحيل تغير قيمها بعد الإنشاء (Immutable) وتكون أسرع في التنفيذ." },
            { author: "شريف الهواري", text: "صحيح، الـ Tuple بتستخدم للأمان عشان قيمها متتغيرش بالغلط في الكود." }
          ],
          createdAt: new Date(Date.now() - 3600000).toISOString(),
          updatedAt: null
        },
        {
          id: 2,
          author: "سيف الدين مصطفى",
          authorPhone: "01000000002",
          content: "يا شباب حد يقدر يشرحلي ببساطة فكرة شبكات الأعصاب الاصطناعية (Neural Networks) وكيف بتتعلم من البيانات؟",
          grade: "الصف الثاني البكالوري",
          image: null,
          comments: [
            { author: "منة الله رأفت", text: "ببساطة هي بتحاكي خلايا المخ البشري، بتستقبل مدخلات وتعديها على طبقات مخفية وتعدل الأوزان (Weights) لحد ما تطلع نتيجة صحيحة!" }
          ],
          createdAt: new Date(Date.now() - 7200000).toISOString(),
          updatedAt: null
        }
      ];
      localStorage.setItem('forum_posts_db', JSON.stringify(posts));
    }

    const currentStudent = JSON.parse(localStorage.getItem('active_session_student'));

    posts.forEach((post, idx) => {
      const postCard = document.createElement('div');
      postCard.classList.add('forum-post-card');
      postCard.style.animation = 'fadeInUp 0.5s ease forwards';
      postCard.style.animationDelay = (idx * 0.1) + 's';
      
      const isOwner = currentStudent && post.authorPhone === currentStudent.phone;
      
      let imageHTML = '';
      if (post.image) {
        imageHTML = `
          <div style="margin: 10px 0; border-radius: 12px; overflow: hidden; max-height: 400px; display: flex; justify-content: center; background: rgba(0,0,0,0.1);">
            <img src="${post.image}" alt="صورة المنشور" style="max-width: 100%; max-height: 400px; object-fit: contain; border-radius: 12px;">
          </div>
        `;
      }

      let actionButtonsHTML = '';
      if (isOwner) {
        actionButtonsHTML = `
          <div style="display: flex; gap: 8px; margin-top: 10px;">
            <button onclick="editForumPost(${post.id})" style="background: rgba(251, 191, 36, 0.15); border: 1px solid rgba(251, 191, 36, 0.3); color: #fbbf24; padding: 4px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; transition: all 0.3s ease;">
              <i class="fas fa-edit"></i> تعديل
            </button>
            <button onclick="deleteForumPost(${post.id})" style="background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.3); color: #ef4444; padding: 4px 12px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; transition: all 0.3s ease;">
              <i class="fas fa-trash"></i> حذف
            </button>
          </div>
        `;
      }

      const postTime = post.updatedAt ? 
        `(معدل) ${new Date(post.updatedAt).toLocaleString('ar-EG', { hour12: true })}` : 
        new Date(post.createdAt).toLocaleString('ar-EG', { hour12: true });

      let commentsHTML = '';
      if(post.comments && post.comments.length > 0) {
        post.comments.forEach(comment => {
          commentsHTML += `
            <div class="single-comment">
              <div class="comment-author"><i class="fas fa-user-circle"></i> ${comment.author}</div>
              <div class="comment-text">${comment.text}</div>
            </div>
          `;
        });
      } else {
        commentsHTML = `<div style="color: var(--text-muted); font-size: 13px; font-style: italic;">لا توجد إجابات على هذا السؤال بعد، كن أول من يجيب زملائك! 💡</div>`;
      }

      postCard.innerHTML = `
        <div class="post-user-info">
          <div class="post-avatar">${post.author.charAt(0)}</div>
          <div class="post-user-details">
            <h4>${post.author}</h4>
            <span>${post.grade || 'طالب المنصة'} • ${postTime}</span>
            ${post.updatedAt ? '<span style="color: #fbbf24; font-size: 11px; margin-right: 8px;"><i class="fas fa-pen"></i> معدل</span>' : ''}
          </div>
        </div>
        <div class="post-content">${post.content}</div>
        ${imageHTML}
        ${actionButtonsHTML}
        
        <div class="comments-box">
          <div class="comments-header"><i class="fas fa-comments"></i> الإجابات والردود (${post.comments ? post.comments.length : 0})</div>
          <div id="commentsList_${post.id}">
            ${commentsHTML}
          </div>
          
          <div class="add-comment-form">
            <input type="text" id="commentInput_${post.id}" class="comment-input" placeholder="اكتب إجابتك أو ردك لمساعدة زميلك...">
            <button class="btn-add-comment" onclick="addCommentToPost(${post.id})">
              <i class="fas fa-reply"></i> رد
            </button>
          </div>
        </div>
      `;
      if (forumPostsContainer) forumPostsContainer.appendChild(postCard);
    });
  }

  // ربط الدوال العامة
  window.previewForumImage = previewForumImage;
  window.publishQuestionWithImage = publishQuestionWithImage;
  window.deleteForumPost = deleteForumPost;
  window.editForumPost = editForumPost;
  window.addCommentToPost = addCommentToPost;
  window.loadForumPosts = loadForumPosts;

  if (btnPublishQuestion) {
    btnPublishQuestion.removeEventListener('click', btnPublishQuestion._oldHandler);
    const newHandler = publishQuestionWithImage;
    btnPublishQuestion.addEventListener('click', newHandler);
    btnPublishQuestion._oldHandler = newHandler;
  }

  // ==========================================
  // 🚪 تسجيل الخروج 🚪
  // ==========================================

  if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        
        const confirmBox = document.createElement('div');
        confirmBox.className = 'modal-overlay';
        confirmBox.style.display = 'flex';
        confirmBox.innerHTML = `
          <div class="modal-box" style="text-align: center; max-width: 400px; padding: 30px; animation: scaleIn 0.3s ease;">
            <h3 style="color: #ef4444; margin-bottom: 15px;"><i class="fas fa-sign-out-alt"></i> تسجيل الخروج</h3>
            <p style="margin-bottom: 25px; font-weight: bold; color: white;">هل تريد حقاً تسجيل الخروج من حسابك؟</p>
            <div style="display: flex; gap: 15px; justify-content: center;">
              <button class="btn primary" id="confirmLogoutNo" style="background: #4b5563; padding: 10px 20px;">إلغاء</button>
              <button class="btn primary" id="confirmLogoutYes" style="background: #ef4444; padding: 10px 20px;">تأكيد</button>
            </div>
          </div>
        `;
        document.body.appendChild(confirmBox);

        document.getElementById('confirmLogoutNo').onclick = () => {
          document.body.removeChild(confirmBox);
        };

        document.getElementById('confirmLogoutYes').onclick = () => {
          const student = JSON.parse(localStorage.getItem('active_session_student'));
          if (student) {
            const sessionKey = 'active_session_' + student.phone;
            localStorage.removeItem(sessionKey);
          }
          localStorage.removeItem('active_session_student');
          isLoggedIn = false;
          
          if (studentProfileNav) studentProfileNav.style.display = 'none';
          if (visitorAuthContainer) visitorAuthContainer.style.display = 'flex';
          if (activeStudentCourses) activeStudentCourses.style.display = 'none';

          document.querySelectorAll('.guest-only-link').forEach(link => {
            link.style.display = 'block';
          });

          document.body.removeChild(confirmBox);
          switchToHomeView();
          
          showNotification("تم تسجيل الخروج بنجاح.");
        };
    });
  }

  // ==========================================
  // 🎯 أحداث إضافية 🎯
  // ==========================================

  document.querySelectorAll('.select-grade-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const grade = btn.getAttribute('data-grade');
      if (!isLoggedIn) {
        showNotification("يجب تسجيل الدخول أولاً للوصول إلى محتوى " + grade + "!", "info");
        switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal);
      } else {
        showNotification("مرحباً بك! سيتم الآن نقلك إلى كورساتك الخاصة بـ " + grade);
        if (startLearningModal) startLearningModal.style.display = 'none';
      }
    });
  });

  let selectedPhoneNumber = "";
  document.querySelectorAll('.phone-click-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedPhoneNumber = card.getAttribute('data-phone');
      const actionModalNumber = document.getElementById('actionModalNumber');
      if (actionModalNumber) {
        actionModalNumber.innerText = "خيارات التواصل للرقم: " + selectedPhoneNumber;
      }
      
      const whatsappPhoneLink = document.getElementById('whatsappPhoneLink');
      const telegramPhoneLink = document.getElementById('telegramPhoneLink');
      if (whatsappPhoneLink) whatsappPhoneLink.href = "https://wa.me/20" + selectedPhoneNumber.substring(1);
      if (telegramPhoneLink) telegramPhoneLink.href = "https://t.me/+20" + selectedPhoneNumber.substring(1);
      
      switchModal(contactActionsModal, loginModal, signupModal, searchModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal);
    });
  });

  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      try {
        const el = document.createElement('textarea');
        el.value = selectedPhoneNumber;
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
        showNotification("تم نسخ الرقم بنجاح: " + selectedPhoneNumber);
      } catch(err) {
        showNotification("عذراً، لم نتمكن من نسخ الرقم تلقائياً.", "error");
      }
    });
  }

  document.querySelectorAll('.protect-course').forEach(card => {
    card.addEventListener('click', () => {
      const grade = card.getAttribute('data-grade');
      if(!isLoggedIn) {
        showNotification("يجب تسجيل الدخول أولاً للوصول إلى محتوى الكورس!", "info");
        switchModal(loginModal, signupModal, searchModal, contactActionsModal, startLearningModal, paymentGatewayModal, signupConfirmModal, notepadModal, interactiveQuizModal, coursePurchaseConfirmModal, welcomeCardModal);
      } else {
        showNotification("سيتم نقلك الآن إلى كورس " + grade);
      }
    });
  });

  // نظام البحث
  const executeSearchBtn = document.getElementById('executeSearchBtn');
  const searchInputField = document.getElementById('searchInputField');

  if(executeSearchBtn) {
    executeSearchBtn.addEventListener('click', () => {
      const searchText = searchInputField.value.trim();
      removeHighlights(document.body);

      if (searchText === "") {
        showNotification("برجاء كتابة الكلمة التي تريد البحث عنها أولاً!", "info");
        return;
      }

      const isWordFound = highlightText(document.body, searchText);

      if (isWordFound) {
        if (searchModal) searchModal.style.display = 'none'; 
        const targetMatch = document.querySelector('.highlight');
        if (targetMatch) {
          targetMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        showNotification(`تم العثور على كلمة: "${searchText}" في الصفحة ✅`, 'success');
      } else {
        showNotification(`عذراً، لم يتم العثور على أي نصوص تطابق الكلمة: "${searchText}"`, "error");
      }
    });
  }

  function highlightText(element, text) {
    if (element.closest('nav') || element.closest('.modal-overlay') || element.id === 'codebg' || element.tagName === 'SCRIPT' || element.tagName === 'STYLE' || element.id === 'studentProfileView' || element.id === 'particlesContainer') {
      return false;
    }

    let hasFound = false;

    if (element.nodeType === 3) { 
      const textContent = element.nodeValue;
      const regex = new RegExp(`(${escapeRegExp(text)})`, 'gi');
      
      if (regex.test(textContent)) {
        const span = document.createElement('span');
        span.innerHTML = textContent.replace(regex, '<span class="highlight">$1</span>');
        element.parentNode.replaceChild(span, element);
        hasFound = true;
      }
    } else if (element.nodeType === 1 && element.childNodes) {
      for (let i = 0; i < element.childNodes.length; i++) {
        const childResult = highlightText(element.childNodes[i], text);
        if (childResult) {
          hasFound = true;
        }
      }
    }
    return hasFound;
  }

  function removeHighlights(element) {
    const highlights = element.querySelectorAll('.highlight');
    highlights.forEach(highlight => {
      const parent = highlight.parentNode;
      parent.replaceChild(document.createTextNode(highlight.textContent), highlight);
      parent.normalize();
    });
  }

  function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  // تقييم المنصة بالنجوم
  const stars = document.querySelectorAll('.rating-star');
  const ratingFeedback = document.getElementById('ratingFeedback');

  stars.forEach(star => {
    star.addEventListener('mouseover', () => {
      const hoverValue = parseInt(star.getAttribute('data-value'));
      highlightStars(hoverValue);
    });

    star.addEventListener('mouseleave', () => {
      const activeRating = parseInt(localStorage.getItem('user_platform_rating') || '0');
      highlightStars(activeRating);
    });

    star.addEventListener('click', () => {
      const selectedValue = parseInt(star.getAttribute('data-value'));
      localStorage.setItem('user_platform_rating', selectedValue);
      highlightStars(selectedValue);
      showNotification(`شكراً لك على تقييمك بـ ${selectedValue} نجوم! رأيك يهمنا دائماً ❤️`, 'success');
      if (ratingFeedback) {
        ratingFeedback.innerText = `تم حفظ تقييمك بنجاح (${selectedValue} من 5)`;
      }
    });
  });

  function highlightStars(count) {
    stars.forEach(s => {
      const val = parseInt(s.getAttribute('data-value'));
      if (val <= count) {
        s.classList.remove('far');
        s.classList.add('fas');
      } else {
        s.classList.remove('fas');
        s.classList.add('far');
      }
    });
  }

  const savedRating = parseInt(localStorage.getItem('user_platform_rating') || '0');
  if (savedRating > 0) {
    highlightStars(savedRating);
    if (ratingFeedback) {
      ratingFeedback.innerText = `تم حفظ تقييمك بنجاح (${savedRating} من 5)`;
    }
  }
});

// ==========================================
// 💻 محرر الأكواد 💻
// ==========================================

function executeCodeInIDE() {
  const codeEditor = document.getElementById('cyberCodeEditor');
  const terminal = document.getElementById('ideTerminal');
  if (!codeEditor || !terminal) return;

  const code = codeEditor.value;
  terminal.innerHTML = '[Running Code Execution...]<br>';

  let outputLogs = [];
  const customConsole = {
    log: function(...args) {
      outputLogs.push(args.map(arg => {
        if (typeof arg === 'object') {
          try {
            return JSON.stringify(arg, null, 2);
          } catch(e) {
            return '[Object]';
          }
        }
        return arg;
      }).join(' '));
    },
    error: function(...args) {
      outputLogs.push('<span style="color: #ef4444;">[Error] ' + args.join(' ') + '</span>');
    }
  };

  try {
    const runFunction = new Function('console', code);
    runFunction(customConsole);
    
    if (outputLogs.length === 0) {
      terminal.innerHTML += '<span style="color: #ffcc00;">[Warning: Code executed but returned no output. Check console.log()]</span>';
    } else {
      terminal.innerHTML += outputLogs.join('<br>');
    }
  } catch (error) {
    terminal.innerHTML += '<span style="color: #ef4444;">[Compilation Error: ' + error.message + ']</span>';
  }
}

function clearIDETerminal() {
  const terminal = document.getElementById('ideTerminal');
  if (terminal) {
    terminal.innerHTML = '[Console cleared. Ready for next code script...]';
  }
}

// ==========================================
// 🤖 الذكاء الاصطناعي 🤖
// ==========================================

async function sendChatMessage() {
  const chatInput = document.getElementById('chatInputText');
  const chatBox = document.getElementById('chatMessagesBox');
  if (!chatInput || !chatBox) return;

  const query = chatInput.value.trim();
  if (!query) return;

  const userMsgDiv = document.createElement('div');
  userMsgDiv.className = 'chat-msg user';
  userMsgDiv.innerText = query;
  chatBox.appendChild(userMsgDiv);
  chatInput.value = '';

  chatBox.scrollTop = chatBox.scrollHeight;

  const botTempMsgDiv = document.createElement('div');
  botTempMsgDiv.className = 'chat-msg bot';
  botTempMsgDiv.innerHTML = `جاري التفكير والرد <span class="typing-dots"><span></span><span></span><span></span></span>`;
  chatBox.appendChild(botTempMsgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;

  const apiKey = "AIzaSyDSfOAvJokwWt2Nnu1rPunRMsqD8it6PvE";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

  const systemPrompt = "أنت المساعد السيبراني الذكي للمستر أحمد السيبراني، أستاذ البرمجة والذكاء الاصطناعي والأمن السيبراني لطلاب الثانوية العامة والبكالوريا في مصر. أجب على أسئلة الطلاب بأسلوب ودود، مشجع، واستخدم اللهجة المصرية البسيطة الممزوجة باللغة العربية الفصحى لتبسيط المفاهيم البرمجية والتقنية الصعبة، ولا تنسَ مناداة الطالب بـ 'يا بطل' أو 'يا بطلة' حسب جنس المستخدم والترحيب به بلمسة كوميدية من مستر أحمد السيبراني.";

  const payload = {
    contents: [
      { parts: [{ text: query }] }
    ],
    systemInstruction: {
      parts: [{ text: systemPrompt }]
    }
  };

  async function fetchWithBackoff(url, options, retries = 5, delay = 1000) {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP status ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      if (retries > 1) {
        await new Promise(resolve => setTimeout(resolve, delay));
        return fetchWithBackoff(url, options, retries - 1, delay * 2);
      } else {
        throw error;
      }
    }
  }

  const fallbackResponses = {
    python: `أهلاً بك يا بطل! 🐍 لغة بايثون (Python) هي من أسهل وأقوى لغات البرمجة في العالم! المستر أحمد السيبراني بيحب اللغة دي جداً لأنها بتُستخدم في تطوير الويب، الألعاب، والأهم: الذكاء الاصطناعي وتعلم الآلة. في الكورسات بتاعتنا, هنتعلم الأساسيات من الصفر (المتغيرات، الحلقات التكرارية Loops، الدوال Functions) لحد ما نعمل مشاريع حقيقية بنفسنا! شد حيلك يا بطل، البرمجة سهلة بس محتاجة تدريب وممارسة! 💪`,
    ai: `أهلاً بك يا بطل! 🤖 الذكاء الاصطناعي (AI) هو المستقبل وثورة العصر الحالي! من أول أنظمة المحادثة زي ChatGPT لحد السيارات ذاتية القيادة وتحليل البيانات الضخمة. المستر أحمد مجهزلك في منهج الصف الثاني البكالوري شرح أسطوري لشبكات الأعصاب الاصطناعية (Neural Networks) والـ Machine Learning عشان تفهم كل حاجة من الأساس الرياضي والبرمجي لحد التطبيق العملي. الطريق قدامك مفتوح لتكون مبرمج AI عبقري! 🚀`,
    cyber: `يا بطل الأمن السيبراني! 🛡️ الأمن السيبراني (Cybersecurity) هو تخصص المستر أحمد الأساسي، وهو علم حماية الأنظمة، الشبكات، والبرمجيات من الهجمات الرقمية. علشان تبدأ فيه صح، لازم تكون مبرمج شاطر وفاهم شبكات كويس جداً. المستر مجهزلك خارطة طريق عظيمة في المنصة هتبدأ فيها من فهم الثغرات البرمجية وكيفية حماية كودك البرمجي، ولحد ما تتعرف على تقنيات الـ Ethical Hacking (الاختراق الأخلاقي) وكيفية تأمين البيانات! خليك دايماً في الجانب الآمن يا بطل! 💻`,
    code: `البرمجة يا بطل هي لغة المستقبل! 💻 هي ببساطة طريقة بنكلم بيها الكمبيوتر وبنديله أوامر عشان ينفذ اللي احنا عايزينه. متخافش من الأكواد الكثيرة، كل لغات البرمجة (سواء بايثون، جافا سكريبت، أو C++) بتشترك في نفس المنطق البرمجي والخوارزميات. المستر أحمد السيبراني هيبسطلك الشرح خطوة بخطوة بالضحك واللعب والأمثلة من حياتنا اليومية لحد ما تلاقي نفسك بتكتب كود كامل وتبرمج تطبيقاتك بنفسك! 😉`,
    js: `جافا سكريبت (JavaScript) يا بطل هي لغة الروح والنشاط لصفحات الويب! 🌐 من غيرها، أي موقع في العالم هيكون عبارة عن صفحة صامتة مفيهاش روح. بنستخدمها هنا في المنصة عشان نعمل التفاعلات، ومحرر الأكواد (Cyber IDE) اللي قدامك دا مبني بالكامل عليها! لغة رائعة ومطلوبة جداً في سوق العمل سواء لتطوير المواقع أو تطبيقات الموبايل. ركز في الدروس وطبق بإيدك في المحرر وهي هتبقى لعبتك المفضلة! 💻`,
    hack: `الهاكر الأخلاقي (Ethical Hacker) يا بطل هو الشخص اللي بيستخدم مهاراته البرمجية عشان يلاقي الثغرات في الأنظمة ويحميها قبل ما الهاكر المضر يستغلها! 🕵️‍♂️ عشان تكون هاكر أخلاقي شاطر، لازم تبدأ السلم من أوله: اتعلم برمجة كويس (زي بايثون وجافا سكريبت)، وافهم شبكات وأنظمة تشغيل (زي لينكس Linux). المستر أحمد دايماً بيقول: 'القوة بتيجي مع المسؤولية'، استخدم علمك دايماً للخير والمساعدة! 🌟`,
    welcome: `يا هلا بيك يا بطل! 🥳 المساعد الذكي للمستر أحمد السيبراني يرحب بك في المنصة الشاملة لعلوم البرمجة والذكاء الاصطناعي. هنا هتلاقي كل اللي محتاجه عشان تتفوق وتفهم المنهج بأبسط طريقة شرح وبدون تعقيد. لو عندك أي سؤال في المنهج أو البرمجة اكتبه فوراً وهجاوبك، والسيبراني بيتمنالك دايماً النجاح والتفوق! ❤️`,
    ahmed: `المستر أحمد السيبراني (أحمد محمود فرج) هو أخوكم الكبير وموجهكم في عالم البرمجة والأمن السيبراني! 💻 مستر أحمد مبيحبش الحفظ والتعقيد، منهجه دايماً هو تبسيط العلوم وجعل البرمجة ممتعة ومليانة شغف وتطبيقات عملية تفيدك في حياتك المهنية ودراستك. دايماً تذكر مقولته الشهيرة: 'المبرمج الشاطر هو اللي بيفهم ويسأل ويدور بنفسه!' 😉`
  };

  try {
    if (!apiKey) {
         throw new Error("No API Key Provided");
    }

    const data = await fetchWithBackoff(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (replyText) {
       botTempMsgDiv.innerText = replyText;
    } else {
       throw new Error("Empty response");
    }
  } catch (error) {
    const queryLower = query.toLowerCase();
    let fallbackText = "";

    if (queryLower.includes("بايثون") || queryLower.includes("python")) {
      fallbackText = fallbackResponses.python;
    } else if (queryLower.includes("أمن") || queryLower.includes("سيبراني") || queryLower.includes("cyber") || queryLower.includes("حماية")) {
      fallbackText = fallbackResponses.cyber;
    } else if (queryLower.includes("ذكاء") || queryLower.includes("اصطناعي") || queryLower.includes("ai") || queryLower.includes("آلي")) {
      fallbackText = fallbackResponses.ai;
    } else if (queryLower.includes("هاكر") || queryLower.includes("اختراق") || queryLower.includes("هكر") || queryLower.includes("hack")) {
      fallbackText = fallbackResponses.hack;
    } else if (queryLower.includes("جافا") || queryLower.includes("javascript") || queryLower.includes("js")) {
      fallbackText = fallbackResponses.js;
    } else if (queryLower.includes("برمج") || queryLower.includes("كود") || queryLower.includes("code")) {
      fallbackText = fallbackResponses.code;
    } else if (queryLower.includes("أحمد") || queryLower.includes("احمد") || queryLower.includes("سيبراني") || queryLower.includes("شرح") || queryLower.includes("مستر")) {
      fallbackText = fallbackResponses.ahmed;
    } else if (queryLower.includes("مرحب") || queryLower.includes("سلام") || queryLower.includes("أهلاً") || queryLower.includes("اهلاً") || queryLower.includes("hello") || queryLower.includes("hi")) {
      fallbackText = fallbackResponses.welcome;
    } else {
      fallbackText = `سؤال رائع جداً ومثير للاهتمام! 🧠 بما أنني في وضع التشغيل الاحتياطي حالياً، فلست متصلاً بخادم الذكاء الاصطناعي السحابي لتفسير هذا السؤال بدقة كاملة.<br><br><strong>ولكن لا تقلق! إليك نصائح المستر أحمد السيبراني السريعة:</strong><br>1️⃣ جرب كتابة السؤال باستخدام كلمات مفتاحية واضحة مثل (بايثون، ذكاء اصطناعي، أمن سيبراني، هاكر، جافا سكريبت) لأتمكن من إجابتك فوراً.<br>2️⃣ جرب كتابة وتجربة الكود الخاص بك مباشرة في <strong>محرر الأكواد (Cyber IDE)</strong> التفاعلي بالأسفل لترى النتائج بنفسك.<br>3️⃣ يمكنك تصوير سؤالك وإرساله فوراً للمستر أحمد أو الدعم الفني على الواتساب لمساعدتك بشكل شخصي ومباشر! 💬`;
    }

    const student = JSON.parse(localStorage.getItem('active_session_student'));
    const gender = student ? student.gender : 'ذكر';
    fallbackText = genderizeText(fallbackText, gender);

    botTempMsgDiv.innerHTML = fallbackText + '<br><br><span style="font-size: 11px; color: #f59e0b;"><i class="fas fa-wifi-slash"></i> (تم الإجابة ميكانيكياً - وضع التشغيل الاحتياطي النشط)</span>';
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}

function handleChatKeyPress(event) {
  if (event.key === 'Enter') {
    sendChatMessage();
  }
}

// ==========================================
// 🖨️ طباعة الشهادة 🖨️
// ==========================================

function printPlatformCertificate() {
  const printContents = document.getElementById('platformPrintCertificateBox').innerHTML;
  const originalContents = document.body.innerHTML;
  
  document.body.innerHTML = `
    <div style="direction: rtl; font-family: 'Cairo', sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; background: #fff;">
      ${printContents}
    </div>
  `;
  window.print();
  
  document.body.innerHTML = originalContents;
  window.location.reload();
}

function switchPaymentMethod(method) {
  currentPaymentMethod = method;
  document.querySelectorAll('.payment-method-content').forEach(el => el.style.display = 'none');
  document.querySelectorAll('.payment-method-tab').forEach(el => el.classList.remove('active'));
  
  if (method === 'instapay') {
    document.getElementById('paymentContentInstapay').style.display = 'block';
    document.querySelectorAll('.payment-method-tab')[0].classList.add('active');
  } else if (method === 'cash') {
    document.getElementById('paymentContentCash').style.display = 'block';
    document.querySelectorAll('.payment-method-tab')[1].classList.add('active');
  } else if (method === 'fawry') {
    document.getElementById('paymentContentFawry').style.display = 'block';
    document.querySelectorAll('.payment-method-tab')[2].classList.add('active');
  }
}
window.switchPaymentMethod = switchPaymentMethod;

// ==========================================
// 🚀 جعل جميع الدوال عامة للاستخدام من HTML
// ==========================================

window.goToCourseLectures = goToCourseLectures;
window.openLectureFromCard = openLectureFromCard;
window.openLecture = openLecture;
window.markLectureAsWatched = markLectureAsWatched;
window.downloadLectureMaterial = downloadLectureMaterial;
window.askLectureQuestion = askLectureQuestion;
window.handleCourseAction = handleCourseAction;
window.initiateCoursePurchase = initiateCoursePurchase;
window.activateStudentSession = activateStudentSession;
window.switchProfileTab = switchProfileTab;
window.printPlatformCertificate = printPlatformCertificate;
window.switchPaymentMethod = switchPaymentMethod;
window.executeCodeInIDE = executeCodeInIDE;
window.clearIDETerminal = clearIDETerminal;
window.sendChatMessage = sendChatMessage;
window.handleChatKeyPress = handleChatKeyPress;
window.showNotification = showNotification;
window.triggerLectureWatchStats = triggerLectureWatchStats;
window.previewForumImage = previewForumImage;
window.publishQuestionWithImage = publishQuestionWithImage;
window.deleteForumPost = deleteForumPost;
window.editForumPost = editForumPost;
window.addCommentToPost = addCommentToPost;
window.loadForumPosts = loadForumPosts;
window.closeWelcomeCard = closeWelcomeCard;
window.showWelcomeCard = showWelcomeCard;
window.switchToHomeView = switchToHomeView;
window.switchToProfileView = switchToProfileView;
window.switchToForumView = switchToForumView;
window.switchToExemptionView = switchToExemptionView;

// ==========================================
// 🛒 دالة شراء الكورس المباشرة 🛒
// ==========================================

function buyCourse(courseId, courseTitle, price) {
    const student = JSON.parse(localStorage.getItem('active_session_student'));
    if (!student) {
        showNotification("برجاء تسجيل الدخول أولاً!", "error");
        return;
    }

    const purchased = student.purchasedCourses || [];
    if (purchased.includes(courseId)) {
        showNotification("لقد قمت بشراء هذا الكورس مسبقاً! ✅", "info");
        window.goToCourseLectures(courseId);
        return;
    }

    const balance = student.walletBalance || 0;
    if (balance < price) {
        showNotification(`❌ رصيدك غير كافٍ! لديك ${balance} جنيه، والكورس بـ ${price} جنيه.`, "error");
        switchToProfileView('wallet');
        return;
    }

    const confirmPurchase = confirm(
        `📚 هل تريد شراء الكورس التالي؟\n\n` +
        `📖 ${courseTitle}\n` +
        `💰 السعر: ${price} جنيه\n` +
        `💳 رصيدك الحالي: ${balance} جنيه\n\n` +
        `⚠️ تحذير: لا يوجد استرجاع للمبلغ بعد الشراء!\n\n` +
        `اضغط "موافق" لتأكيد الشراء`
    );

    if (!confirmPurchase) {
        showNotification("تم إلغاء عملية الشراء.", "info");
        return;
    }

    student.walletBalance -= price;
    if (!student.purchasedCourses) student.purchasedCourses = [];
    student.purchasedCourses.push(courseId);

    const randomInvoice = Math.random().toString(36).substring(2, 12).toUpperCase();
    const currentTime = new Date().toLocaleString('ar-EG', { hour12: true });
    
    if (!student.billingHistory) student.billingHistory = [];
    student.billingHistory.unshift({
        id: Math.floor(100000 + Math.random() * 900000).toString(),
        invoiceNumber: randomInvoice,
        method: "شراء كورس (رصيد المحفظة)",
        time: currentTime,
        status: "approved",
        amount: price,
        courseName: courseTitle
    });

    localStorage.setItem('active_session_student', JSON.stringify(student));
    
    let studentsList = JSON.parse(localStorage.getItem('students_db')) || [];
    studentsList = studentsList.map(s => {
        if (s.phone === student.phone) {
            s.walletBalance = student.walletBalance;
            s.purchasedCourses = student.purchasedCourses;
            s.billingHistory = student.billingHistory;
        }
        return s;
    });
    localStorage.setItem('students_db', JSON.stringify(studentsList));

    showNotification(`✅ تم شراء "${courseTitle}" بنجاح! تم خصم ${price} جنيه من محفظتك.`, "success");
    updateStudentStatsUI(student);
    
    setTimeout(() => {
        window.goToCourseLectures(courseId);
    }, 1000);
}
// ==========================================
// 🔄 مزامنة الكورسات مع لوحة التحكم
// ==========================================

function syncCoursesFromAdmin() {
    const adminCourses = localStorage.getItem('admin_courses_data');
    if (adminCourses) {
        try {
            const courses = JSON.parse(adminCourses);
            if (window.courseLecturesData) {
                // تحديث بيانات الكورسات في المنصة الرئيسية
                Object.keys(courses).forEach(key => {
                    window.courseLecturesData[key] = courses[key];
                });
            }
            // حفظ في localStorage للموقع الرئيسي
            localStorage.setItem('courseLecturesData', JSON.stringify(courses));
            return true;
        } catch(e) {
            console.warn('خطأ في مزامنة الكورسات');
            return false;
        }
    }
    return false;
}

// تحميل البيانات عند بدء التشغيل
document.addEventListener('DOMContentLoaded', function() {
    syncCoursesFromAdmin();
});


// جعل الدوال متاحة عالمياً
window.syncCoursesFromAdmin = syncCoursesFromAdmin;

window.buyCourse = buyCourse;