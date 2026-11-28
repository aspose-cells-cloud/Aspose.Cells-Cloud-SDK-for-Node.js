// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Title from './title.js';

/**
 * TitleResponse
 *
 * Represents the Title Response.
 */
export interface TitleResponseInit extends CellsCloudResponseInit {
  /** This class has a property called "Title" of type "Title" with both a getter and a setter. */
  title?: Title;
}

export default class TitleResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    title: 'Title',
  };
  declare title?: Title;

  constructor(init: TitleResponseInit = {}) {
    super(init);
    this.title = init.title;
  }
}
