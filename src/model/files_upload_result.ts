// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Error from './error.js';

/**
 * FilesUploadResult
 *
 * File upload result
 */
export interface FilesUploadResultInit {
  /** List of uploaded file names */
  uploaded?: Array<string>;
  /** List of errors. */
  errors?: Array<Error>;
}

export default class FilesUploadResult extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    uploaded: 'Uploaded',
    errors: 'Errors',
  };
  declare uploaded?: Array<string>;
  declare errors?: Array<Error>;

  constructor(init: FilesUploadResultInit = {}) {
    super();
    this.uploaded = init.uploaded;
    this.errors = init.errors;
  }
}
