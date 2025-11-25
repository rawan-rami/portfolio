
const modal = document.getElementById('addUserModal');
const addUserBtn = document.getElementById('addUserBtn');
const closeBtns = document.querySelectorAll('.close-btn'); 
const saveUserBtn = document.getElementById('saveUserBtn');
const userNameInput = document.getElementById('userNameInput');
const userTableBody = document.getElementById('userTableBody');

// متغير لحفظ عدد الصفوف الحالية لتوليد رقم مستخدم جديد
let currentRowCount = userTableBody.rows.length;

// Modal فنكشن لاظهار
addUserBtn.onclick = function() {
    modal.style.display = "block";
    userNameInput.focus(); // تركيز على حقل الإدخال
}

// Modal عند الضغط ع زر الاغلاق يختفي 
closeBtns.forEach(btn => {
    btn.onclick = function() {
        modal.style.display = "none";
        userNameInput.value = ''; // مسح قيمة الإدخال عند الإغلاق
    }
});

//    Modal    عند الضغط خارج النافذة المنبثقة يتم اخفاء 
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
        userNameInput.value = '';
    }
}

// 4. وظيفة إضافة مستخدم جديد عند الضغط على زر "حفظ"
saveUserBtn.onclick = function() {
    const userName = userNameInput.value.trim();

    if (userName) {
        // زيادة عداد الصفوف
        currentRowCount++;
       
        // إنشاء صف جديد
        const newRow = userTableBody.insertRow();
       
        const col1 = newRow.insertCell(0);
        const col2 = newRow.insertCell(1);
        const col3 = newRow.insertCell(2);
        const col4 = newRow.insertCell(3);
        const col5 = newRow.insertCell(4);

        // انشاء بيانات وهمية
        col1.textContent = currentRowCount;
        col2.textContent = userName;
        col3.textContent = "كلمة المرور غير معروفة"; 
        col4.textContent = `user_${currentRowCount}@new.com`; 
        col5.textContent = "رقم جديد"; 

        // إخفاء المودال ومسح الحقل
        modal.style.display = "none";
        userNameInput.value = '';

    } else {
        alert("الرجاء إدخال اسم المستخدم.");
    }
}