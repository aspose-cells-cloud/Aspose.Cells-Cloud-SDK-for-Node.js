// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * AggregateResultByColor
 *
 * Represents the result of an aggregate operation grouped by cell background or font color.
 */
export interface AggregateResultByColorInit {
  aggregateOperation?: string;
  colorName?: string;
  count?: number;
  sum?: number;
  maxValue?: number;
  minValue?: number;
  averageValue?: number;
}

export default class AggregateResultByColor extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    aggregateOperation: 'AggregateOperation',
    colorName: 'ColorName',
    count: 'Count',
    sum: 'Sum',
    maxValue: 'MaxValue',
    minValue: 'MinValue',
    averageValue: 'AverageValue',
  };
  declare aggregateOperation?: string;
  declare colorName?: string;
  declare count?: number;
  declare sum?: number;
  declare maxValue?: number;
  declare minValue?: number;
  declare averageValue?: number;

  constructor(init: AggregateResultByColorInit = {}) {
    super();
    this.aggregateOperation = init.aggregateOperation;
    this.colorName = init.colorName;
    this.count = init.count;
    this.sum = init.sum;
    this.maxValue = init.maxValue;
    this.minValue = init.minValue;
    this.averageValue = init.averageValue;
  }
}
