// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Font from './font.js';

/**
 * LegendEntry
 *
 * Represents a legend entry in a chart legend.
 */
export interface LegendEntryInit extends LinkElementInit {
  /** True if the text in the object changes font size when the object size changes. The default value is True. */
  autoScaleFont?: boolean;
  /** Gets and sets the display mode of the background */
  backgroundMode?: string;
  /** Gets a object of the specified ChartFrame object. */
  font?: Font;
  /** Gets and sets whether the legend entry is deleted. */
  isDeleted?: boolean;
}

export default class LegendEntry extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    autoScaleFont: 'AutoScaleFont',
    backgroundMode: 'BackgroundMode',
    font: 'Font',
    isDeleted: 'IsDeleted',
  };
  declare autoScaleFont?: boolean;
  declare backgroundMode?: string;
  declare font?: Font;
  declare isDeleted?: boolean;

  constructor(init: LegendEntryInit = {}) {
    super(init);
    this.autoScaleFont = init.autoScaleFont;
    this.backgroundMode = init.backgroundMode;
    this.font = init.font;
    this.isDeleted = init.isDeleted;
  }
}
