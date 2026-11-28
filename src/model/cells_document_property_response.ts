// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type CellsDocumentProperty from './cells_document_property.js';

/**
 * CellsDocumentPropertyResponse
 *
 * Represents the CellsDocumentProperty Response.
 */
export interface CellsDocumentPropertyResponseInit extends CellsCloudResponseInit {
  /** A property named DocumentProperty of type CellsDocumentProperty is defined with get and set accessors. */
  documentProperty?: CellsDocumentProperty;
}

export default class CellsDocumentPropertyResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    documentProperty: 'DocumentProperty',
  };
  declare documentProperty?: CellsDocumentProperty;

  constructor(init: CellsDocumentPropertyResponseInit = {}) {
    super(init);
    this.documentProperty = init.documentProperty;
  }
}
