// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';
import type Color from './color.js';
import type Range from './range.js';

/**
 * RangeSetOutlineBorderRequest
 *
 * Indicates range set outline border request.
 */
export interface RangeSetOutlineBorderRequestInit {
  /** Encapsulates the object that represents a range of cells within a spreadsheet. */
  range?: Range;
  /** LeftBorder, RightBorder, TopBorder, BottomBorder, DiagonalDown, DiagonalUp, Vertical and Horizontal. */
  borderEdge?: string;
  /** None, Thin, Medium, Dashed, Dotted, Thick, Double, Hair, MediumDashed, DashDot, MediumDashDot, DashDotDot, MediumDashDotDot and SlantedDashDot. */
  borderStyle?: string;
  /** Border color. */
  borderColor?: Color;
}

export default class RangeSetOutlineBorderRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    range: 'Range',
    borderEdge: 'borderEdge',
    borderStyle: 'borderStyle',
    borderColor: 'borderColor',
  };
  declare range?: Range;
  declare borderEdge?: string;
  declare borderStyle?: string;
  declare borderColor?: Color;

  constructor(init: RangeSetOutlineBorderRequestInit = {}) {
    super();
    this.range = init.range;
    this.borderEdge = init.borderEdge;
    this.borderStyle = init.borderStyle;
    this.borderColor = init.borderColor;
  }
}
