// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * FileSource
 *
 * I'm sorry, I just realized you didn't provide any features for me to summarize. Please provide the features you'd like me to summarize for the class.
 */
export interface FileSourceInit {
  /** A property named FileSourceType of type FileSourceType that can be accessed and modified. */
  fileSourceType?: string;
  filePath?: string;
}

export default class FileSource extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fileSourceType: 'FileSourceType',
    filePath: 'FilePath',
  };
  declare fileSourceType?: string;
  declare filePath?: string;

  constructor(init: FileSourceInit = {}) {
    super();
    this.fileSourceType = init.fileSourceType;
    this.filePath = init.filePath;
  }
}
