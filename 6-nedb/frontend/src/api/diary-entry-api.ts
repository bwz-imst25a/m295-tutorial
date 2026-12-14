/**
 * Declares the JSON type with all properties for a single diary entry object.
 */
export interface DiaryEntry {
    /** ID of the DiaryEntry. */
    _id?: string,

    /** Current user ID. */
    _userId?: string,

    /** A short title of the diary entry. */
    title: string,

    /** A description text. */
    text: string,

    /** Date as string (see new Date().toISOString()). */
    date?: string
}


/**
 * Gets all diary entries from the database.
 * @param token JWT token with authentication info.
 * @returns Returns all diary entries in the database.
 */
export async function getDiaryEntries(token: string): Promise<DiaryEntry[]> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/diary-entries`, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        method: 'GET'
    });
    
    if (request.ok || request.status === 304) {
        return (await request.json());
    }
    throw new Error(`HTTP ${request.status}: ${request.statusText}`, {cause: request.status});
}

/**
 * Gets the diary entry with the given id.
 * @param token JWT token with authentication info.
 * @param id ID of the diary entry to retrieve.
 * @returns Returns the diary entry associated to the given id.
 */
export async function getDiaryEntry(token: string, id: number): Promise<DiaryEntry> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/diary-entries/${id}`, {
        headers: {
            'Accept': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        method: 'GET'
    });
    const data = await request.json();
    return data;
}

/**
 * Stores a new diary entry into the database.
 * @param token JWT token with authentication info.
 * @param entry The diary entry object to be sent to the server.
 * @returns Returns the created diary entry.
 */
export async function addDiaryEntry(token: string, entry: DiaryEntry): Promise<DiaryEntry> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/diary-entries`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        method: 'POST',
        body: JSON.stringify(entry),
    });
    const data = await request.json();
    return data;
}

/**
 * Updates an existing diary entry in the database.
 * @param token JWT token with authentication info.
 * @param entry The diary entry object to be updated on the server.
 * @returns Returns the HTTP status code.
 */
export async function updateDiaryEntry(token: string, entry: DiaryEntry): Promise<number> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/diary-entries/${entry._id}`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        method: 'PUT',
        body: JSON.stringify(entry),
    });
    const data = request.status;
    return data;
}

/**
 * Removes an existing diary entry from the database.
 * @param token JWT token with authentication info.
 * @param id ID of the diary entry to be deleted.
 * @returns Returns the HTTP status code.
 */
export async function deleteDiaryEntry(token: string, id: string): Promise<number> {
    const request = await fetch(`${import.meta.env.VITE_APP_API_ROOT}/diary-entries/${id}`, {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        method: 'DELETE'
    });
    const data = request.status;
    return data;
}
