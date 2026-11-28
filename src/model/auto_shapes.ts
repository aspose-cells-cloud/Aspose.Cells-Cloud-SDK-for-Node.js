// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';

/**
 * AutoShapes
 *
 * Sure! Just provide me with the features you would like me to summarize into one sentence.
 */
export interface AutoShapesInit extends LinkElementInit {
  /** Property Summary: Contains a list of LinkElement objects identified by the XML element "autoshape". */
  autoShapeList?: Array<LinkElement>;
}

export default class AutoShapes extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoShapeList: 'AutoShapeList',
  };
  declare autoShapeList?: Array<LinkElement>;

  constructor(init: AutoShapesInit = {}) {
    super(init);
    this.autoShapeList = init.autoShapeList;
  }
}
