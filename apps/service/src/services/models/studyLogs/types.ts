////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// GetStudyLogs ////////////////////

export interface GetStudyLogsParams {
  [key: string]: unknown;
  page: number;
  limit: number;
  date: string;
}
export interface GetStudyLogsQuery {
  [key: string]: unknown;
}
export interface GetStudyLogsBody {
  [key: string]: unknown;
}
export interface GetStudyLogsRequestDto {
  params?: GetStudyLogsParams;
  query?: GetStudyLogsQuery;
  body?: GetStudyLogsBody;
}

export interface GetStudyLogsResponseDto {
  success: boolean;
  data: {
    studyLogs: {
      id: string;
      date: string;
      todayGoal: string;
      studyTime: number;
      totalTasks: number;
      incompleteTasks: number;
      completionRate: number;
    }[];
    pagination: {
      currentPage: number;
      totalPages: number;
      totalItems: number;
      hasNext: boolean;
      hasPrev: boolean;
    };
  };
}

export interface GetStudyLogsModel {}

//// GetStudyLogs -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// GetStudyLogsStudyLogId ////////////////////

export interface GetStudyLogsStudyLogIdParams {
  [key: string]: unknown;
  studyLogId: string;
}
export interface GetStudyLogsStudyLogIdQuery {
  [key: string]: unknown;
}
export interface GetStudyLogsStudyLogIdBody {
  [key: string]: unknown;
}
export interface GetStudyLogsStudyLogIdRequestDto {
  params?: GetStudyLogsStudyLogIdParams;
  query?: GetStudyLogsStudyLogIdQuery;
  body?: GetStudyLogsStudyLogIdBody;
}

export interface GetStudyLogsStudyLogIdResponseDto {
  success: boolean;
  data: {
    id: string;
    date: string;
    todayGoal: string;
    studyTime: number;
    tasks: {
      id: string;
      content: string;
      isCompleted: boolean;
    }[];
    review: string;
    completionRate: number;
  };
}

export interface GetStudyLogsStudyLogIdModel {}

//// GetStudyLogsStudyLogId -- /////////////////

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
//// DeleteStudyLogsStudyLogId ////////////////////

export interface DeleteStudyLogsStudyLogIdParams {
  [key: string]: unknown;
  studyLogId: string;
}
export interface DeleteStudyLogsStudyLogIdQuery {
  [key: string]: unknown;
}
export interface DeleteStudyLogsStudyLogIdBody {
  [key: string]: unknown;
}
export interface DeleteStudyLogsStudyLogIdRequestDto {
  params?: DeleteStudyLogsStudyLogIdParams;
  query?: DeleteStudyLogsStudyLogIdQuery;
  body?: DeleteStudyLogsStudyLogIdBody;
}

export interface DeleteStudyLogsStudyLogIdResponseDto {}

export interface DeleteStudyLogsStudyLogIdModel {}

//// DeleteStudyLogsStudyLogId -- /////////////////
