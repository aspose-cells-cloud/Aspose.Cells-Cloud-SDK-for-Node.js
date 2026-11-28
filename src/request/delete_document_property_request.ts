// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption from '../request-option.js';

/**
 * DeleteDocumentPropertyRequest - DELETE /v3.0/cells/{name}/documentproperties/{propertyName}
 */
export interface DeleteDocumentPropertyRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  type?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteDocumentPropertyRequest extends RequestOption {
  name: string;
  propertyName: string;
  folder?: string;
  storageName?: string;
  type?: string;

  constructor(name: string, propertyName: string, opts: DeleteDocumentPropertyRequestOptions = {}) {
    super();
    this.name = name;
    this.propertyName = propertyName;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    this.type = opts.type;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (this.propertyName === undefined || this.propertyName === null) {
      missing.push('propertyName');
    }
    if (missing.length > 0) {
      throw new Error('DeleteDocumentPropertyRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/documentproperties/{propertyName}';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    path = path.replace('{propertyName}', encodeURIComponent(String(this.propertyName ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
    if (this.type !== undefined && this.type !== null && this.type !== '') {
      query['type'] = String(this.type);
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
    return null;
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
