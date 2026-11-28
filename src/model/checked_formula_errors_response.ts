// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';

/**
 * CheckedFormulaErrorsResponse
 */
export interface CheckedFormulaErrorsResponseInit extends CellsCloudResponseInit {
  isFormulasErrors?: boolean;
  formulasErrors?: Array<string>;
}

export default class CheckedFormulaErrorsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    isFormulasErrors: 'IsFormulasErrors',
    formulasErrors: 'FormulasErrors',
  };
  declare isFormulasErrors?: boolean;
  declare formulasErrors?: Array<string>;

  constructor(init: CheckedFormulaErrorsResponseInit = {}) {
    super(init);
    this.isFormulasErrors = init.isFormulasErrors;
    this.formulasErrors = init.formulasErrors;
  }
}
