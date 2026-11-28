// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Picture from './picture.js';

/**
 * PictureResponse
 *
 * Represents the Picture Response.
 */
export interface PictureResponseInit extends CellsCloudResponseInit {
  /** Property Summary: This class has a public property named "Picture" of type "Picture" that has both getter and setter methods. */
  picture?: Picture;
}

export default class PictureResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    picture: 'Picture',
  };
  declare picture?: Picture;

  constructor(init: PictureResponseInit = {}) {
    super(init);
    this.picture = init.picture;
  }
}
