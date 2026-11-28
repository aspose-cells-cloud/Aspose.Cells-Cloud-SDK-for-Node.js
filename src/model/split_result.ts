// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsCloudFileInfo from './cells_cloud_file_info.js';

/**
 * SplitResult
 *
 * Represents the result of the file split.
 */
export interface SplitResultInit {
  /** Represents cells cloud file information. */
  documents?: Array<CellsCloudFileInfo>;
}

export default class SplitResult extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    documents: 'Documents',
  };
  declare documents?: Array<CellsCloudFileInfo>;

  constructor(init: SplitResultInit = {}) {
    super();
    this.documents = init.documents;
  }
}
