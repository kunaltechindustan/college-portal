const openApiSpec = {
    openapi: '3.0.3',
    info: {
        title: 'College Portal API',
        version: '1.0.0',
        description: 'Local API documentation for the College Portal backend.'
    },
    servers: [
        {
            url: '/',
            description: 'Current local server'
        }
    ],
    tags: [
        {
            name: 'System',
            description: 'Service status and health checks'
        }
    ],
    paths: {
        '/health': {
            get: {
                tags: ['System'],
                summary: 'Check API and database health',
                operationId: 'getHealth',
                responses: {
                    '200': {
                        description: 'The application can connect to its database.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/HealthResponse'
                                },
                                example: {
                                    status: 'ok',
                                    database: 'connected'
                                }
                            }
                        }
                    },
                    '503': {
                        description: 'The application cannot connect to its database.',
                        content: {
                            'application/json': {
                                schema: {
                                    $ref: '#/components/schemas/HealthResponse'
                                },
                                example: {
                                    status: 'error',
                                    database: 'unavailable'
                                }
                            }
                        }
                    }
                }
            }
        }
    },
    components: {
        schemas: {
            HealthResponse: {
                type: 'object',
                required: ['status', 'database'],
                properties: {
                    status: {
                        type: 'string',
                        enum: ['ok', 'error']
                    },
                    database: {
                        type: 'string',
                        enum: ['connected', 'unavailable']
                    }
                }
            }
        }
    }
}

export default openApiSpec
