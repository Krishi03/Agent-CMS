// Type definitions for the application (using JSDoc comments for better IDE support)

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} email
 * @property {string} password
 * @property {'admin'} role
 */

/**
 * @typedef {Object} Agent
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {string} mobileNumber
 * @property {string} countryCode
 * @property {string} password
 * @property {Date} createdAt
 * @property {Task[]} assignedTasks
 */

/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} firstName
 * @property {string} phone
 * @property {string} notes
 * @property {string} assignedTo
 * @property {Date} assignedAt
 */

/**
 * @typedef {Object} CSVRow
 * @property {string} firstName
 * @property {string} phone
 * @property {string} notes
 */

/**
 * @typedef {Object} AuthContextType
 * @property {boolean} isAuthenticated
 * @property {User|null} user
 * @property {function(string, string): Promise<boolean>} login
 * @property {function(): void} logout
 */

/**
 * @typedef {Object} ApiResponse
 * @property {boolean} success
 * @property {*} [data]
 * @property {string} message
 */

export {};