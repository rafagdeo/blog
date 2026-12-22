export async function createUser(dataUser){
    const response = await fetch('/api/create-user', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataUser)
    });

    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message || `Erro HTTP ${response.status}`)
    }

    return data.message
}