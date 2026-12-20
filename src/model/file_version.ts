// Generated from aspose.cells.cloud.specification.json - do not edit.
import StorageFile, { StorageFileInit } from './storage_file.js';

/**
 * FileVersion
 *
 * File Version
 */
export interface FileVersionInit extends StorageFileInit {
  versionId?: string;
  isLatest?: boolean;
}

export default class FileVersion extends StorageFile {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    versionId: 'VersionId',
    isLatest: 'IsLatest',
  };
  declare versionId?: string;
  declare isLatest?: boolean;

  constructor(init: FileVersionInit = {}) {
    super(init);
    this.versionId = init.versionId;
    this.isLatest = init.isLatest;
  }
}
