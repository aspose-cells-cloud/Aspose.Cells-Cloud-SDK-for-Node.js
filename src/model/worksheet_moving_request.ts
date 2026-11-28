// Generated from aspose.cells.cloud.specification.json - do not edit.
import ModelBase from '../model-base.js';

/**
 * WorksheetMovingRequest
 *
 * Used by workbook moving requests.
 */
export interface WorksheetMovingRequestInit {
  /** Destination worksheet name. */
  destinationWorksheet?: string;
  /** Position to move. Can be BEFORE or AFTER. */
  position?: string;
}

export default class WorksheetMovingRequest extends ModelBase {
  /** camelCase property -> spec PascalCase wire name (own properties). */
  static attributeMap: Record<string, string> = {
    destinationWorksheet: 'DestinationWorksheet',
    position: 'Position',
  };
  declare destinationWorksheet?: string;
  declare position?: string;

  constructor(init: WorksheetMovingRequestInit = {}) {
    super();
    this.destinationWorksheet = init.destinationWorksheet;
    this.position = init.position;
  }
}
