export default function Home() {
  return (<>
    <header><h1>API Definition</h1></header>
    <section>
        <header>
            <h2>Diary Entry API <code>/api/diary-entries</code></h2>
        </header>
        <p>To use the diary entry API, call <code>/api/diary-entries</code> with method POST, GET, DELETE, PUT.</p>
        <hr />
        <article>
            <header>
                <h4>Method: GET <code>api/diary-entries</code></h4>
            </header>
            <p>Returns all diary entreis stored in the database.</p>
            <p>Example:</p>
            <code>
                <pre>{`
async function getDiaryEntries() {
    const request = await fetch('http://localhost:3000/api/diary-entries/', {
        headers: {
            'Accept': 'application/json'
        },
        method: 'GET'
    });
    const data = await request.json();
    console.log(data);
}
                `}</pre>
            </code>
            <p>Returns:</p>
            <code>
                <pre>{`
[
    {
        "_id": "_59274223",
        "title": "Autumn walk by the lake",
        "text": "The leaves along the lakeshore were glowing orange. Had hot chestnuts on the bridge and watched the swans.",
        "date": "2026-09-13T21:24:53.3487137"
    },
    {
        "_id": "_69284632",
        "title": "name",
        "text": null,
        "date": null,
    },
    {
        "_id": "_25792804",
        "title": "Clocks went back",
        "text": "An extra hour of sleep! Spent it reading under a blanket with tea.",
        "date": "2026-10-25T21:24:53.3487137"
    }
]
                `}</pre>
            </code>
        </article>
        <hr />
        <article>
            <header>
                <h4>Method: GET <code>api/diary-entries/[id]</code></h4>
                <h5>where [id]: ID of the diary entries to retrieve.</h5>
            </header>
            <p>Returns the diary entries associated to the given id.</p>
            <p>Example:</p>
            <code>
                <pre>{`
async function getDiaryEntries() {
    const request = await fetch('http://localhost:3000/api/diary-entries/_59274223', {
        headers: {
            'Accept': 'application/json'
        },
        method: 'GET'
    });
    const data = await request.json();
    console.log(data);
}
                `}</pre>
            </code>
            <p>Returns:</p>
            <code>
                <pre>{`
{
    "_id": "_59274223",
    "title": "Autumn walk by the lake",
    "text": "The leaves along the lakeshore were glowing orange. Had hot chestnuts on the bridge and watched the swans.",
    "date": "2026-09-13T21:24:53.3487137"
}
                `}</pre>
            </code>
        </article>
        <hr />
        <article>
            <header>
                <h4>Method: POST <code>api/diary-entries</code></h4>
            </header>
            <p>Stores a new diary entries into the database.</p>
            <p>Example:</p>
            <code>
                <pre>{`
async function addDiaryEntry() {
    const request = await fetch('http://localhost:3000/api/diary-entries/', {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        method: 'POST',
        body: JSON.stringify( {
            "_id": "_59274223",
            "title": "Autumn walk by the lake Zurich",
            "text": "The leaves along the lakeshore were glowing orange. Had hot chestnuts on the bridge and watched the swans and ducks.",
            "date": "2026-09-13T21:24:53.3487137"
        } ),
    });
    const data = await request.json();
    console.log(data);
}
                `}</pre>
            </code>
            <p>Returns:</p>
            <code>
                <pre>{`
{
    "_id": "_59274223",
    "title": "Autumn walk by the lake Zurich",
    "text": "The leaves along the lakeshore were glowing orange. Had hot chestnuts on the bridge and watched the swans and ducks.",
    "date": "2026-09-13T21:24:53.3487137"
}
                `}</pre>
            </code>
        </article>
        <hr />
        <article>
            <header>
                <h4>Method: PUT <code>api/diary-entries/[id]</code></h4>
                <h5>where [id]: ID of the diary entry to be edited.</h5>
            </header>
            <p>Updates an existing diary entry in the database.</p>
            <p>Example:</p>
            <code>
                <pre>{`
async function updateDiaryEntry() {
    const request = await fetch('http://localhost:3000/api/diary-entries/_59274223', {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        method: 'PUT',
        body: JSON.stringify({ _id: '_59274223', title: 'New title', text: 'New text', date: '2026-08-20T18:31:35.294Z' }),
    });
    const data = request.status;
    console.log(data);
}
                `}</pre>
            </code>
            <p>Returns the HTTP status code: HTTP Code 204</p>
        </article>
        <hr />
        <article>
            <header>
                <h4>Method: DELETE <code>api/diary-entries/[id]</code></h4>
                <h5>where [id]: ID of the diary entry to be deleted.</h5>
            </header>
            <p>Removes an existing diary entry from the database.</p>
            <p>Example:</p>
            <code>
                <pre>{`
async function deleteDiaryEntry() {
    const request = await fetch('http://localhost:3000/api/diary-entries/_59274223', {
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        method: 'DELETE'
    });
    const data = request.status;
    console.log(data);
}
                `}</pre>
            </code>
            <p>Returns the HTTP status code: HTTP Code 204</p>
        </article>
    </section>
  </>);
}
