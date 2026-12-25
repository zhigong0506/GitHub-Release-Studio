/* GitHub Release Studio: keep the Turbo cache bridge in the page world, without extension APIs. */
import { installTurboBridge, type BridgeWindow } from '../vendor/github-chinese/src/core/turbo-bridge'

if (location.origin === 'https://github.com' && window.top === window) {
  installTurboBridge(window as BridgeWindow)
}
