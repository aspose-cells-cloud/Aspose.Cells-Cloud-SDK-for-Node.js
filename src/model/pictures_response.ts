// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Pictures from './pictures.js';

/**
 * PicturesResponse
 *
 * Represents the Pictures Response.
 */
export interface PicturesResponseInit extends CellsCloudResponseInit {
  /** This class has a property called "Pictures" with the feature of being serialized as "pictures" in XML elements. */
  pictures?: Pictures;
}

export default class PicturesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pictures: 'Pictures',
  };
  declare pictures?: Pictures;

  constructor(init: PicturesResponseInit = {}) {
    super(init);
    this.pictures = init.pictures;
  }
}
