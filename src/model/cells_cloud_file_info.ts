// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CellsCloudFileInfo
 *
 * Cells Cloud File information description.
 */
export interface CellsCloudFileInfoInit {
  name?: string;
  size?: number;
  folder?: string;
  storage?: string;
}

export default class CellsCloudFileInfo extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    size: 'Size',
    folder: 'Folder',
    storage: 'Storage',
  };
  declare name?: string;
  declare size?: number;
  declare folder?: string;
  declare storage?: string;

  constructor(init: CellsCloudFileInfoInit = {}) {
    super();
    this.name = init.name;
    this.size = init.size;
    this.folder = init.folder;
    this.storage = init.storage;
  }
}
