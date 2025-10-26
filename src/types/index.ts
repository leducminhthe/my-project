import { Moment } from 'moment';

export interface ITaskModel {
  id: number;
  resourceId: number;
  from: Moment;
  to: Moment;
  classes: string;
  label?: string;
  html?: string;
  enableResize?: boolean;
  enableDragging?: boolean;
  buttonClasses?: string;
}

export interface IListHeightLabel {
  resourceId: number;
  count: number;
}

export interface IModelRow {
  classes?: string;
  id: number;
  label?: string;
  name?: string;
  nameCalHeight?: string;
  work?: string;
}

export interface IRowGantt {
  allParents: string[];
  childLevel: number;
  height: number;
  parent: string;
  y: number;
  model: IModelRow;
}

export interface IDataWorkCreate {
  id: number;
  name: string;
  colorWorkType: number;
  rowOldId?: number;
}

export interface IPosition {
  visibility: 'inherit' | 'hidden' | 'visible';
  x?: number | undefined;
  y?: number | undefined;
};

export interface IPreviousState {
  from?: Moment;
  left?: number;
  to?: Moment;
  top?: number;
  width?: number;
  resourceId?: number;
}

export interface ISourceRow {
  allParents?: string[];
  childLevel?: number;
  height?: number;
  model?: IModelRow;
  parent?: string;
  y: number;
}

export interface ITargetRow {
  allParents?: string[];
  childLevel?: number;
  height?: number;
  model?: IModelRow;
  parent?: string;
  y: number;
}

export interface ITask {
  height?: number;
  model?: ITaskModel;
  left?: number;
  top?: number;
  width?: number;
}

export interface IEventGanttChange {
  previousState?: IPreviousState;
  sourceRow?: ISourceRow;
  targetRow?: ITargetRow;
  task?: ITask;
};