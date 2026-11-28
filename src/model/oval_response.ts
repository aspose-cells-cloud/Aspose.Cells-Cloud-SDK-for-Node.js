// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Oval from './oval.js';

/**
 * OvalResponse
 *
 * Represents the Oval Response.
 */
export interface OvalResponseInit extends CellsCloudResponseInit {
  /** The class has a public property called "Shape" of type "Oval" with both get and set accessors. */
  shape?: Oval;
}

export default class OvalResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    shape: 'Shape',
  };
  declare shape?: Oval;

  constructor(init: OvalResponseInit = {}) {
    super(init);
    this.shape = init.shape;
  }
}
