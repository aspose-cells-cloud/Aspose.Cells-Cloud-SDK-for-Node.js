// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type AutoShape from './auto_shape.js';

/**
 * AutoShapeResponse
 *
 * Represents the AutoShape Response.
 */
export interface AutoShapeResponseInit extends CellsCloudResponseInit {
  /** A public property named "AutoShape" of type "AutoShape" with both getter and setter methods. */
  autoShape?: AutoShape;
}

export default class AutoShapeResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoShape: 'AutoShape',
  };
  declare autoShape?: AutoShape;

  constructor(init: AutoShapeResponseInit = {}) {
    super(init);
    this.autoShape = init.autoShape;
  }
}
