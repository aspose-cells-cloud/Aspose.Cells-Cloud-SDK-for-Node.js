// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * StorageExist
 *
 * Storage exists
 */
export interface StorageExistInit {
  /** Shows that the storage exists. */
  exists?: boolean;
}

export default class StorageExist extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    exists: 'Exists',
  };
  declare exists?: boolean;

  constructor(init: StorageExistInit = {}) {
    super();
    this.exists = init.exists;
  }
}
