export const APP_CONSTANTS = {
    TOKEN_KEY: "taskflow_auth_token",
    REFRESH_TOKEN_KEY: "taskflow_refresh_token",
    USER_KEY: "taskflow_user",
    THEME_KEY: "taskflow_theme",

    // API Endpoints
    API: {
        AUTH: {
            LOGIN: "/auth/login",
            REGISTER: "/auth/register",
            LOGOUT: "/auth/logout",
            REFRESH: "/auth/refresh",
            ME: "/auth/me",
        },
        TASKS: {
            BASE: "/tasks",
            BY_ID: (id: string) => `/tasks/${id}`,
            BY_PROJECT: (projectId: string) => `/tasks/project/${projectId}`
        },
        PROJECTS: {
            BASE: "/projects",
            BY_ID: (id: string) => `/projects/${id}`,
        },
        USERS: {
            BASE: "/users",
            BY_ID: (id: string) => `/users/${id}`,
        }
    },

    // Pagination
    DEFAULT_PAGE_SIZE: 20,
    PAGE_SIZE_OPTIONS: [10, 20, 50, 100],

    // Timeouts
    HTTP_TIMEOUT: 30000, // 30 seconds
    DEBOUNCE_TIME: 300,  // 300ms for search

    // Validation
    MIN_PASSWORD_LENGTH: 8,
    MAX_TASK_TITLE_LENGTH: 100,
    MAX_DESCRIPTION_LENGTH: 1000,
} as const;