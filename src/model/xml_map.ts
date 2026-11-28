// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type XmlDataBinding from './xml_data_binding.js';

/**
 * XmlMap
 *
 * Represents Xml map information.
 */
export interface XmlMapInit {
  /** Returns or sets the name of the object. */
  name?: string;
  /** Gets root element name. */
  rootElementName?: string;
  /** Gets an of this map. */
  dataBinding?: XmlDataBinding;
}

export default class XmlMap extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    name: 'Name',
    rootElementName: 'RootElementName',
    dataBinding: 'DataBinding',
  };
  declare name?: string;
  declare rootElementName?: string;
  declare dataBinding?: XmlDataBinding;

  constructor(init: XmlMapInit = {}) {
    super();
    this.name = init.name;
    this.rootElementName = init.rootElementName;
    this.dataBinding = init.dataBinding;
  }
}
