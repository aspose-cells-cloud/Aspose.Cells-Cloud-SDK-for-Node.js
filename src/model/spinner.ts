// Generated from aspose.cells.cloud.specification.json - do not edit.
import Shape, { ShapeInit } from './shape.js';
import type Link from './link.js';

/**
 * Spinner
 *
 * Represents the Forms control: Spinner.
 */
export interface SpinnerInit extends ShapeInit {
  /** Gets or sets the current value. */
  currentValue?: number;
  /** Gets or sets the amount that the scroll bar or spinner is incremented a line scroll. */
  incrementalChange?: number;
  /** Gets or sets the maximum value of a scroll bar or spinner range. */
  max?: number;
  /** Gets or sets the minimum value of a scroll bar or spinner range. */
  min?: number;
  /** Indicates whether the shape has 3-D shading. */
  shadow?: boolean;
  link?: Link;
}

export default class Spinner extends Shape {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    currentValue: 'CurrentValue',
    incrementalChange: 'IncrementalChange',
    max: 'Max',
    min: 'Min',
    shadow: 'Shadow',
    link: 'link',
  };
  declare currentValue?: number;
  declare incrementalChange?: number;
  declare max?: number;
  declare min?: number;
  declare shadow?: boolean;
  declare link?: Link;

  constructor(init: SpinnerInit = {}) {
    super(init);
    this.currentValue = init.currentValue;
    this.incrementalChange = init.incrementalChange;
    this.max = init.max;
    this.min = init.min;
    this.shadow = init.shadow;
    this.link = init.link;
  }
}
