import app from '../app'
const { assert } = require('chai')

describe('Local API', () => {
    let server
    let baseUrl

    before(done => {
        server = app.listen(0, '127.0.0.1', () => {
            baseUrl = `http://127.0.0.1:${server.address().port}`
            done()
        })
    })

    after(done => {
        server.close(done)
    })

    it('serves the dashboard at the root', async () => {
        const response = await fetch(`${baseUrl}/`)
        const body = await response.text()

        assert.equal(response.status, 200)
        assert.include(response.headers.get('content-type'), 'text/html')
        assert.include(body, 'College Portal')
    })

    it('serves the dashboard assets', async () => {
        const [styles, script] = await Promise.all([
            fetch(`${baseUrl}/styles.css`),
            fetch(`${baseUrl}/dashboard.js`)
        ])

        assert.equal(styles.status, 200)
        assert.equal(script.status, 200)
    })

    it('serves Swagger UI and the OpenAPI specification', async () => {
        const [docsResponse, specResponse] = await Promise.all([
            fetch(`${baseUrl}/docs/`),
            fetch(`${baseUrl}/openapi.json`)
        ])
        const docs = await docsResponse.text()
        const spec = await specResponse.json()

        assert.equal(docsResponse.status, 200)
        assert.include(docs, 'College Portal API Docs')
        assert.equal(specResponse.status, 200)
        assert.equal(spec.openapi, '3.0.3')
        assert.isDefined(spec.paths['/health'].get)
    })

    it('reports the database connection health', async () => {
        const response = await fetch(`${baseUrl}/health`)
        const body = await response.json()

        assert.equal(response.status, 200)
        assert.equal(body.status, 'ok')
        assert.equal(body.database, 'connected')
    })

    it('returns 404 for unknown routes', async () => {
        const response = await fetch(`${baseUrl}/missing`)

        assert.equal(response.status, 404)
    })
})
