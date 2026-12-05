import path from 'path'
import { pool } from '../lib/db'
import fs from'node:fs'
import { logger } from '../lib/logger'



const MIGRATION_DIR = path.join(process.cwd(), 'migrations')

const CREATE_MIGRATION_TABLE_SQL = `
 CREATE TABLE IF NOT EXISTS migrations (
     id SERIAL PRIMARY KEY,
     name VARCHAR(255) NOT NULL,
     executed_at TIMESTAMP NOT NULL DEFAULT NOW()
 );
`

type Migration = {
    name: string
}

function getMigrationFiles(): string[]{
    return fs.readdirSync(MIGRATION_DIR).filter((file:string)=> file.endsWith('.sql')).sort()
}

async function getExecutedMigrations(): Promise<string[]> {
    const result = await pool.query<Migration>(`SELECT name FROM migrations ORDER BY executed_at ASC`)
    return result.rows.map((row: Migration) => row.name)
}

async function executeMigration(file: string): Promise<void>{
    const filePath = fs.readFileSync(path.join(MIGRATION_DIR, file), 'utf8')
    const client = await pool.connect()

    try {

        //start a transaction
        await client.query('BEGIN')
        await client.query(filePath)
        await client.query('INSERT INTO migrations (name) VALUES ($1)', [file])
        await client.query('COMMIT')

        logger.info(`Migration ${file} executed successfully.`)

    } catch (error) {
        await client.query('ROLLBACK')
        throw error
    } finally {
        client.release()
    }
}

async function migrate(): Promise<void>{

    await pool.query(CREATE_MIGRATION_TABLE_SQL)
    const executed = new Set(await getExecutedMigrations())
    const pending = getMigrationFiles().filter((file: string) => !executed.has(file))

    if(pending.length === 0){
        logger.info('No pending migrations.')
    }

    for(const migration of pending){
        await executeMigration(migration)
    }

    logger.info(`Migrations completed. Total executed: ${pending.length}`)
}

async function run() {
  try {
    await migrate();
  } catch (error) {
    logger.error({ err: error }, 'Migration failed'); // ✅ { err: error } MUST come first
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

run();
