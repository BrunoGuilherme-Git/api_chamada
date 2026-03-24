import con from "./connection.js";

export async function consultStudents (idClass, idDiscipline) {
    const command = `
        SELECT 
            T.ID_TURMA,
            T.NM_TURMA,
            D.ID_DISCIPLINA,
            D.NM_DISCIPLINA,
            A.ID_ALUNO,
            A.NM_ALUNO,
            TA.NR_CHAMADA,
            TA.CD_RA,
            TA.TP_STATUS,
            TA.BT_ATIVO,
            TA.BT_PERMISSAO_ATRASO,
            TA.DS_OBSERVACAO
        FROM TB_TURMA_ALUNO AS TA
        INNER JOIN TB_ALUNO AS A ON A.ID_ALUNO = TA.ID_ALUNO
        INNER JOIN TB_TURMA AS T ON T.ID_TURMA = TA.ID_TURMA
        INNER JOIN TB_DIARIO_FREQUENCIA_AUTO AS DF ON DF.ID_TURMA_ALUNO = TA.ID_TURMA_ALUNO
        INNER JOIN TB_DISCIPLINA AS D ON D.ID_DISCIPLINA = DF.ID_DISCIPLINA
        WHERE T.ID_TURMA = @IDCLASS
        AND D.ID_DISCIPLINA = @IDDISCIPLINE
        ORDER BY A.NM_ALUNO
    `
    const resp = await con
        .request()
        .input("idclass", idClass)
        .input("iddiscipline", idDiscipline)
        .query(command)

    return resp.recordset
}