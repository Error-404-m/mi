/* بيمسك زر الـ Dark Mode من الـHTML باستخدام id */
const button = document.getElementById('button');
/* عند الضغط على زر Dark Mode / Light Mode */
button.addEventListener('click', function() {
    /* إذا النص الحالي هو Dark Mode */
    if (button.innerHTML === 'Dark Mode') {
        /* يغير النص إلى Light Mode */
        button.innerHTML = 'Light Mode';
        /* يضيف كلاس dark-mode على الجسم لتفعيل الوضع الداكن */
        document.body.classList.toggle('dark-mode');
    } else {
        /* يرجع النص إلى Dark Mode */
        button.innerHTML = 'Dark Mode';
        /* يشيل كلاس dark-mode ويعيد الوضع الطبيعي */
        document.body.classList.remove('dark-mode');
    }
});

/* زر الجيتار أو العنصر الأول */
const a = document.getElementById('a');
/* عند الضغط على زر البيانو */
a.addEventListener('click', function() {
    /* عرض معلومات البيانو */
    alert('البراند Martin & Co الموديل Martin D-28 السعر 3,200$ الكمية 5');
});

/* زر الجيتار */
const b = document.getElementById('b');
/* عند الضغط على زر الجيتار */
b.addEventListener('click', function() {
    /* عرض معلومات الجيتار */
    alert('البراند Focusrite الموديل Focusrite Scarlett 2i2 Studio Bundle السعر 350$ الكمية 10');
});

/* زر العود */
const c = document.getElementById('c');
/* عند الضغط على زر العود */
c.addEventListener('click', function() {
    /* عرض معلومات العود */
    alert('البراند Zeryab الموديل Zeryab Shami Classic السعر 450$ الكمية 8');
});

/* زر المعدات الموسيقية */
const d = document.getElementById('d');
/* عند الضغط على زر المعدات الموسيقية */
d.addEventListener('click', function() {

    /* عرض معلومات المعدات الموسيقية */
    alert('البراند Yamaha الموديل Yamaha U1 السعر 8,500$ الكمية 3');
});