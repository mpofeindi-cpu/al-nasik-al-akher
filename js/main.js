// ===== Task 1 - حركات البورتفوليو بتاعتك =====
const roles=["I'm a Developer","I'm a Designer","I'm a 3D Designer","Future Full Stack","Creative Founder"];let i=0,j=0,del=false;
function type(){const el=document.getElementById('typed');if(!el)return;const cur=roles[i];if(!del){el.textContent=cur.slice(0,++j);if(j===cur.length){del=true;setTimeout(type,1500);return}}else{el.textContent=cur.slice(0,--j);if(j===0){del=false;i=(i+1)%roles.length}}setTimeout(type,del?35:85);}type();
document.addEventListener('DOMContentLoaded',()=>{
  const anims=document.querySelectorAll('.anim');
  anims.forEach(a=>a.classList.add('hidden'));
  setTimeout(()=>{
    const obs=new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.remove('hidden');
          e.target.classList.add('show');
          e.target.querySelectorAll('.fill').forEach(b=>b.style.width=b.dataset.w);
        }
      });
    },{threshold:0.15});
    anims.forEach(a=>obs.observe(a));
    document.querySelectorAll('#home .anim').forEach(a=>{a.classList.remove('hidden');a.classList.add('show')});
    document.querySelectorAll('.fill').forEach(b=>{
      const o2=new IntersectionObserver((es)=>{
        es.forEach(en=>{if(en.isIntersecting) en.target.style.width=en.target.dataset.w})
      },{threshold:0.5});
      o2.observe(b);
    });
  },100);
});

// ===== Task 3 - الخطوة 2: الكلاس بتاع Task 2 + الكبسلة =====
class Student {
    #id;
    #name;
    #grades;
    #attendance;

    constructor(id, name, grades, attendance) {
        this.#id = id;
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

    get id() { return this.#id; }

    get name() { return this.#name; }
    set name(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("اسم الطالب مطلوب، لا تترك الحقل فارغاً");
        }
        this.#name = String(value).trim();
    }

    get grades() { return this.#grades; }
    set grades(value) {
        for (let g of value) {
            if (g === "" || g === null || g === undefined) {
                throw new Error("لا تترك أي درجة فارغة");
            }
            g = Number(g);
            if (g < 0 || g > 100) {
                throw new Error("الدرجة يجب أن تكون بين 0 و 100");
            }
        }
        this.#grades = value.map(Number);
    }

    get attendance() { return this.#attendance; }
    set attendance(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("نسبة الحضور مطلوبة، لا تترك الحقل فارغاً");
        }
        value = Number(value);
        if (value < 0 || value > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100");
        }
        this.#attendance = value;
    }

    // نفس دوال Task 2 بتاعتك بالظبط
    getAverage() {
        let sum = this.#grades.reduce(function (acc, grade) {
            return acc + grade;
        }, 0);
        return sum / this.#grades.length;
    }

    getGrade(avg) {
        if (avg >= 90) {
            return "A";
        } else if (avg >= 80) {
            return "B";
        } else if (avg >= 70) {
            return "C";
        } else if (avg >= 60) {
            return "D";
        } else if (avg >= 50) {
            return "E";
        } else {
            return "F";
        }
    }

    getResult() {
        let avg = this.getAverage();
        if (avg >= 50 && this.#attendance >= 75) {
            return "ناجح";
        } else {
            return "يحتاج مراجعة";
        }
    }
}

// ===== الخطوة 3: DOM + Try/Catch =====
// مصفوفة الطلاب - بدأنا بيها ببيانات Task 2 بتاعتك
let studentsList =[];
let nextId = 1;

let nameInput = document.getElementById("studentName");
let grade1Input = document.getElementById("grade1");
let grade2Input = document.getElementById("grade2");
let grade3Input = document.getElementById("grade3");
let attendanceInput = document.getElementById("attendance");
let addBtn = document.getElementById("addBtn");
let rafaBtn = document.getElementById("rafaBtn");
let errorBox = document.getElementById("errorBox");
let studentsListBox = document.getElementById("studentsListBox");
let reportBox = document.getElementById("reportBox");

function renderStudents() {
    studentsListBox.innerHTML = "";
    studentsList.forEach(function(student) {
        let avg = student.getAverage();
        studentsListBox.innerHTML += `<div class="border-bottom py-2">✅ <b>${student.name}</b> - المتوسط: ${avg.toFixed(2)} - التقدير: ${student.getGrade(avg)} - النتيجة: ${student.getResult()} - الحضور: ${student.attendance}%</div>`;
    });
}
renderStudents();

addBtn.onclick = function () {
    try {
        errorBox.innerHTML = "";

        let newStudent = new Student(
            nextId++,
            nameInput.value,
            [grade1Input.value, grade2Input.value, grade3Input.value],
            attendanceInput.value
        );

        studentsList.push(newStudent);
        renderStudents();

        nameInput.value = "";
        grade1Input.value = "";
        grade2Input.value = "";
        grade3Input.value = "";
        attendanceInput.value = "";

    } catch (error) {
        errorBox.innerHTML = `❌ ${error.message}`;
    }
};

// ===== الخطوة 4: لجنة الرأفة =====
rafaBtn.onclick = function () {
    // Filter: المتعثرين من 40 لـ 49 - زي Task 2 بالظبط
    let struggling = studentsList.filter(function (student) {
        let avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    // Map: +5 رأفة
    let afterRafa = struggling.map(function (student) {
        let oldAvg = student.getAverage();
        return {
            name: student.name,
            oldAverage: oldAvg,
            newAverage: oldAvg + 5
        };
    });

    // Reduce: المتوسط العام بعد الرأفة + منع القسمة على صفر
    let total = afterRafa.reduce(function (acc, student) {
        return acc + student.newAverage;
    }, 0);

    let finalAverage = 0;
    if (afterRafa.length > 0) {
        finalAverage = total / afterRafa.length;
    }

    // الطباعة بـ Template Literals ${}
    reportBox.innerHTML = `
        <p><b>عدد الطلاب المتعثرين:</b> ${struggling.length}</p>
        <p><b>أسمائهم:</b> ${struggling.length > 0 ? struggling.map(s => s.name).join(" - ") : "لا يوجد طلاب متعثرين"}</p>
        <p><b>المتوسط العام لدرجاتهم بعد التعديل:</b> ${finalAverage.toFixed(2)}</p>
    `;
};