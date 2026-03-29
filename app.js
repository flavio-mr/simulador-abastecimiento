// Simulación de una base de datos de miembros (eventualmente vendrán del backend)
let members = [
    { id: 1, name: 'Ana Rodríguez', phone: '987654321', email: 'ana@example.com', aporte:2 },
   
];

let nextId = members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;
let editingMemberId = null; // Para saber si estamos editando o creando uno nuevo

// Referencias a elementos del DOM
const membersTableBody = document.getElementById('membersTableBody');
const addMemberBtn = document.getElementById('addMemberBtn');
const memberFormContainer = document.getElementById('memberFormContainer');
const memberForm = document.getElementById('memberForm');
const memberIdInput = document.getElementById('memberId');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const formTitle = document.getElementById('formTitle');
const cancelFormBtn = document.getElementById('cancelFormBtn');


// --- Funciones para la Gestión de Miembros ---

/**
 * Renderiza la lista de miembros en la tabla HTML.
 */
function renderMembersList() {
    membersTableBody.innerHTML = ''; // Limpiar la tabla antes de renderizar
    members.forEach(member => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${member.name}</td>
            <td>${member.phone}</td>
            <td>${member.email || 'N/A'}</td>
            
            <td class="actions">
                <button class="btn btn-sm btn-warning" onclick="editMember(${member.id})">Editar</button>
                <button class="btn btn-sm btn-warning" onclick="deleteMember(${member.id})">Eliminar</button>
            </td>
            <td>${member.aporte}</td>
        `;
        membersTableBody.appendChild(row);
    });
}

/**
 * Muestra el formulario para agregar un nuevo miembro.
 */
function showAddForm() {
    memberForm.reset(); // Limpiar el formulario
    memberIdInput.value = ''; // Asegurar que el ID esté vacío
    formTitle.textContent = 'Registrar';
    editingMemberId = null; // No estamos editando
    memberFormContainer.style.display = 'block'; // Mostrar el formulario
    addMemberBtn.style.display = 'none'; // Ocultar el botón de agregar
}

/**
 * Oculta el formulario de registro/edición.
 */
function hideForm() {
    memberFormContainer.style.display = 'none'; // Ocultar el formulario
    addMemberBtn.style.display = 'block'; // Mostrar el botón de agregar
}

/**
 * Lógica para guardar un miembro (nuevo o editado).
 */
function saveMember(event) {
    event.preventDefault(); // Prevenir el envío del formulario por defecto

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();

    if (!name || !phone) {
        alert('El nombre y el teléfono son obligatorios.');
        return;
    }

    if (editingMemberId) {
        // Estamos editando un miembro existente
        const memberIndex = members.findIndex(m => m.id === editingMemberId);
        if (memberIndex !== -1) {
            members[memberIndex] = { ...members[memberIndex], name, phone, email };
            alert('Miembro actualizado con éxito.');
        }
    } else {
        // Estamos agregando un nuevo miembro
        const newMember = {
            id: nextId++,
            name,
            phone,
            email
        };
        members.push(newMember);
        alert('Miembro agregado con éxito.');
    }

    renderMembersList(); // Volver a renderizar la lista
    hideForm(); // Ocultar el formulario
}

/**
 * Carga los datos de un miembro para editarlo.
 * @param {number} id - El ID del miembro a editar.
 */
function editMember(id) {
    const memberToEdit = members.find(member => member.id === id);
    if (memberToEdit) {
        nameInput.value = memberToEdit.name;
        phoneInput.value = memberToEdit.phone;
        emailInput.value = memberToEdit.email;
        memberIdInput.value = memberToEdit.id; // Guarda el ID para saber que estamos editando
        formTitle.textContent = 'Editar';
        editingMemberId = id; // Establece el ID del miembro que estamos editando
        memberFormContainer.style.display = 'block'; // Mostrar el formulario
        addMemberBtn.style.display = 'none'; // Ocultar el botón de agregar
    }
}

/**
 * Elimina un miembro de la lista.
 * @param {number} id - El ID del miembro a eliminar.
 */
function deleteMember(id) {
    if (confirm('¿Estás seguro de que quieres eliminar a este miembro?')) {
        members = members.filter(member => member.id !== id);
        renderMembersList();
        alert('Miembro eliminado con éxito.');
    }
}

// --- Event Listeners ---

// Cargar la lista de miembros al cargar la página
document.addEventListener('DOMContentLoaded', renderMembersList);

// Botón para mostrar el formulario de agregar miembro
addMemberBtn.addEventListener('click', showAddForm);

// Envío del formulario de miembro (agregar o editar)
memberForm.addEventListener('submit', saveMember);

// Botón para cancelar el formulario
cancelFormBtn.addEventListener('click', hideForm);