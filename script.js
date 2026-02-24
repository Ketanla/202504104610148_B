function login() {
   
    window.location.href = "dashboard.html";
}

function addSubject() {
    const form = document.getElementById('subjectForm');
    const table = document.getElementById('subjectsTable');

    const inputs = form.querySelectorAll('input');
    const newRow = document.createElement('tr');

    inputs.forEach(input => {
        const td = document.createElement('td');
        td.textContent = input.value;
        newRow.appendChild(td);
        input.value = ''; 
    });

    table.appendChild(newRow);
}