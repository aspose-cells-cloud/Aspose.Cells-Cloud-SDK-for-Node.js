// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Area from './area.js';
import type Line from './line.js';

/**
 * DropBars
 *
 * Represents the up/down bars in a chart.
 */
export interface DropBarsInit extends LinkElementInit {
  /** Gets the . */
  area?: Area;
  /** Gets the border . */
  border?: Line;
}

export default class DropBars extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    area: 'Area',
    border: 'Border',
  };
  declare area?: Area;
  declare border?: Line;

  constructor(init: DropBarsInit = {}) {
    super(init);
    this.area = init.area;
    this.border = init.border;
  }
}
