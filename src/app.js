import express from 'express'
import path from 'path'
import swaggerUi from 'swagger-ui-express'
import db from './db'
import openApiSpec from './openapi'

const app = express()

app.use(express.static(path.join(__dirname, 'public')))

app.get('/openapi.json', (req, res) => {
    res.json(openApiSpec)
})

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec, {
    customSiteTitle: 'College Portal API Docs',
    explorer: true
}))

app.get('/health', async (req, res) => {
    try {
        await db.authenticate()
        res.json({ status: 'ok', database: 'connected' })
    } catch (error) {
        console.error('Database health check failed:', error)
        res.status(503).json({ status: 'error', database: 'unavailable' })
    }
})

app.use((req, res) => {
    res.status(404).json({ error: 'Not found' })
})

export default app
