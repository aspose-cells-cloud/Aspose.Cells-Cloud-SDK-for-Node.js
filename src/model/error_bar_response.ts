// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ErrorBar from './error_bar.js';

/**
 * ErrorBarResponse
 *
 * Represents the ErrorBar Response.
 */
export interface ErrorBarResponseInit extends CellsCloudResponseInit {
  /** The class has a public property named ErrorBar of type ErrorBar with a getter and setter. */
  errorBar?: ErrorBar;
}

export default class ErrorBarResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    errorBar: 'ErrorBar',
  };
  declare errorBar?: ErrorBar;

  constructor(init: ErrorBarResponseInit = {}) {
    super(init);
    this.errorBar = init.errorBar;
  }
}
