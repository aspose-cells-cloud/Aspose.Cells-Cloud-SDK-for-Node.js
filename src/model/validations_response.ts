// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Validations from './validations.js';

/**
 * ValidationsResponse
 *
 * Represents the Validations Response.
 */
export interface ValidationsResponseInit extends CellsCloudResponseInit {
  /** This class has a public property named "Validations" of type "Validations" that includes both a getter and a setter. */
  validations?: Validations;
}

export default class ValidationsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    validations: 'Validations',
  };
  declare validations?: Validations;

  constructor(init: ValidationsResponseInit = {}) {
    super(init);
    this.validations = init.validations;
  }
}
