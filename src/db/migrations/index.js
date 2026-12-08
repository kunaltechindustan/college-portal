import db from '../'

const FgGreen = '\x1b[32m'
const FgWhite = '\x1b[37m'

db.sync()
    .then(() => {
        console.log(FgGreen, '\nMigration Successful!', FgWhite)
    })
    .catch(err => {
        console.error('Migration failed:', err)
        process.exitCode = 1
    })
    .then(() => db.close())
    .catch(err => {
        console.error('Database shutdown failed:', err)
        process.exitCode = 1
    })