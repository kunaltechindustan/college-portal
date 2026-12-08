import app from './app'
import db from './db'

const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 3000)

const start = async () => {
    await db.sync()

    const server = app.listen(port, host)
    await new Promise((resolve, reject) => {
        server.once('listening', resolve)
        server.once('error', reject)
    })

    console.log(`College Portal listening at http://${host}:${port}`)

    const shutdown = () => {
        server.close(async error => {
            if (error) {
                console.error('Server shutdown failed:', error)
                process.exitCode = 1
            }
            try {
                await db.close()
            } catch (closeError) {
                console.error('Database shutdown failed:', closeError)
                process.exitCode = 1
            }
        })
    }

    process.once('SIGINT', shutdown)
    process.once('SIGTERM', shutdown)
}

start().catch(async error => {
    console.error('Server startup failed:', error)
    process.exitCode = 1
    try {
        await db.close()
    } catch (closeError) {
        console.error('Database shutdown failed:', closeError)
        process.exitCode = 1
    }
})
