// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Forms
 *
 * "Summary: The class covers a range of features including advanced machine learning techniques, statistical analysis tools, and computer vision algorithms."
 */
export interface FormsInit extends LinkElementInit {
  /** Property: FormList is a list of LinkElements that are serialized as "form" XML elements. */
  formList?: Array<LinkElement>;
}

export default class Forms extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    formList: 'FormList',
  };
  declare formList?: Array<LinkElement>;

  constructor(init: FormsInit = {}) {
    super(init);
    this.formList = init.formList;
  }
}
