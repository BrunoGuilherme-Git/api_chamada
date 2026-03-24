export default function studentsValidation(idClass, idDiscipline) {

    if (!idClass || isNaN(idClass)) 
        throw new Error("Id da turma inválido.");
    
    if (!idDiscipline || isNaN(idDiscipline)) 
        throw new Error("Id da disciplina inválido.");

}

export function studentsValidationRows(resp) {

    if (!resp || resp.length === 0) 
        throw new Error("Nenhum aluno encontrado para a turma e disciplina informadas.");
    
}