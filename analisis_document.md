

<!-- Performance -->
For the performance I set the throttling in 3G
● Time to first visible content.
    
    SSR
    • Very fast First Contentful Paint (FCP).
    • Users see layout almost immediately.

    CSR
    • Slower Time to First Visible Content.
    • The page remains blank until JS finishes building everything.

● Perceived loading speed.
    SSR
    • Layout appears instantly.
	• Images progressively load.
	• Text visible immediately.
	• Feels smooth and stable.
    
    CSR
    • Blank white screen initially.
	• Then entire page “pops in” at once.
	• Feels slower even if total load time is similar.

Perceived performance is worse in CSR.

● JavaScript execution impact.
    
    SSR
    • No JavaScript required for structure
	• Far more efficient
    
    CSR
	• Higher CPU usage
	• Longer scripting time
	• More layout recalculations
	• More memory overhead

    The browser’s HTML parser is much faster than manual DOM construction via JavaScript.

<!-- SEO -->
● What content is available in the initial HTML:
    
    SSR
    • The initial HTML contains all headings, paragraphs, lists, semantic tags and image alt attributes.

    CSR
    • The initial HTML body is empty. There is no text content semantic sections, headings or lists. 

● How search engines would interpret each page.
    
    SSR
    • Search engines immediately see a structured content,keywords, content hierarchy (H1–H6), recipe text and historical text.
    • Excellent crawlability.

    CSR
    • Search engines and bots must execute JavaScript to see content.
    • Some bots may:
	    - Not execute JS
	    - Execute it partially
	    - Delay rendering
    • So it might result in lower crawl reliability.

● Metadata visibility.
    
    Metadata exists in both, however:
    • SSR connects metadata with visible structured content immediately.
    • CSR provides metadata but no body content initially, which weakens overall SEO strength.

<!-- User Experience -->
● Blank screen vs immediate content.
    
    SSR
    • Header appears immediately
	• Hero appears immediately
	• Content progressively loads
    Feels professional.
    
    CSR
	• Completely blank page initially.
	• If JS execution takes 500ms–2s, user sees nothing.
	• On slower devices: noticeable delay.
    This creates psychological perception of slowness.


● Dependency on JavaScript:
    
    SSR
    • Works perfectly with JavaScript disabled.
	• Content fully accessible.
	• Progressive enhancement possible.
    
    CSR
    If JS fails:
	• Syntax error
	• Script is not downloaded

● Reliability if JavaScript fails or is slow:

    • If it fails the page stays permanently blank.
    • On Low-end Android devices, older laptops and CPU-throttled environments the page rendering delay increases.