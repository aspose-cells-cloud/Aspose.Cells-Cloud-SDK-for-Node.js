// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Names from './names.js';

/**
 * NamesResponse
 *
 * Represents the Names Response.
 */
export interface NamesResponseInit extends CellsCloudResponseInit {
  /** Property: This property represents an XML element named "names" and holds a Names object. */
  names?: Names;
}

export default class NamesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    names: 'Names',
  };
  declare names?: Names;

  constructor(init: NamesResponseInit = {}) {
    super(init);
    this.names = init.names;
  }
}
