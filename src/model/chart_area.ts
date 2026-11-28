// Generated from aspose.cells.cloud.specification.json - do not edit.
import ChartFrame, { ChartFrameInit } from './chart_frame.js';

/**
 * ChartArea
 *
 * Encapsulates the object that represents the chart area in the worksheet.
 */
export interface ChartAreaInit extends ChartFrameInit {
}

export default class ChartArea extends ChartFrame {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {};

  constructor(init: ChartAreaInit = {}) {
    super(init);
  }
}
