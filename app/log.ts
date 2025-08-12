import { join, basename, resolve } from "path";
import { existsSync, mkdirSync, appendFileSync } from "fs";
import crypto from "node:crypto";
import chalk from "chalk";

// Define log levels
export enum LogLevel {
  INFO = "INFO",
  WARN = "WARN",
  ERROR = "ERROR",
  DEBUG = "DEBUG",
}

const logDir = resolve(process.cwd(), "log");
if (!existsSync(logDir)) {
  mkdirSync(logDir, { recursive: true });
}

interface LogAdapter {
  log(level: LogLevel, message: string, httpMethod?: string): void;
}

class DefaultLogAdapter implements LogAdapter {
  /**
   * Writes a log message.
   *
   * @param level The log level for the message. One of:
   *   - `LogLevel.INFO`
   *   - `LogLevel.WARN`
   *   - `LogLevel.ERROR`
   *   - `LogLevel.DEBUG`
   * @param message The log message to be written.
   * @param method The HTTP method the log message is related to. Optional.
   */
  log(level: LogLevel, message: string, httpMethod?: string) {
    try {
      const timestamp = new Date().toLocaleString();
      const sanitizedMessage = message.replace(/[\r\n]/g, ' ');
      const methodColor = httpMethod ? chalk.cyan(`${httpMethod} `) : "";
      const logMessage = `[${level}] ${
        httpMethod ? `${httpMethod} ` : ""
      }${timestamp}: ${sanitizedMessage}\n`;
      const coloredMessage = `[${level}] ${methodColor}${timestamp}: ${sanitizedMessage}\n`;

      const logFileName = basename("app.log");
      appendFileSync(join(logDir, logFileName), logMessage);

      switch (level) {
        case LogLevel.ERROR:
          console.error(
            coloredMessage.replace(`[${level}]`, chalk.red(`[${level}]`))
          );
          break;
        case LogLevel.WARN:
          console.warn(
            coloredMessage.replace(`[${level}]`, chalk.yellow(`[${level}]`))
          );
          break;
        case LogLevel.DEBUG:
          console.debug(
            coloredMessage.replace(`[${level}]`, chalk.gray(`[${level}]`))
          );
          break;
        default:
          console.log(
            coloredMessage.replace(`[${level}]`, chalk.blue(`[${level}]`))
          );
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message.replace(/[\r\n]/g, ' ') : 'Unknown error';
      console.error(`Failed to write log: ${errorMessage}`);
    }
  }
}

let logAdapter: LogAdapter = new DefaultLogAdapter();

/**
 * Logs a message at the specified log level using the current log adapter.
 *
 * @param {string} message The message to be logged.
 * @param {LogLevel} [level=LogLevel.INFO] The log level for the message. Default is INFO.
 * @param {string} [method] The HTTP method associated with the log message. Optional.
 */

const writeLog = (
  message: string,
  level: LogLevel = LogLevel.INFO,
  httpMethod?: string
) => {
  logAdapter.log(level, message, httpMethod);
};

class Log {
  /**
   * Writes a log message at the INFO level.
   *
   * @param {string} message The log message to be written.
   */
  info(message: string) {
    writeLog(message, LogLevel.INFO);
  }

  /**
   * Writes a log message at the WARN level.
   *
   * @param {string} message The log message to be written.
   */
  warn(message: string) {
    writeLog(message, LogLevel.WARN);
  }

  /**
   * Writes a log message at the DEBUG level.
   *
   * @param {string} message The log message to be written.
   */

  debug(message: string) {
    writeLog(message, LogLevel.DEBUG);
  }

  /**
   * Writes a log message at the ERROR level.
   *
   * @param {string} message The log message to be written.
   */

  error(message: string) {
    writeLog(message, LogLevel.ERROR);
  }
}

export const log = new Log();
