// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type WorkbookSettings from './workbook_settings.js';

/**
 * WorkbookSettingsResponse
 *
 * Represents the WorkbookSettings Response.
 */
export interface WorkbookSettingsResponseInit extends CellsCloudResponseInit {
  /** The class has a public property called "settings" of type WorkbookSettings that can be accessed and modified. */
  settings?: WorkbookSettings;
}

export default class WorkbookSettingsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    settings: 'settings',
  };
  declare settings?: WorkbookSettings;

  constructor(init: WorkbookSettingsResponseInit = {}) {
    super(init);
    this.settings = init.settings;
  }
}
