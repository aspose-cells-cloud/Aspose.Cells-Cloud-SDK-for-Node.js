// Generated from aspose.cells.cloud.specification.json - do not edit.
import Area, { AreaInit } from './area.js';
import type Line from './line.js';

/**
 * Floor
 *
 * Encapsulates the object that represents the floor of a 3-D chart.
 */
export interface FloorInit extends AreaInit {
  /** Gets or sets the border . */
  border?: Line;
}

export default class Floor extends Area {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    border: 'Border',
  };
  declare border?: Line;

  constructor(init: FloorInit = {}) {
    super(init);
    this.border = init.border;
  }
}
