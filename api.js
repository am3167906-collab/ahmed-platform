// ============================================================ //
// 🌐 نظام الاتصال بالسيرفر - API Client
// ============================================================ //

// استخدام المتغير البيئي أو الـ localhost بشكل افتراضي
const API_BASE_URL = window.API_BASE_URL || 'http://localhost:5000/api';

// ============================================================ //
// 🔐 دوال المصادقة
// ============================================================ //

async function apiLogin(phone, password) {
    const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password })
    });
    return await response.json();
}

// ============================================================ //
// 👨‍🎓 دوال الطلاب
// ============================================================ //

async function apiGetStudents() {
    const response = await fetch(`${API_BASE_URL}/students`);
    return await response.json();
}

async function apiCreateStudent(studentData) {
    const response = await fetch(`${API_BASE_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData)
    });
    return await response.json();
}

async function apiUpdateStudent(phone, updates) {
    const response = await fetch(`${API_BASE_URL}/students/${phone}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
    return await response.json();
}

async function apiDeleteStudent(phone) {
    const response = await fetch(`${API_BASE_URL}/students/${phone}`, {
        method: 'DELETE'
    });
    return await response.json();
}

// ============================================================ //
// 📚 دوال الكورسات
// ============================================================ //

async function apiGetCourses() {
    const response = await fetch(`${API_BASE_URL}/courses`);
    return await response.json();
}

async function apiSaveCourses(courses) {
    const response = await fetch(`${API_BASE_URL}/courses`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(courses)
    });
    return await response.json();
}

// ============================================================ //
// 💬 دوال المنتدى
// ============================================================ //

async function apiGetForumPosts() {
    const response = await fetch(`${API_BASE_URL}/forum`);
    return await response.json();
}

async function apiCreateForumPost(postData) {
    const response = await fetch(`${API_BASE_URL}/forum`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(postData)
    });
    return await response.json();
}

async function apiAddComment(postId, comment) {
    const response = await fetch(`${API_BASE_URL}/forum/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(comment)
    });
    return await response.json();
}

async function apiDeleteForumPost(postId) {
    const response = await fetch(`${API_BASE_URL}/forum/${postId}`, {
        method: 'DELETE'
    });
    return await response.json();
}

// ============================================================ //
// ⭐ دوال التقييمات
// ============================================================ //

async function apiGetRatings() {
    const response = await fetch(`${API_BASE_URL}/ratings`);
    return await response.json();
}

async function apiAddRating(ratingData) {
    const response = await fetch(`${API_BASE_URL}/ratings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ratingData)
    });
    return await response.json();
}

async function apiDeleteRating(index) {
    const response = await fetch(`${API_BASE_URL}/ratings/${index}`, {
        method: 'DELETE'
    });
    return await response.json();
}

// ============================================================ //
// 🙏 دوال الإعفاءات
// ============================================================ //

async function apiGetExemptions() {
    const response = await fetch(`${API_BASE_URL}/exemptions`);
    return await response.json();
}

async function apiCreateExemption(exemptionData) {
    const response = await fetch(`${API_BASE_URL}/exemptions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exemptionData)
    });
    return await response.json();
}

async function apiUpdateExemption(phone, updates) {
    const response = await fetch(`${API_BASE_URL}/exemptions/${phone}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
    return await response.json();
}

// ============================================================ //
// 💳 دوال المدفوعات
// ============================================================ //

async function apiGetPayments() {
    const response = await fetch(`${API_BASE_URL}/payments`);
    return await response.json();
}

async function apiCreatePayment(paymentData) {
    const response = await fetch(`${API_BASE_URL}/payments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(paymentData)
    });
    return await response.json();
}

async function apiUpdatePayment(id, updates) {
    const response = await fetch(`${API_BASE_URL}/payments/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
    });
    return await response.json();
}

async function apiDeletePayment(id) {
    const response = await fetch(`${API_BASE_URL}/payments/${id}`, {
        method: 'DELETE'
    });
    return await response.json();
}

// ============================================================ //
// 📊 دوال الإحصائيات
// ============================================================ //

async function apiGetStats() {
    const response = await fetch(`${API_BASE_URL}/stats`);
    return await response.json();
}

// ============================================================ //
// 🔄 دالة مزامنة الكورسات مع السيرفر
// ============================================================ //

async function syncCoursesToServer(courses) {
    try {
        const response = await fetch(`${API_BASE_URL}/sync-courses`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(courses)
        });
        return await response.json();
    } catch (error) {
        console.error('❌ خطأ في المزامنة:', error);
        return { success: false, message: error.message };
    }
}

async function loadCoursesFromServer() {
    try {
        const courses = await apiGetCourses();
        if (courses && typeof courses === 'object') {
            console.log('✅ تم تحميل الكورسات من السيرفر:', Object.keys(courses).length);
            return courses;
        }
        return null;
    } catch (error) {
        console.error('❌ خطأ في تحميل الكورسات:', error);
        return null;
    }
}

// ============================================================ //
// 🚀 تحميل البيانات عند بدء التشغيل
// ============================================================ //

async function loadAllDataFromServer() {
    try {
        // تحميل الكورسات
        const courses = await loadCoursesFromServer();
        if (courses) {
            window.courseLecturesData = courses;
            localStorage.setItem('courseLecturesData', JSON.stringify(courses));
        }
        
        // تحميل الطلاب
        const students = await apiGetStudents();
        localStorage.setItem('students_db_cache', JSON.stringify(students));
        
        // تحميل المنتدى
        const forumPosts = await apiGetForumPosts();
        localStorage.setItem('forum_posts_cache', JSON.stringify(forumPosts));
        
        // تحميل التقييمات
        const ratings = await apiGetRatings();
        localStorage.setItem('ratings_cache', JSON.stringify(ratings));
        
        console.log('✅ تم تحميل جميع البيانات من السيرفر');
        return true;
    } catch (error) {
        console.error('❌ خطأ في تحميل البيانات:', error);
        return false;
    }
}

// جعل الدوال عامة
window.apiLogin = apiLogin;
window.apiGetStudents = apiGetStudents;
window.apiCreateStudent = apiCreateStudent;
window.apiUpdateStudent = apiUpdateStudent;
window.apiDeleteStudent = apiDeleteStudent;
window.apiGetCourses = apiGetCourses;
window.apiSaveCourses = apiSaveCourses;
window.apiGetForumPosts = apiGetForumPosts;
window.apiCreateForumPost = apiCreateForumPost;
window.apiAddComment = apiAddComment;
window.apiDeleteForumPost = apiDeleteForumPost;
window.apiGetRatings = apiGetRatings;
window.apiAddRating = apiAddRating;
window.apiDeleteRating = apiDeleteRating;
window.apiGetExemptions = apiGetExemptions;
window.apiCreateExemption = apiCreateExemption;
window.apiUpdateExemption = apiUpdateExemption;
window.apiGetPayments = apiGetPayments;
window.apiCreatePayment = apiCreatePayment;
window.apiUpdatePayment = apiUpdatePayment;
window.apiDeletePayment = apiDeletePayment;
window.apiGetStats = apiGetStats;
window.syncCoursesToServer = syncCoursesToServer;
window.loadCoursesFromServer = loadCoursesFromServer;
window.loadAllDataFromServer = loadAllDataFromServer;
window.API_BASE_URL = API_BASE_URL;

console.log('🌐 API Client جاهز للاستخدام!');