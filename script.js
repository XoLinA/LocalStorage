const form = document.forms['add-user'];
const firstnameInp = form.elements['firstname'];
const surnameInp = form.elements['surname'];
const studentListDiv = document.querySelector('#student-list');

const addBtn = document.querySelector('.btn-add');
const searchInp = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');

let studentListArr = [];
let editIndex = -1;

function getStorage(){
    studentListArr = JSON.parse(localStorage.getItem('studentList')) || [];
    searchInp.value = localStorage.getItem('studentSearch') || '';
    sortSelect.value = localStorage.getItem('studentSort') || 'none';
    showStudents();
}

function saveStorage(){
    localStorage.setItem('studentList', JSON.stringify(studentListArr));
}

function showStudents(){

    let students = [...studentListArr];
    let search = searchInp.value.trim().toLowerCase();

    students = students.filter(student =>
        student.firstname.toLowerCase().includes(search) ||
        student.surname.toLowerCase().includes(search)
    );

    if(sortSelect.value === 'asc')
    {
        students.sort((a, b) => a.surname.localeCompare(b.surname));
    } else if(sortSelect.value === 'desc')
        {
        students.sort((a, b) => b.surname.localeCompare(a.surname));
        }


    studentListDiv.innerHTML = '';
    students.forEach(student => {

        let row = document.createElement('div');
        row.className = 'row';
        row.dataset.index = studentListArr.indexOf(student);

        row.innerHTML = `
            <div class="firstname"></div>
            <div class="surname"></div>
            <button class="edit">Edit</button>
            <button class="remove">Remove</button>`;

        row.querySelector('.firstname').textContent = student.firstname;
        row.querySelector('.surname').textContent = student.surname;
        studentListDiv.appendChild(row);
    });
}

function clearField(){
    form.reset();
    firstnameInp.focus();
    editIndex = -1;
    addBtn.textContent = 'Add';
}

function getInfo(e){
    e.preventDefault();
    let student = {
        firstname: firstnameInp.value.trim(),
        surname: surnameInp.value.trim()
    };

    if(!student.firstname || !student.surname) return;

    if(editIndex === -1){
        studentListArr.push(student);
    } else {
        studentListArr[editIndex] = student;
    }

    saveStorage();
    clearField();
    showStudents();
}

function studentAction(e){
    let row = e.target.closest('.row');
    if(!row) return;
    let index = Number(row.dataset.index);

    if(e.target.classList.contains('remove')){

        studentListArr.splice(index, 1);
        if(editIndex === index)
        {
            clearField();
        } else if(editIndex > index)
            {
              editIndex--;
            }
        saveStorage();
        showStudents();
    }

    if(e.target.classList.contains('edit')){
        firstnameInp.value = studentListArr[index].firstname;
        surnameInp.value = studentListArr[index].surname;
        editIndex = index;
        addBtn.textContent = 'Save';
        firstnameInp.focus();
    }
}


getStorage();
form.addEventListener('submit', getInfo);
studentListDiv.addEventListener('click', studentAction);
searchInp.addEventListener('input', () => 
{
    localStorage.setItem('studentSearch', searchInp.value);
    showStudents();
});

sortSelect.addEventListener('change', () => {
    localStorage.setItem('studentSort', sortSelect.value);
    showStudents();
});
