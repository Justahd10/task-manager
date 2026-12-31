/** 
 * @typedef {object} AppConfig
 * @property {"app"} category
 * @property {AppConfigContent} content
 */

/**
 * @typedef {object} AppConfigContent
 * @property {string} prefix
 * @property {BodyParserConfig} bodyParser
 */

/**
 * @typedef {object} BodyParserConfig
 * @property {import("body-parser").OptionsUrlencoded} urlencodedOptions
 * @property {import("body-parser").OptionsJson} [jsonOptions]
 */

/**
 * @typedef {object} ServerConfig
 * @property {"server"} category
 * @property {ServerConfigContent} content
 */

/**
 * @typedef {object} ServerConfigContent
 * @property {number} port
 * @property {string} host
 */

/**
 * @typedef {AppConfig | ServerConfig | "creds"} SystemConfig
 */

/**
 * @typedef {object} EnvData
 * @property {number} POSTGRES_PORT
 * @property {string} POSTGRES_HOST
 * @property {string} POSTGRES_DB
 * @property {string} POSTGRES_USER
 * @property {string} POSTGRES_PASS
 */

export {}