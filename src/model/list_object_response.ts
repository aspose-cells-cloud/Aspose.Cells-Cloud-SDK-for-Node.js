// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ListObject from './list_object.js';

/**
 * ListObjectResponse
 *
 * Represents the ListObject Response.
 */
export interface ListObjectResponseInit extends CellsCloudResponseInit {
  /** A property that represents a list object within the Tables class. */
  listObject?: ListObject;
}

export default class ListObjectResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    listObject: 'ListObject',
  };
  declare listObject?: ListObject;

  constructor(init: ListObjectResponseInit = {}) {
    super(init);
    this.listObject = init.listObject;
  }
}
