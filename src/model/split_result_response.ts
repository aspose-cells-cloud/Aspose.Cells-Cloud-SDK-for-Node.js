// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type SplitResult from './split_result.js';

/**
 * SplitResultResponse
 *
 * Represents the SplitResult Response.
 */
export interface SplitResultResponseInit extends CellsCloudResponseInit {
  /** Gets or sets the splitting result. */
  result?: SplitResult;
}

export default class SplitResultResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    result: 'Result',
  };
  declare result?: SplitResult;

  constructor(init: SplitResultResponseInit = {}) {
    super(init);
    this.result = init.result;
  }
}
