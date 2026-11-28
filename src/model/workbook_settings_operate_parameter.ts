// Generated from aspose.cells.cloud.specification.json - do not edit.
import OperateParameter, { OperateParameterInit } from './operate_parameter.js';
import type WorkbookSettings from './workbook_settings.js';

/**
 * WorkbookSettingsOperateParameter
 *
 * Represents workbook setting operate parameter.
 */
export interface WorkbookSettingsOperateParameterInit extends OperateParameterInit {
  /** Represents workbook setting. */
  workbookSettings?: WorkbookSettings;
}

export default class WorkbookSettingsOperateParameter extends OperateParameter {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    workbookSettings: 'WorkbookSettings',
  };
  declare workbookSettings?: WorkbookSettings;

  constructor(init: WorkbookSettingsOperateParameterInit = {}) {
    super(init);
    this.workbookSettings = init.workbookSettings;
  }
}
