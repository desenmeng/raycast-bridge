/// <reference types="@raycast/api">

/* 🚧 🚧 🚧
 * This file is auto-generated from the extension's manifest.
 * Do not modify manually. Instead, update the `package.json` file.
 * 🚧 🚧 🚧 */

/* eslint-disable @typescript-eslint/ban-types */

type ExtensionPreferences = {}

/** Preferences accessible in all the extension's commands */
declare type Preferences = ExtensionPreferences

declare namespace Preferences {
  /** Preferences accessible in the `start-server` command */
  export type StartServer = ExtensionPreferences & {}
  /** Preferences accessible in the `stop-server` command */
  export type StopServer = ExtensionPreferences & {}
  /** Preferences accessible in the `status` command */
  export type Status = ExtensionPreferences & {}
}

declare namespace Arguments {
  /** Arguments passed to the `start-server` command */
  export type StartServer = {}
  /** Arguments passed to the `stop-server` command */
  export type StopServer = {}
  /** Arguments passed to the `status` command */
  export type Status = {}
}

