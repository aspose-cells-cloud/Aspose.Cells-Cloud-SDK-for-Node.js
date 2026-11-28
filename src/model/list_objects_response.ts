// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ListObjects from './list_objects.js';

/**
 * ListObjectsResponse
 *
 * Represents the ListObjects Response.
 */
export interface ListObjectsResponseInit extends CellsCloudResponseInit {
  /** A property named "ListObjects" of type "Tables.ListObjects" that can be both accessed and modified. */
  listObjects?: ListObjects;
}

export default class ListObjectsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    listObjects: 'ListObjects',
  };
  declare listObjects?: ListObjects;

  constructor(init: ListObjectsResponseInit = {}) {
    super(init);
    this.listObjects = init.listObjects;
  }
}
