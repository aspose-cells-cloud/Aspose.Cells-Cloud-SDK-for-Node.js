// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';

/**
 * CheckedExternalReferenceResponse
 */
export interface CheckedExternalReferenceResponseInit extends CellsCloudResponseInit {
  referenceOtherWorkbook?: boolean;
  referenceOtherWorksheet?: boolean;
  formulas?: Array<string>;
}

export default class CheckedExternalReferenceResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    referenceOtherWorkbook: 'ReferenceOtherWorkbook',
    referenceOtherWorksheet: 'ReferenceOtherWorksheet',
    formulas: 'Formulas',
  };
  declare referenceOtherWorkbook?: boolean;
  declare referenceOtherWorksheet?: boolean;
  declare formulas?: Array<string>;

  constructor(init: CheckedExternalReferenceResponseInit = {}) {
    super(init);
    this.referenceOtherWorkbook = init.referenceOtherWorkbook;
    this.referenceOtherWorksheet = init.referenceOtherWorksheet;
    this.formulas = init.formulas;
  }
}
