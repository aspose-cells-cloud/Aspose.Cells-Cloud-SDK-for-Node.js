// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Spinner from './spinner.js';

/**
 * SpinnerResponse
 *
 * Represents the Spinner Response.
 */
export interface SpinnerResponseInit extends CellsCloudResponseInit {
  /** A property named Shape of type Spinner, with both get and set accessors. */
  shape?: Spinner;
}

export default class SpinnerResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: Spinner;

  constructor(init: SpinnerResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
