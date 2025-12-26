export default class ApplicationErrorHandler extends Error {
  constructor(code, error) {
    super(error);
    this.code = code;
    
  }
}

export const errorHandler = (err, req, res, next) => {
  if (err instanceof ApplicationErrorHandler) {
    return res.status(err.code).send(err.message);
  }
  return res.status(500).send("Oops Something went wrong!!!");
};
