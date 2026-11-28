// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ConditionalFormatting from './conditional_formatting.js';

/**
 * ConditionalFormattingResponse
 *
 * Represents the ConditionalFormatting Response.
 */
export interface ConditionalFormattingResponseInit extends CellsCloudResponseInit {
  /** This class has a property named ConditionalFormatting of type ConditionalFormatting that can be accessed and modified. */
  conditionalFormatting?: ConditionalFormatting;
}

export default class ConditionalFormattingResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    conditionalFormatting: 'ConditionalFormatting',
  };
  declare conditionalFormatting?: ConditionalFormatting;

  constructor(init: ConditionalFormattingResponseInit = {}) {
    super(init);
    this.conditionalFormatting = init.conditionalFormatting;
  }
}
