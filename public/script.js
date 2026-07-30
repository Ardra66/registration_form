let student =[];
let editId = null;
let nextId =1;

const form = document.getElementById("studentForm")
const tbody = document.getElementById("studentBody")


const nameInput = document.getElementById("name")
const emailInput = document.getElementById("email")
const courseInput = document.getElementById("course")
const ageInput = document.getElementById("age")

const searchInput = document.getElementById("search")
const filterCourse = document.getElementById("filterCourse")
const sortSelect = document.getElementById("sort")

const total = document.getElementById("total")
const active = document.getElementById("active")
const inactive = document.getElementById("inactive")

const table = document.getElementById("studentTable")
const emptyState = document.getElementById("emptyState")

function clearErrors(){
    document.getElementById("nameError").innerText ="";
    document.getElementById("emailError").innerText ="";
    document.getElementById("courseError").innerText ="";
    document.getElementById("ageError").innerText ="";
    
}

function validate(){
    let valid = true;

    if(nameInput.ariaValueMax.trim() === ""){
        document.getElementById("nameError").innerHTML ="Name required"
        valid= false
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailRegex.test(emailInput.value)){
        document.getElementById("emailError").innerText ="Invalid Email"
        valid = false
    }

    if(courseInput.value === ""){
        document.getElementById("courseError").innerText ="Select Course"
        valid = false
    }

    const age = Number(ageInput.value);

    if(age < 18 || age > 60){
        document.getElementById("ageError").innerText = "Age must have been 18 t0 60"
        valid= false'
    }
        return valid;
}

form.addEventListener("submit", function(e){
    e.preventDefault();

    if(!validate()) return;
    const student ={
        id: editId? editId:nextId++,
        name:nameInput.value.trim(),
        email:emailInput.value.trim(),
        course:courseInput.value,
        age:Number(ageInput.value),
        status: "Active"
    };

    if (editId){
        const index = students.findIndex(s => s.id === editId);
        student.status = students[index].status;
        student[index]=student;
        editId=null;
    }else{
        student.push(student)
    }

    form.reset()
    displayStudents
});


function displayStudents(){
    tbody.innerHTML="";
    let filtered = [...students]
    if(searchInput.value !==""){
        const text = searchInput.value.toLowercase();

        filtered = filtered.filter(s =>
            s.name.toLowercase().includes(text)||
            s.email.toLowercase().includes(text)
        )
    }

    if (filterCourse.value !== "All"){
        filtered = filtered.filter(s =>
            s.course === filterCourse.value
        )
    }

    switch (sortSelect.value){
        case "nameAsc" :
        filtered.sort((a,b)=> a.name.localCompare(b.name))
        break;

        case "nameDesc":
        filtered.sort((a,b)=> b.name.localCompare(a.name) )
        break;

        case "ageAsc":
            filtered.sort((a,b)=> a.age - b.age)
            break;

            case "ageDesc":
                filtered.sort((a,b) => b.age - a.age)
                break
    }
    if(filtered.length === 0){
        table.style.display ="none"
        emptyState.style.display="block"
    }else{
        table.style.display="table"
        emptyState.style.display="block"
    }

    filtered.forEach(student =>{
        tbody.innerHTML +=`
        <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>${student.age}</td>
        
        
        <td>
        <button onClick="toggleStatus(${student.id})">
        ${student.status}
        </button>
        </td>
        
        </tr>`
    })
    updateStats()
}

function updateStats(){
    total.innerText = students.length;

    active.innerText =
            students.filter(s => s.status === "Active").length;
    inactive.innerText =
             students.filter(s => s.status === "Inactive").length;
}

function editStudent(id) {

    const student = students.find(s => s.id === id);

    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;
    ageInput.value = student.age;

    editId = id;
}

function deleteStudent(id) {

    if (confirm("Are you sure you want to delete this student?")) {

        students = students.filter(s => s.id !== id);

        displayStudents();
    }
}

function toggleStatus(id) {

    const student = students.find(s => s.id === id);

    if (student.status === "Active") {
        student.status = "Inactive";
    } else {
        student.status = "Active";
    }

    displayStudents();
}

document.getElementById("resetBtn").addEventListener("click", function () {

    form.reset();
    clearErrors();
    editId = null;
});

searchInput.addEventListener("keyup", displayStudents);

filterCourse.addEventListener("change", displayStudents);

sortSelect.addEventListener("change", displayStudents);

displayStudents();