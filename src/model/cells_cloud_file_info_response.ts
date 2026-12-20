// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CellsCloudFileInfo from './cells_cloud_file_info.js';

/**
 * CellsCloudFileInfoResponse
 *
 * Represents the CellsCloudFileInfo Response.
 */
export interface CellsCloudFileInfoResponseInit extends CellsCloudResponseInit {
  fileInfo?: CellsCloudFileInfo;
}

export default class CellsCloudFileInfoResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    fileInfo: 'FileInfo',
  };
  declare fileInfo?: CellsCloudFileInfo;

  constructor(init: CellsCloudFileInfoResponseInit = {}) {
    super(init);
    this.fileInfo = init.fileInfo;
  }
}
