// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CellsDocumentProperties from './cells_document_properties.js';

/**
 * CellsDocumentPropertiesResponse
 *
 * Represents the CellsDocumentProperties Response.
 */
export interface CellsDocumentPropertiesResponseInit extends CellsCloudResponseInit {
  /** The class has a property that represents the document properties of cells. */
  documentProperties?: CellsDocumentProperties;
}

export default class CellsDocumentPropertiesResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    documentProperties: 'DocumentProperties',
  };
  declare documentProperties?: CellsDocumentProperties;

  constructor(init: CellsDocumentPropertiesResponseInit = {}) {
    super(init);
    this.documentProperties = init.documentProperties;
  }
}
