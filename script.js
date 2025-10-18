class Aluno {
    constructor(id, name, age, course, finalGrade) {
        this.id = id;
        this.name = name;
        this.age = age;
        this.course = course;
        this.finalGrade = finalGrade;
    }
    isAprovado() {
        return this.finalGrade >= 7;
    }
    toString() {
        return `ID: ${this.id}, Nome: ${this.name}, Idade: ${this.age}, Curso: ${this.course}, Nota: ${this.finalGrade}`;
    }
}

let students = [];
let currentId = 0;

const form = document.getElementById('student-form');
const studentIdInput = document.getElementById('student-id');
const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const courseInput = document.getElementById('course');
const finalGradeInput = document.getElementById('final-grade');
const studentTableBody = document.querySelector('#student-table tbody');

// Função para renderizar/atualizar a tabela de alunos
function renderTable() {
    studentTableBody.innerHTML = '';

    students.forEach(student => {
        const row = document.createElement('tr');
        if (student.isAprovado()) {
            row.classList.add('approved');
        }

        // --- MUDANÇA EXERCÍCIO 3: onclick removido daqui ---
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>${student.finalGrade}</td>
            <td>
                <button class="edit-btn" data-id="${student.id}">Editar</button>
                <button class="delete-btn" data-id="${student.id}">Excluir</button>
            </td>
        `;
        studentTableBody.appendChild(row);
    });

    // --- NOVO - EXERCÍCIO 3: Adicionando escutadores de eventos ---
    // Adiciona listener para todos os botões de editar
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', function() { // Função anônima
            const id = this.getAttribute('data-id');
            editStudent(parseInt(id));
        });
    });

    // Adiciona listener para todos os botões de excluir
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() { // Função anônima
            const id = this.getAttribute('data-id');
            deleteStudent(parseInt(id));
        });
    });
}

function editStudent(id) {
    const student = students.find(s => s.id === id);
    if (student) {
        studentIdInput.value = student.id;
        nameInput.value = student.name;
        ageInput.value = student.age;
        courseInput.value = student.course;
        finalGradeInput.value = student.finalGrade;
        form.querySelector('button').textContent = 'Atualizar';
    }
}

function deleteStudent(id) {
    // A função dentro do filter já é uma arrow function, conforme requisito
    students = students.filter(student => student.id !== id);
    
    // --- MUDANÇA EXERCÍCIO 3: Adicionando alerta ---
    alert('Aluno excluído com sucesso!');
    
    renderTable();
}

form.addEventListener('submit', function(event) {
    event.preventDefault();

    const id = studentIdInput.value;
    const name = nameInput.value;
    const age = parseInt(ageInput.value);
    const course = courseInput.value;
    const finalGrade = parseFloat(finalGradeInput.value);

    if (id) {
        const student = students.find(s => s.id == id);
        if (student) {
            student.name = name;
            student.age = age;
            student.course = course;
            student.finalGrade = finalGrade;
            // --- MUDANÇA EXERCÍCIO 3: Adicionando alerta ---
            alert('Aluno atualizado com sucesso!');
        }
    } else {
        const newStudent = new Aluno(++currentId, name, age, course, finalGrade);
        students.push(newStudent);
        // --- MUDANÇA EXERCÍCIO 3: Adicionando alerta ---
        alert('Aluno cadastrado com sucesso!');
    }

    form.reset();
    studentIdInput.value = '';
    form.querySelector('button').textContent = 'Cadastrar';
    renderTable();
});

renderTable();

// --- INÍCIO DA LÓGICA DO EXERCÍCIO 4 ---

// Selecionando os novos elementos
const reportOutput = document.getElementById('report-output');
const btnApproved = document.getElementById('btn-approved');
const btnAvgGrade = document.getElementById('btn-avg-grade');
const btnAvgAge = document.getElementById('btn-avg-age');
const btnSortName = document.getElementById('btn-sort-name');
const btnCountCourse = document.getElementById('btn-count-course');

// 1. Listar alunos aprovados (notaFinal >= 7)
btnApproved.addEventListener('click', () => {
    const approvedStudents = students
        .filter(student => student.isAprovado()) // Usa filter e nosso método de classe
        .map(student => student.name); // Pega apenas os nomes

    reportOutput.innerHTML = `<h3>Alunos Aprovados:</h3> <p>${approvedStudents.join(', ')}</p>`;
});

// 2. Calcular e exibir a média das notas finais
btnAvgGrade.addEventListener('click', () => {
    if (students.length === 0) {
        reportOutput.innerHTML = `<p>Não há alunos cadastrados para calcular a média.</p>`;
        return;
    }
    const totalGrades = students.reduce((sum, student) => sum + student.finalGrade, 0);
    const averageGrade = totalGrades / students.length;
    
    reportOutput.innerHTML = `<h3>Média das Notas Finais:</h3> <p>${averageGrade.toFixed(2)}</p>`;
});

// 3. Calcular e exibir a média das idades
btnAvgAge.addEventListener('click', () => {
    if (students.length === 0) {
        reportOutput.innerHTML = `<p>Não há alunos cadastrados para calcular a média.</p>`;
        return;
    }
    const totalAge = students.reduce((sum, student) => sum + student.age, 0);
    const averageAge = totalAge / students.length;

    reportOutput.innerHTML = `<h3>Média das Idades:</h3> <p>${averageAge.toFixed(1)}</p>`;
});

// 4. Listar os nomes dos alunos em ordem alfabética (FORMATO CORRIGIDO)
btnSortName.addEventListener('click', () => {
    const sortedNames = students
        .map(student => student.name)
        .sort();

    // Mapeia cada nome para uma tag <p> e depois junta tudo em uma única string HTML
    const nameElements = sortedNames.map(name => `<p>${name}</p>`).join('');

    reportOutput.innerHTML = `<h3>Nomes em Ordem Alfabética:</h3>${nameElements}`;
});

// 5. Mostrar a quantidade de alunos por curso
btnCountCourse.addEventListener('click', () => {
    const courseCount = students.reduce((count, student) => {
        // Se o curso ainda não existe no objeto 'count', inicializa com 0
        if (!count[student.course]) {
            count[student.course] = 0;
        }
        // Incrementa a contagem para o curso do aluno atual
        count[student.course]++;
        return count;
    }, {}); // O {} inicializa o 'count' como um objeto vazio

    let reportHTML = '<h3>Quantidade de Alunos por Curso:</h3>';
    for (const course in courseCount) {
        reportHTML += `<p><b>${course}:</b> ${courseCount[course]} aluno(s)</p>`;
    }
    
    reportOutput.innerHTML = reportHTML;
});

// --- FIM DA LÓGICA DO EXERCÍCIO 4 ---