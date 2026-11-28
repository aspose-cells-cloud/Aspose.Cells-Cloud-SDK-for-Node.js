// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * SpecifyCellsObject
 */
export interface SpecifyCellsObjectInit {
  worksheetName?: string;
  pageIndex?: number;
  region?: string;
}

export default class SpecifyCellsObject extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    worksheetName: 'WorksheetName',
    pageIndex: 'PageIndex',
    region: 'Region',
  };
  declare worksheetName?: string;
  declare pageIndex?: number;
  declare region?: string;

  constructor(init: SpecifyCellsObjectInit = {}) {
    super();
    this.worksheetName = init.worksheetName;
    this.pageIndex = init.pageIndex;
    this.region = init.region;
  }
}
