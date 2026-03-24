import * as bd from "../repository/classRepository.js"
import { classValidationRows } from "../validation/classValidation.js"

export async function consultClasses(teacherId){
    
    const resp = await bd.consultClasses(teacherId)
    
    if(!resp)
        throw new Error ('Erro ao executar.')

    classValidationRows(resp)

    return resp
}