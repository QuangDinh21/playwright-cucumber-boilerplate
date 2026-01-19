import { Locator } from "@playwright/test";
/**
 * Upload file
 * @param  {String}   name  The name of file
 * @param  {Locator}   locator  The locator to set file upload
 */
export default async function uploadFile(
  path: string,
  locator: Locator
) {
    await locator.setInputFiles(path);
}