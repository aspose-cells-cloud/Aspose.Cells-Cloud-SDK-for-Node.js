// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type ProtectWorkbookRequest from '../model/protect_workbook_request.js';

/**
 * PostProtectWorkbookRequest - POST /v3.0/cells/{name}/protection
 */
export interface PostProtectWorkbookRequestOptions {
  /** The folder where the file is situated. */
  folder?: string;
  /** The storage name where the file is situated. */
  storageName?: string;
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostProtectWorkbookRequest extends RequestOption {
  name: string;
  protectWorkbookRequest: ProtectWorkbookRequest;
  folder?: string;
  storageName?: string;

  constructor(name: string, protectWorkbookRequest: ProtectWorkbookRequest, opts: PostProtectWorkbookRequestOptions = {}) {
    super();
    this.name = name;
    this.protectWorkbookRequest = protectWorkbookRequest;
    this.folder = opts.folder;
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
    if (this.protectWorkbookRequest === undefined || this.protectWorkbookRequest === null) {
      missing.push('protectWorkbookRequest');
    }
    if (missing.length > 0) {
      throw new Error('PostProtectWorkbookRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/{name}/protection';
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
    if (this.protectWorkbookRequest === undefined || this.protectWorkbookRequest === null) {
      return null;
    }
    return toJSONValue(this.protectWorkbookRequest);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
