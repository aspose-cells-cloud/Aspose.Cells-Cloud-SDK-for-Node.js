// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * StorageFile
 *
 * File or folder information
 */
export interface StorageFileInit {
  /** File or folder name. */
  name?: string;
  /** True if it is a folder. */
  isFolder?: boolean;
  /** File or folder last modified DateTime. */
  modifiedDate?: string;
  /** File or folder size. */
  size?: number;
  /** File or folder path. */
  path?: string;
}

export default class StorageFile extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    isFolder: 'IsFolder',
    modifiedDate: 'ModifiedDate',
    size: 'Size',
    path: 'Path',
  };
  declare name?: string;
  declare isFolder?: boolean;
  declare modifiedDate?: string;
  declare size?: number;
  declare path?: string;

  constructor(init: StorageFileInit = {}) {
    super();
    this.name = init.name;
    this.isFolder = init.isFolder;
    this.modifiedDate = init.modifiedDate;
    this.size = init.size;
    this.path = init.path;
  }
}
