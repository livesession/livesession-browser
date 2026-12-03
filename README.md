[![GitHub Actions](https://github.com/livesession/livesession-sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/livesession/livesession-sdk/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@livesession/browser)](https://www.npmjs.com/package/@livesession/browser)

# Official LiveSession Browser SDK

This small package let you install LiveSession script and configure it properly.

If you need you can use methods that were also provided in this SDK.

## Usage

`npm i @livesession/browser` or `yarn add @livesession/browser`

Next, you should initialize the SDK on your website like in this example:

```javascript
import ls from "@livesession/browser";

// init a script, trackID is required
ls.init("YOUR TRACKID", options, sdkOptions);
```

After LiveSession is inited, you can start recording session using method `newPageView()`

**Initialization example with enabled recording**

```javascript
ls.init("123456789", { keystrokes: true, rootHostname: ".mypage.com" });
ls.newPageView();
// or with devMode on
ls.init(
  "1234.56789",
  { rootHostname: ".mypage.com" },
  {
    devMode: true, // process.env.NODE_ENV === "development"
  }
);
ls.newPageView();
```

**Custom events**

```javascript
ls.track("User Subscribed", {
  plan: "premium",
  seats: 1,
  total: 255.50,
  isPatron: true
});
```

## React usage

```javascript
ls.init("YOUR-TRACK-ID", options, sdkOptions);
ls.newPageView();
ReactDOM.render(<App />, document.getElementById("root"));
```

## Angular usage

Implementation is created thanks to [@SkowyrnyMG](https://github.com/SkowyrnyMG)

1. Import SDK into your main app component

2. Import `OnInit` from `@angular/core`

3. Implement `OnInit` and call LiveSession init method in `ngOnInit` function, and start recording

```javascript
// app.component.ts
import ls from '@livesession/browser'

export class AppComponent implemets OnInit {
    ngOnInit(){
        ls.init("YOUR_TRACK_ID");
        ls.newPageView();
    }
}
```

For more about initializing script check out our [guide](https://developers.livesession.io/javascript-api/configuration/)

## sdkOptions

As a third argument to init method you can pass sdkOptions object, here are all available variables:

| Variable | Parameter | Default | Info                                              |
| -------- | --------- | ------- | ------------------------------------------------- |
| devMode  | bool      | false   | Log methods into console instead of calling their |
| scriptURL  | string      | https://cdn.livesession.io/track.js   | Link to LiveSession tracking code, useful if you want to use a specific version of code|

**Example**

```javascript
ls.init("exampleID", null, { devMode: true });
```

## API

If you initialized script, you can simply customize it with following functions:

| Function          | Parameter                    | Default           | Allowed                                        |
| ----------------- | ---------------------------- | ----------------- | -----------------------------------------------|
| init              | trackID, options, sdkOptions | null, null, false | string(required), Options, object              |
| getSessionURL     | callback(url, isNewSession)  | null              | void(string, bool)                             |
| getSessionID      | callback(sessionID)          | null              | void(string \| null)                           |
| getPageViewID     | callback(pageViewID)         | null              | void(string \| number \| null)                 |
| getContextHeader  | callback(value, name)        | null              | void(string \| null, string)                   |
| identify          | data                         | null              | IdentifyData                                   |
| company           | id, params                   | null, null        | string(required), object                       |
| invalidateSession | -                            | null              | -                                              |
| newPageView       | options                      | null              | object                                         |
| setOptions        | options                      | null              | Options                                        |
| setCustomParams   | data                         | null              | object                                         |
| off               | -                            | null              | -                                              |
| optOut            | -                            | false             | -                                              |
| debug             | -                            | false             | -                                              |
| track             | event, properties            | null, null        | string(required), object                       |
| log               | logLevel, data               | "log", null       | string("log", "info", "warn", "error"), object |

If out want to learn more about all methods, go to our [developers page](https://developers.livesession.io/javascript-api/methods/)

## Server linking

The `serverLinking` option adds one header to the page's own `fetch` and `XMLHttpRequest` calls to your backend, so the backend can tie each request it serves to the visitor's session and page view:

```
X-LiveSession-Context: ses_<session id>;vis_<visitor id>;pv_<page view id>
```

Turn it on with `init`, or later with `setOptions`:

```typescript
import ls from "@livesession/browser";

// same-origin requests (relative URLs included)
ls.init("YOUR TRACKID", { serverLinking: true });

// plus other hosts you control
ls.setOptions({
  serverLinking: ["api.example.com", "*.example.net", /^https:\/\/partner\.example\/hooks\//],
});

// off
ls.setOptions({ serverLinking: false });
```

- `true` links same-origin requests only. A list adds hosts on top of them: a hostname (`api.example.com`, any port), `*.example.com` (its subdomains at any depth, not `example.com` itself) or a RegExp tested against the absolute URL. Anchor a RegExp (`/^https:\/\/api\.example\.com\//`): an unanchored one also matches any URL that merely mentions the host, in a query string for instance. An entry that is none of these is skipped with a console warning.
- The header goes only on requests made while the session is recording. By default, recording starts with the visitor's first interaction (a mouse move, a touch or a scroll), not when the page loads, so the page's first requests on load go without it; so do requests after `off()` (until the next page view), after `optOut()`, and once the session has expired (a tab idle for 30 minutes, until the next session starts).
- It never goes on `navigator.sendBeacon` calls (they cannot carry headers), on `mode: "no-cors"` fetches, on requests made from workers, on requests to LiveSession itself, or over a header of the same name the page set itself.
- Server linking needs a tracking script that supports it; elsewhere the option has no effect.

### CORS

- Same-origin requests need nothing: the browser sends the header without a preflight.
- A listed host on another origin must allow the header: its preflight response lists `X-LiveSession-Context` in `Access-Control-Allow-Headers`, beside the headers it allows already. A host that does not allow it makes the browser block the page's own request, so list only hosts you control. A request that needed no preflight before needs one now; `Access-Control-Max-Age` caches the answer.
- A same-origin request that your server redirects to another origin (a presigned upload or download URL, for instance) carries the header there too, and that origin must allow it as well. Otherwise leave `serverLinking` off and add the header yourself where you want it, with `getContextHeader`.
- A same-origin path that your server proxies to a third party passes the header, and with it the session and visitor ids, on to that party: strip `X-LiveSession-Context` in such proxies.

### getSessionID, getPageViewID and getContextHeader

The ids, for requests the tracking script does not see: a WebSocket handshake, a job queued for later, a call made from a worker.

```typescript
import ls from "@livesession/browser";

ls.getSessionID((sessionID) => {});
ls.getPageViewID((pageViewID) => {});
ls.getContextHeader((value, name) => {
  // name is "X-LiveSession-Context", also exported as CONTEXT_HEADER
  socket.send(JSON.stringify({ type: "hello", [name]: value }));
});
```

- Each callback runs once the session is recording; after `optOut()`, right away with `null`.
- `getContextHeader` works without `serverLinking`. Its value is `null` where nothing is linked, such as after `off()`, once the session has expired, or after `optOut()`.
- Do not wait on a callback without a limit: it never comes where the tracking script does not run (`devMode`, a blocked script, a browser that opted out) or does not support the call, and it waits for the visitor's first interaction. Race it against a short timeout and go on without the header:

```typescript
import ls, { CONTEXT_HEADER } from "@livesession/browser";

const contextHeader = (): Promise<string | null> =>
  new Promise((resolve) => {
    const timer = setTimeout(() => resolve(null), 1000);
    ls.getContextHeader((value) => {
      clearTimeout(timer);
      resolve(value);
    });
  });

const value = await contextHeader();
await fetch("https://jobs.example.com/exports", {
  method: "POST",
  headers: value ? { [CONTEXT_HEADER]: value } : {},
});
```

## Types

### Options

`init(trackID, options)` and `setOptions(options)` take `Options`: `serverLinking` is typed (see [Server linking](#server-linking)), and any other option of the tracking script passes through as it is.

```typescript
import ls, { Options } from "@livesession/browser";

const options: Options = { keystrokes: true, rootHostname: ".example.com", serverLinking: ["api.example.com"] };
ls.init("YOUR TRACKID", options);
```

### IdentifyData

`identify(data)` takes your user's identity; `company` is the same payload as the `company` call.

```typescript
import ls, { CompanyData, IdentifyData } from "@livesession/browser";

const company: CompanyData = {
  company_id: "org_1", // your own company id, verbatim, max 128 bytes
  name: "Acme",
  url: "https://acme.example",
  logo_url: "https://acme.example/logo.png",
  params: { plan: "pro" }, // up to 50 custom properties
};

ls.identify({ uid: "42", name: "Ann", email: "ann@acme.example", company });
```

### company

`company(id, params)` sets the visitor's company: `id` is your own company id (verbatim, max 128 bytes), `params` its properties — `name`, `url` and `logo_url` are the company's own fields, the rest its custom properties (up to 50). The latest company wins, for the browser and for the identified user; call it after `identify` so the user's id rides along.

```typescript
ls.company("org_1", { name: "Acme", url: "https://acme.example", plan: "pro" });
```

### logLevel supported

| Level    | Description                                                                        |
| -------- |----------------------------------------------------------------------------------- |
| "log"    |  Object will be logged as log                                                      |
| "info"   |  Object will be logged as info                                                     |
| "warn"   |  Object will be logged as warn                                                     |
| "error"  |  Object will be logged as error                                                    |



## Contributing

We're always open to work with our community. Let us know if you have ideas for new features or suggestions. Pull requests for bug fixes are also welcome!

## Changelog

This package currently support `v1.4.0` of API, you can find more informations about API changelog [here](https://developers.livesession.io/getting-started/changelog/)

## License

[MIT](https://github.com/livesession/livesession-sdk/blob/master/LICENSE)
