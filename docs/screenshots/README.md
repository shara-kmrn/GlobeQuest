# GlobeTrail iPhone screenshots

These nine Expo Go captures are displayed in the [main README gallery](../../README.md#screenshots). They retain their original JPEG format. The gallery documents visible screen states. Restart behaviour and other device checks are tracked in the [submission checklist](../submission-checklist.md#iphone-manual-test-checklist).

| File | Capture |
| --- | --- |
| [login.jpeg](login.jpeg) | Login with empty credential fields |
| [registration.jpeg](registration.jpeg) | Simulated registration form with empty fields |
| [home.jpeg](home.jpeg) | Signed-in Home with search, region filters, and country count |
| [home 1.jpeg](home%201.jpeg) | Scrolled list with country cards and favourites controls |
| [country details.jpeg](country%20details.jpeg) | Australia's flag, overview, and Add to Favourites control |
| [country details1.jpeg](country%20details1.jpeg) | Scrolled view with more facts about Australia |
| [favourites.jpeg](favourites.jpeg) | Five saved destinations in dark mode |
| [smart search1.jpeg](smart%20search1.jpeg) | `tokyo` with Asia selected returns Japan |
| [smart search.jpeg](smart%20search.jpeg) | `tokyo` with Europe selected returns zero matches in dark mode |

A standalone dark-mode Home capture is pending. The Favourites and empty-search captures show the dark palette.

## Capture and transfer

1. Run `npx.cmd expo start`, connect the iPhone and PC to the same Wi-Fi, and scan the QR code to open GlobeTrail in Expo Go.
2. Open each screen. On a Face ID iPhone, press the side and volume-up buttons together. On a Home-button model, press Home and the side or top button together. Check each saved capture in Photos.
3. Connect the unlocked iPhone to Windows with a data-capable USB cable, approve the trust prompt, and use Windows Photos **Import → From a connected device**. Copy the selected captures into this directory using descriptive filenames and their actual file extensions.
4. Check readability and screen for exposed credentials, notifications, or personal information before linking a new capture in the gallery.
