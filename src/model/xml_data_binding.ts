// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * XmlDataBinding
 *
 * Represents Xml Data Binding information.
 */
export interface XmlDataBindingInit {
  /** Gets source url of this data binding. */
  url?: string;
}

export default class XmlDataBinding extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    url: 'Url',
  };
  declare url?: string;

  constructor(init: XmlDataBindingInit = {}) {
    super();
    this.url = init.url;
  }
}
