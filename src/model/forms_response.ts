// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Forms from './forms.js';

/**
 * FormsResponse
 *
 * Represents the Forms Response.
 */
export interface FormsResponseInit extends CellsCloudResponseInit {
  /** This class has a property named Forms of type Forms that has both a getter and setter. */
  forms?: Forms;
}

export default class FormsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    forms: 'Forms',
  };
  declare forms?: Forms;

  constructor(init: FormsResponseInit = {}) {
    super(init);
    this.forms = init.forms;
  }
}
