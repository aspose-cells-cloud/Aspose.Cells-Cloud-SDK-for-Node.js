// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Hyperlink from './hyperlink.js';

/**
 * HyperlinkResponse
 *
 * Represents the Hyperlink Response.
 */
export interface HyperlinkResponseInit extends CellsCloudResponseInit {
  /** A public property named "Hyperlink" of type Hyperlink with both getter and setter methods. */
  hyperlink?: Hyperlink;
}

export default class HyperlinkResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    hyperlink: 'Hyperlink',
  };
  declare hyperlink?: Hyperlink;

  constructor(init: HyperlinkResponseInit = {}) {
    super(init);
    this.hyperlink = init.hyperlink;
  }
}
