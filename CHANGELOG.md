# Changelog

## [2.0.1](https://github.com/dorkycam/tinybooth/compare/v2.0.0...v2.0.1) (2026-12-30)


### Bug Fixes

* prepare TinyBooth 2.0.0 for the stores ([4f98767](https://github.com/dorkycam/tinybooth/commit/4f98767ca68a87c4854e7cf0f9e11593a1b855ce))

## [2.0.0](https://github.com/dorkycam/tinybooth/releases/tag/v2.0.0) (2026-12-29)

The first store release of the rebuilt app. It includes the changes previously listed under
2.1.0, a version that was tagged in August but never built for the stores.


### Features

* auto-hide system chrome for kiosk immersion ([f457d1c](https://github.com/dorkycam/tinybooth/commit/f457d1c06a5cca94094ab1615924e67860466963))
* **capture:** anchor counter to crop box, hybrid flash, reliable shutter sound ([915b93d](https://github.com/dorkycam/tinybooth/commit/915b93df475fa027391ff9e592e59495a3d0ef47))
* **capture:** restore full-bleed preview, crop composition to the box ([058a50e](https://github.com/dorkycam/tinybooth/commit/058a50e5876ba2f1441d43c01cb822c83f7beda7))
* **choose-layout:** center the cards and mirror the print sheet ([01e81d8](https://github.com/dorkycam/tinybooth/commit/01e81d8b36aeafa58e454b9b85b9e445ef1b0fb3))
* **home:** move Start button under the brand block ([22ef6e1](https://github.com/dorkycam/tinybooth/commit/22ef6e13d2bbff12b2ab71389970244c28dedf1a))
* **layouts:** user's-choice default layout and even cut-line border ([eb1a72a](https://github.com/dorkycam/tinybooth/commit/eb1a72a546f05da85c133f99235c92353bf8dcdd))
* **preview:** let the strip image fill the space, drop wrapper and scroll ([8b22292](https://github.com/dorkycam/tinybooth/commit/8b2229279f26208b39dde75054200102d331eb16))
* **preview:** toggleable Save/Share buttons and a Done action ([221033a](https://github.com/dorkycam/tinybooth/commit/221033aa2295e50bd08d1165c9d8f4d56b42f0f8))
* **settings:** show live version and build number from expo-application ([892629e](https://github.com/dorkycam/tinybooth/commit/892629e3c838ec02c7f8f3bb1a3265b5b6a225be))
* **splash:** dark splash with centered tinybooth wordmark ([04236d7](https://github.com/dorkycam/tinybooth/commit/04236d74329cc29771b95221796f502ae81c9bf3))
* **ui:** Liquid Glass surfaces on iOS 26 (expo-glass-effect) ([bf5f919](https://github.com/dorkycam/tinybooth/commit/bf5f9190378b4b46de69a79aa14ca47ac9308c73))
* **ui:** tablet-first responsive presentation with bottom reachable band ([cfb85d2](https://github.com/dorkycam/tinybooth/commit/cfb85d20b53af9324bc143de277b7f0290250faf))
* **ux:** back buttons, idle-close fix, single shutter, live-camera start, get-ready, modal preview ([5ad0474](https://github.com/dorkycam/tinybooth/commit/5ad04745de775c270a91b097fcdcc5bfddbee88b))
* **ux:** friendly start subtitle, single short flash, encouraging messages, standard headers, mobile preview fit ([8faf59b](https://github.com/dorkycam/tinybooth/commit/8faf59bcc38a6ce56e8e356046740f51de7613e9))
* **ux:** photo print sheet, restyle peek message + more sayings, centered headers, readable buttons, idle only on preview ([2b615e7](https://github.com/dorkycam/tinybooth/commit/2b615e7dc1eda099d2b060b59318c0c4be9ba2f8))


### Bug Fixes

* **android:** give the splash plugin a transparent icon so builds pass ([afe78e2](https://github.com/dorkycam/tinybooth/commit/afe78e29a2a258c0a29797fdc99fb64236054c0d))
* **camera:** tie Start preview to focus so it recovers after manual close ([558bb9d](https://github.com/dorkycam/tinybooth/commit/558bb9d1ac97e0451a18ce1b357ec2ed953a4bb3))
* **capture:** lock live preview to cell aspect for WYSIWYG crop ([7bc8181](https://github.com/dorkycam/tinybooth/commit/7bc818131a05a6a8ef7fc99f198d17957299f96e))
* **ci:** pin ascAppId so non-interactive iOS submit works ([#12](https://github.com/dorkycam/tinybooth/issues/12)) ([6757fa3](https://github.com/dorkycam/tinybooth/commit/6757fa3fd261973a9d53c6ce1757df06b39d76ca))
* **ci:** submit via --auto-submit instead of a separate eas submit step ([#7](https://github.com/dorkycam/tinybooth/issues/7)) ([1032bd2](https://github.com/dorkycam/tinybooth/commit/1032bd25a6c67dd4803abf06a3bbf8fd960e11e5))
* **ci:** target main for releases, not the default branch ([#6](https://github.com/dorkycam/tinybooth/issues/6)) ([902d00e](https://github.com/dorkycam/tinybooth/commit/902d00e9432a76e79944565c74bbe7da32b2e376))
* **ios:** disable vision-camera location to clear ITMS-90683 ([c150431](https://github.com/dorkycam/tinybooth/commit/c150431cb7e87824e57e1bdf2dd38f5f8bbd9afb))
* **preview:** stop share sheet from freezing delivery actions ([de59320](https://github.com/dorkycam/tinybooth/commit/de59320fc776cef2f6fda3c9fe27df256bdffd74))
* **ux:** dark preview sheet, white start logo, clean crop corners, scrim bubbles ([5189c50](https://github.com/dorkycam/tinybooth/commit/5189c50ac7d3b23db8858fc360d95659f55a747d))
* **ux:** rounded crop corners, raised peek message, white countdown, button haptics, drop QA preview ([20c13f3](https://github.com/dorkycam/tinybooth/commit/20c13f3a7b3f45925568a28a91ced414b51a1176))
* **capture:** delete each session's temp photos when the next one starts ([9bfd521](https://github.com/dorkycam/tinybooth/commit/9bfd5210d7528cba2b6cb24c05e2e527963f176f))
* **capture:** retake a failed shot instead of composing a blank frame ([ad6fb44](https://github.com/dorkycam/tinybooth/commit/ad6fb448ead77965f295a238ca5938d18d65fdc5))
* **ci:** dispatch the store build when release-please cuts a release ([d313eb5](https://github.com/dorkycam/tinybooth/commit/d313eb531741cbf2c609a57fe726df5566382467))
* **ios:** keep the iOS version in sync with app.json ([ee6ae08](https://github.com/dorkycam/tinybooth/commit/ee6ae08faf1e2fc009b25e6af2dffac05c3b27f6))
* **preview:** give print and share sheets 10 extra idle seconds ([a8e3411](https://github.com/dorkycam/tinybooth/commit/a8e341100c24ecf0f241a176fa5105048f04150f))
* **print:** drop the 12s timeout that alerted over the open print sheet ([b74cb39](https://github.com/dorkycam/tinybooth/commit/b74cb39926a832495ab6041db982ec3e14b9c2b3))
* **print:** print on Android and handle iOS cancel ([19e86ab](https://github.com/dorkycam/tinybooth/commit/19e86ab60846537121454bff855b45016fc27093))
* **print:** stop opening the printer picker every 8th print ([1af3d69](https://github.com/dorkycam/tinybooth/commit/1af3d691a787d227e7cfeb7920b31f0f5ec226d1))
* **save:** request add-only photo access and drop unused permissions ([f50fddd](https://github.com/dorkycam/tinybooth/commit/f50fddda11a330497e9aafedcf843ed5183ad114))
* **save:** stop reporting an error after iOS saves the strip ([3c00e82](https://github.com/dorkycam/tinybooth/commit/3c00e8266743594d6ac2659a0af1fe70ae6b80a7))
