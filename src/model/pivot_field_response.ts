// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type PivotField from './pivot_field.js';

/**
 * PivotFieldResponse
 *
 * Represents the PivotField Response.
 */
export interface PivotFieldResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "PivotField" of type PivotField which can be accessed and modified. */
  pivotField?: PivotField;
}

export default class PivotFieldResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pivotField: 'PivotField',
  };
  declare pivotField?: PivotField;

  constructor(init: PivotFieldResponseInit = {}) {
    super(init);
    this.pivotField = init.pivotField;
  }
}
