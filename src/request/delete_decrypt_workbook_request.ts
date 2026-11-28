// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type WorkbookEncryptionRequest from '../model/workbook_encryption_request.js';

/**
 * DeleteDecryptWorkbookRequest - DELETE /v3.0/cells/{name}/encryption
 */
export interface DeleteDecryptWorkbookRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class DeleteDecryptWorkbookRequest extends RequestOption {
  encryption: WorkbookEncryptionRequest;
  name: string;
  folder?: string;
  storageName?: string;

  constructor(encryption: WorkbookEncryptionRequest, name: string, opts: DeleteDecryptWorkbookRequestOptions = {}) {
    super();
    this.encryption = encryption;
    this.name = name;
    this.folder = opts.folder;
    this.storageName = opts.storageName;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.encryption === undefined || this.encryption === null) {
      missing.push('encryption');
    }
    if (this.name === undefined || this.name === null) {
      missing.push('name');
    }
    if (missing.length > 0) {
      throw new Error('DeleteDecryptWorkbookRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'DELETE';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/encryption';
    path = path.replace('{name}', encodeURIComponent(String(this.name ?? '')));
    return path;
  }

  getQueryParameters(): Record<string, string> {
    const query: Record<string, string> = {};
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
    if (this.encryption === undefined || this.encryption === null) {
      return null;
    }
    return toJSONValue(this.encryption);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
