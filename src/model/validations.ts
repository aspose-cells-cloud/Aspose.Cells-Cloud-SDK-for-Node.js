// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * Validations
 *
 * Represents data validation collection.
 */
export interface ValidationsInit extends LinkElementInit {
  /** Property summary: The property "Count" with an XML element name "count" returns the number of items in the "ValidationList". */
  count?: number;
  validationList?: Array<LinkElement>;
}

export default class Validations extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    count: 'Count',
    validationList: 'ValidationList',
  };
  declare count?: number;
  declare validationList?: Array<LinkElement>;

  constructor(init: ValidationsInit = {}) {
    super(init);
    this.count = init.count;
    this.validationList = init.validationList;
  }
}
