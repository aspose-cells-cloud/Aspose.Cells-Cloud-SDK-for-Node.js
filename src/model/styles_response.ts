// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type Styles from './styles.js';

/**
 * StylesResponse
 *
 * Represents the Styles Response.
 */
export interface StylesResponseInit extends CellsCloudResponseInit {
  /** collection of styles. */
  styles?: Styles;
}

export default class StylesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    styles: 'Styles',
  };
  declare styles?: Styles;

  constructor(init: StylesResponseInit = {}) {
    super(init);
    this.styles = init.styles;
  }
}
