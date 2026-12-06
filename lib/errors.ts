// One error type for every "expected" failure. Route Handlers turn it into a JSON
// response; Server Actions turn it into a form message; pages turn 403/404 into notFound().
export class HttpError extends Error {
  status: number;
  fields?: Record<string, string>;

  constructor(status: number, message: string, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.fields = fields;
  }
}
