import pgy from 'pg';


export const pool = new pgy.Pool({
    user: 'horus',
    host: 'localhost',
    password: 'miclave',
    database: 'horusrh',
    port: 5432
})
