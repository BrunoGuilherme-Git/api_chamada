import * as bd from '../repository/studentsRepository.js';
import { studentsValidationRows } from '../validation/studentsValidation.js';

export async function consultStudents(idClass, idDiscipline) {

    const resp = await bd.consultStudents(idClass, idDiscipline);

    if (!resp) {
        throw new Error('Erro ao consultar alunos.');
    }

    studentsValidationRows(resp);
    
    return resp;

}