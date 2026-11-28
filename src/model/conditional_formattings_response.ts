// Generated from aspose.cells.cloud.specification.json - do not edit.
import CellsCloudResponse, { CellsCloudResponseInit } from './cells_cloud_response.js';
import type ConditionalFormattings from './conditional_formattings.js';

/**
 * ConditionalFormattingsResponse
 *
 * Represents the ConditionalFormattings Response.
 */
export interface ConditionalFormattingsResponseInit extends CellsCloudResponseInit {
  /** A property named ConditionalFormattings of type ConditionalFormattings is defined with both getter and setter methods in the class. */
  conditionalFormattings?: ConditionalFormattings;
}

export default class ConditionalFormattingsResponse extends CellsCloudResponse {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    conditionalFormattings: 'ConditionalFormattings',
  };
  declare conditionalFormattings?: ConditionalFormattings;

  constructor(init: ConditionalFormattingsResponseInit = {}) {
    super(init);
    this.conditionalFormattings = init.conditionalFormattings;
  }
}
