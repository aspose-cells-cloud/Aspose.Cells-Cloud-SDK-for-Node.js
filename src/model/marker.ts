// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Area from './area.js';
import type Line from './line.js';

/**
 * Marker
 *
 * Represents the marker in a line chart, scatter chart, or radar chart.
 */
export interface MarkerInit {
  /** Gets the border. */
  border?: Line;
  /** Gets the area. */
  area?: Area;
  /** Represents the marker size in unit of points. Applies to line chart, scatter chart, or radar chart. */
  markerSize?: number;
  /** Represents the marker style. Applies to line chart, scatter chart, or radar chart. */
  markerStyle?: string;
}

export default class Marker extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    border: 'Border',
    area: 'Area',
    markerSize: 'MarkerSize',
    markerStyle: 'MarkerStyle',
  };
  declare border?: Line;
  declare area?: Area;
  declare markerSize?: number;
  declare markerStyle?: string;

  constructor(init: MarkerInit = {}) {
    super();
    this.border = init.border;
    this.area = init.area;
    this.markerSize = init.markerSize;
    this.markerStyle = init.markerStyle;
  }
}
