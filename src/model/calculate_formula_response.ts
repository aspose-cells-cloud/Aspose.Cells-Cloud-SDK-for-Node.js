// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';

/**
 * CalculateFormulaResponse
 *
 * Represents the CalculateFormula Response.
 */
export interface CalculateFormulaResponseInit extends CellsCloudResponseInit {
  /** A public property "Result" that can be accessed and modified with a string data type. */
  result?: string;
}

export default class CalculateFormulaResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    result: 'Result',
  };
  declare result?: string;

  constructor(init: CalculateFormulaResponseInit = {}) {
    super(init);
    this.result = init.result;
  }
}
