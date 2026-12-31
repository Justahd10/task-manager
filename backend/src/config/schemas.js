// @ts-check
import jsonSchema from "jsonschema";
import envSchema from "env-schema";
import path from "path";

/*
  Schemas
*/
const appSchema = {
  type: "object",
  properties: {
    prefix: {
      type: "string"
    },
    bodyParser: {
      type: "object",
      properties: {
        urlencodedOptions: {
          type: "object",
          properties: {
            extended: { type: "boolean" }
          },
          required: ["extended"],
          additionalProperties: false
        }
      },
      required: ["urlencodedOptions"],
      additionalProperties: false
    }
  },
  required: ["prefix", "bodyParser"],
  additionalProperties: false
};

const serverSchema = {
  type: "object",
  properties: {
    port: {
      type: "number"
    },
    host: {
      type: "string"
    }
  },
  required: ["port", "host"],
  additionalProperties: false
}

const credsSchema = {
  type: 'object',
  required: [
    'POSTGRES_USER', "POSTGRES_DB",
    "POSTGRES_HOST", "POSTGRES_PORT",
    "POSTGRES_PASS"
  ],
  properties: {
    POSTGRES_USER: {
      type: 'string'
    },
    POSTGRES_DB: {
      type: 'string'
    },
    POSTGRES_HOST: {
      type: 'string'
    },
    POSTGRES_PORT: {
      type: 'number'
    },
    POSTGRES_PASS: {
      type: 'string'
    }
  }
}

/*
  Validators
*/
/** 
 * @param {import("./type.js").AppConfigContent} config
 * @returns {void}
 */
function validateAppConfig(config) {
  const errs = validateJson(config, appSchema);

  if (errs.length > 0) {
    throw new Error(
      `Invalid configurations format for application: ${errs}`
    )
  };
}

/**
 * @param {import("./type.js").ServerConfigContent} config
 */
function validateServerConfig(config) {
  const errs = validateJson(config, serverSchema);

  if (errs.length > 0) {
    throw new Error(
      `Invalid configurations format for server: ${errs}`
    )
  };
}

/** @returns {import("./type.js").EnvData} */
function validateCredsConfig() {
  try {
    /** @type {import("env-schema").EnvSchemaOpt<import("./type.js").EnvData>} */
    const options = {
      schema: credsSchema,
      dotenv: {
        encoding: "utf-8",
        path: path.resolve(import.meta.dirname, "../../.env")
      }
    };

    return envSchema(options);

  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Invalid configurations format for credentials: ${message}`
    );
  }
}

/**
 * @param {object} object 
 * @param {object} schema 
 */
function validateJson(object, schema) {
  const result = jsonSchema.validate(object, schema);
  return result.errors.map(err => err.message).join("/n");
}

export default {
  creds: validateCredsConfig,
  app: validateAppConfig,
  server: validateServerConfig
}