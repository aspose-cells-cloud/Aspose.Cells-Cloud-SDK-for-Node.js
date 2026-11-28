// Generated from aspose.cells.cloud.specification.json - do not edit.
import LinkElement, { LinkElementInit } from './link_element.js';
import type Series from './series.js';

/**
 * SeriesItems
 *
 * Class Summary: - Features: Active class participation, group projects, quizzes, and final exam.
 */
export interface SeriesItemsInit extends LinkElementInit {
  /** This property allows setting and getting data for the category. */
  categoryData?: string;
  isColorVaried?: boolean;
  secondCatergoryData?: string;
  seriesList?: Array<Series>;
}

export default class SeriesItems extends LinkElement {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    categoryData: 'CategoryData',
    isColorVaried: 'IsColorVaried',
    secondCatergoryData: 'SecondCatergoryData',
    seriesList: 'SeriesList',
  };
  declare categoryData?: string;
  declare isColorVaried?: boolean;
  declare secondCatergoryData?: string;
  declare seriesList?: Array<Series>;

  constructor(init: SeriesItemsInit = {}) {
    super(init);
    this.categoryData = init.categoryData;
    this.isColorVaried = init.isColorVaried;
    this.secondCatergoryData = init.secondCatergoryData;
    this.seriesList = init.seriesList;
  }
}
