// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Validation from './validation.js';

/**
 * ValidationResponse
 *
 * Represents the Validation Response.
 */
export interface ValidationResponseInit extends CellsCloudResponseInit {
  /** The class has a public property for Validation. */
  validation?: Validation;
}

export default class ValidationResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    validation: 'Validation',
  };
  declare validation?: Validation;

  constructor(init: ValidationResponseInit = {}) {
    super(init);
    this.validation = init.validation;
  }
}
