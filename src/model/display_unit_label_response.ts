// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type DisplayUnitLabel from './display_unit_label.js';

/**
 * DisplayUnitLabelResponse
 *
 * Represents the DisplayUnitLabel Response.
 */
export interface DisplayUnitLabelResponseInit extends CellsCloudResponseInit {
  /** This property allows access to the display unit label for the class. */
  displayUnitLabel?: DisplayUnitLabel;
}

export default class DisplayUnitLabelResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    displayUnitLabel: 'DisplayUnitLabel',
  };
  declare displayUnitLabel?: DisplayUnitLabel;

  constructor(init: DisplayUnitLabelResponseInit = {}) {
    super(init);
    this.displayUnitLabel = init.displayUnitLabel;
  }
}
