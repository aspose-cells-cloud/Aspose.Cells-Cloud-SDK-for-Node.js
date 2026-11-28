// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Font from './font.js';
import type Line from './line.js';

/**
 * ChartDataTable
 *
 * Represents a chart data table.
 */
export interface ChartDataTableInit extends LinkElementInit {
  /** True if the text in the object changes font size when the object size changes. The default value is True. */
  autoScaleFont?: boolean;
  /** Gets and sets the display mode of the background */
  backgroundMode?: string;
  /** Returns a Border object that represents the border of the object */
  border?: Line;
  /** Gets a object which represents the font setting of the specified chart data table. */
  font?: Font;
  /** True if the chart data table has horizontal cell borders */
  hasBorderHorizontal?: boolean;
  /** True if the chart data table has outline borders */
  hasBorderOutline?: boolean;
  /** True if the chart data table has vertical cell borders */
  hasBorderVertical?: boolean;
  /** True if the data label legend key is visible. */
  showLegendKey?: boolean;
}

export default class ChartDataTable extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoScaleFont: 'AutoScaleFont',
    backgroundMode: 'BackgroundMode',
    border: 'Border',
    font: 'Font',
    hasBorderHorizontal: 'HasBorderHorizontal',
    hasBorderOutline: 'HasBorderOutline',
    hasBorderVertical: 'HasBorderVertical',
    showLegendKey: 'ShowLegendKey',
  };
  declare autoScaleFont?: boolean;
  declare backgroundMode?: string;
  declare border?: Line;
  declare font?: Font;
  declare hasBorderHorizontal?: boolean;
  declare hasBorderOutline?: boolean;
  declare hasBorderVertical?: boolean;
  declare showLegendKey?: boolean;

  constructor(init: ChartDataTableInit = {}) {
    super(init);
    this.autoScaleFont = init.autoScaleFont;
    this.backgroundMode = init.backgroundMode;
    this.border = init.border;
    this.font = init.font;
    this.hasBorderHorizontal = init.hasBorderHorizontal;
    this.hasBorderOutline = init.hasBorderOutline;
    this.hasBorderVertical = init.hasBorderVertical;
    this.showLegendKey = init.showLegendKey;
  }
}
