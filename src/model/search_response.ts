// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TextItem from './text_item.js';

/**
 * SearchResponse
 *
 * Represents the response containing the results of a text search operation across a workbook.
 */
export interface SearchResponseInit extends CellsCloudResponseInit {
  textItems?: Array<TextItem>;
}

export default class SearchResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    textItems: 'TextItems',
  };
  declare textItems?: Array<TextItem>;

  constructor(init: SearchResponseInit = {}) {
    super(init);
    this.textItems = init.textItems;
  }
}
