const fs = require('fs');
const path = require('path');
const db = require('./db');

const schemaPath = path.join(__dirname, 'schema.sql');
const schema = fs.readFileSync(schemaPath, 'utf8');

// Split by semicolon to get individual queries, filter empty ones
const queries = schema.split(';').filter(q => q.trim().length > 0);

async function runMigrations() {
    console.log('Running migrations...');
    for (const query of queries) {
        await new Promise((resolve, reject) => {
            db.query(query, (err) => {
                if (err) {
                    console.error('Error executing query:', err);
                    // Don't reject, just log (some might fail if exists)
                }
                resolve();
            });
        });
    }
    console.log('Migrations completed.');
    db.end();
    process.exit(0);
}

runMigrations();
