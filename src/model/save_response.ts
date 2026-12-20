// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SaveResult from './save_result.js';

/**
 * SaveResponse
 *
 * Represents the Save Response.
 */
export interface SaveResponseInit extends CellsCloudResponseInit {
  saveResult?: SaveResult;
}

export default class SaveResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    saveResult: 'SaveResult',
  };
  declare saveResult?: SaveResult;

  constructor(init: SaveResponseInit = {}) {
    super(init);
    this.saveResult = init.saveResult;
  }
}
