// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type GradientFill from './gradient_fill.js';

/**
 * Line
 *
 * Encapsulates the object that represents the line format.
 */
export interface LineInit {
  /** Specifies the length of the arrowhead for the begin of a line. */
  beginArrowLength?: string;
  /** Specifies the width of the arrowhead for the begin of a line. */
  beginArrowWidth?: string;
  /** Specifies an arrowhead for the begin of a line. */
  beginType?: string;
  /** Specifies the ending caps. */
  capType?: string;
  /** Represents the of the line. */
  color?: Color;
  /** Specifies the compound line type */
  compoundType?: string;
  /** Specifies the dash line type */
  dashType?: string;
  /** Specifies the length of the arrowhead for the end of a line. */
  endArrowLength?: string;
  /** Specifies the width of the arrowhead for the end of a line. */
  endArrowWidth?: string;
  /** Specifies an arrowhead for the end of a line. */
  endType?: string;
  /** Represents gradient fill. */
  gradientFill?: GradientFill;
  /** Indicates whether this line style is auto assigned. */
  isAuto?: boolean;
  /** Indicates whether the color of line is automatic assigned. */
  isAutomaticColor?: boolean;
  /** Represents whether the line is visible. */
  isVisible?: boolean;
  /** Specifies the joining caps. */
  joinType?: string;
  /** Represents the style of the line. */
  style?: string;
  /** Returns or sets the degree of transparency of the line as a value from 0.0 (opaque) through 1.0 (clear). */
  transparency?: number;
  /** Gets or sets the of the line. */
  weight?: string;
  /** Gets or sets the weight of the line in unit of points. */
  weightPt?: number;
}

export default class Line extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    beginArrowLength: 'BeginArrowLength',
    beginArrowWidth: 'BeginArrowWidth',
    beginType: 'BeginType',
    capType: 'CapType',
    color: 'Color',
    compoundType: 'CompoundType',
    dashType: 'DashType',
    endArrowLength: 'EndArrowLength',
    endArrowWidth: 'EndArrowWidth',
    endType: 'EndType',
    gradientFill: 'GradientFill',
    isAuto: 'IsAuto',
    isAutomaticColor: 'IsAutomaticColor',
    isVisible: 'IsVisible',
    joinType: 'JoinType',
    style: 'Style',
    transparency: 'Transparency',
    weight: 'Weight',
    weightPt: 'WeightPt',
  };
  declare beginArrowLength?: string;
  declare beginArrowWidth?: string;
  declare beginType?: string;
  declare capType?: string;
  declare color?: Color;
  declare compoundType?: string;
  declare dashType?: string;
  declare endArrowLength?: string;
  declare endArrowWidth?: string;
  declare endType?: string;
  declare gradientFill?: GradientFill;
  declare isAuto?: boolean;
  declare isAutomaticColor?: boolean;
  declare isVisible?: boolean;
  declare joinType?: string;
  declare style?: string;
  declare transparency?: number;
  declare weight?: string;
  declare weightPt?: number;

  constructor(init: LineInit = {}) {
    super();
    this.beginArrowLength = init.beginArrowLength;
    this.beginArrowWidth = init.beginArrowWidth;
    this.beginType = init.beginType;
    this.capType = init.capType;
    this.color = init.color;
    this.compoundType = init.compoundType;
    this.dashType = init.dashType;
    this.endArrowLength = init.endArrowLength;
    this.endArrowWidth = init.endArrowWidth;
    this.endType = init.endType;
    this.gradientFill = init.gradientFill;
    this.isAuto = init.isAuto;
    this.isAutomaticColor = init.isAutomaticColor;
    this.isVisible = init.isVisible;
    this.joinType = init.joinType;
    this.style = init.style;
    this.transparency = init.transparency;
    this.weight = init.weight;
    this.weightPt = init.weightPt;
  }
}
