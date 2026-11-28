// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CalculationOptions from '../model/calculation_options.js';

/**
 * PostWorkbookCalculateFormulaRequest - POST /v3.0/cells/{name}/calculateformula
 */
export interface PostWorkbookCalculateFormulaRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** ignore Error. */
  ignoreError?: boolean;
  /** CalculationOptions Calculation Options. */
  options?: CalculationOptions;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostWorkbookCalculateFormulaRequest extends RequestOption {
  name: string;
  folder?: string;
  ignoreError?: boolean;
  options?: CalculationOptions;
  storageName?: string;

  constructor(name: string, opts: PostWorkbookCalculateFormulaRequestOptions = {}) {
    super();
    this.name = name;
    this.folder = opts.folder;
    this.ignoreError = opts.ignoreError;
    this.options = opts.options;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('PostWorkbookCalculateFormulaRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/calculateformula';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.ignoreError !== undefined && this.ignoreError !== null) {
      query['ignoreError'] = String(this.ignoreError);
    }
    if (this.folder !== undefined && this.folder !== null && this.folder !== '') {
      query['folder'] = String(this.folder);
    }
    if (this.storageName !== undefined && this.storageName !== null && this.storageName !== '') {
      query['storageName'] = String(this.storageName);
    }
    Object.assign(query, this.extraQueryParameters);
    return query;
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.options === undefined || this.options === null) {
      return null;
    }
    return toJSONValue(this.options);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
