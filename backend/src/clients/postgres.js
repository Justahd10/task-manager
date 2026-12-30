// @ts-check
import { Pool } from "pg";

/**
 * @typedef {object} PostgresClientConfig
 * @property {string} port
 * @property {string} host
 * @property {string} database
 * @property {string} user
 * @property {string} pass
 */

export class PostgresClient {
  #databaseUrl

  /** @param {string} databaseUrl */
  constructor(databaseUrl) {
    this.#databaseUrl = databaseUrl;
    this.pool = null;
  }

  connect() {
    this.pool = new Pool({
      connectionString: this.#databaseUrl
    });
  }

  close() {

  }
}

/** @param {PostgresClientConfig} config */
export default function createPostgresClient({
  port, host, database, user, pass
}) {
  const databaseUrl = `postgresql://${user}:${pass}@${host}:${port}/${database}`;
  const client = new PostgresClient(databaseUrl);

  return client
}