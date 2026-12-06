/**
 * Signals the end of an agent turn to VHS.
 *
 * When pi has finished and will not continue on its own (no retry, compaction
 * or queued message pending), put a marker in the footer status, so that a
 * tape can stop with:
 *
 *     Wait+Screen@60m /turn settled/
 *
 * Usage: pi -e ./vhs-done.ts
 */

import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
	pi.on("agent_start", async (_event, ctx) => {
		ctx.ui.setStatus("vhs-done", undefined);
	});

	pi.on("agent_settled", async (event, ctx) => {
		ctx.ui.setStatus("vhs-done", event.aborted ? "turn aborted" : "turn settled");
	});
}
