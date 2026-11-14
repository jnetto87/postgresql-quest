/**
 * Compara o resultado da query do estudante com o resultado da query de
 * referência (gabarito). Duas consultas SQL diferentes podem ser
 * equivalentes — por isso comparamos os DADOS retornados, não o texto.
 *
 * Regras:
 * - Valores são comparados célula a célula, ignorando o nome da coluna
 *   (então "SELECT nome AS cliente" bate com "SELECT nome").
 * - A ordem das LINHAS só importa se a query de referência usa ORDER BY.
 * - A ordem das COLUNAS importa (reflete o que foi pedido no enunciado).
 * - Números e strings numéricas são normalizados antes de comparar.
 */

function normalizeCell(value) {
    if (value === null || value === undefined) return 'NULL';
    if (typeof value === 'number') return trimNumber(value);
    if (typeof value === 'string') {
        const asNum = Number(value);
        if (value.trim() !== '' && !Number.isNaN(asNum)) return trimNumber(asNum);
        return value.trim();
    }
    return String(value);
}

function trimNumber(n) {
    return Number(n).toString();
}

function rowToArray(row) {
    return Object.values(row).map(normalizeCell);
}

export function compareResults(studentRows, referenceRows, referenceSql) {
    if (!Array.isArray(studentRows) || !Array.isArray(referenceRows)) {
        return { match: false, reason: 'Resultado inválido.' };
    }

    if (studentRows.length !== referenceRows.length) {
        return {
            match: false,
            reason: `Esperado ${referenceRows.length} linha(s), mas sua consulta retornou ${studentRows.length}.`,
        };
    }

    const studentArr = studentRows.map(rowToArray);
    const referenceArr = referenceRows.map(rowToArray);

    if (studentArr.length > 0 && studentArr[0].length !== referenceArr[0].length) {
        return {
            match: false,
            reason: `Esperado ${referenceArr[0].length} coluna(s), mas sua consulta retornou ${studentArr[0].length}.`,
        };
    }

    const orderMatters = /order\s+by/i.test(referenceSql);

    if (orderMatters) {
        const ok = studentArr.every((row, i) => arraysEqual(row, referenceArr[i]));
        return ok
            ? { match: true }
            : { match: false, reason: 'Os dados batem, mas a ordem das linhas não é a esperada. Revise o ORDER BY.' };
    }

    const studentSorted = [...studentArr].map((r) => r.join('\u0001')).sort();
    const referenceSorted = [...referenceArr].map((r) => r.join('\u0001')).sort();
    const ok = arraysEqual(studentSorted, referenceSorted);
    return ok ? { match: true } : { match: false, reason: 'Os dados retornados não correspondem ao esperado.' };
}

function arraysEqual(a, b) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => v === b[i]);
}