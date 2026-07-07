// ============================================================ //
// 🚀 خادم JSON Server لمنصة أحمد السيبراني
// ============================================================ //

const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const path = require('path');
const fs = require('fs');

// تمكين CORS للسماح بالوصول من أي جهاز
server.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// استخدام middleware
server.use(middlewares);

// ============================================================ //
// 📊 دوال مخصصة للإحصائيات
// ============================================================ //

// الحصول على إحصائيات المنصة
server.get('/api/stats', (req, res) => {
    const db = router.db;
    const students = db.get('students').value();
    const courses = db.get('courses').value();
    const forumPosts = db.get('forum_posts').value();
    const payments = db.get('payments').value();
    const exemptions = db.get('exemptions').value();
    const ratings = db.get('ratings').value();

    let totalLectures = 0;
    let activeCourses = 0;

    Object.keys(courses).forEach(id => {
        const course = courses[id];
        if (course.status !== 'inactive') activeCourses++;
        if (course.lectures) {
            course.lectures.forEach(l => {
                if (l.status !== 'inactive') totalLectures++;
            });
        }
    });

    let totalRevenue = 0;
    students.forEach(student => {
        totalRevenue += (student.walletBalance || 0);
        if (student.billingHistory) {
            student.billingHistory.forEach(bill => {
                if (bill.status === 'approved') totalRevenue += (bill.amount || 0);
            });
        }
    });

    let avgRating = 0;
    if (ratings.length > 0) {
        const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
        avgRating = sum / ratings.length;
    }

    res.json({
        totalStudents: students.length,
        activeStudents: students.filter(s => s.status === 'approved').length,
        totalCourses: activeCourses,
        totalLectures: totalLectures,
        totalRevenue: totalRevenue,
        totalExemptions: exemptions.filter(e => e.status === 'pending').length,
        pendingPayments: payments.filter(p => p.status === 'pending').length,
        avgRating: avgRating,
        forumPosts: forumPosts.length
    });
});

// ============================================================ //
// 🔐 تسجيل الدخول
// ============================================================ //

server.post('/api/login', (req, res) => {
    const { phone, password } = req.body;
    const db = router.db;
    const students = db.get('students').value();
    
    // التحقق من بيانات المدير
    const admin = db.get('admin').value();
    if (phone === '01019382904' && password === 'ahmed\\2009') {
        return res.json({
            success: true,
            isAdmin: true,
            student: {
                phone: phone,
                name: 'أحمد السيبراني (المدير)',
                grade: 'admin',
                gender: 'ذكر',
                isAdmin: true
            }
        });
    }

    // التحقق من الطالب
    const student = students.find(s => s.phone === phone && s.password === password);
    if (student) {
        return res.json({
            success: true,
            isAdmin: false,
            student: student
        });
    }

    res.status(401).json({
        success: false,
        message: 'رقم الهاتف أو كلمة السر غير صحيحة!'
    });
});

// ============================================================ //
// 👨‍🎓 دوال الطلاب
// ============================================================ //

// تسجيل طالب جديد
server.post('/api/students', (req, res) => {
    const db = router.db;
    const students = db.get('students').value();
    const newStudent = req.body;

    // التحقق من عدم وجود رقم مكرر
    const existing = students.find(s => s.phone === newStudent.phone);
    if (existing) {
        return res.status(400).json({
            success: false,
            message: 'رقم الهاتف مسجل بالفعل!'
        });
    }

    newStudent.status = 'approved';
    newStudent.walletBalance = 0;
    newStudent.usedCodes = [];
    newStudent.purchasedCourses = [];
    newStudent.billingHistory = [];
    newStudent.stats = {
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

    db.get('students').push(newStudent).write();
    res.json({
        success: true,
        student: newStudent
    });
});

// الحصول على جميع الطلاب
server.get('/api/students', (req, res) => {
    const db = router.db;
    const students = db.get('students').value();
    res.json(students);
});

// تحديث بيانات طالب
server.put('/api/students/:phone', (req, res) => {
    const db = router.db;
    const phone = req.params.phone;
    const updates = req.body;

    const student = db.get('students').find({ phone: phone }).value();
    if (!student) {
        return res.status(404).json({ success: false, message: 'الطالب غير موجود!' });
    }

    db.get('students').find({ phone: phone }).assign(updates).write();
    res.json({ success: true, student: db.get('students').find({ phone: phone }).value() });
});

// حذف طالب
server.delete('/api/students/:phone', (req, res) => {
    const db = router.db;
    const phone = req.params.phone;
    db.get('students').remove({ phone: phone }).write();
    res.json({ success: true });
});

// ============================================================ //
// 📚 دوال الكورسات
// ============================================================ //

// الحصول على جميع الكورسات
server.get('/api/courses', (req, res) => {
    const db = router.db;
    const courses = db.get('courses').value();
    res.json(courses);
});

// حفظ جميع الكورسات
server.put('/api/courses', (req, res) => {
    const db = router.db;
    const courses = req.body;
    db.set('courses', courses).write();
    res.json({ success: true, courses: courses });
});

// ============================================================ //
// 💬 دوال المنتدى
// ============================================================ //

// الحصول على منشورات المنتدى
server.get('/api/forum', (req, res) => {
    const db = router.db;
    const posts = db.get('forum_posts').value();
    res.json(posts);
});

// إضافة منشور جديد
server.post('/api/forum', (req, res) => {
    const db = router.db;
    const newPost = req.body;
    newPost.id = Date.now();
    newPost.createdAt = new Date().toISOString();
    newPost.updatedAt = null;
    newPost.comments = [];

    db.get('forum_posts').push(newPost).write();
    res.json({ success: true, post: newPost });
});

// إضافة تعليق
server.post('/api/forum/:postId/comments', (req, res) => {
    const db = router.db;
    const postId = parseInt(req.params.postId);
    const comment = req.body;

    const post = db.get('forum_posts').find({ id: postId }).value();
    if (!post) {
        return res.status(404).json({ success: false, message: 'المنشور غير موجود!' });
    }

    if (!post.comments) post.comments = [];
    post.comments.push(comment);
    db.get('forum_posts').find({ id: postId }).assign({ comments: post.comments }).write();

    res.json({ success: true, post: post });
});

// حذف منشور
server.delete('/api/forum/:postId', (req, res) => {
    const db = router.db;
    const postId = parseInt(req.params.postId);
    db.get('forum_posts').remove({ id: postId }).write();
    res.json({ success: true });
});

// ============================================================ //
// ⭐ دوال التقييمات
// ============================================================ //

// الحصول على التقييمات
server.get('/api/ratings', (req, res) => {
    const db = router.db;
    const ratings = db.get('ratings').value();
    res.json(ratings);
});

// إضافة تقييم جديد
server.post('/api/ratings', (req, res) => {
    const db = router.db;
    const rating = req.body;
    rating.date = new Date().toISOString();
    db.get('ratings').push(rating).write();
    res.json({ success: true, rating: rating });
});

// حذف تقييم
server.delete('/api/ratings/:index', (req, res) => {
    const db = router.db;
    const index = parseInt(req.params.index);
    const ratings = db.get('ratings').value();
    ratings.splice(index, 1);
    db.set('ratings', ratings).write();
    res.json({ success: true });
});

// ============================================================ //
// 🙏 دوال الإعفاءات
// ============================================================ //

// الحصول على طلبات الإعفاء
server.get('/api/exemptions', (req, res) => {
    const db = router.db;
    const exemptions = db.get('exemptions').value();
    res.json(exemptions);
});

// إضافة طلب إعفاء
server.post('/api/exemptions', (req, res) => {
    const db = router.db;
    const exemption = req.body;
    exemption.submittedAt = new Date().toISOString();
    db.get('exemptions').push(exemption).write();
    res.json({ success: true, exemption: exemption });
});

// تحديث طلب إعفاء
server.put('/api/exemptions/:phone', (req, res) => {
    const db = router.db;
    const phone = req.params.phone;
    const updates = req.body;

    const exemption = db.get('exemptions').find({ studentPhone: phone }).value();
    if (!exemption) {
        return res.status(404).json({ success: false, message: 'طلب الإعفاء غير موجود!' });
    }

    db.get('exemptions').find({ studentPhone: phone }).assign(updates).write();
    res.json({ success: true, exemption: db.get('exemptions').find({ studentPhone: phone }).value() });
});

// ============================================================ //
// 💳 دوال المدفوعات
// ============================================================ //

// الحصول على المدفوعات
server.get('/api/payments', (req, res) => {
    const db = router.db;
    const payments = db.get('payments').value();
    res.json(payments);
});

// إضافة طلب دفع
server.post('/api/payments', (req, res) => {
    const db = router.db;
    const payment = req.body;
    payment.id = 'pay_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
    payment.date = new Date().toISOString();
    payment.status = 'pending';
    db.get('payments').push(payment).write();
    res.json({ success: true, payment: payment });
});

// تحديث حالة الدفع
server.put('/api/payments/:id', (req, res) => {
    const db = router.db;
    const id = req.params.id;
    const updates = req.body;

    const payment = db.get('payments').find({ id: id }).value();
    if (!payment) {
        return res.status(404).json({ success: false, message: 'الدفع غير موجود!' });
    }

    db.get('payments').find({ id: id }).assign(updates).write();
    res.json({ success: true, payment: db.get('payments').find({ id: id }).value() });
});

// حذف دفع
server.delete('/api/payments/:id', (req, res) => {
    const db = router.db;
    const id = req.params.id;
    db.get('payments').remove({ id: id }).write();
    res.json({ success: true });
});

// ============================================================ //
// 🔄 مزامنة الكورسات مع الموقع
// ============================================================ //

server.post('/api/sync-courses', (req, res) => {
    const db = router.db;
    const courses = req.body;
    db.set('courses', courses).write();
    
    // مزامنة مع localStorage الخاص بالمستخدمين
    res.json({ success: true, message: 'تم مزامنة الكورسات بنجاح!' });
});

// ============================================================ //
// 🚀 تشغيل السيرفر
// ============================================================ //

const PORT = process.env.PORT || 5000;
server.use('/api', router);
server.listen(PORT, '0.0.0.0', () => {
    console.log('🚀 خادم منصة أحمد السيبراني يعمل على:');
    console.log(`📡 http://localhost:${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api`);
    console.log(`🌐 متاح للاتصال من أي جهاز على الشبكة`);
    console.log('✅ جاهز للاستخدام!');
});