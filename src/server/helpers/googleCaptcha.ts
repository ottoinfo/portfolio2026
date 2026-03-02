const {
  APP_ENV,
  GOOGLE_RECAPTCHA_APPLICATION_CREDENTIALS,
  RECAPTCHA_WEBSITE_KEY_ID,
} = process.env

const PROJECT_ID = 'leafgroup-saatchi-recaptcha'
const ASSESSMENT_NAME = 'easel-node'

export interface CaptchaAssessmentParams {
  action: string
  endpoint?: string
  token: string
  remoteIp?: string
  userAgent?: string
}

export interface CaptchaAssessmentResult {
  success: boolean
  action?: string
  reasons?: string[]
  score?: number
  error?: string
}

interface CreateAssessmentRequest {
  assessment: { event: unknown; name: string }
  parent: string
}

interface RecaptchaClient {
  projectPath: (projectId: string) => string
  createAssessment: (
    request: CreateAssessmentRequest,
    callback: (err: Error | null, response?: AssessmentResponse) => void
  ) => void
}

interface AssessmentResponse {
  tokenProperties: { valid: boolean; invalidReason?: string; action?: string }
  riskAnalysis: { reasons?: string[]; score?: number }
}

const clientAssessmentPromise = async ({
  client,
  request,
}: {
  client: RecaptchaClient
  request: CreateAssessmentRequest
}): Promise<CaptchaAssessmentResult> => {
  return new Promise((resolve) => {
    client.createAssessment(request, (err, response) => {
      if (err) {
        console.error('Captcha ERROR', { err })
        resolve({
          success: false,
          error: `Captcha ERROR: ${JSON.stringify(err)}`,
        })
        return
      }
      if (!response?.tokenProperties.valid) {
        resolve({
          success: false,
          error: `Captcha failed because the token was: ${response.tokenProperties.invalidReason ?? 'invalid'}`,
        })
        return
      }
      resolve({
        action: response.tokenProperties.action,
        reasons: response.riskAnalysis.reasons,
        score: response.riskAnalysis.score,
        success: true,
      })
    })
  })
}

export const getCaptchaAssessment = async ({
  action,
  token,
  remoteIp,
  userAgent,
}: CaptchaAssessmentParams): Promise<CaptchaAssessmentResult> => {
  const { RecaptchaEnterpriseServiceClient } = await import(
    '@google-cloud/recaptcha-enterprise'
  )
  const credentials = JSON.parse(
    GOOGLE_RECAPTCHA_APPLICATION_CREDENTIALS ?? '{}'
  )
  const client = new RecaptchaEnterpriseServiceClient({ credentials }) as unknown as RecaptchaClient
  const projectPath = client.projectPath(PROJECT_ID)
  const event = {
    expectedAction: action,
    siteKey: RECAPTCHA_WEBSITE_KEY_ID,
    token,
    userAgent,
    userIpAddress: remoteIp,
  }
  const assessment = {
    event,
    name: ASSESSMENT_NAME,
  }
  const request = {
    assessment,
    parent: projectPath,
  }
  return clientAssessmentPromise({ client, request })
}
