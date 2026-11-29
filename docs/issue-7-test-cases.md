# Issue #7 test cases

| Case | When | Observable result | Level |
| --- | --- | --- | --- |
| First effect | Normal day and first random selection | Existing progress message, followed by a result and retry | Browser acceptance |
| Second effect | Normal day and second random selection | Alternative progress message, followed by a result | Browser acceptance |
| Pi days | March 14 or July 22 in device local time | Pi-day message during analysis | Browser acceptance |
| Tau day | June 28 in device local time | Tau-day message during analysis | Browser acceptance |
| Other days | Any other local date | Neither date-specific message appears | Browser acceptance and unit |
| Shared result | Open a share link on a special day | Result appears without analysis | Browser acceptance |
| Reduced motion | Device requests reduced motion | No looping animation is required to access content | Component and manual |
