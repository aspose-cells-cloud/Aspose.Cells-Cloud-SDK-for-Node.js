// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type RemoveCharactersOptions from '../model/remove_characters_options.js';

/**
 * PostRemoveCharactersRequest - POST /v3.0/cells/removecharacters
 */
export interface PostRemoveCharactersRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostRemoveCharactersRequest extends RequestOption {
  removeCharactersOptions: RemoveCharactersOptions;

  constructor(removeCharactersOptions: RemoveCharactersOptions, opts: PostRemoveCharactersRequestOptions = {}) {
    super();
    this.removeCharactersOptions = removeCharactersOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.removeCharactersOptions === undefined || this.removeCharactersOptions === null) {
      missing.push('removeCharactersOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostRemoveCharactersRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/removecharacters';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.removeCharactersOptions === undefined || this.removeCharactersOptions === null) {
      return null;
    }
    return toJSONValue(this.removeCharactersOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
