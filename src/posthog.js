import posthog from 'posthog-js'

const posthogKey = import.meta.env.VITE_POSTHOG_KEY
const posthogHost = import.meta.env.VITE_POSTHOG_HOST

if (posthogKey && posthogHost) {
  posthog.init(posthogKey, {
    api_host: posthogHost,
    capture_exceptions: {
      capture_unhandled_errors: true,
      capture_unhandled_rejections: true,
      capture_console_errors: false,
    },
    logs: {
      serviceName: 'spax-dashboard',
      environment: import.meta.env.MODE,
    },
  })
} else if (import.meta.env.DEV) {
  const missingVariable = posthogKey ? 'VITE_POSTHOG_HOST' : 'VITE_POSTHOG_KEY'

  console.error(
    `${missingVariable} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missingVariable} is configured`,
  )
}

export function identifyUser(user) {
  if (!posthogKey || !posthogHost) return

  posthog.identify(user.id, {
    name: user.name,
    role: user.role,
  })
}

export function resetUser() {
  if (!posthogKey || !posthogHost) return

  posthog.reset()
}

export function capture(event, properties) {
  if (!posthogKey || !posthogHost) return

  posthog.capture(event, properties)
}

export const posthogLogger = {
  info(message, attributes) {
    if (!posthogKey || !posthogHost) return

    posthog.logger.info(message, attributes)
  },
}

export default posthog
