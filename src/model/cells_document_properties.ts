// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type CellsDocumentProperty from './cells_document_property.js';

/**
 * CellsDocumentProperties
 *
 * Excel properties
 */
export interface CellsDocumentPropertiesInit {
  /** Document property list. */
  documentPropertyList?: Array<CellsDocumentProperty>;
}

export default class CellsDocumentProperties extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    documentPropertyList: 'DocumentPropertyList',
  };
  declare documentPropertyList?: Array<CellsDocumentProperty>;

  constructor(init: CellsDocumentPropertiesInit = {}) {
    super();
    this.documentPropertyList = init.documentPropertyList;
  }
}
