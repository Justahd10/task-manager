// @ts-check
const clientErrCodes = {
  'TASK_NOT_FOUND': 404,
  'TITLE_REQUIRED': 400,
  'TASK_ID_REQUIRED': 404
}

/**
 * @typedef {object} ClientError
 * @property {keyof typeof clientErrCodes} code
 * @property {object[] | string[] | string | number} [items]
 */

export default class ClientSideError extends Error {
  /**
   * @param {ClientError} param0 
   */
  constructor({code, items}) {
    super(code);

    this.name = "ClientSideError";
    this.code = code;
    this.items = items;

    this.status = clientErrCodes[code];
  }
}