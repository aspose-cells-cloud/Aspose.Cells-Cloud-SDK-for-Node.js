// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Area from './area.js';
import type Font from './font.js';
import type Line from './line.js';

/**
 * ChartFrame
 *
 * Encapsulates the object that represents the frame object in a chart.
 */
export interface ChartFrameInit {
  /** Gets the area. */
  area?: Area;
  /** True if the text in the object changes font size when the object size changes. The default value is True. */
  autoScaleFont?: boolean;
  /** Gets and sets the display mode of the background */
  backgroundMode?: string;
  /** Gets the border. */
  border?: Line;
  /** Gets a object of the specified ChartFrame object. */
  font?: Font;
  /** Indicates whether the chart frame is automatic sized. */
  isAutomaticSize?: boolean;
  /** Indicates whether the size of the plot area size includes the tick marks, and the axis labels. False specifies that the size shall determine the size of the plot area, the tick marks, and the axis labels. */
  isInnerMode?: boolean;
  /** True if the frame has a shadow. */
  shadow?: boolean;
  /** Gets or sets the width of frame in units of 1/4000 of the chart area. */
  width?: number;
  /** Gets or sets the height of frame in units of 1/4000 of the chart area. */
  height?: number;
  /** Gets or sets the x coordinate of the upper left corner in units of 1/4000 of the chart area. */
  x?: number;
  /** Gets or sets the y coordinate of the upper left corner in units of 1/4000 of the chart area. */
  y?: number;
}

export default class ChartFrame extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    area: 'Area',
    autoScaleFont: 'AutoScaleFont',
    backgroundMode: 'BackgroundMode',
    border: 'Border',
    font: 'Font',
    isAutomaticSize: 'IsAutomaticSize',
    isInnerMode: 'IsInnerMode',
    shadow: 'Shadow',
    width: 'Width',
    height: 'Height',
    x: 'X',
    y: 'Y',
  };
  declare area?: Area;
  declare autoScaleFont?: boolean;
  declare backgroundMode?: string;
  declare border?: Line;
  declare font?: Font;
  declare isAutomaticSize?: boolean;
  declare isInnerMode?: boolean;
  declare shadow?: boolean;
  declare width?: number;
  declare height?: number;
  declare x?: number;
  declare y?: number;

  constructor(init: ChartFrameInit = {}) {
    super();
    this.area = init.area;
    this.autoScaleFont = init.autoScaleFont;
    this.backgroundMode = init.backgroundMode;
    this.border = init.border;
    this.font = init.font;
    this.isAutomaticSize = init.isAutomaticSize;
    this.isInnerMode = init.isInnerMode;
    this.shadow = init.shadow;
    this.width = init.width;
    this.height = init.height;
    this.x = init.x;
    this.y = init.y;
  }
}
