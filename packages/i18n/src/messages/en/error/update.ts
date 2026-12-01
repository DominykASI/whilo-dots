import { defineMessages } from "../../../message";

export const messages = defineMessages("error.update", {
  "error.update.unsupported": "Updates are available in installed desktop builds.",
  "error.update.notReady": "An update is not ready to install.",
  "error.update.restartFailed": "Whilo could not restart to install the update.",
  "error.update.downloadStalled": "The update download stopped responding. Try again.",
  "error.update.installFailed": "Could not install the update. Quit and reopen Whilo, then try again.",
  "error.update.notInstalled": "The last restart did not install the update. Restart to try again.",
  "error.update.downloadFailed": "Could not download the update. Try again.",
  "error.update.signatureNotConfirmed":
    "Whilo could not verify the update. Try again. If this error continues, download Whilo from whilo.onerall.com/download.",
  "error.update.checkFailed": "Could not check for updates. Try again.",
  "error.update.checkStalled": "The update check stopped responding. Try again.",
  "error.update.checkOffline": "Could not reach the update service. Check your internet connection, then try again.",
  "error.update.checkUnavailable": "The update service did not answer. Whilo tries again on its own in a few minutes.",
  "error.update.checkNoRelease":
    "No published update was found for this platform. Whilo tries again on its own in a few minutes.",
  "error.update.managedByNix": "Nix installs updates for this copy of Whilo. Update it with Nix.",
  "error.update.managedByHost":
    "Updates on this Mac are installed by the host. The update stays ready until the host's maintenance runs.",
  "error.update.siblingSession":
    "Another Whilo session is still running from this application. Stop Whilo in every other macOS user account first, then install the update again.",
  "error.update.siblingSessionSameAccount":
    "Another Whilo process is still running in this user account. Quit it, then install the update again.",
  "error.update.siblingCheckFailed": "Could not verify other Whilo sessions. Try again before installing.",
  "error.update.readOnlyLocation":
    "Whilo cannot install updates from this location. Quit Whilo. In Finder, drag Whilo into the Applications folder (if it is already there, drag it out and back in). Then open Whilo and install the update again.",
  "error.update.appImageMissing":
    "Whilo cannot install the update because its AppImage file was moved, renamed or replaced. Quit Whilo, then open the AppImage file again.",
  "error.update.appImageReadOnly":
    "Whilo cannot install updates in the folder of its AppImage file. Quit Whilo, move the AppImage file to a folder in your home folder, then open it and install the update again.",
  "error.update.remoteDisabled": "Updates from server admins are turned off on this computer.",
  "error.update.restartStarted": "Whilo is already restarting to install the update.",
  "error.update.alreadyRestarting": "Whilo is already restarting.",
});
