// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type FileInfo from './file_info.js';

/**
 * FilesResult
 *
 * Class features: Weekly lectures, group projects, midterm and final exams, and participation in class discussions.
 */
export interface FilesResultInit {
  /** A property named **Files** of type **IList FileInfo ** containing a collection of file information objects. */
  files?: Array<FileInfo>;
}

export default class FilesResult extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    files: 'Files',
  };
  declare files?: Array<FileInfo>;

  constructor(init: FilesResultInit = {}) {
    super();
    this.files = init.files;
  }
}
