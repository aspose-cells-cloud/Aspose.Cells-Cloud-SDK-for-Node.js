// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type FileVersion from './file_version.js';

/**
 * FileVersions
 *
 * File versions FileVersion.
 */
export interface FileVersionsInit {
  /** File versions FileVersion. */
  value?: Array<FileVersion>;
}

export default class FileVersions extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    value: 'Value',
  };
  declare value?: Array<FileVersion>;

  constructor(init: FileVersionsInit = {}) {
    super();
    this.value = init.value;
  }
}
