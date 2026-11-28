// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * FileInfo
 *
 * Represents file information.
 */
export interface FileInfoInit {
  /** Represents filename. */
  filename?: string;
  /** Represents file size. */
  fileSize?: number;
  /** Represents file content, byte to base64 string. */
  fileContent?: string;
}

export default class FileInfo extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    filename: 'Filename',
    fileSize: 'FileSize',
    fileContent: 'FileContent',
  };
  declare filename?: string;
  declare fileSize?: number;
  declare fileContent?: string;

  constructor(init: FileInfoInit = {}) {
    super();
    this.filename = init.filename;
    this.fileSize = init.fileSize;
    this.fileContent = init.fileContent;
  }
}
