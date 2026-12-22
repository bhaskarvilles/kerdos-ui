import pc from 'picocolors'

export const logger = {
  info: (message: string) => console.log(message),
  success: (message: string) => console.log(`${pc.green('✔')} ${message}`),
  warn: (message: string) => console.log(`${pc.yellow('!')} ${message}`),
  error: (message: string) => console.error(`${pc.red('✖')} ${message}`),
  dim: (message: string) => console.log(pc.dim(message)),
  break: () => console.log(''),
}

/** Error with a message that is safe to show to the user without a stack trace */
export class CliError extends Error {
  constructor(message: string, public hint?: string) {
    super(message)
    this.name = 'CliError'
  }
}
