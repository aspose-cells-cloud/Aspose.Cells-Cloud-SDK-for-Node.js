// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';
import type PageSetup from './page_setup.js';

/**
 * PageSetupOperateParameter
 *
 * Represents page setup operate parameter.
 */
export interface PageSetupOperateParameterInit extends OperateParameterInit {
  /** Represents worksheet page setup. */
  pageSetup?: PageSetup;
}

export default class PageSetupOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    pageSetup: 'PageSetup',
  };
  declare pageSetup?: PageSetup;

  constructor(init: PageSetupOperateParameterInit = {}) {
    super(init);
    this.pageSetup = init.pageSetup;
  }
}
