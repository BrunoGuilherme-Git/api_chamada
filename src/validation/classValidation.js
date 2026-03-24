
export default function classValidation(teacherId){
    if(!teacherId || isNaN(teacherId))
        throw new Error ('Parâmetro de Id do professor inválido.')
}

export function classValidationRows(resp) {
    if (!resp || resp.length === 0) 
        throw new Error ("Nenhuma turma encontrada")
}