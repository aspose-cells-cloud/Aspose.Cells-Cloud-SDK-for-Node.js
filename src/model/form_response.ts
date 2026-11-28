// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Form from './form.js';

/**
 * FormResponse
 *
 * Represents the Form Response.
 */
export interface FormResponseInit extends CellsCloudResponseInit {
  /** Property summary: A public property named "Form" with both get and set accessors, allowing access to a Form object. */
  form?: Form;
}

export default class FormResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    form: 'Form',
  };
  declare form?: Form;

  constructor(init: FormResponseInit = {}) {
    super(init);
    this.form = init.form;
  }
}
