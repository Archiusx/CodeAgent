
export interface ConversionResult {
  algorithm: string[];
  flowchartMermaid: string;
  explanation: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
