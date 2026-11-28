// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type OleObject from './ole_object.js';

/**
 * OleObjectResponse
 *
 * Represents the OleObject Response.
 */
export interface OleObjectResponseInit extends CellsCloudResponseInit {
  /** This class has a property named OleObject of type OleObject with both read and write capabilities. */
  oleObject?: OleObject;
}

export default class OleObjectResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    oleObject: 'OleObject',
  };
  declare oleObject?: OleObject;

  constructor(init: OleObjectResponseInit = {}) {
    super(init);
    this.oleObject = init.oleObject;
  }
}
