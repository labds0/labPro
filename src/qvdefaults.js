// QLS online-verification defaults, built into the app.
// URL is safe to keep here. KEY is written at build time from the repository
// secret QV_KEY (.github/workflows/build-windows.yml) so it never lives in the
// public repo. Both are used only to fill settings that are still empty; anything
// the lab sets in Settings always wins and is never overwritten.
var QVD = {"URL":"https://qls-verify.labds.workers.dev","KEY":""};
