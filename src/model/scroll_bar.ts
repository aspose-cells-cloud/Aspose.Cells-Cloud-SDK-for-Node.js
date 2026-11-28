// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * ScrollBar
 *
 * Represents a scroll bar object.
 */
export interface ScrollBarInit extends ShapeInit {
  /** Gets or sets the current value. */
  currentValue?: number;
  /** Gets or sets the amount that the scroll bar or spinner is incremented a line scroll. */
  incrementalChange?: number;
  /** Indicates whether this is a horizontal scroll bar. */
  isHorizontal?: boolean;
  /** Gets or sets the maximum value of a scroll bar or spinner range. */
  max?: number;
  /** Gets or sets the minimum value of a scroll bar or spinner range. */
  min?: number;
  /** Gets or sets page change */
  pageChange?: number;
  /** Indicates whether the shape has 3-D shading. */
  shadow?: boolean;
  link?: Link;
}

export default class ScrollBar extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    currentValue: 'CurrentValue',
    incrementalChange: 'IncrementalChange',
    isHorizontal: 'IsHorizontal',
    max: 'Max',
    min: 'Min',
    pageChange: 'PageChange',
    shadow: 'Shadow',
    link: 'link',
  };
  declare currentValue?: number;
  declare incrementalChange?: number;
  declare isHorizontal?: boolean;
  declare max?: number;
  declare min?: number;
  declare pageChange?: number;
  declare shadow?: boolean;
  declare link?: Link;

  constructor(init: ScrollBarInit = {}) {
    super(init);
    this.currentValue = init.currentValue;
    this.incrementalChange = init.incrementalChange;
    this.isHorizontal = init.isHorizontal;
    this.max = init.max;
    this.min = init.min;
    this.pageChange = init.pageChange;
    this.shadow = init.shadow;
    this.link = init.link;
  }
}
