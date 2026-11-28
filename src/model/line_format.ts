// Generated from aspose.cells.cloud.specification.json - do not edit.
import FillFormat, { FillFormatInit } from './fill_format.js';

/**
 * LineFormat
 *
 * Represents all setting of the line.
 */
export interface LineFormatInit extends FillFormatInit {
  /** Gets and sets the begin arrow length type of the line. */
  beginArrowheadLength?: string;
  /** Gets and sets the begin arrow type of the line. */
  beginArrowheadStyle?: string;
  /** Gets and sets the begin arrow width type of the line. */
  beginArrowheadWidth?: string;
  /** Specifies the ending caps. */
  capType?: string;
  /** Specifies the line compound type. */
  compoundType?: string;
  /** Specifies the line dash type. */
  dashStyle?: string;
  /** Gets and sets the end arrow length type of the line. */
  endArrowheadLength?: string;
  /** Gets and sets the end arrow type of the line. */
  endArrowheadStyle?: string;
  /** Gets and sets the end arrow width type of the line. */
  endArrowheadWidth?: string;
  /** Specifies the line join type. */
  joinType?: string;
  /** Gets or sets the weight of the line in unit of points. */
  weight?: number;
}

export default class LineFormat extends FillFormat {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    beginArrowheadLength: 'BeginArrowheadLength',
    beginArrowheadStyle: 'BeginArrowheadStyle',
    beginArrowheadWidth: 'BeginArrowheadWidth',
    capType: 'CapType',
    compoundType: 'CompoundType',
    dashStyle: 'DashStyle',
    endArrowheadLength: 'EndArrowheadLength',
    endArrowheadStyle: 'EndArrowheadStyle',
    endArrowheadWidth: 'EndArrowheadWidth',
    joinType: 'JoinType',
    weight: 'Weight',
  };
  declare beginArrowheadLength?: string;
  declare beginArrowheadStyle?: string;
  declare beginArrowheadWidth?: string;
  declare capType?: string;
  declare compoundType?: string;
  declare dashStyle?: string;
  declare endArrowheadLength?: string;
  declare endArrowheadStyle?: string;
  declare endArrowheadWidth?: string;
  declare joinType?: string;
  declare weight?: number;

  constructor(init: LineFormatInit = {}) {
    super(init);
    this.beginArrowheadLength = init.beginArrowheadLength;
    this.beginArrowheadStyle = init.beginArrowheadStyle;
    this.beginArrowheadWidth = init.beginArrowheadWidth;
    this.capType = init.capType;
    this.compoundType = init.compoundType;
    this.dashStyle = init.dashStyle;
    this.endArrowheadLength = init.endArrowheadLength;
    this.endArrowheadStyle = init.endArrowheadStyle;
    this.endArrowheadWidth = init.endArrowheadWidth;
    this.joinType = init.joinType;
    this.weight = init.weight;
  }
}
