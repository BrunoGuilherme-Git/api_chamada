import { Router } from "express";
import studentsValidation from "../validation/studentsValidation.js";
import { consultStudents } from "../service/studentsService.js";

const endpoints = Router();

endpoints.get('/alunos/:idClass/:idDiscipline', async (req, resp) => {
    try {
        const { idClass, idDiscipline } = req.params;
        studentsValidation(idClass, idDiscipline);
        const response = await consultStudents(idClass, idDiscipline);
        resp.send({
            response: response
        });
    } catch (err) {
        resp.status(400).send(
            createError(err, resp.statusCode)  
        )
    }
})

export default endpoints;