// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SaveFilesToCloudResult from './save_files_to_cloud_result.js';

/**
 * SaveFilesToCloudResultResponse
 *
 * Represents the SaveFilesToCloudResult Response.
 */
export interface SaveFilesToCloudResultResponseInit extends CellsCloudResponseInit {
  /** Property: SaveFilesToCloudResult that allows getting and setting an object of type SaveFilesToCloudResult. */
  saveFilesToCloudResult?: SaveFilesToCloudResult;
}

export default class SaveFilesToCloudResultResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    saveFilesToCloudResult: 'SaveFilesToCloudResult',
  };
  declare saveFilesToCloudResult?: SaveFilesToCloudResult;

  constructor(init: SaveFilesToCloudResultResponseInit = {}) {
    super(init);
    this.saveFilesToCloudResult = init.saveFilesToCloudResult;
  }
}
