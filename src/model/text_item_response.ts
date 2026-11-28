// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TextItem from './text_item.js';

/**
 * TextItemResponse
 *
 * Represents the TextItem Response.
 */
export interface TextItemResponseInit extends CellsCloudResponseInit {
  /** The class has a property that allows getting and setting a TextItem object. */
  textItem?: TextItem;
}

export default class TextItemResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    textItem: 'TextItem',
  };
  declare textItem?: TextItem;

  constructor(init: TextItemResponseInit = {}) {
    super(init);
    this.textItem = init.textItem;
  }
}
