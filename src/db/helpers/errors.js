export class NullParamError extends Error {
    constructor(message = '') {
        super(message)
        this.name = 'NullParamError'
    }
}

export class GenericError extends Error {
    constructor(name, message = '') {
        super(message)
        this.name = name || 'GenericError'
    }
}

export default (name) => {
    return class extends GenericError {
        constructor(message = '') {
            super(name, message)
        }
    }
}