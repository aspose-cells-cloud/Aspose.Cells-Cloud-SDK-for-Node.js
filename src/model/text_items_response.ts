// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TextItems from './text_items.js';

/**
 * TextItemsResponse
 *
 * Represents the TextItems Response.
 */
export interface TextItemsResponseInit extends CellsCloudResponseInit {
  /** This property allows access to a collection of TextItems. */
  textItems?: TextItems;
}

export default class TextItemsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    textItems: 'TextItems',
  };
  declare textItems?: TextItems;

  constructor(init: TextItemsResponseInit = {}) {
    super(init);
    this.textItems = init.textItems;
  }
}
