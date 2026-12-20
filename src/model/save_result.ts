// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsCloudFileInfo from './cells_cloud_file_info.js';

/**
 * SaveResult
 *
 * Represents save result.
 */
export interface SaveResultInit {
  documents?: Array<CellsCloudFileInfo>;
}

export default class SaveResult extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    documents: 'Documents',
  };
  declare documents?: Array<CellsCloudFileInfo>;

  constructor(init: SaveResultInit = {}) {
    super();
    this.documents = init.documents;
  }
}
