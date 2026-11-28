// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';

/**
 * DecomposeUserTaskRequest - PUT /v4.0/cells/ai/task/decompose
 */
export interface DecomposeUserTaskRequestOptions {
  /** The password for opening spreadsheet file. */
  password?: string;
  /** Spreadsheet region/language setting (e.g., `en-US`, `fr-FR`). Influences number formatting, date parsing, and locale‑specific behavior. */
  region?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DecomposeUserTaskRequest extends RequestOption {
  taskDescription: string;
  password?: string;
  region?: string;

  constructor(taskDescription: string, opts: DecomposeUserTaskRequestOptions = {}) {
    super();
    this.taskDescription = taskDescription;
    this.password = opts.password;
    this.region = opts.region;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.taskDescription === undefined || this.taskDescription === null) {
      missing.push('TaskDescription');
    }
    if (missing.length > 0) {
      throw new Error('DecomposeUserTaskRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'PUT';
  }

  getPath(): string {
    let path = '/v4.0/cells/ai/task/decompose';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.region !== undefined && this.region !== null && this.region !== '') {
      query['region'] = String(this.region);
    }
    if (this.password !== undefined && this.password !== null && this.password !== '') {
      query['password'] = String(this.password);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.taskDescription === undefined || this.taskDescription === null) {
      return null;
    }
    return toJSONValue(this.taskDescription);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
