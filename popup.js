/**
 * 
 * Seriously Chromium WHY?
 * Why do I have to do this when ITS 2 Lines?
 * "Security":sob:
 * 
 */

//This is what it wouldve been:

// function openOptionsPage() {
//   chrome.runtime.openOptionsPage();
// }

//This is what it has to be:

document.getElementById("bruh").addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});
