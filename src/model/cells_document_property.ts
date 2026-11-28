// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * CellsDocumentProperty
 *
 * Cells document property.
 */
export interface CellsDocumentPropertyInit {
  /** Returns the name of the property. */
  name?: string;
  /** Gets or sets the value of the property. */
  value?: string;
  /** Indicates whether this property is linked to content */
  isLinkedToContent?: string;
  /** The linked content source. */
  source?: string;
  /** Gets the data type of the property. */
  type?: string;
  /** Returns true if this property does not have a name in the OLE2 storage and a unique name was generated only for the public API. */
  isGeneratedName?: string;
}

export default class CellsDocumentProperty extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    value: 'Value',
    isLinkedToContent: 'IsLinkedToContent',
    source: 'Source',
    type: 'Type',
    isGeneratedName: 'IsGeneratedName',
  };
  declare name?: string;
  declare value?: string;
  declare isLinkedToContent?: string;
  declare source?: string;
  declare type?: string;
  declare isGeneratedName?: string;

  constructor(init: CellsDocumentPropertyInit = {}) {
    super();
    this.name = init.name;
    this.value = init.value;
    this.isLinkedToContent = init.isLinkedToContent;
    this.source = init.source;
    this.type = init.type;
    this.isGeneratedName = init.isGeneratedName;
  }
}
