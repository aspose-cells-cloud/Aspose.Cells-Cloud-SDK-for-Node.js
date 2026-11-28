// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * ObjectExist
 *
 * Object exists
 */
export interface ObjectExistInit {
  /** Indicates that the file or folder exists. */
  exists?: boolean;
  /** True if it is a folder, false if it is a file. */
  isFolder?: boolean;
}

export default class ObjectExist extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exists: 'Exists',
    isFolder: 'IsFolder',
  };
  declare exists?: boolean;
  declare isFolder?: boolean;

  constructor(init: ObjectExistInit = {}) {
    super();
    this.exists = init.exists;
    this.isFolder = init.isFolder;
  }
}
