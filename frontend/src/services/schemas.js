/* import { z } from "zod"; */

const schemas = {
  /* schemaName: z.string().min(4, "Error message") */
};

/** @param {string} field  */
export default function getSchemas(field){
    return field ? schemas[field] : schemas
};