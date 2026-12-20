// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';

/**
 * FormulaCalculateResultResponse
 *
 * Represents the response containing the calculated result of a formula in a specified worksheet.
 */
export interface FormulaCalculateResultResponseInit extends CellsCloudResponseInit {
  worksheet?: string;
  formula?: string;
  result?: Record<string, any>;
}

export default class FormulaCalculateResultResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheet: 'Worksheet',
    formula: 'Formula',
    result: 'Result',
  };
  declare worksheet?: string;
  declare formula?: string;
  declare result?: Record<string, any>;

  constructor(init: FormulaCalculateResultResponseInit = {}) {
    super(init);
    this.worksheet = init.worksheet;
    this.formula = init.formula;
    this.result = init.result;
  }
}
