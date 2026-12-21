function stringValid(string) {
    const getString = string;

    if (typeof getString !== 'string' || getString === null || getString === undefined) {
        const error = new Error('O campo precisa ser um texto válido');
        error.status = 400;
        throw error;
    }

    const trimmedString = getString.trim();

    if (trimmedString === '') {
        const error = new Error('O campo não pode ficar vazio');
        error.status = 400;
        throw error;
    }

    return trimmedString;
}

module.exports = stringValid