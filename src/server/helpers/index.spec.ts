import { describe, it, expect } from 'vitest'
import { saRedirect } from './index'

const REQ_US = { storeLocale: 'en-us' }
const REQ_AU = { storeLocale: 'en-au' }
const RES = { redirect: (url: string) => url }
const URL = '/account/profile/'
const { SITE_URL } = process.env
const RESULT_PROFILE_URL_US = `${SITE_URL}/account/profile/`
const RESULT_PROFILE_URL_AU = `${SITE_URL}/en-au/account/profile/`

describe('saRedirect', () => {
  it('Test store locale `en-us` for profile', () => {
    expect(
      saRedirect(
        REQ_US as Parameters<typeof saRedirect>[0],
        RES as Parameters<typeof saRedirect>[1],
        URL
      )
    ).toEqual(RESULT_PROFILE_URL_US)
  })

  it('Test store locale `en-au` for profile', () => {
    expect(
      saRedirect(
        REQ_AU as Parameters<typeof saRedirect>[0],
        RES as Parameters<typeof saRedirect>[1],
        URL
      )
    ).toEqual(RESULT_PROFILE_URL_AU)
  })
})
