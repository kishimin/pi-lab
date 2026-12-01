# Issue #8: common UI and pi message test cases

| Case | Action | Expected result | Level |
| --- | --- | --- | --- |
| Language switch | Select English, visit pi message, and return to Japanese | Controls and labels follow the selected language across navigation | Browser acceptance |
| Validation | Submit an empty English message | An English error appears | Browser acceptance |
| Result and retry | Send a message in English | The result, sharing controls, and retry appear in English | Browser acceptance |
| Shared result | Open an existing result link and switch language | The same result is readable in the chosen language | Browser acceptance |
| Privacy | Navigate to privacy policy and switch languages | Policy and analytics heading are readable in each language | Browser acceptance |
| Result identity | Translate a result and share it | The share link retains its existing result identifier | Component/unit |

Receipt and atlas translations will be handled separately on their respective branches.
