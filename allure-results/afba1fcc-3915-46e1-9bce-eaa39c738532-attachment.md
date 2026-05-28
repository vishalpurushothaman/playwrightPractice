# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: toolTip.spec.ts >> Tooltip and frame Test
- Location: tests\toolTip.spec.ts:10:6

# Error details

```
Error: expect(received).toContain(expected) // indexOf

Expected substring: "We ask for your ages only"
Received string:    "We ask for your age only for statistical purposes."
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - banner [ref=e2]:
    - navigation [ref=e4]:
      - generic:
        - list [ref=e5]:
          - listitem [ref=e6] [cursor=pointer]:
            - link "jQuery" [ref=e7]:
              - /url: https://jquery.com/
          - listitem [ref=e8] [cursor=pointer]:
            - link "jQuery UI" [ref=e9]:
              - /url: https://jqueryui.com/
          - listitem [ref=e10] [cursor=pointer]:
            - link "jQuery Mobile" [ref=e11]:
              - /url: https://jquerymobile.com/
          - listitem [ref=e12] [cursor=pointer]:
            - link "Sizzle" [ref=e13]:
              - /url: https://sizzlejs.com/
          - listitem [ref=e14] [cursor=pointer]:
            - link "QUnit" [ref=e15]:
              - /url: https://qunitjs.com/
        - list [ref=e16]:
          - listitem [ref=e17] [cursor=pointer]:
            - link "Plugins" [ref=e18]:
              - /url: https://plugins.jquery.com/
          - listitem [ref=e19] [cursor=pointer]:
            - link "Contribute" [ref=e20]:
              - /url: https://contribute.jquery.org/
          - listitem [ref=e21] [cursor=pointer]:
            - link "Events" [ref=e22]:
              - /url: https://events.jquery.org/
          - listitem [ref=e23] [cursor=pointer]:
            - link "Support" [ref=e24]:
              - /url: https://jquery.com/support/
          - listitem [ref=e25] [cursor=pointer]:
            - link "OpenJS Foundation" [ref=e26]:
              - /url: https://openjsf.org/
  - generic [ref=e27]:
    - heading "jQuery UI" [level=2] [ref=e29]:
      - link "jQuery UI" [ref=e30] [cursor=pointer]:
        - /url: /
    - navigation [ref=e31]:
      - menu "Navigation" [ref=e32]:
        - listitem [ref=e33]:
          - link "Demos" [ref=e34] [cursor=pointer]:
            - /url: https://jqueryui.com/demos/
        - listitem [ref=e35]:
          - link "Download" [ref=e36] [cursor=pointer]:
            - /url: https://jqueryui.com/download/
        - listitem [ref=e37]:
          - link "API Documentation" [ref=e38] [cursor=pointer]:
            - /url: https://api.jqueryui.com/
        - listitem [ref=e39]:
          - link "Themes" [ref=e40] [cursor=pointer]:
            - /url: https://jqueryui.com/themeroller/
        - listitem [ref=e41]:
          - link "Development" [ref=e42] [cursor=pointer]:
            - /url: https://jqueryui.com/development/
        - listitem [ref=e43]:
          - link "Support" [ref=e44] [cursor=pointer]:
            - /url: https://jqueryui.com/support/
        - listitem [ref=e45]:
          - link "Blog" [ref=e46] [cursor=pointer]:
            - /url: https://blog.jqueryui.com/
        - listitem [ref=e47]:
          - link "About" [ref=e48] [cursor=pointer]:
            - /url: https://jqueryui.com/about/
      - search [ref=e49]:
        - searchbox "Search jQuery UI" [ref=e50]
        - button [ref=e51] [cursor=pointer]
        - text: /
    - generic [ref=e53]:
      - generic [ref=e54]:
        - heading "Tooltip" [level=1] [ref=e55]
        - separator [ref=e56]
        - paragraph [ref=e57]: Customizable, themeable tooltips, replacing native tooltips.
        - generic [ref=e58]:
          - heading "Examples" [level=2] [ref=e59]
          - list [ref=e60]:
            - listitem [ref=e61]:
              - link "Default functionality" [ref=e62] [cursor=pointer]:
                - /url: /resources/demos/tooltip/default.html
            - listitem [ref=e63]:
              - link "Custom animation demo" [ref=e64] [cursor=pointer]:
                - /url: /resources/demos/tooltip/custom-animation.html
            - listitem [ref=e65]:
              - link "Custom content" [ref=e66] [cursor=pointer]:
                - /url: /resources/demos/tooltip/custom-content.html
            - listitem [ref=e67]:
              - link "Custom Styling" [ref=e68] [cursor=pointer]:
                - /url: /resources/demos/tooltip/custom-style.html
            - listitem [ref=e69]:
              - link "Forms" [ref=e70] [cursor=pointer]:
                - /url: /resources/demos/tooltip/forms.html
            - listitem [ref=e71]:
              - link "Track the mouse" [ref=e72] [cursor=pointer]:
                - /url: /resources/demos/tooltip/tracking.html
            - listitem [ref=e73]:
              - link "Video Player demo" [ref=e74] [cursor=pointer]:
                - /url: /resources/demos/tooltip/video-player.html
        - iframe [ref=e75]:
          - generic [active] [ref=f1e1]:
            - paragraph [ref=f1e2]:
              - link "Tooltips" [ref=f1e3] [cursor=pointer]:
                - /url: "#"
              - text: can be attached to any element. When you hover the element with your mouse, the title attribute is displayed in a little box next to the element, just like a native tooltip.
            - paragraph [ref=f1e4]:
              - text: But as it's not a native tooltip, it can be styled. Any themes built with
              - link "ThemeRoller" [ref=f1e5] [cursor=pointer]:
                - /url: https://jqueryui.com/themeroller/
              - text: will also style tooltips accordingly.
            - paragraph [ref=f1e6]: Tooltips are also useful for form elements, to show some additional information in the context of each field.
            - paragraph [ref=f1e7]:
              - generic [ref=f1e8]: "Your age:"
              - textbox "Your age:" [ref=f1e9]
            - paragraph [ref=f1e10]: Hover the field to see the tooltip.
            - log [ref=f1e11]:
              - generic [ref=f1e12]: We ask for your age only for statistical purposes.
            - tooltip "We ask for your age only for statistical purposes." [ref=f1e13]:
              - generic [ref=f1e14]: We ask for your age only for statistical purposes.
        - paragraph [ref=e77]: Hover the links above or use the tab key to cycle the focus on each element.
        - generic [ref=e79] [cursor=pointer]:
          - generic [ref=e80]: 
          - text: view source
        - paragraph [ref=e81]:
          - text: Want to learn more about the tooltip widget? Check out the
          - link "API documentation" [ref=e82] [cursor=pointer]:
            - /url: https://api.jqueryui.com/tooltip/
          - text: .
      - complementary [ref=e83]:
        - complementary [ref=e84]:
          - heading "Interactions" [level=3] [ref=e85]
          - list [ref=e86]:
            - listitem [ref=e87]:
              - link "Draggable" [ref=e88] [cursor=pointer]:
                - /url: https://jqueryui.com/draggable/
            - listitem [ref=e89]:
              - link "Droppable" [ref=e90] [cursor=pointer]:
                - /url: https://jqueryui.com/droppable/
            - listitem [ref=e91]:
              - link "Resizable" [ref=e92] [cursor=pointer]:
                - /url: https://jqueryui.com/resizable/
            - listitem [ref=e93]:
              - link "Selectable" [ref=e94] [cursor=pointer]:
                - /url: https://jqueryui.com/selectable/
            - listitem [ref=e95]:
              - link "Sortable" [ref=e96] [cursor=pointer]:
                - /url: https://jqueryui.com/sortable/
        - complementary [ref=e97]:
          - heading "Widgets" [level=3] [ref=e98]
          - list [ref=e99]:
            - listitem [ref=e100]:
              - link "Accordion" [ref=e101] [cursor=pointer]:
                - /url: https://jqueryui.com/accordion/
            - listitem [ref=e102]:
              - link "Autocomplete" [ref=e103] [cursor=pointer]:
                - /url: https://jqueryui.com/autocomplete/
            - listitem [ref=e104]:
              - link "Button" [ref=e105] [cursor=pointer]:
                - /url: https://jqueryui.com/button/
            - listitem [ref=e106]:
              - link "Checkboxradio" [ref=e107] [cursor=pointer]:
                - /url: https://jqueryui.com/checkboxradio/
            - listitem [ref=e108]:
              - link "Controlgroup" [ref=e109] [cursor=pointer]:
                - /url: https://jqueryui.com/controlgroup/
            - listitem [ref=e110]:
              - link "Datepicker" [ref=e111] [cursor=pointer]:
                - /url: https://jqueryui.com/datepicker/
            - listitem [ref=e112]:
              - link "Dialog" [ref=e113] [cursor=pointer]:
                - /url: https://jqueryui.com/dialog/
            - listitem [ref=e114]:
              - link "Menu" [ref=e115] [cursor=pointer]:
                - /url: https://jqueryui.com/menu/
            - listitem [ref=e116]:
              - link "Progressbar" [ref=e117] [cursor=pointer]:
                - /url: https://jqueryui.com/progressbar/
            - listitem [ref=e118]:
              - link "Selectmenu" [ref=e119] [cursor=pointer]:
                - /url: https://jqueryui.com/selectmenu/
            - listitem [ref=e120]:
              - link "Slider" [ref=e121] [cursor=pointer]:
                - /url: https://jqueryui.com/slider/
            - listitem [ref=e122]:
              - link "Spinner" [ref=e123] [cursor=pointer]:
                - /url: https://jqueryui.com/spinner/
            - listitem [ref=e124]:
              - link "Tabs" [ref=e125] [cursor=pointer]:
                - /url: https://jqueryui.com/tabs/
            - listitem [ref=e126]:
              - link "Tooltip" [ref=e127] [cursor=pointer]:
                - /url: https://jqueryui.com/tooltip/
        - complementary [ref=e128]:
          - heading "Effects" [level=3] [ref=e129]
          - list [ref=e130]:
            - listitem [ref=e131]:
              - link "Add Class" [ref=e132] [cursor=pointer]:
                - /url: https://jqueryui.com/addClass/
            - listitem [ref=e133]:
              - link "Color Animation" [ref=e134] [cursor=pointer]:
                - /url: https://jqueryui.com/animate/
            - listitem [ref=e135]:
              - link "Easing" [ref=e136] [cursor=pointer]:
                - /url: https://jqueryui.com/easing/
            - listitem [ref=e137]:
              - link "Effect" [ref=e138] [cursor=pointer]:
                - /url: https://jqueryui.com/effect/
            - listitem [ref=e139]:
              - link "Hide" [ref=e140] [cursor=pointer]:
                - /url: https://jqueryui.com/hide/
            - listitem [ref=e141]:
              - link "Remove Class" [ref=e142] [cursor=pointer]:
                - /url: https://jqueryui.com/removeClass/
            - listitem [ref=e143]:
              - link "Show" [ref=e144] [cursor=pointer]:
                - /url: https://jqueryui.com/show/
            - listitem [ref=e145]:
              - link "Switch Class" [ref=e146] [cursor=pointer]:
                - /url: https://jqueryui.com/switchClass/
            - listitem [ref=e147]:
              - link "Toggle" [ref=e148] [cursor=pointer]:
                - /url: https://jqueryui.com/toggle/
            - listitem [ref=e149]:
              - link "Toggle Class" [ref=e150] [cursor=pointer]:
                - /url: https://jqueryui.com/toggleClass/
        - complementary [ref=e151]:
          - heading "Utilities" [level=3] [ref=e152]
          - list [ref=e153]:
            - listitem [ref=e154]:
              - link "Position" [ref=e155] [cursor=pointer]:
                - /url: https://jqueryui.com/position/
            - listitem [ref=e156]:
              - link "Widget Factory" [ref=e157] [cursor=pointer]:
                - /url: https://jqueryui.com/widget/
        - complementary [ref=e158]:
          - heading "Meta" [level=3] [ref=e159]
          - list [ref=e160]:
            - listitem [ref=e161]:
              - link "About jQuery UI" [ref=e162] [cursor=pointer]:
                - /url: https://jqueryui.com/about/
            - listitem [ref=e163]:
              - link "Browser Support" [ref=e164] [cursor=pointer]:
                - /url: https://jqueryui.com/browser-support/
            - listitem [ref=e165]:
              - link "Development Center" [ref=e166] [cursor=pointer]:
                - /url: https://jqueryui.com/development/
            - listitem [ref=e167]:
              - link "jQuery UI Changelogs" [ref=e168] [cursor=pointer]:
                - /url: https://jqueryui.com/changelog/
            - listitem [ref=e169]:
              - link "jQuery UI Upgrade Guides" [ref=e170] [cursor=pointer]:
                - /url: https://jqueryui.com/upgrade-guide/
            - listitem [ref=e171]:
              - link "Support Center" [ref=e172] [cursor=pointer]:
                - /url: https://jqueryui.com/support/
  - contentinfo [ref=e173]:
    - generic [ref=e174]:
      - generic [ref=e176]:
        - heading "Books" [level=3] [ref=e177]:
          - generic [ref=e178]: Books
        - list [ref=e179]:
          - listitem [ref=e180]:
            - link "jQuery UI in Action by TJ VanToll jQuery UI in Action TJ VanToll" [ref=e181] [cursor=pointer]:
              - /url: https://www.manning.com/books/jquery-ui-in-action
              - img "jQuery UI in Action by TJ VanToll" [ref=e183]
              - strong [ref=e184]: jQuery UI in Action
              - generic [ref=e185]: TJ VanToll
          - listitem [ref=e186]:
            - link "jQuery UI Themes by Adam Boduch jQuery UI Themes Adam Boduch" [ref=e187] [cursor=pointer]:
              - /url: https://www.packtpub.com/web-development/jquery-ui-themes-beginners-guide
              - img "jQuery UI Themes by Adam Boduch" [ref=e188]
              - text: jQuery UI Themes
              - generic [ref=e189]: Adam Boduch
          - listitem [ref=e190]:
            - link "jQuery UI Cookbook by Adam Boduch jQuery UI Cookbook Adam Boduch" [ref=e191] [cursor=pointer]:
              - /url: https://www.packtpub.com/web-development/jquery-ui-cookbook
              - img "jQuery UI Cookbook by Adam Boduch" [ref=e192]
              - text: jQuery UI Cookbook
              - generic [ref=e193]: Adam Boduch
      - generic [ref=e194]:
        - list [ref=e195]:
          - listitem [ref=e196]:
            - link " Learning Center" [ref=e197] [cursor=pointer]:
              - /url: https://learn.jquery.com/
          - listitem [ref=e198]:
            - link " Chat" [ref=e199] [cursor=pointer]:
              - /url: https://jquery.com/support/
          - listitem [ref=e200]:
            - link " Twitter" [ref=e201] [cursor=pointer]:
              - /url: https://twitter.com/jqueryui
          - listitem [ref=e202]:
            - link " GitHub" [ref=e203] [cursor=pointer]:
              - /url: https://github.com/jquery
        - paragraph [ref=e204]:
          - text: Copyright 2026
          - link "OpenJS Foundation" [ref=e205] [cursor=pointer]:
            - /url: https://openjsf.org/
          - text: and jQuery contributors. All rights reserved. See
          - link "jQuery License" [ref=e206] [cursor=pointer]:
            - /url: https://jquery.com/license/
          - text: for more information. The
          - link "OpenJS Foundation" [ref=e207] [cursor=pointer]:
            - /url: https://openjsf.org/
          - text: has registered trademarks and uses trademarks. For a list of trademarks of the
          - link "OpenJS Foundation" [ref=e208] [cursor=pointer]:
            - /url: https://openjsf.org/
          - text: ", please see our"
          - link "Trademark Policy" [ref=e209] [cursor=pointer]:
            - /url: https://trademark-policy.openjsf.org/
          - text: and
          - link "Trademark List" [ref=e210] [cursor=pointer]:
            - /url: https://trademark-list.openjsf.org/
          - text: . Trademarks and logos not indicated on the
          - link "list of OpenJS Foundation trademarks" [ref=e211] [cursor=pointer]:
            - /url: https://trademark-list.openjsf.org/
          - text: are trademarks™ or registered® trademarks of their respective holders. Use of them does not imply any affiliation with or endorsement by them. OpenJS Foundation
          - link "Terms of Use" [ref=e212] [cursor=pointer]:
            - /url: https://terms-of-use.openjsf.org/
          - text: ","
          - link "Privacy" [ref=e213] [cursor=pointer]:
            - /url: https://privacy-policy.openjsf.org/
          - text: ","
          - link "Code of Conduct" [ref=e214] [cursor=pointer]:
            - /url: https://code-of-conduct.openjsf.org/
          - text: ", and"
          - link "Cookie" [ref=e215] [cursor=pointer]:
            - /url: https://www.linuxfoundation.org/cookies
          - text: Policies also apply.
        - paragraph [ref=e216]:
          - link "Web hosting by Digital Ocean" [ref=e217] [cursor=pointer]:
            - /url: https://www.digitalocean.com
          - text: "|"
          - link "CDN by Fastly" [ref=e218] [cursor=pointer]:
            - /url: https://www.fastly.com/
          - text: "|"
          - link "Powered by WordPress" [ref=e219] [cursor=pointer]:
            - /url: https://wordpress.org/
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | 
  3  | test.use({
  4  |     trace: 'retain-on-failure',
  5  |     screenshot: 'only-on-failure',
  6  |     video: 'on',
  7  | })
  8  | 
  9  | 
  10 | test.fail('Tooltip and frame Test',{
  11 |     annotation: {
  12 |         type : 'issue',
  13 |         description: ' Producing flasky result'
  14 |     }
  15 | },
  16 |      async ({page}) => {
  17 | 
  18 |     await page.goto('https://jqueryui.com/tooltip/')
  19 |     const frameOne = page.frameLocator('.demo-frame')
  20 |     const ageInp = frameOne.locator('#age')
  21 |     await ageInp.hover()
  22 |     const tooltip= frameOne.getByRole('tooltip')
  23 |     console.log(await tooltip.textContent())
  24 |     expect(await tooltip.textContent()).toContain('We ask for your age only')
> 25 |     expect(await tooltip.textContent()).toContain('We ask for your ages only')
     |                                         ^ Error: expect(received).toContain(expected) // indexOf
  26 | })
  27 | 
  28 | 
  29 | test('Autocomplete', {tag: "@SmokeTest @Regression"} ,async ({page}) => {
  30 |     const expText = "JavaScript"
  31 |     await page.goto('https://jqueryui.com/autocomplete/')
  32 |     const frameOne = page.frameLocator('.demo-frame')
  33 |     const autoInp = frameOne.locator('#tags')
  34 |     await autoInp.fill('as')
  35 |     const suggesList = frameOne.locator('ul#ui-id-1 li')
  36 |     await page.waitForTimeout(2000)
  37 |     expect(suggesList).toHaveCount(4)
  38 |     const suggesCount = await suggesList.count()
  39 |     console.log('Suggestion Count: ', suggesCount )
  40 | 
  41 | 
  42 |     for (let i = 0; i < suggesCount; i++) {
  43 | 
  44 |         const suggesText = await suggesList.nth(i).textContent()
  45 |          console.log(suggesText)
  46 |         if(suggesText?.trim() === expText) {
  47 |            
  48 |             await suggesList.nth(i).click()
  49 |             break
  50 |         }
  51 |     }
  52 |     //console.log(autoInp)
  53 |         await expect(autoInp).toHaveValue(expText)
  54 |        // await expect(autoInp).toHaveValue('')
  55 | })
```