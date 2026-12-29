// @ts-check
/**
 * @type {import('express').ErrorRequestHandler}
 */
export default (err, req, res, next) => {
  const errType =
  `https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status/`;

  if (err.name === "ClientSideError") {
    return res.status(err.status).json({
      'error': {
        'type': errType + String(err.status),
        'status': err.status,
        'code': err.code,
        'items': err.items
      }
    });
  };

  console.error(err);

  return res.status(500).json({
    'error': {
      'type': errType + "500",
      'status': 500,
      'code': "INTERNAL_SERVER_ERROR"
    }
  });
}