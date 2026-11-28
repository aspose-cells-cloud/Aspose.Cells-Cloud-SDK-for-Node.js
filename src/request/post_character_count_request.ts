// Generated from aspose.cells.cloud.specification.json - do not edit.
import RequestOption, { toJSONValue } from '../request-option.js';
import type CharacterCountOptions from '../model/character_count_options.js';

/**
 * PostCharacterCountRequest - POST /v3.0/cells/charactercount
 */
export interface PostCharacterCountRequestOptions {
  /** Extra query parameters appended to the request URL. */
  extraQueryParameters?: Record<string, string>;
}

export default class PostCharacterCountRequest extends RequestOption {
  characterCountOptions: CharacterCountOptions;

  constructor(characterCountOptions: CharacterCountOptions, opts: PostCharacterCountRequestOptions = {}) {
    super();
    this.characterCountOptions = characterCountOptions;
    if (opts.extraQueryParameters) {
      this.addQueryParameters(opts.extraQueryParameters);
    }
  }

  validate(): true {
    const missing: string[] = [];
    if (this.characterCountOptions === undefined || this.characterCountOptions === null) {
      missing.push('characterCountOptions');
    }
    if (missing.length > 0) {
      throw new Error('PostCharacterCountRequest: required parameter(s) missing: '
        + missing.join(', '));
    }
    return true;
  }

  getMethod(): string {
    return 'POST';
  }

  getPath(): string {
    let path = '/v3.0/cells/charactercount';
    return path;
  }

  getQueryParameters(): Record<string, string> {
    return { ...this.extraQueryParameters };
  }

  getHeaderParameters(): Record<string, string> {
    return { 'Content-Type': 'application/json' };
  }

  getJsonBody(): unknown {
    if (this.characterCountOptions === undefined || this.characterCountOptions === null) {
      return null;
    }
    return toJSONValue(this.characterCountOptions);
  }

  getMultipartForm(): Record<string, unknown> | null {
    return null;
  }
}
