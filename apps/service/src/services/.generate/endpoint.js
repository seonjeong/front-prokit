// export const endpoint = {
//   methodA: "/",
// };

// getHealth
export const healthEndPoint = {
  getHealth: '/health',
  getHealth2: '/health2',
};

// signUp
export const signUpEndpoint = {
  postSignUp: '/signup',
  getSignUpCheckEmail: '/signup/check-email',
  getSignUpCheckNickname: '/signup/check-nickname',
};

// auth
export const authEndpoint = {
  postAuthLogin: '/auth/login',
  postAuthLogout: '/auth/logout',
  postAuthRefresh: '/auth/refresh',
};

export const timersEndPoint = {
  getTimers: '/timers',
  postTimers: '/timers',
  putTimersTimerId: '/timers',
  deleteTimersTimerId: '/timers',
  postTimersTimerIdStop: '/timers',
};

export const taskEndPoint = {
  putStudyLogIdTasks: '/', // /{studyLogId}/tasks
};

export const studyLogsEndPoint = {
  getStudyLogs: '/study-logs',
  getStudyLogsStudyLogId: '/study-logs',
  deleteStudyLogsStudyLogId: '/study-logs',
};

export const endpoints = {
  health: healthEndPoint,
  signUp: signUpEndpoint,
  auth: authEndpoint,
  timers: timersEndPoint,
  task: taskEndPoint,
  studyLogs: studyLogsEndPoint,
};
