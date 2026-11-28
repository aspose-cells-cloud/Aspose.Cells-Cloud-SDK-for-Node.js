// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type TextItems from './text_items.js';

/**
 * FindResponse
 *
 * Represents the Find Response.
 */
export interface FindResponseInit extends CellsCloudResponseInit {
  /** Property Summary: This property is annotated with the XML element name "count" and represents an integer value. */
  count?: number;
  textItems?: TextItems;
}

export default class FindResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    count: 'Count',
    textItems: 'TextItems',
  };
  declare count?: number;
  declare textItems?: TextItems;

  constructor(init: FindResponseInit = {}) {
    super(init);
    this.count = init.count;
    this.textItems = init.textItems;
  }
}
