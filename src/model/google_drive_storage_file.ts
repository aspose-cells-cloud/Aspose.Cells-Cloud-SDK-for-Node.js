// Generated from aspose.cells.cloud.specification.json - do not edit.
import StorageFile, { StorageFileInit } from './storage_file.js';

/**
 * GoogleDriveStorageFile
 *
 * Google Drive file or folder information
 */
export interface GoogleDriveStorageFileInit extends StorageFileInit {
  mimeType?: string;
}

export default class GoogleDriveStorageFile extends StorageFile {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    mimeType: 'MimeType',
  };
  declare mimeType?: string;

  constructor(init: GoogleDriveStorageFileInit = {}) {
    super(init);
    this.mimeType = init.mimeType;
  }
}
