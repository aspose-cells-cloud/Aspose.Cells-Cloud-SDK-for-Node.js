// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Name from './name.js';

/**
 * NameResponse
 *
 * Represents the Name Response.
 */
export interface NameResponseInit extends CellsCloudResponseInit {
  /** A public property that allows getting and setting a value of type "Name". */
  name?: Name;
}

export default class NameResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
  };
  declare name?: Name;

  constructor(init: NameResponseInit = {}) {
    super(init);
    this.name = init.name;
  }
}
