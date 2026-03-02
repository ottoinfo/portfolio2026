import { WebClient } from "@slack/web-api";
import Logger from "./logger";

const {
  APP_ENV,
  EASEL_RELEASE,
  INSTANA_SERVICE_NAME,
  NODE_ENV,
  SLACK_TOKEN,
  POD_NAME,
  POD_NAMESPACE,
  NODE_IP,
} = process.env;

export interface SendNotificationOptions {
  title?: string;
  text?: string;
  color?: string;
  type?: string;
  error?: Error & { status?: number };
  message?: string | Record<string, unknown>;
  fields?: Array<{ title: string; value: string }>;
  apiErrorLog?: boolean;
}

class SlackNotifications {
  private slackToken: string;
  private channelName: string;
  private slackClient: WebClient;

  constructor() {
    this.slackToken = SLACK_TOKEN ?? "";
    this.channelName =
      NODE_ENV === "development" || APP_ENV === "local"
        ? "saatchi_easel_local"
        : "saatchi_easel";
    this.slackClient = new WebClient(this.slackToken);
  }

  createCodeBlock(
    code: string | Record<string, unknown> = "",
    title = "",
  ): string {
    if (!code) {
      return "";
    }
    const formatCode =
      typeof code === "string" ? code.trim() : JSON.stringify(code, null, 2);
    const tripleBackticks = "```";
    return `_${title}_${tripleBackticks}${formatCode}${tripleBackticks}\n`;
  }

  sendNotification({
    title = "",
    text = "",
    color,
    type,
    error,
    message,
    fields,
    apiErrorLog,
  }: SendNotificationOptions): void {
    (async () => {
      try {
        if (APP_ENV === "local") {
          // return
        }
        const errorBlock =
          error && typeof error === "object"
            ? {
                title: `${error.name}: ${error.message}`,
                color: (error.status ?? 0) < 500 ? "warning" : "danger",
                text: this.createCodeBlock(error.stack, "Stack Trace"),
              }
            : {};
        let messageBlock: { text?: string } = {};
        if (message) {
          messageBlock =
            typeof message === "object"
              ? { text: `${text}\n${this.createCodeBlock(message, "")}` }
              : { text: `${text}${message ? "\n" : ""}${message ?? ""}` };
        }
        await this.slackClient.chat.postMessage({
          channel: this.channelName,
          attachments: [
            {
              color: color ?? (type === "success" ? "good" : "danger"),
              title: title || "Easel Message",
              text,
              mrkdwn_in: ["text"],
              footer: "node/express",
              fields: [
                {
                  title: "Environment",
                  value: `${APP_ENV} ( ${type ?? "Error"} )`,
                  short: true,
                },
                ...(fields && Array.isArray(fields) ? fields : []),
                INSTANA_SERVICE_NAME && EASEL_RELEASE
                  ? {
                      title: "Service/Release ",
                      value: `${INSTANA_SERVICE_NAME ?? ""} / ${EASEL_RELEASE ?? ""}`,
                      short: true,
                    }
                  : null,
                POD_NAME && POD_NAMESPACE && NODE_IP
                  ? {
                      title: "Pod info ",
                      value: `${POD_NAME ?? ""} / ${POD_NAMESPACE ?? ""} / ${NODE_IP ?? ""}`,
                      short: true,
                    }
                  : null,
                apiErrorLog
                  ? {
                      title: "via Easel API Log",
                      value: `${apiErrorLog}`,
                      short: true,
                    }
                  : null,
              ].filter(Boolean) as Array<{
                title: string;
                value: string;
                short: boolean;
              }>,
              ...errorBlock,
              ...messageBlock,
              ts: String(Math.floor(Date.now() / 1000)),
            },
          ],
        });
      } catch (err) {
        Logger.info("Error Sending SLACK Notifications", { error: err });
      }
    })();
  }
}

const singleton = new SlackNotifications();
export default singleton;
