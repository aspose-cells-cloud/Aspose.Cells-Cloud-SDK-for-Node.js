// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Hyperlinks from './hyperlinks.js';

/**
 * HyperlinksResponse
 *
 * Represents the Hyperlinks Response.
 */
export interface HyperlinksResponseInit extends CellsCloudResponseInit {
  /** This class has a property named "Hyperlinks" of type Hyperlinks which can be accessed and modified. */
  hyperlinks?: Hyperlinks;
}

export default class HyperlinksResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    hyperlinks: 'Hyperlinks',
  };
  declare hyperlinks?: Hyperlinks;

  constructor(init: HyperlinksResponseInit = {}) {
    super(init);
    this.hyperlinks = init.hyperlinks;
  }
}
