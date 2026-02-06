////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// GetTimers ////////////////////

export interface GetTimersParams {
  [key: string]: unknown;
}
export interface GetTimersQuery {
  [key: string]: unknown;
}
export interface GetTimersBody {
  [key: string]: unknown;
}
export interface GetTimersRequestDto {
  params?: GetTimersParams;
  query?: GetTimersQuery;
  body?: GetTimersBody;
}

export interface GetTimersResponseDto {
  timerId: string;
  studyLogId: string;
  splitTimes: {
    date: string;
    timeSpent: number;
  }[];
  startTime: string;
  lastUpdateTime: string;
}

export interface GetTimersModel {}

//// GetTimers -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// PostTimers ////////////////////

export interface PostTimersParams {
  [key: string]: unknown;
}
export interface PostTimersQuery {
  [key: string]: unknown;
}
export interface PostTimersBody {
  [key: string]: unknown;
  todayGoal: string;
  tasks: string[];
}
export interface PostTimersRequestDto {
  params?: PostTimersParams;
  query?: PostTimersQuery;
  body?: PostTimersBody;
}

export interface PostTimersResponseDto {
  message: string;
  studyLogId: string;
  timerId: string;
  startTime: string;
}

export interface PostTimersModel {}

//// PostTimers -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// PutTimersTimerId ////////////////////

export interface PutTimersTimerIdParams {
  [key: string]: unknown;
  timerId: string;
}
export interface PutTimersTimerIdQuery {
  [key: string]: unknown;
}
export interface PutTimersTimerIdBody {
  [key: string]: unknown;
  splitTimes: {
    date: string;
    timeSpent: number;
  }[];
}
export interface PutTimersTimerIdRequestDto {
  params?: PutTimersTimerIdParams;
  query?: PutTimersTimerIdQuery;
  body?: PutTimersTimerIdBody;
}

export interface PutTimersTimerIdResponseDto {
  message: string;
  startTime: string;
  splitTimes: {
    date: string;
    timeSpent: number;
  }[];
  lastUpdateTime: string;
}

export interface PutTimersTimerIdModel {}

//// PutTimersTimerId -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// DeleteTimersTimerId ////////////////////

export interface DeleteTimersTimerIdParams {
  [key: string]: unknown;
  timerId: string;
}
export interface DeleteTimersTimerIdQuery {
  [key: string]: unknown;
}
export interface DeleteTimersTimerIdBody {
  [key: string]: unknown;
}
export interface DeleteTimersTimerIdRequestDto {
  params?: DeleteTimersTimerIdParams;
  query?: DeleteTimersTimerIdQuery;
  body?: DeleteTimersTimerIdBody;
}

export interface DeleteTimersTimerIdResponseDto {
  message: string;
}

export interface DeleteTimersTimerIdModel {}

//// DeleteTimersTimerId -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// PostTimersTimerIdStop ////////////////////

export interface PostTimersTimerIdStopParams {
  [key: string]: unknown;
  timerId: string;
}
export interface PostTimersTimerIdStopQuery {
  [key: string]: unknown;
}
export interface PostTimersTimerIdStopBody {
  [key: string]: unknown;
}
export interface PostTimersTimerIdStopRequestDto {
  params?: PostTimersTimerIdStopParams;
  query?: PostTimersTimerIdStopQuery;
  body?: PostTimersTimerIdStopBody;
}

export interface PostTimersTimerIdStopResponseDto {
  splitTimes: {
    date: string;
    timeSpent: number;
  }[];
  review: string;
  tasks: [
    {
      content: string;
      isCompleted: boolean;
    },
  ];
}

export interface PostTimersTimerIdStopModel {}

//// PostTimersTimerIdStop -- /////////////////
