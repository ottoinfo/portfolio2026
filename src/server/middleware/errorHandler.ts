import type { Request, Response, NextFunction } from "express";
import { errorPayload } from "../apis/helpers";
import { getSlackFields, Logger, saRedirect, Slack } from "../helpers";
import { ERRORS, DELETED } from "../helpers/Errors";
import { errorPage } from "../routes/helpers";

const { APP_ENV, NODE_ENV } = process.env;
const isDev = NODE_ENV !== "production";

interface CustomErrorWithData extends Error {
  data?: {
    log?: boolean;
    slack?: boolean;
    statusCode?: number;
    status?: number;
    resourceType?: keyof typeof DELETED;
    errorMessages?: string[];
    errorCodes?: string[];
    message?: string;
    messages?: string[];
    apiResponse?: { payload?: { errors?: unknown } };
    response?: unknown;
    paletteErrors?: unknown;
  };
}

const getDevLogging = (): Record<string, string> => {
  const {
    LOG_API,
    LOG_AUTHENTICATION,
    LOG_LOGIN,
    LOG_PARAMS,
    LOG_TOKEN,
    LOG_PALETTE,
    LOG_REPORT,
    LOG_ROUTE,
    LOG_UNKNOWN_API,
    LOG_INVALID_SESSION,
    LOG_VALIDATE_ADMIN_SESSION,
  } = process.env;
  return {
    [ERRORS.API]: LOG_API ?? "ON",
    [ERRORS.AUTHENTICATION]: LOG_AUTHENTICATION ?? "ON",
    [ERRORS.LOGIN]: LOG_LOGIN ?? "ON",
    [ERRORS.PARAMS]: LOG_PARAMS ?? "ON",
    [ERRORS.TOKEN]: LOG_TOKEN ?? "ON",
    [ERRORS.PALETTE]: LOG_PALETTE ?? "ON",
    [ERRORS.REPORT]: LOG_REPORT ?? "ON",
    [ERRORS.ROUTE]: LOG_ROUTE ?? "ON",
    [ERRORS.UNKNOWN_API]: LOG_UNKNOWN_API ?? "ON",
    [ERRORS.INVALID_SESSION]: LOG_INVALID_SESSION ?? "ON",
    [ERRORS.VALIDATE_ADMIN_SESSION]: LOG_VALIDATE_ADMIN_SESSION ?? "ON",
  };
};

const qaTestingMiddleware = (
  error: CustomErrorWithData,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  try {
    const isSSR = (res.locals as { ssr?: boolean }).ssr;
    if (!isSSR) {
      const qaHeader = (req.header("QA-TESTING") as string) ?? "";
      if (APP_ENV !== "production" && qaHeader === "SAATCHI_DEVELOPER") {
        const { data, name } = error;
        const { errorMessages, message, statusCode, errorCodes } = data ?? {};
        if (name === ERRORS.INVALID_SESSION || name === ERRORS.CAPTCHA) {
          return next(error);
        }
        return res.status(statusCode ?? 404).json({
          ...errorPayload,
          error,
          errorMessages,
          errorCodes,
          message: message ?? "unknown error",
          info: "qaTestingMiddleware",
        }) as unknown as void;
      }
    }
    return next(error);
  } catch {
    return next(error);
  }
};

const logMiddleware = (
  error: CustomErrorWithData,
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  try {
    const { name, data } = error;
    const { log } = data ?? {};
    const reqWithExt = req as Request & {
      body?: unknown;
      customerId?: string;
      guestId?: string;
      method?: string;
      path?: string;
      query?: unknown;
      requestId?: string;
      userId?: string;
    };
    const {
      body,
      customerId,
      guestId,
      method,
      path,
      query,
      requestId,
      userId,
    } = reqWithExt;
    const userInfo = {
      customerId,
      guestId,
      userId,
    };
    const originalRequest = {
      body,
      method,
      path,
      query,
      requestId,
    };
    if (isDev) {
      Logger.error(`Error TRY ${JSON.stringify(error)}`);
      const availableLogs = getDevLogging();
      if (availableLogs[name] !== "OFF") {
        Logger.error({ error, originalRequest, userInfo });
      }
    } else if (log !== false) {
      Logger.error({ error, originalRequest, userInfo });
    }
    next(error);
  } catch {
    next(error);
  }
};

const slackMiddleware = (
  error: CustomErrorWithData,
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  try {
    const { message, data } = error;
    const slack = data?.slack;
    const qaHeader = (req.header("QA-TESTING") as string) ?? "";
    if (
      slack ||
      (APP_ENV !== "production" && qaHeader === "SLACK_NOTIFICATION")
    ) {
      const slackFields = getSlackFields(req);
      Slack.sendNotification({
        title: message,
        type: "Error Middleware",
        error,
        fields: Array.isArray(slackFields) ? slackFields : undefined,
      });
    }
    next(error);
  } catch {
    next(error);
  }
};

const ssrMiddleware = (
  error: CustomErrorWithData,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const isSSR = (res.locals as { ssr?: boolean }).ssr;
    if (isSSR) {
      const nextApp = (
        req.app as unknown as { get: (k: string) => unknown }
      ).get("nextApp");
      let errorMessage =
        (res.locals as { errorMessage?: Record<string, unknown> })
          .errorMessage ?? {};
      const { data } = error;
      const statusCode = data?.statusCode;
      const resourceType = data?.resourceType;
      if (statusCode === 410 && resourceType && DELETED[resourceType]) {
        errorMessage = {
          message: DELETED[resourceType],
          statusCode: 410,
        };
      }
      const nextData = {
        name: "Error - Saatchi Art",
        ...errorMessage,
        reason: error.name ?? "unknown",
        statusCode,
      };
      return errorPage({ req, res, data: nextData });
    }
    return next(error);
  } catch (err) {
    Logger.debug("Please pass in custom Error Type", { err });
    return next(error);
  }
};

const apiResponseMiddleware = (
  error: CustomErrorWithData,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { name, data } = error;
  const { errorMessages, errorCodes, message, statusCode } = data ?? {};
  switch (name) {
    case "ReferenceError":
      return res.status(500).send({
        ...errorPayload,
        message: "ReferenceError",
        stack: error.stack,
      });
    case "SyntaxError":
      return res.status(400).send({
        ...errorPayload,
        message: "JSON parse error",
        ...(isDev ? { error } : {}),
      });
    case ERRORS.API:
    case ERRORS.LEGACY:
    case ERRORS.TOKEN:
    case ERRORS.VALIDATE_ADMIN_SESSION:
    case ERRORS.INVALID_ROUTE:
      return res.status(statusCode ?? 404).json({
        ...errorPayload,
        ...(message ? { message } : {}),
        ...(isDev ? { error } : {}),
      });
    case ERRORS.PALETTE: {
      return res.status(statusCode ?? 400).json({
        ...errorPayload,
        ...(errorMessages ? { errorMessages } : {}),
        ...(errorCodes ? { errorCodes } : {}),
        ...(message ? { message } : {}),
        ...(isDev ? { debugPalette: error } : {}),
      });
    }
    case ERRORS.PALETTE_VALIDATION: {
      const { paletteErrors } = data ?? {};
      return res.status(statusCode ?? 400).json({
        ...errorPayload,
        ...(message ? { message } : {}),
        paletteErrors,
        ...(isDev ? { debugPalette: error } : {}),
      });
    }
    case ERRORS.PARAMS:
    case ERRORS.INVALID_PARAM:
      return res
        .status(statusCode ?? 422)
        .json({ ...errorPayload, ...(message ? { message } : {}) });
    case ERRORS.INVALID_RESPONSE:
      return res
        .status(statusCode ?? 400)
        .json({ ...errorPayload, ...(message ? { message } : {}) });
    case ERRORS.PRIVATE:
      return res
        .status(statusCode ?? 400)
        .json({ ...errorPayload, ...(message ? { message } : {}) });
    case ERRORS.EMAIL_VERIFICATION:
      return res
        .status(401)
        .json({ ...errorPayload, ...(message ? { message } : {}) });
    case ERRORS.UNKNOWN_API:
      return res
        .status(404)
        .json({ ...errorPayload, message: "Unknown API Endpoint" });
    case ERRORS.ALGOLIA:
      return res
        .status(data?.status ?? 404)
        .json({ ...errorPayload, payload: data?.response ?? {} });
    case ERRORS.AUTHENTICATION: {
      return saRedirect(
        req as Parameters<typeof saRedirect>[0],
        res,
        `/authentication?redirect_url=${encodeURI(req.url ?? "")}&message=1`,
      ) as unknown as void;
    }
    case ERRORS.XSS_ATTACK:
      return saRedirect(
        req as Parameters<typeof saRedirect>[0],
        res,
        "/",
        301,
      ) as unknown as void;
    case ERRORS.PALETTE_TIMEOUT:
      return res
        .status(data?.status ?? 400)
        .send({ ...errorPayload, timeout: true });
    default:
      return res.status(500).send(errorPayload);
  }
};

const errorHandlerMiddleware = [
  qaTestingMiddleware,
  logMiddleware,
  slackMiddleware,
  ssrMiddleware,
  apiResponseMiddleware,
];

export default errorHandlerMiddleware;
