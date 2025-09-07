import Etudiant from "./etudiants.js";
let filterBySettigs = {
    'column' : 'note',
    'desc' : false
}
const displayEtudiants = async function(){
    return Etudiant.allEtudiants().then(function(response){
        response.sort((a,b) => {
            const isNumber = typeof a[filterBySettigs.column] === 'number';
            if(isNumber){
                if(filterBySettigs.desc){
                    return b[filterBySettigs.column] - a[filterBySettigs.column]
                }else{
                    return a[filterBySettigs.column] - b[filterBySettigs.column]
                }
            }else{
                 if(filterBySettigs.desc){
                    return b[filterBySettigs.column].localeCompare(a[filterBySettigs.column]) 
                }else{
                    return a[filterBySettigs.column].localeCompare(b[filterBySettigs.column])
                }
            }
            
        })
        return response.map(data=>{
        const {id,name,date,note} = data;
        const etudiant = new Etudiant(name,date,note)
        return `
        <tr>
            <td>${id}</td>
            <td>${etudiant.name}</td>
            <td>${etudiant.getAge()} ans</td>
            <td><span class="badge rounded-pill ${etudiant.isAdmis()? "text-bg-success": "text-bg-danger"}">${etudiant.note}/${Etudiant.MAX_NOTE}</span></td>
            <td><button class="btn btn-danger btn-sm delete" data-id=${id}>Supprimer</button></td>
        </tr>
        `
        });
    });
}
const renderEtudiants = function() {
    const body = document.querySelector('.liste-etudiants');
    displayEtudiants().then(data => {
        body.innerHTML = data.join("");
        init();
    });  
}
const deleteEtudiant = (id) => {
    Etudiant.deleteEtudiant(id);
}
const init = function() {
    const refreshButton = document.querySelector('#refresh');
    refreshButton.addEventListener('click', () => {
        renderEtudiants(); 
    });

    // ajouter un étudiant
    const addButton = document.querySelector('#add');
    addButton.addEventListener('click', (event) => {
        addEtudiant(event);
    });
    // Supprimer un étudiant
    const deleteButton = document.querySelectorAll('.delete');
    deleteButton.forEach((button) => {
        button.addEventListener('click',() => {
            deleteEtudiant(button.dataset.id);
        })
    });
}
renderEtudiants();
//ajouter un étudiant
const  addEtudiant = (event) => {
    event.preventDefault();
    const [name,date,note] = document.querySelectorAll('#name,#date,#note');
    const etudiant = new Etudiant(name.value,date.value,note.value)
    etudiant.addEtudiant();
}
