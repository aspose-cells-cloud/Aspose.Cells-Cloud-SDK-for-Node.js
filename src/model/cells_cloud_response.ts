// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CellsCloudResponse
 *
 * Represents the CellsCloud Response.
 */
export interface CellsCloudResponseInit {
  code?: number;
  status?: string;
}

export default class CellsCloudResponse extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    code: 'Code',
    status: 'Status',
  };
  declare code?: number;
  declare status?: string;

  constructor(init: CellsCloudResponseInit = {}) {
    super();
    this.code = init.code;
    this.status = init.status;
  }
}
